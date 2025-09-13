import express from 'express';
import mongoose from 'mongoose';
import UserModel from './models/Users.js'; //Model
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const server = express();
// http://localhost:3001/users

server.use(express.json());

server.use(cors()); //مهمة لاظهار البيانات

// سلسلة الاتصال بقاعدة البيانات
const url = "mongodb://localhost:27017/MERNpro"; // يجب تحديد اسم قاعدة البيانات

let token;

// الاتصال بقاعدة البيانات مع التعامل مع الأخطاء
mongoose.connect(url, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log("Connected to MongoDB");
}).catch(err => {
    console.error("MongoDB connection error:", err);
});


//Get Users request Data info
server.get("/users", async (req, res) => {
    const users = await UserModel.find(); //جلب البيانات
    if(token) return res.json(users);
});


//Create User
server.post("/createUser" , async (req,res) => {
    const newUser = new UserModel(req.body);
    await newUser.save();

    res.json(req.body);
});

//Deleted User
server.post("/delete", async (req, res) => {
    try {
        const result = await UserModel.deleteOne({ _id: req.body.id });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "An error occurred" });
    }
});

//Amdin Users Model
import AdminModel from './models/Admins.js'; 

//Page Register
server.post("/register", async (req, res) => {
    const { username, password } = req.body;

    try {
        // التحقق من وجود المستخدم
        const admin = await AdminModel.findOne({ username });

        if (admin) {
            // إذا كان المستخدم موجودًا بالفعل، إرسال استجابة بفشل التسجيل
            return res.status(400).json({ message: "User already exists!" });
        } else {
            // إذا لم يكن المستخدم موجودًا، إنشاء كلمة سر مشفرة وحفظ المستخدم الجديد
            const hashedPassword = bcrypt.hashSync(password, 10);

            const newAdmin = new AdminModel({ username, password: hashedPassword });

            await newAdmin.save();
            return res.status(201).json({ message: "Admin registered successfully" });
        }
    } catch (err) {
        // التعامل مع الأخطاء وإرجاع استجابة مناسبة
        console.error(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
});


//Page Login 
server.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        // 🔹 البحث عن المستخدم في قاعدة البيانات
        const admin = await AdminModel.findOne({ username });
        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }

        // 🔹 التحقق من كلمة السر
        const isPasswordValid = await bcrypt.compare(password, admin.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Username or password is incorrect" });
        }

        // 🔹 إنشاء التوكن عند نجاح تسجيل الدخول

        token = jwt.sign({ id: admin._id } , username , { expiresIn: "1h" });

        return res.json({ token, adminID: admin._id });

    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Server error, please try again later" });
    }
});

server.listen(3001, () => {
    console.log("Server Works on port 3001!!");
});


import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: { type: String },
    age: { type: Number },
    email: { type: String },
});

const UsersModel = mongoose.model("users", UserSchema); // تغيير "User" إلى اسم معبر حسب الحاجة
export default UsersModel; // تأكد من تصدير النموذج باستخدام default

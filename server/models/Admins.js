import mongoose from 'mongoose';

//سوف يعبر عن الادمن في قاعدة البيانات

const AdminSchema = new mongoose.Schema({
    username : {
        type: String,
        required : true,
        unique : true
    },
    password : {
        type: String,
        required : true
    },
});

const AdminModel = mongoose.model("admins", AdminSchema); // تغيير "User" إلى اسم معبر حسب الحاجة
export default AdminModel; // تأكد من تصدير النموذج باستخدام default

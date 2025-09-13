import './App.css';
import { useState } from "react";
import Axios from 'axios';
import { useNavigate, Routes, Route, Link } from "react-router-dom";
import PrivateRoute from './ProtectedPage'; // تأكد من أنك استوردت PrivateRoute بشكل صحيح
import App from './App'; // صفحة التطبيق الرئيسية

export default function Auth() {
    return (
      <Routes>
        {/* صفحات تسجيل الدخول والتسجيل متاحة للجميع */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
  
        {/* حماية صفحة /app */}
        <Route element={<PrivateRoute />}>
          <Route path="/app" element={<App />} />
        </Route>
      </Routes>
    );
}

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();

    try{
      await Axios.post("http://localhost:3001/register", { username, password });
      alert("Admin Create Done!");
    }catch(err){
      alert("Found User ! ," + username);
    }
    setUsername("");
    setPassword("");
  };

  return (
    <div>
      <Form
        label="REGISTER"
        username={username}
        setUsername={setUsername}
        password={password}
        setPassword={setPassword}
        onSubmit={onSubmit}
      />
      <div className="containar">
        <button style={{ textAlign: "center"}}>
          <Link to="/" style={{color:"white" , textDecoration: "none"}}>LOGIN</Link>
        </button>
      </div>
    </div>
  );
};

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await Axios.post("http://localhost:3001/login", { username, password });

      if (response.status === 200) {

        // ✅ حفظ التوكن في `localStorage`
        localStorage.setItem("access_token", response.data.token);

        setUsername("");
        setPassword("");
        
        navigate("/app");

      } else {
        alert("❌ خطأ في تسجيل الدخول، تأكد من البيانات!");
      }
    } catch (error) {
      console.error("❌ فشل تسجيل الدخول:", error);

      if (error.response) {
        alert(`❌ ${error.response.data.message}`);
      } else {
        alert("⚠️ فشل الاتصال بالخادم، تأكد أنه يعمل!");
      }

      setUsername("");
      setPassword("");
    }
  };

  return (
    <div>
      <Form
        label="LOGIN"
        username={username}
        setUsername={setUsername}
        password={password}
        setPassword={setPassword}
        onSubmit={onSubmit}
      />
      <div className="containar">
        <button style={{ textAlign: "center"}}>
          <Link to="/register" style={{color:"white" , textDecoration: "none"}}>REGISTER</Link>
        </button>
      </div>
    </div>
  );
};

const Form = ({ label, username, password, setUsername, setPassword, onSubmit }) => {
  return (
    <div className="containar">
      <form onSubmit={onSubmit}>
        <h1 style={{ textAlign: "center" }}>{label}</h1>
        <input
          style={{ width: "200px", textAlign: "center" }}
          type="text"
          placeholder="UserName"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />
        <input
          style={{ width: "214px", height: "34px", textAlign: "center" }}
          type="password"
          placeholder="PassWord"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button style={{ width: "220px", textAlign: "center" }} type="submit">
          {label}
        </button>
      </form>
    </div>
  );
};


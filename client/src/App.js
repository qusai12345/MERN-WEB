import './App.css';
import {useState,useEffect} from 'react';
import Axios from 'axios'; //fetch API
//API Server

export default function App() {
  const api = "http://localhost:3001";
  const [users,setUsers] = useState([]);
  const [name,setName] = useState("");
  const [age,setAge] = useState("");
  const [email,setEmail] = useState("");

  //اضهار البيانات في الكروت الواجهة
  useEffect(()=>{
    Axios.get(`${api}/users`).then(res => {setUsers(res.data);});
  },[users]);

  const createUser = () => {
    if (name && age && email) {
        if (!isNaN(age) && Number(age) > 0) {
            Axios.post(`${api}/createUser`, { name, age: Number(age), email }).then(res => {
                alert("Done Create User.");
                setName("");  // تفريغ المدخلات
                setAge("");
                setEmail("");
            });
        } else {
            setAge("");
            alert("Age must be a valid number.");
        }
    } else {
        alert("Empty inputs!!!");
    }
  };

  const deleteUser = (userId) => {
      if (userId) {
        Axios.post(`${api}/delete`, { id: userId })
          .then(res => {
            alert("User deleted successfully.");
          })
          .catch(error => {
            console.error("Error deleting user:", error);
            alert("Failed to delete user.");
          });
      }
  };

  const updateUser = (Name,Age,Email,userid) => {
    setName(Name);
    setAge(Age);
    setEmail(Email);
    alert("Update User , Go Modify.");
    deleteUser(userid);
  };
    
  return(

        <>

        <div className='containar'>
          <input type='text' placeholder='Name'  value={name}   onChange={e=>setName(e.target.value)}/><br/>
          <input type='text' placeholder='Age'   value={age}    onChange={e=>setAge(e.target.value)}/><br/>
          <input type='text' placeholder='Email' value={email}  onChange={e=>setEmail(e.target.value)}/><br/>
          <button onClick={createUser}>Modify User</button>
        </div>

        {users.map(user => {
          return(
            <div className="card" key={user._id}>
            <ul>
              <li>Name : {user.name}</li>
              <li>Age  : {user.age}</li>
              <li>email: {user.email}</li>
            </ul>
            <button style={{marginLeft : '105px'}} onClick={() => deleteUser(user._id)}> DELET </button>
            <button style={{marginLeft : '100px'}} onClick={() => updateUser(user.name,user.age,user.email,user._id)}> UPDATE </button>
          </div>
          );
        })}

        <div className='containar'>
          <button onClick={logout} style={{backgroundColor:"red"}}>LOGOUT</button>
        </div>

        </>

  );

}

const logout = () => {
  //لحذف Token
  localStorage.removeItem("access_token");
  window.location.href = "/"; // إعادة التوجيه إلى صفحة تسجيل الدخول
};


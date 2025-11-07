import { useState } from "react";
import axios from "axios";
import './register.css';
export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [response, setResponse] = useState("");

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/api/register", formData);
      setResponse("تم التسجيل بنجاح!");
    } catch (err) {
      setResponse("فشل التسجيل: " );
    }
  };

  return (
    <div className="contaner_register">
      <h2>تسجيل مستخدم جديد</h2>
      <form onSubmit={handleSubmit} className="form_style">
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" type="password" placeholder=" Password" onChange={handleChange} required />
        <button type="submit">Submet</button>
      </form>
      <p>{response}</p>
    </div>
  );
}
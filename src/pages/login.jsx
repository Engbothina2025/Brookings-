import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import './login.css';

export default function Login({ setShowModal }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse("");
    
    try {
      const res = await axios.post("http://localhost:8000/api/login", formData);
      console.log("Response data:", res.data);
      localStorage.setItem("authToken", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // ✅ إغلاق النافذة إذا تم تمرير setShowModal
      if (setShowModal) setShowModal(false);

      const role = res.data.role;
      if (role === 'admin') {
        navigate("/admin-dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setResponse("فشل الدخول: " + (err.response?.data?.message || "خطأ غير متوقع"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contaner_register">
      <h2> Login</h2>
      <form onSubmit={handleSubmit} className="form_style">
        <input
          name="email"
          type="email"
          placeholder="الإيميل"
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="كلمة المرور"
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "جاري الدخول..." : "login"}
        </button>
      </form>
      <p>{response}</p>
    </div>
  );

}
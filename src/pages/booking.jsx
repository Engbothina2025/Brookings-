import { useState  } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import './booking.css';

export default function Booking() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const serviceFromLink = queryParams.get("service")||"";
  const initialForm = {
    name: "",
    phone: "",
    services: serviceFromLink,
    date: "",
    time: "",
    note: "",
  };

  const [form, setForm] = useState(initialForm);
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [availableTimes, setAvailableTimes] = useState([]);
  const [timesLoading, setTimesLoading] = useState(false);

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // لما يختار تاريخ نجيب الأوقات من الباك إند
    if (name === "date" && value) {
      console.log("dfd",value);
      setTimesLoading(true);
      try {
        const res = await axios.post(`http://127.0.0.1:8000/api/bookingsTimesByDate?date=${value}`);
         if(res.data.available_times){
          setAvailableTimes(res.data.available_times)
          }
          else{setAvailableTimes([]);}
         
      } catch (err) {
        console.error(err);
        setAvailableTimes([]);
        if(err.response?.data?.error){
          setResponse(err.response.data.error)
        }
      } finally {
        setTimesLoading(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:8000/api/bookings", form);
      setResponse("تم اضافة الحجز بنجاح!");
      setForm(initialForm);
      setAvailableTimes([]);
    } catch (err) {
      setResponse("فشل الحجز");
    } finally {
      setLoading(false);
    }
  };
    
  return (
    <div className="book-contaner">
      <h2>Booking Your appointment</h2>
      <form onSubmit={handleSubmit} className="form-style">
        <input
          name="name"
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          type="tel"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <select
          name="services"
          value={form.services}
          onChange={handleChange}
          required
        >
          <option value="">Choose Service</option>
          <option value="Hair Style">Hair Style</option>
          <option value="Make Up">Make Up</option>
          <option value="Facial Treatment">Facial Treatment</option>
          <option value="Nail Art">Nail Art</option>
        </select>
        <input
           type="date"
           name="date"
           min={new Date().toISOString().split("T")[0]}  // اليوم
           max={new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]}  // بعد 14 يوم
           value={form.date}
           onChange={handleChange}
           required
         />

        <select
          name="time"
          value={form.time}
          onChange={handleChange}
          required
          disabled={timesLoading || availableTimes.length === 0}
        >
          <option value="">Choose Time</option>
          {availableTimes.map((t, i) => (
            <option key={i} value={t}>{t}</option>
          ))}
        </select>

        {timesLoading && <p>جاري تحميل الأوقات...</p>}
        {!timesLoading && form.date && availableTimes.length === 0 && (
          <p> لا يمكن ان تحجز لفترة ما بعد اسبوعين </p>
        )}

        <textarea
          name="note"
          placeholder="Your Notes ..."
          value={form.note}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? "جاري التسجيل..." : "Booking Now"}
        </button>
      </form>
      <p>{response}</p>
    </div>
  );
}
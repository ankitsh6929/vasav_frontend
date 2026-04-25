import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "./contact.css";

export default function Contact() {
  const [params] = useSearchParams();
  const cityParam = params.get("city");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: cityParam || "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone) {
      alert("Please fill all required fields");
      return;
    }

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/contact`, form);
      alert("Message sent successfully ✅");

      setForm({
        name: "",
        email: "",
        phone: "",
        city: cityParam || "",
        message: "",
      });

    } catch (error) {
      alert("Error sending message ❌");
      console.error(error);
    }
  };

  return (
    <div className="contact-page">

      {/* HERO */}
      <div className="contact-hero">
        <h1>CONTACT US</h1>
        <p><span>Home</span> › Contact Us</p>
      </div>

      {/* MAIN */}
      <div className="contact-container">
        <div className="row">

          {/* LEFT FORM */}
          <div className="col-md-7 contact-form">
            <h2>GET IN TOUCH</h2>

            <div className="form-row">
              <input
                name="name"
                placeholder="Company / Personal Name"
                value={form.name}
                onChange={handleChange}
              />

              <input
                name="email"
                placeholder="Email Id"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <input
                name="phone"
                placeholder="Contact Number"
                value={form.phone}
                onChange={handleChange}
              />

              <input
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
              />
            </div>

            <textarea
              name="message"
              placeholder="Write message"
              value={form.message}
              onChange={handleChange}
            />

            <button onClick={handleSubmit}>
              Send Message
            </button>
          </div>

          {/* RIGHT INFO */}
          <div className="col-md-5 contact-info">

            <h2>CONTACT INFORMATION</h2>

            <div className="info-box">
              <h5>Contact Number:</h5>
              <p>📞 +91 70023 97123</p>
            </div>

            <div className="info-box">
              <h5>Mail Address:</h5>
              <p>📧 vasavcargomovers@gmail.com</p>
              <p>📧 meenu2015s@gmail.com</p>
            </div>

            <div className="info-box">
              <h5>Office Location:</h5>
              <p>
                📍 Golapi Market NH - 37 Lalmati  
                Beltola, Guwahati - 781029  
                Assam, India
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
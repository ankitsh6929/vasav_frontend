import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { sendBooking } from "../services/api";
import { useLocation } from "react-router-dom";

export default function Booking() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const city = params.get("city"); // 👈 from navbar

  const [form, setForm] = useState({
    pickup: "",
    drop: city || "",
    truckType: "",
    name: "",
    phone: "",
  });

  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (city) {
      setForm((prev) => ({ ...prev, drop: city }));
    }
  }, [city]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await sendBooking(form);

    setSuccess(true);

    setForm({
      pickup: "",
      drop: city || "",
      truckType: "",
      name: "",
      phone: "",
    });

    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="flex justify-center mt-16">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-xl">
          <h1 className="text-3xl font-bold mb-6 text-center">
            Hire Truck to {city || "City"}
          </h1>

          {success && (
            <div className="bg-green-500 text-white p-3 mb-4 rounded text-center">
              Your enquiry has been successfully registered!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              placeholder="Pickup Location"
              value={form.pickup}
              onChange={(e) =>
                setForm({ ...form, pickup: e.target.value })
              }
              className="w-full p-3 border rounded"
              required
            />

            <input
              placeholder="Drop Location"
              value={form.drop}
              readOnly
              className="w-full p-3 border rounded bg-gray-200"
            />

            <input
              placeholder="Truck Type"
              value={form.truckType}
              onChange={(e) =>
                setForm({ ...form, truckType: e.target.value })
              }
              className="w-full p-3 border rounded"
              required
            />

            <input
              placeholder="Your Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full p-3 border rounded"
              required
            />

            <input
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
              className="w-full p-3 border rounded"
              required
            />

            <button className="w-full bg-red-600 text-white py-3 rounded">
              Get Quote →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
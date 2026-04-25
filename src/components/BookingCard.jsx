import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function BookingCard() {
  const navigate = useNavigate();

  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");

  const handleSubmit = () => {
    navigate(`/book?city=${drop}`);
  };

  return (
    <div className="booking-card">
      <h5>📍 Pan India Truck Booking</h5>

      <input
        className="form-control mt-3"
        placeholder="Select Pickup City"
        value={pickup}
        onChange={(e) => setPickup(e.target.value)}
      />

      <input
        className="form-control mt-3"
        placeholder="Select Delivery City"
        value={drop}
        onChange={(e) => setDrop(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="btn btn-primary w-100 mt-3"
      >
        Check Truck Fare
      </button>
    </div>
  );
}
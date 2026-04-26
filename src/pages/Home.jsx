import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./home.css";

export default function Home() {
  const navigate = useNavigate();

  // 🔥 Scroll Animation
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    elements.forEach(el => observer.observe(el));
  }, []);

  return (
    <>
      {/* 🔥 HERO WITH CAROUSEL */}
      <section className="hero">
        <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">

          <div className="carousel-inner">

            <div className="carousel-item active">
              <img
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7"
                className="d-block w-100 hero-img"
                alt="truck1"
              />
            </div>

            <div className="carousel-item">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
                className="d-block w-100 hero-img"
                alt="truck2"
              />
            </div>

            <div className="carousel-item">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
                className="d-block w-100 hero-img"
                alt="truck3"
              />
            </div>

          </div>

          {/* Controls */}
          <button className="carousel-control-prev" data-bs-target="#heroCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button className="carousel-control-next" data-bs-target="#heroCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>

        {/* Overlay Content */}
        <div className="hero-overlay">
          <div className="hero-text">
            <h1>Book Trucks Across India 🚚</h1>
            <p>Fast • Reliable • Affordable Logistics</p>
          </div>

          <div className="booking-box">
            <h5>🚛 Book Truck</h5>
            <input placeholder="Pickup Location" />
            <input placeholder="Drop Location" />
            <input placeholder="Mobile Number" />
            <button onClick={() => navigate("/contact")}>
              Check Fare
            </button>
          </div>
        </div>
      </section>

      {/* 🔥 SERVICES */}
      <section className="services container text-center my-5 fade-in">
        <h2>Our Services</h2>
        <div className="row mt-4">

          <div className="col-md-4">
            <div className="card p-4">
              <h5>🚛 Truck Booking</h5>
              <p>Instant truck booking across India</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-4">
              <h5>📦 Logistics</h5>
              <p>Safe & reliable logistics solutions</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-4">
              <h5>⚡ Express Delivery</h5>
              <p>Fast & on-time delivery services</p>
            </div>
          </div>

        </div>
      </section>

      {/* 🔥 STATS */}
      <section className="stats fade-in">
        <div>
          <h2>25+</h2>
          <p>Years Experience</p>
        </div>
        <div>
          <h2>90+</h2>
          <p>Cities Covered</p>
        </div>
        <div>
          <h2>17K+</h2>
          <p>Happy Clients</p>
        </div>
        <div>
          <h2>50+</h2>
          <p>Trucks Available</p>
        </div>
      </section>

      {/* 🔥 WHY CHOOSE US */}
      <section className="why fade-in">
        <h2>Why Choose Vasav Cargo Movers?</h2>

        <div className="why-grid">
          <div>✔ Affordable Pricing</div>
          <div>✔ 24/7 Support</div>
          <div>✔ Trusted Drivers</div>
          <div>✔ Pan India Service</div>
        </div>
      </section>

      {/* 🔥 CTA */}
      <section className="cta fade-in">
        <h2>Need Transport Service?</h2>
        <button onClick={() => navigate("/contact")}>
          Contact Now
        </button>
      </section>

      {/* 🔥 TIPS SECTION */}
      <section className="tips fade-in">
        <div className="tips-text">
          <h2>Tips To Truck Hiring</h2>

          <p>
            When you want to hire a truck, start by submitting your requirements
            and compare quotations to get the best deal.
          </p>

          <p>
            Always check company reviews and ensure vehicles are well-maintained
            for safe transport.
          </p>

          <p>
            Plan your booking smartly and confirm pricing to avoid hidden costs.
          </p>

          <button onClick={() => navigate("/contact")}>
            Contact Now
          </button>
        </div>

        <div className="tips-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1995/1995502.png"
            alt="truck"
          />
        </div>
      </section>

      <a
  href="https://wa.me/917002397123"
  target="_blank"
  rel="noopener noreferrer"
  className="whatsapp"
>
  <i className="fa-brands fa-whatsapp"></i>
</a>
    </>
  );
}
import "./about.css";

export default function About() {
  return (
    <div className="about-page">

      {/* HERO HEADER */}
      <div className="about-hero">
        <h1>ABOUT US</h1>
        <p><span>Home</span> › About Us</p>
      </div>

      {/* MAIN SECTION */}
      <div className="about-container">

        <div className="about-top">
          <span className="tag">FEATURES</span>
          <h2>WHAT WE OFFER</h2>

          <p className="about-subtext">
            Looking for a trustworthy and specialized transport company? 
            <span> Get in touch</span> with us today!
          </p>
        </div>

        {/* CARDS */}
        <div className="about-cards">

          <div className="about-card commitment">
            <div className="icon">🤝</div>
            <h4>OUR COMMITMENT</h4>
            <p>
              We are a dedicated group of professionals, committed to delivering value for you.
              We don’t make false promises — only real results.
            </p>
          </div>

          <div className="about-card vision">
            <div className="icon">🎯</div>
            <h4>OUR VISION</h4>
            <p>
              To stay ahead in the transport and logistics industry by delivering
              innovative and reliable services across India.
            </p>
          </div>

          <div className="about-card mission">
            <div className="icon">💡</div>
            <h4>OUR MISSION</h4>
            <p>
              Deliver fast, safe, and affordable logistics solutions with complete
              customer satisfaction and transparency.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
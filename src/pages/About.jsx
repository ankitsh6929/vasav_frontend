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

        {/* COMPANY OVERVIEW */}
        <div className="company-profile">

          <div className="profile-box">
            <h3>COMPANY OVERVIEW</h3>

            <p>
              Vasav Cargo Movers is a professionally managed transport and logistics
              company based in Guwahati, Assam. We are committed to delivering safe,
              reliable, and cost-effective transportation solutions across India.
            </p>

            <p>
              With operational expertise and a strong service network, we ensure
              smooth and timely movement of goods for our valued clients.
            </p>
          </div>

          {/* SERVICES */}
          <div className="profile-services">

            <div className="service-card">
              <h4>OUR SERVICES</h4>

              <ul>
                <li>✔ Full Truck Load (FTL) Services</li>
                <li>✔ Part Load & Consolidated Cargo</li>
                <li>✔ Door-to-Door Transportation</li>
                <li>✔ Industrial & Commercial Goods Movement</li>
                <li>✔ Warehouse & Temporary Storage Support</li>
                <li>✔ All India Transport Services</li>
              </ul>
            </div>

            <div className="service-card">
              <h4>WHY CHOOSE US</h4>

              <ul>
                <li>➤ On-Time Delivery Commitment</li>
                <li>➤ Safe & Secure Handling</li>
                <li>➤ Competitive Freight Rates</li>
                <li>➤ Experienced Drivers & Staff</li>
                <li>➤ Fast Response & Customer Support</li>
              </ul>
            </div>

          </div>

          {/* CLIENTS */}
          <div className="clients-section">

            <h3>OUR VALUED CLIENTS</h3>

            <div className="clients-grid">
              <div>CG Foods</div>
              <div>Agrovise Impex</div>
              <div>Tripoot India Pvt Ltd</div>
              <div>Fena Private Limited</div>
              <div>Indian Oil Corporation Ltd</div>
              <div>National Seeds Corporation</div>
              <div>Eastman Auto & Power Ltd</div>
              <div>Rajshree Energy</div>
            </div>

          </div>

          {/* CONTACT */}
          <div className="about-contact">

            <h3>CONTACT DETAILS</h3>

            <p>
              📍 N.H.-37, Lalmati, Beltola, Guwahati, Assam – 781029
            </p>

            <p>
              📞 +91-7002397123 / 9468449623
            </p>

            <p>
              ✉ vasavcargomovers@gmail.com
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}
import doctorImage from "./assets/doctor-rajiv-kumar.jpeg";

export default function App() {
  const services = [
    "Liposuction",
    "Breast Augmentation / Mammoplasty",
    "Breast Reduction",
    "Abdominoplasty",
    "Rhinoplasty",
    "Chin Augmentation / Mentoplasty",
    "Burns Treatment",
    "Oral & Maxillofacial Surgery",
    "Microvascular Surgery",
    "Scar Treatment",
    "Hand Reconstruction",
    "Trauma Reconstruction"
  ];

  return (
    <div>
      <header className="header">
        <div>
          <h1>Dr. Rajiv Kumar</h1>
          <p>Consultant Plastic & Reconstructive Surgeon</p>
        </div>
        <a className="btn" href="#contact">Book Appointment</a>
      </header>

      <section className="hero">
        <div className="heroText">
          <span className="badge">10+ Years Experience</span>
          <h2>Plastic Reconstruction Surgery and Cosmetic/Plastic Surgery Clinic</h2>
          <p>
            Dr. Rajiv Kumar is a consultant plastic and reconstructive surgeon
            experienced in hand reconstruction, trauma repair, wound closure,
            burns treatment, scar treatment, and cosmetic/plastic surgery.
          </p>

          <div className="quickInfo">
            <span>⭐ Trusted Surgical Care</span>
            <span>📍 Kolkata, West Bengal</span>
          </div>
        </div>

        <div className="doctorImageCard">
          <img src={doctorImage} alt="Dr. Rajiv Kumar - Plastic and Reconstructive Surgeon" />
          <div className="imageCaption">
            <strong>Dr. Rajiv Kumar</strong>
            <span>Plastic & Reconstructive Surgeon</span>
          </div>
        </div>
      </section>

      <section className="profileSection">
        <div className="profileCard">
          <h3>Doctor Profile</h3>
          <p><b>Name:</b> Dr. Rajiv Kumar</p>
          <p><b>Speciality:</b> Plastic & Reconstructive Surgery</p>
          <p><b>Education:</b> MBBS, MS</p>
          <p><b>Experience:</b> 10+ years</p>
          <p><b>Hospital Attached:</b></p>
          <ul>
            <li>SSKM Hospital, Kolkata</li>
            <li>Burdwan Government Hospital</li>
            <li>Government Hospital, Kolkata</li>
          </ul>
        </div>
      </section>

      <section className="cards">
        <InfoCard
          icon="🏥"
          title="What He Does"
          text="Plastic and reconstructive surgery, hand injury repair, trauma reconstruction, wound closure, burns care, scar management, and cosmetic/plastic surgery consultation."
        />
        <InfoCard
          icon="🎓"
          title="Education"
          text="MBBS, MS — trained medical professional specializing in plastic and reconstructive surgical care."
        />
        <InfoCard
          icon="🏢"
          title="Experience"
          text="10+ years of clinical and surgical experience across leading government hospitals in Kolkata and Burdwan."
        />
      </section>

      <section className="section">
        <h3>Services Provided</h3>
        <div className="serviceGrid">
          {services.map((service) => (
            <div className="serviceItem" key={service}>
              <span></span>
              {service}
            </div>
          ))}
        </div>
      </section>

      <section className="section white">
        <div className="newsBox">
          <div>
            <h3>Published Case Highlight</h3>
            <p>
              Dr. Rajiv Kumar successfully reconstructed and stitched a patient’s
              injured hand. The case was appreciated and published in a Kolkata
              newspaper, highlighting his surgical skill in reconstructive care.
            </p>
          </div>
          <div className="newsIcon">📰</div>
        </div>
      </section>

      <section id="contact" className="contact">
        <h3>Contact for Consultation</h3>
        <p>Add clinic address, phone number, and appointment timing here.</p>
        <p>📞 +91-XXXXXXXXXX</p>
        <p>✉️ doctor@example.com</p>
      </section>

      <footer>
        © {new Date().getFullYear()} Dr. Rajiv Kumar. All rights reserved.
      </footer>
    </div>
  );
}

function InfoCard({ icon, title, text }) {
  return (
    <div className="infoCard">
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

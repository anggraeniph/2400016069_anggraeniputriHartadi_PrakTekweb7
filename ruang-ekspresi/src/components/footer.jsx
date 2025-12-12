export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* LEFT SECTION */}
        <div className="footer-left">
          <div className="footer-logo">
            <img src="/src/assets/ruanglogo.svg" alt="Ruang Ekspresi" />
            <span>ruang ekspresi</span>
          </div>

          <p className="footer-desc">
            Wadah kreatif dan kompetitif untuk mahasiswa yang ingin mengembangkan potensi
            melalui ideation, creation, collaboration, dan guidance.
          </p>

          <div className="footer-info">
            <p>Jl. Ringroad Selatan, Kragilan, Tamantirto, Kec. Banguntapan, Bantul, DIY 55191</p>
            <p>ruang_ekspresi@webmail.uad.ac.id</p>
            <p>(0274) 511830</p>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Program</li>
            <li>Projects</li>
            <li>Testimonials</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* PROGRAMS */}
        <div className="footer-links">
          <h4>Programs</h4>
          <ul>
            <li>Career Talks</li>
            <li>Extra Classes</li>
            <li>Project Work</li>
            <li>Mentoring</li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        © 2025 Ruang Ekspresi | All Rights Reserved
      </div>
    </footer>
  );
}

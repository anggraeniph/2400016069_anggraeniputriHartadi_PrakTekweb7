import HeroImage from "../assets/herosection.jpg";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>
          <span className="blue">RUANG EKSPRESI :</span> Wadah kreatif & Kompetitif Mahasiswa
        </h1>

        <div className="tags">
          <span className="tag yellow">Ideation</span>
          <span className="tag green">Creation</span>
          <span className="tag blue">Collaboration</span>
          <span className="tag pink">Guidance & Support</span>
        </div>
      </div>

      <div className="hero-img">
        <img src={HeroImage} alt="Hero" />
      </div>
    </section>
  );
}

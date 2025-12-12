import { useState } from "react";
import HeroImage from "../assets/herosection.jpg";

export default function ShowcaseSection() {
  // DATA SHOWCASE (KAMU BISA TAMBAH)
  const showcases = [
    {
      category: "UI/UX Design",
      title: "Creative Portfolio Platform",
      desc: "Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas.",
      image: HeroImage,
      creators: [
        { name: "Budi Santoso — Frontend Developer", img: "https://randomuser.me/api/portraits/women/68.jpg" },
        { name: "Satria Putra — Backend Developer", img: "https://randomuser.me/api/portraits/men/75.jpg" },
        { name: "Nadia Aulia — UI Designer", img: "https://randomuser.me/api/portraits/women/10.jpg" }
      ]
    },
    {
      category: "Web Development",
      title: "E-Learning Modern Platform",
      desc: "Platform pembelajaran dengan fitur gamifikasi, badge, dan progress learning.",
      image: "https://images.unsplash.com/photo-1524777312-3b8e06df1a86",
      creators: [
        { name: "Andi Wijaya — Frontend Developer", img: "https://randomuser.me/api/portraits/men/40.jpg" },
        { name: "Rina Utami — UI/UX Designer", img: "https://randomuser.me/api/portraits/women/50.jpg" }
      ]
    },
    {
      category: "Mobile Apps",
      title: "Campus Event Finder",
      desc: "Aplikasi untuk menemukan event kampus, seminar, workshop, dan kompetisi.",
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70",
      creators: [
        { name: "Dewi Lestari — Android Dev", img: "https://randomuser.me/api/portraits/women/33.jpg" },
        { name: "Kevin Adrian — iOS Dev", img: "https://randomuser.me/api/portraits/men/55.jpg" }
      ]
    }
  ];

  // STATE SLIDER
  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((old) => (old === 0 ? showcases.length - 1 : old - 1));
  };
  const next = () => {
    setIndex((old) => (old === showcases.length - 1 ? 0 : old + 1));
  };

  const item = showcases[index];

  return (
    <section className="showcase">
      <h2 className="showcase-title">
        Showcase <span className="blue">Student Projects</span>
      </h2>

      <p className="subtitle">
        Karya–karya inovatif yang telah dihasilkan oleh mahasiswa dalam program Ruang Ekspresi
      </p>

      <div className="showcase-container">

        {/* LEFT ARROW */}
        <button className="arrow-btn left" onClick={prev}>
          <span>←</span>
        </button>

        {/* CONTENT */}
        <div className="showcase-box">

          {/* LEFT SIDE */}
          <div className="showcase-left">
            <span className="badge">{item.category}</span>

            <h3>{item.title}</h3>
            <p>{item.desc}</p>

            <h4>Tim Pembuat :</h4>
            <ul>
              {item.creators.map((creator, i) => (
                <li key={i}>
                  <img src={creator.img} />
                  {creator.name}
                </li>
              ))}
            </ul>

            <button className="demo-btn">Live Demo</button>
          </div>

          {/* IMAGE */}
          <div className="showcase-right">
            <img src={item.image} alt="Project" />
          </div>
        </div>

        {/* RIGHT ARROW */}
        <button className="arrow-btn right" onClick={next}>
          <span>→</span>
        </button>

      </div>
    </section>
  );
}

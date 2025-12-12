export default function Testimonials() {
  return (
    <section className="testimonials">
      <h2 className="testi-title">
        Kata <span className="blue">Mereka</span>
      </h2>
      <p className="testi-subtitle">
        Dengarkan pengalaman dari mahasiswa yang telah bergabung dengan Ruang Ekspresi
      </p>

      <div className="testi-grid">
        {/* CARD 1 */}
        <div className="testi-card">
          <div className="testi-head">
            <img src="https://randomuser.me/api/portraits/women/68.jpg" />
            <div>
              <h3>Budi Santoso</h3>
              <span className="testi-role">Mahasiswa Sistem Informasi</span>
            </div>
          </div>

          <p className="testi-text">
            Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="testi-card">
          <div className="testi-head">
            <img src="https://randomuser.me/api/portraits/men/75.jpg" />
            <div>
              <h3>Budi Santoso</h3>
              <span className="testi-role">Mahasiswa Sistem Informasi</span>
            </div>
          </div>

          <p className="testi-text">
            Programnya keren! Mentor sangat membantu dan suasananya seru.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="testi-card">
          <div className="testi-head">
            <img src="https://randomuser.me/api/portraits/women/10.jpg" />
            <div>
              <h3>Budi Santoso</h3>
              <span className="testi-role">Mahasiswa Sistem Informasi</span>
            </div>
          </div>

          <p className="testi-text">
            Banyak pengalaman baru dan relasi luas. Recommended banget!
          </p>
        </div>
      </div>
    </section>
  );
}

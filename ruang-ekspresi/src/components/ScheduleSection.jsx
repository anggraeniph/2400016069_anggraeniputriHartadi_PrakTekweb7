import { FaClock, FaChalkboardTeacher, FaBook, FaCode, FaUserFriends } from "react-icons/fa";

export default function ScheduleSection() {
  return (
    <section className="schedule-section">

      {/* TITLE */}
      <h2 className="schedule-title">
        Jadwal & <span className="blue">Program Kegiatan</span>
      </h2>
      <p className="schedule-sub">
        Program terstruktur yang dirancang untuk mengoptimalkan pembelajaran dan
        pengembangan skill Setiap Sabtu
      </p>

      {/* DAY BOX */}
      <div className="day-box">
        <div className="day-header">
          <FaClock className="day-icon" />
          <span>Setiap Sabtu</span>
        </div>

        <div className="session-wrapper">

          {/* SESSION PAGI */}
          <div className="session-card">
            <h4>Sesi Pagi</h4>
            <p className="time">09.00 – 12.00 WIB</p>
            <p className="desc">Workshop, Career Talks, dan Extra Classes intensif</p>
          </div>

          {/* SESSION SORE */}
          <div className="session-card">
            <h4>Sesi Sore</h4>
            <p className="time">16.00 – 19.00 WIB</p>
            <p className="desc">Project Work, Mentoring, dan Collaboration Session</p>
          </div>

        </div>
      </div>

      {/* PROGRAM 4 PILAR */}
      <div className="pilar-wrapper">

        <div className="pilar-card yellow">
          <FaChalkboardTeacher className="pilar-icon" />
          <h4>Career Talks</h4>
          <p>Sesi sharing dari praktisi industri dan alumni sukses</p>
        </div>

        <div className="pilar-card green">
          <FaBook className="pilar-icon" />
          <h4>Extra Classes</h4>
          <p>Kelas tambahan skill development dan workshop teknis</p>
        </div>

        <div className="pilar-card blue2">
          <FaCode className="pilar-icon" />
          <h4>Project Work</h4>
          <p>Mengerjakan project nyata dengan bimbingan mentor</p>
        </div>

        <div className="pilar-card pink">
          <FaUserFriends className="pilar-icon" />
          <h4>Mentoring</h4>
          <p>Sesi konsultasi personal dengan mentor berpengalaman</p>
        </div>

      </div>
    </section>
  );
}

import React from "react";
import { Lightbulb, PenTool, Users, GraduationCap } from "lucide-react";

export default function PillarSection() {
  return (
    <section className="pillar-container">
      <h2 className="pillar-title">
        Empat Pilar <span className="highlight">Ruang Ekspresi</span>
      </h2>

      <p className="pillar-subtitle">
        komprehensif yang dirancang untuk mengembangkan potensi kreatif mahasiswa melalui pendekatan holistik
      </p>

      <div className="pillar-grid">
        {/* Ideation */}
        <div className="pillar-card yellow">
          <Lightbulb size={38} />
          <h3>Ideation</h3>
          <p>
            Mengembangkan ide-ide kreatif dan inovatif melalui brainstorming dan
            workshop ideation yang terarah.
          </p>
        </div>

        {/* Creation */}
        <div className="pillar-card green">
          <PenTool size={38} />
          <h3>Creation</h3>
          <p>
            Mewujudkan ide menjadi karya nyata dengan dukungan tools dan teknologi
            terkini.
          </p>
        </div>

        {/* Collaboration */}
        <div className="pillar-card blue">
          <Users size={38} />
          <h3>Collaboration</h3>
          <p>
            Bekerja sama dalam tim multidisiplin untuk menciptakan solusi yang
            komprehensif.
          </p>
        </div>

        {/* Guidance & Support */}
        <div className="pillar-card pink">
          <GraduationCap size={38} />
          <h3>Guidance & Support</h3>
          <p>
            Mendapat bimbingan dari mentor berpengalaman dan akses ke berbagai
            resources pembelajaran.
          </p>
        </div>
      </div>
    </section>
  );
}

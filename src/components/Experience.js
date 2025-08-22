import React from "react";
import "./Experience.css";

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          <div className="timeline-line"></div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>Petaverse</h3>
              <span className="role">Co-founder</span>
              <span className="duration">2025 - Present</span>
              <p>
                Built India's leading multi-feature pet care app for Institute Funded Startup.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>Soft Skills Club, NIT Jamshedpur</h3>
              <span className="role">Joint Secretary</span>
              <span className="duration">2024 - Present</span>
              <p>
                Organized workshops and coordinated large-scale tech events for professional development.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>Tata Steel Internship</h3>
              <span className="role">Industrial Trainee</span>
              <span className="duration">Summer 2025</span>
              <p>
                Analyzed refractory wear; safety process optimization in BOF steelmaking.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;

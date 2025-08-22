import React from "react";
import "./Education.css";

function Education() {
  return (
    <section id="education" className="education-section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="timeline">
          <div className="timeline-line"></div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>National Institute of Technology, Jamshedpur</h3>
              <span className="role">B.Tech - Mechanical Engineering</span>
              <span className="duration">2023 - Present</span>
              <p>Materials, Manufacturing Processes, Process Optimization & More</p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>Industrial Training – Tata Steel</h3>
              <span className="role">Industrial Trainee</span>
              <span className="duration">2025</span>
              <p>BOF Steelmaking, Refractory Analysis, Hands-on Manufacturing</p>
            </div>
          </div>

          {/* Add more education timeline items here */}
        </div>
      </div>
    </section>
  );
}

export default Education;

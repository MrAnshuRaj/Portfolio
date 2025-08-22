import React from "react";

function Achievements() {
  return (
    <section id="achievements">
      <div className="container">
        <h2 className="section-title">Achievements</h2>
        <div className="achievements-grid">
          <div className="achievement-card">
            <div className="achievement-icon">🏆</div>
            <h4>Petaverse - Institute Funded Startup</h4>
            <p>Secured institute funding for innovative pet care platform.</p>
          </div>
          <div className="achievement-card">
            <div className="achievement-icon">🎖️</div>
            <h4>GDG Solutions Challenge 2025</h4>
            <p>Developed "SustainCity" community engagement app for Solution Challenge.</p>
          </div>
          <div className="achievement-card">
            <div className="achievement-icon">🥇</div>
            <h4>Industrial Training at Tata Steel</h4>
            <p>Hands-on training in BOF steelmaking and refractory wear analysis.</p>
          </div>
          {/* Add more achievement cards as needed */}
        </div>
      </div>
    </section>
  );
}

export default Achievements;

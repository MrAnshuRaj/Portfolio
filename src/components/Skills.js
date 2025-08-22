import React from "react";

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">

          <div className="skill-category">
            <h4>Programming Languages</h4>
            <div className="skill-tags">
              <span className="skill-tag">Java</span>
              <span className="skill-tag">Python</span>
              <span className="skill-tag">C++</span>
              <span className="skill-tag">C#</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">XML</span>
              <span className="skill-tag">C</span>
            </div>
          </div>

          <div className="skill-category">
            <h4>Mobile & Game Development</h4>
            <div className="skill-tags">
              <span className="skill-tag">Android Development</span>
              <span className="skill-tag">Unity Game Engine</span>
              <span className="skill-tag">Firebase SDK</span>
              <span className="skill-tag">Volley</span>
              <span className="skill-tag">Picasso</span>
              <span className="skill-tag">ExoPlayer</span>
            </div>
          </div>

          <div className="skill-category">
            <h4>Web & API Technologies</h4>
            <div className="skill-tags">
              <span className="skill-tag">REST APIs</span>
              <span className="skill-tag">OpenStreetMaps API</span>
              <span className="skill-tag">ImageBB API</span>
              <span className="skill-tag">Google TTS</span>
              <span className="skill-tag">Google One Tap Sign In</span>
            </div>
          </div>

          <div className="skill-category">
            <h4>Database & Cloud Services</h4>
            <div className="skill-tags">
              <span className="skill-tag">Firebase</span>
              <span className="skill-tag">Firestore</span>
              <span className="skill-tag">Firebase Authentication</span>
              <span className="skill-tag">Firebase Realtime Database</span>
              <span className="skill-tag">Cloud Messaging</span>
            </div>
          </div>

          <div className="skill-category">
            <h4>Development Tools</h4>
            <div className="skill-tags">
              <span className="skill-tag">Android Studio</span>
              <span className="skill-tag">VS Code</span>
              <span className="skill-tag">Visual Studio</span>
              <span className="skill-tag">IntelliJ IDEA</span>
              <span className="skill-tag">Unity</span>
              <span className="skill-tag">Git/GitHub</span>
            </div>
          </div>

          <div className="skill-category">
            <h4>Engineering & Analysis</h4>
            <div className="skill-tags">
              <span className="skill-tag">AutoCAD</span>
              <span className="skill-tag">MS Excel</span>
              <span className="skill-tag">Process Optimization</span>
              <span className="skill-tag">Material Analysis</span>
              <span className="skill-tag">UI/UX Design</span>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

export default Skills;

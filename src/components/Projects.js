import React from "react";

function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {/* TrackMyGuard */}
          <div className="project-card">
            <div className="project-header">
              <h4>TrackMyGuard</h4>
              <p>Real-time Security Tracking Platform</p>
            </div>
            <div className="project-content">
              <ul className="project-features">
                <li>Real-time Security Guard Tracking using Geofencing & OpenStreetMaps API</li>
                <li>Alerts for unauthorized movement and location monitoring</li>
                <li>Admin Panel for Guard Management (Add, Edit, Delete guards)</li>
                <li>Firebase Authentication & Firestore Database integration</li>
                <li>Comprehensive incident reporting and attendance monitoring</li>
              </ul>
              <div className="project-tech">
                <strong>Tech Stack:</strong> <span>Java, XML, Firebase, OpenStreetMaps API</span>
              </div>
            </div>
          </div>
          {/* Petaverse */}
          <div className="project-card">
            <div className="project-header">
              <h4>Petaverse</h4>
              <p>All-in-One Pet Care Platform (Institute Funded Startup)</p>
            </div>
            <div className="project-content">
              <ul className="project-features">
                <li>Comprehensive pet care services: breeding, training, grooming, selling, adoption</li>
                <li>Pet profile management and health tracking system</li>
                <li>Location-based pet shelter search with real-time data</li>
                <li>Marketplace for pet accessories and community engagement</li>
                <li>YouTube integration for training videos and educational content</li>
              </ul>
              <div className="project-tech">
                <strong>Tech Stack:</strong> <span>Java, XML, Firebase, Volley, Picasso</span>
              </div>
            </div>
          </div>
          {/* SustainCity */}
          <div className="project-card">
            <div className="project-header">
              <h4>SustainCity</h4>
              <p>Community Engagement App (GDG Solutions Challenge 2025)</p>
            </div>
            <div className="project-content">
              <ul className="project-features">
                <li>Community-driven app for complaint reporting and food donation</li>
                <li>Volunteer events management and bike rental system</li>
                <li>Role-based dashboards for citizens, NGOs</li>
              </ul>
              <div className="project-tech">
                <strong>Tech Stack:</strong> <span>Java, Firebase, OpenStreetMaps, REST APIs</span>
              </div>
            </div>
          </div>
          {/* Add more projects here as needed */}
        </div>
      </div>
    </section>
  );
}

export default Projects;

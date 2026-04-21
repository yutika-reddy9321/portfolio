import React from "react";

function Projects() {
  return (
    <div className="container">
      <h1>My Projects</h1>

      <div className="card">
        <h3>Fake News Detection (NLP)</h3>
        <p>
          Built a machine learning pipeline using NLP to classify news articles as real or fake.
          Used TF-IDF and text preprocessing to achieve high detection accuracy.
        </p>
        <p><b>Duration:</b> Aug 2025 - Dec 2025</p>
        <p><b>Organization:</b> Mahindra University</p>
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          GitHub Link
        </a>
      </div>

      <div className="card">
        <h3>Library Management System (OOPS)</h3>
        <p>
          Developed a Java (AWT/Swing) desktop application to automate book issuance,
          returns, and inventory management using OOP principles and ArrayLists.
        </p>
        <p><b>Duration:</b> Aug 2025 - Dec 2025</p>
        <p><b>Organization:</b> Mahindra University</p>
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          GitHub Link
        </a>
      </div>

    </div>
  );
}

export default Projects;
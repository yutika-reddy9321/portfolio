import React from "react";

function Home() {
  return (
    <div className="container">

      {/* Profile Image */}
      <img 
        src="/profile.jpeg" 
        alt="Profile" 
        className="profile-img"
      />

      <h1>B. Yutika Reddy</h1>

      <h2>About Me</h2>
      <p>
        I am a 3rd year Engineering student interested in AI roles. 
        I enjoy building intelligent systems and exploring real-world applications.
      </p>

      <h2>Research Interests</h2>
      <p>Artificial Intelligence, Web Development</p>

      <h2>Personal Details</h2>
      <ul>
        <li>Phone: 7019361515</li>
        <li>Email: reddyyutika85@gmail.com</li>
        <li>College Email: se23uari016@mahindrauniversity.edu.in</li>
      </ul>

      <h2>Skills</h2>
      <p>Python, C, Java, React</p>

    </div>
  );
}

export default Home;
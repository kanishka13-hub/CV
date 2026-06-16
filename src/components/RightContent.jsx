function RightContent() {
  return (
    <div className="right">

      <div className="name">K. Kanishka</div>

      {/* DOB added below name */}
      <div className="dob">DOB: 10-01-2003</div>

      <div className="title">Full Stack Developer</div>

      {/* SUMMARY */}
      <div className="box">
        <h3>Summary</h3>
        <p>
          I am a passionate Full Stack Developer skilled in building responsive and scalable web applications using
          React, Node.js, Express, and MongoDB. I enjoy creating clean UI designs and efficient backend systems.
        </p>
      </div>

      {/* PROJECTS */}
      <div className="box">
        <h3>Projects</h3>
        <p>
          ✔ Portfolio Website (Responsive Design)<br />
          ✔ Weather App (API Integration)<br />
          ✔ Task Manager App (CRUD + LocalStorage)
        </p>
      </div>

      {/* EXPERIENCE */}
      <div className="box">
        <h3>Experience</h3>
        <p>
          <b>Frontend Developer Intern</b><br />
          Built reusable React components and improved UI responsiveness.<br />
          Worked on real-world frontend tasks and API integration.
        </p>
      </div>

      {/* ACHIEVEMENTS */}
      <div className="box">
        <h3>Achievements</h3>
        <p>
          ✔ Built 5+ Full Stack Projects<br />
          ✔ Completed React Certification<br />
          ✔ Practiced 100+ DSA Problems<br />
          ✔ Developed Resume Builder App
        </p>
      </div>
      {/* CERTIFICATES */}
<div className="box">
  <h3>Certificates</h3>
  <p>
    ✔ Frontend Development (React Basics)<br />
    ✔ Web Development Bootcamp<br />
    ✔ JavaScript Essentials Certificate<br />
    ✔ Responsive UI Design Certificate
  </p>
</div>

      {/* CONTACT */}
      <div className="box">
        <h3>Contact</h3>
        <p>
          Email: kanishka@example.com<br />
          Phone: +91-9876543210<br />
          GitHub: https://github.com/kanishka13-hub<br />
          LinkedIn: https://linkedin.com/in/kanishka
        </p>
      </div>

    </div>
  );
}

export default RightContent;
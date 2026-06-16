import profile from "../assets/profile.jpg";

function LeftSidebar() {
  return (
    <div className="left">

      {/* PHOTO ON TOP */}
      <img
        src="https://cdn-icons-png.magnific.com/256/6997/6997662.png?semt=ais_white_label"
        className="profile-img"
        alt="Profile"
      />

      <h2>K. Kanishka</h2>
      <p>Full Stack Developer</p>

      {/* STRENGTHS */}
      <div className="section">
        <h3>Strengths</h3>
        <p>
          Problem Solving<br />
          Team Work<br />
          Communication<br />
          Quick Learner<br />
          Time Management
        </p>
      </div>

      {/* SKILLS */}
      <div className="section">
        <h3>Skills</h3>
        <p>
          HTML<br />
          CSS<br />
          JavaScript<br />
          React<br />
          Node.js<br />
          MongoDB
        </p>
      </div>

      {/* LANGUAGES */}
      <div className="section">
        <h3>Languages</h3>
        <p>
          English<br />
          Telugu<br />
          Hindi
        </p>
      </div>

      {/* EDUCATION */}
      <div className="section">
        <h3>Education</h3>
        <p>
          <b>B.Tech CSE</b><br />
          Tirumala College<br />
          2022 - 2026
        </p>

        <br />

        <p>
          <b>Intermediate (12th)</b><br />
          Tirumala College<br />
          2020 - 2022<br />
          Percentage: 92%
        </p>

        <br />

        <p>
          <b>SSC (10th)</b><br />
          Tirumala High School<br />
          2020<br />
          Percentage: 95%
        </p>
      </div>

    </div>
  );
}

export default LeftSidebar;
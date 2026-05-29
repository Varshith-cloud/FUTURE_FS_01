import "./About.css";

function About() {
  return (
    <section className="about">

      <div className="about-container">

        <div className="about-left">

          <h1>About Me</h1>

          <p>
            I am a passionate Computer Science student and Full Stack Developer
            who enjoys building modern and user-friendly web applications.

            Beyond coding, I am deeply interested in content creation,
            creative thinking, and solving real-world problems with innovative ideas.
            I always try to approach challenges from a unique perspective
            and explore how technology can create a positive impact on society.
          </p>

          <p>
            Currently, I am improving my skills in full stack development,
            working on real-time projects, and continuously learning new technologies
            to grow as a software developer and problem solver.
          </p>

        </div>

        <div className="about-right">

          <div className="info-card">

            <h2>Let’s Connect</h2>

            <p className="connect-text">
              Feel free to reach out for collaborations,
              internships, or tech discussions.
            </p>

            <div className="contact-info">

              <h4><u>Email</u></h4>

              <a href="mailto:maddivarshith04@gmail.com">
                maddivarshith04@gmail.com
              </a>

              <h4><u>LinkedIn</u></h4>

              <a
                href="https://www.linkedin.com/in/varshith-sai-maddi-109a75321"
                target="_blank"
                rel="noreferrer"
              >
                View LinkedIn
              </a>

              <h4><u>GitHub</u></h4>

              <a
                href="https://github.com/Varshith-cloud"
                target="_blank"
                rel="noreferrer"
              >
                View GitHub
              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
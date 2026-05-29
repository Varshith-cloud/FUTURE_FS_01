import "./Hero.css";
import profile from "../assets/profile.png";
import resume from "../assets/resume.pdf";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <div className="hero-left">
          
          <h1>MADDI VARSHITH SAI</h1>

          <h3>
            Full Stack Developer | Tech Enthusiast
          </h3>

          <p>
            Passionate about building responsive,
            modern, and user-friendly websites while
            exploring emerging technologies.Sharing knowledge through content creation, and approaching challenges with unique perspectives.
          </p>

          <div className="hero-buttons">
            <button>Projects</button>

            <a href={resume} download="Varshith_Resume.pdf">
  <button className="resume-btn">
    Resume
  </button>
</a>
          </div>

        </div>

        <div className="hero-right">

          <div className="image-circle">
            <img src={profile} alt="profile" />
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
import "./Education.css";

function Education() {
  return (
    <section className="education">

      <h1 className="education-title">
        Education
      </h1>

      <div className="education-container">

        {/* B.Tech */}

        <div className="education-card">

          <h2>
            Bachelor of Technology (B.Tech)
          </h2>

          <h3>
            Computer Science Engineering
          </h3>

          <p>
            Siddhartha Academy of Higher Education
          </p>

          <span>2024 - 2028</span>

        </div>

        {/* Intermediate */}

        <div className="education-card">

          <h2>
            Intermediate Education
          </h2>

          <h3>
            Sarada Educational Institutions
          </h3>

          <span>2022 - 2024</span>

        </div>

        {/* SSC */}

        <div className="education-card">

          <h2>
            SSC Education
          </h2>

          <h3>
            Bhashyam English Medium High School
          </h3>

          <span>2021 - 2022</span>

        </div>

      </div>

    </section>
  );
}

export default Education;
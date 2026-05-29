import "./Projects.css";

function Projects() {

  const projects = [

    {
      title: "CRUD Application",
      description:
        "A full stack CRUD application with user management functionalities using MERN stack technologies.",

      tech:
        "React.js • Node.js • Express.js • MongoDB",

      github:
        "https://github.com/Varshith-cloud/curd-app"
    },

    {
      title: "Civic Issue Reporting System",

      description:
        "A real-time platform that allows users to report civic issues and track complaint status efficiently.",

      tech:
        "React.js • Node.js • MongoDB • Express.js",

      github:
        "https://github.com/Varshith-cloud/civic-issue-reporting"
    },

    {
      title:
        "TextMorph – Advanced Text Summarization and Paraphrasing",

      description:
        "An AI-powered NLP platform developed during Infosys training for text summarization and paraphrasing.",

      tech:
        "Python • NLP • Hugging Face • AI",

      github:
        "https://github.com/Varshith-cloud/infosys"
    },

    
  ];

  return (
    <section className="projects">

      <h1 className="projects-title">
        Projects
      </h1>

      <div className="projects-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <span>{project.tech}</span>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;
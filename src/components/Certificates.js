import "./Certificates.css";

function Certificates() {

  const certificates = [

    {
      title: "Python Essentials 1",
      organization: "Cisco Networking Academy",
      link:
        "https://drive.google.com/file/d/1s77b5WuxDPbAK6bs4fk6Pp5AHOBpXfxo/view"
    },

    {
      title: "Python Essentials 2",
      organization: "Cisco Networking Academy",
      link:
        "https://drive.google.com/file/d/1m305k4vpxQdKWOjd3F4Iu6RJNqqMqNp9/view"
    },

    {
      title: "C Essentials 1",
      organization: "Cisco Networking Academy",
      link:
        "https://drive.google.com/file/d/17wtXhyHS-2G1TJNqrGCINj_Nf1KRmNju/view"
    },

    {
      title: "C Essentials 2",
      organization: "Cisco Networking Academy",
      link:
        "https://drive.google.com/file/d/11MVQNAVX9eWgXuiiOr-ss8ieuZSXh8zZ/view"
    },

    {
      title: "Linux Essentials",
      organization: "Cisco Networking Academy",
      link:
        "https://drive.google.com/file/d/18xCd_HEXnTkD5VSK7ZVHTeDRlggP5zcH/view"
    },

    {
      title: "Web Development",
      organization: "Corizo",
      link:
        "https://drive.google.com/file/d/1Liq7JrU5uFAxm_2en4fbdm0SgRw5aihp/view?usp=drivesdk"
    },

    {
      title: "Artificial Intelligence",
      organization: "Corizo",
      link:
        "https://drive.google.com/file/d/1H63_y9QWqFqjuPiboCdPTlWX8wI3kAws/view"
    },

    {
      title:
        "Generative AI & AI Foundation Principles",

      organization:
        "Infosys Springboard",

      link:
        "https://drive.google.com/file/d/1qtyi2j7nQ3VxACIaDMSadJb85ijxNoM1/view"
    },

    {
      title:
        "Foundations of R Software",

      organization:
        "NPTEL",

      link:
        "https://drive.google.com/file/d/1D73Hz8t_TEMYc0MjJHj9-ZH4KwKyyttw/view"
    },

    {
      title:
        "Java Full Stack Developer Internship",

      organization:
        "EduSkills",

      link:
        "https://drive.google.com/file/d/1nqW901kHozYsgc6xKPgl5ONy4PEUC5GU/view?usp=drivesdk"
    },

    {
      title: "HTML Essentials",

      organization:
        "Cisco Networking Academy",

      link:
        "https://drive.google.com/file/d/1CHOypYECKCyVDsHcBflhDDxiTcoOgUCS/view?usp=drivesdk"
    },

    {
      title: "CSS Essentials",

      organization:
        "Cisco Networking Academy",

      link:
        "https://drive.google.com/file/d/1q1WmNbNmnuMcUG34m9WmDSYewFn2jFqN/view?usp=drivesdk"
    },

    {
      title: "JavaScript Essentials",

      organization:
        "Cisco Networking Academy",

      link:
        "https://drive.google.com/file/d/1NNtFWXurJaBKTfmR2ufILCc7WVQZbWKl/view?usp=drivesdk"
    }

  ];

  return (

    <section className="certificates">

      <h1 className="certificates-title">
        Certifications
      </h1>

      <div className="certificates-container">

        {certificates.map((certificate, index) => (

          <div className="certificate-card" key={index}>

            <h2>{certificate.title}</h2>

            <p>{certificate.organization}</p>

            <a
              href={certificate.link}
              target="_blank"
              rel="noreferrer"
            >
              View Certificate
            </a>

          </div>

        ))}

      </div>

    </section>

  );
}

export default Certificates;
import "./Contact.css";

import { useState } from "react";

import axios from "axios";

function Contact() {

  const [formData, setFormData] = useState({

    name: "",
    email: "",
    phone: "",
    message: ""

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(

        "https://portfolio-backend-c466.onrender.com/api/contact",
        formData
      );

      alert(response.data.message);

      setFormData({

        name: "",
        email: "",
        phone: "",
        message: ""

      });

    } catch (error) {

      alert("Something went wrong");

    }

  };

  return (

    <section className="contact">

      <h1 className="contact-title">
        Contact Me
      </h1>

      <div className="contact-container">

        {/* LEFT SIDE */}

        <div className="contact-left">

          <h2>
            Let’s Connect 🚀
          </h2>

          <p>
            Feel free to reach out for collaborations,
            internships, projects, or tech discussions.
          </p>

          <div className="contact-details">

            <div className="detail-box">

              <h3>Email</h3>

              <span>
                maddivarshith04@gmail.com
              </span>

            </div>

            <div className="detail-box">

              <h3>Phone</h3>

              <span>
                +91 9553401596
              </span>

            </div>

            <div className="detail-box">

              <h3>LinkedIn</h3>

              <span>
                varshith-sai-maddi
              </span>

            </div>

            <div className="detail-box">

              <h3>GitHub</h3>

              <span>
                Varshith-cloud
              </span>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="contact-right">

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Enter Mobile Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Enter Your Message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>

  );
}

export default Contact;
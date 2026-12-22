import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const recipient = "your-email@gmail.com";
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <section className="contact-section section-shell" id="contact">
      <div className="section-heading">
        <span>GET IN TOUCH</span>
        <h2>Contact <strong>Me</strong></h2>
        <p>Have a project in mind or looking for a developer? Feel free to get in touch.</p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <h3>Let's Connect</h3>
          <p className="contact-description">
            I'm open to discussing projects, creative ideas and entry-level
            opportunities in Full Stack Development and AWS DevOps Engineer.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon">✉</div>
              <div><span>Email</span><a href="mailto:your-email@gmail.com">sakibshaikh0785@gmail.com</a></div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">⌖</div>
              <div><span>Location</span><h4>India</h4></div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">↗</div>
              <div><span>Availability</span><h4>Open to Opportunities</h4></div>
            </div>
          </div>

          <div className="contact-socials">
            <h4>Connect With Me</h4>
            <div className="social-links">
              <a href="https://github.com/sakibshaikh7860" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/sakib-shaikh-devops/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <h3>Send Me a Message</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input id="contact-name" name="name" type="text" placeholder="Enter your name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input id="contact-email" name="email" type="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input id="contact-subject" name="subject" type="text" placeholder="Enter subject" value={formData.subject} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea id="contact-message" name="message" rows="5" placeholder="Write your message..." value={formData.message} onChange={handleChange} required />
            </div>
            <button type="submit" className="contact-submit">Send Message ↗</button>
          </form>
          <p className="form-note">This form opens your email application. It does not send or store messages on a server.</p>
        </div>
      </div>
    </section>
  );
}

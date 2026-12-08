import { ContactRound, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact">
      <h2 className="section-title">
        <ContactRound size={20} aria-hidden="true" />
        Get in Touch
      </h2>
      <p>
        I'm always open to new opportunities, collaborations, and interesting
        projects. Feel free to reach out if you'd like to connect, discuss
        ideas, or work together.
      </p>
      <ul>
        <li>
          <Mail size={16} aria-hidden="true" />
          <strong>Email:</strong>
          <a href="mailto:your.email@example.com">your.email@example.com</a>
        </li>

        <li>
          <MapPin size={16} aria-hidden="true" />
          <strong>Location:</strong>
          Indonesia
        </li>

        <li>
          <FaGithub size={16} aria-hidden="true" />
          <strong>GitHub:</strong>
          <a href="https://github.com/yourusername" target="_blank">
            github.com/yourusername
          </a>
        </li>

        <li>
          <FaLinkedinIn size={16} aria-hidden="true" />
          <strong>LinkedIn:</strong>
          <a href="https://linkedin.com/in/yourusername" target="_blank">
            linkedin.com/in/yourusername
          </a>
        </li>
      </ul>
    </section>
  );
}

export default Contact;

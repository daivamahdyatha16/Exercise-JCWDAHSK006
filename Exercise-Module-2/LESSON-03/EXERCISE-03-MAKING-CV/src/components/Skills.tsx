import { Settings } from "lucide-react";

function Skills () {
    return (
        <section className="skills">
          <h2 className="section-title">
            <Settings size={20} aria-hidden="true" />
            Skills
          </h2>

          <h3>Technical Skills</h3>
          <ul>
            <li>Programming & Web Development</li>
            <li>Database Management</li>
            <li>System Analysis</li>
            <li>Business Process Analysis</li>
            <li>Data Analysis</li>
          </ul>

          <h3>Professional Skills</h3>
          <ul>
            <li>Problem Solving</li>
            <li>Critical Thinking</li>
            <li>Analytical Skills</li>
            <li>Communication</li>
            <li>Time Management</li>
          </ul>
        </section>
    );
}

export default Skills;
import { BriefcaseBusiness } from "lucide-react";

function Experience () {
    return(
        <section id="experience">
          <h2 className="section-title">
            <BriefcaseBusiness size={20} aria-hidden="true" />
            Work Experience
          </h2>

          <div>
            <h3>Software Developer Intern</h3>
            <h4>KodingDev</h4>
            <p>2020 – 2021</p>
            <ul>
              <li>
                Assisted in developing and maintaining web-based applications.
              </li>
              <li>Worked with HTML, CSS, JavaScript, and Git.</li>
              <li>Participated in application testing and debugging.</li>
            </ul>
          </div>

          <div>
            <h3>Junior Software Engineer</h3>
            <h4>Nusantara Beta Studio</h4>
            <p>2021 – 2023</p>
            <ul>
              <li>Developed and maintained web applications.</li>
              <li>Collaborated with developers and project teams.</li>
              <li>Assisted in database integration and system improvements.</li>
            </ul>
          </div>

          <div>
            <h3>System Analyst</h3>
            <h4>Sagara Technology</h4>
            <p>2023 – 2025</p>
            <ul>
              <li>Analyzed business requirements and operational workflows.</li>
              <li>Translated business needs into technical specifications.</li>
              <li>
                Collaborated with development teams to deliver system solutions.
              </li>
            </ul>
          </div>

          <div>
            <h3>Business Systems Analyst</h3>
            <h4>Kasankaf</h4>
            <p>2025 – Present</p>
            <ul>
              <li>Evaluated business processes and system requirements.</li>
              <li>Identified opportunities for workflow optimization.</li>
              <li>
                Bridged communication between business stakeholders and
                engineering teams.
              </li>
            </ul>
          </div>
        </section>
    );
}

export default Experience;
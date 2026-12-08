import { FolderKanban } from "lucide-react";

function Projects () {
    return(

<section id="projects">
  <h2 className="section-title">
    <FolderKanban size={20} aria-hidden="true" />
    Projects
  </h2>

  <div>
    <h3>Devfolio - Personal Portfolio Platform</h3>
    <p>
      <strong>Technologies:</strong> HTML, CSS, React JS
    </p>
    <ul>
      <li>
        Developed a responsive portfolio platform to showcase professional
        experience, technical skills, and projects.
      </li>
    </ul>
  </div>

  <div>
    <h3>FlowSync - Business Process Management System</h3>
    <p>
      <strong>Technologies:</strong> JavaScript, TypeScript, MySQL
    </p>
    <ul>
      <li>
        Analyzed business workflows and designed system requirements
        to streamline operational processes.
      </li>
    </ul>
  </div>

  <div>
    <h3>Stockwise - Inventory & Operations Dashboard</h3>
    <p>
      <strong>Technologies:</strong> HTML, CSS, JavaScript
    </p>
    <ul>
      <li>
        Designed an interactive dashboard concept for inventory
        tracking, stock monitoring, and operational reporting.
      </li>
    </ul>
  </div>
</section>



    )
}

export default Projects;
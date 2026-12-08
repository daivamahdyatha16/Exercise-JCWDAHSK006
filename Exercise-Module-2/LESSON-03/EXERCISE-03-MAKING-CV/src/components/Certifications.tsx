import { Award } from "lucide-react";

function Certifications () {
    return(
         <section id="certifications">
          <h2 className="section-title">
            <Award size={20} aria-hidden="true" />
            Certifications
          </h2>

          <ul>
            <li>Google Data Analytics Professional Certificate – Google</li>
            <li>
              Microsoft Certified: Power BI Data Analyst Associate – Microsoft
            </li>
            <li>Professional Scrum Master I (PSM I) – Scrum.org</li>
            <li>AWS Certified Cloud Practitioner – Amazon Web Services</li>
          </ul>
        </section>
    )
}

export default Certifications;
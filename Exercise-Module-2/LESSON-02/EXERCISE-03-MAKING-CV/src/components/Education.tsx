import { GraduationCap } from "lucide-react";

function Education() {
  return (
    <section id="education">
      <h2 className="section-title">
        <GraduationCap size={20} aria-hidden="true" />
        Education
      </h2>
      <div>
        <h3>Brawijaya University</h3>
        <p>Bachelor's Degree in Informatics Engineering</p>
        <p>2017 – 2021</p>
      </div>
    </section>
  );
}

export default Education;

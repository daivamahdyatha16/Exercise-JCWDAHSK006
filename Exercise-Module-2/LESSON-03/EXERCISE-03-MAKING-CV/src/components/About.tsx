import { CircleUserRound } from "lucide-react";

function About() {
  return (
    <section className="about-me">
      <h2 className="section-title">
        <CircleUserRound size={20} aria-hidden="true" />
        Get to Know Me
      </h2>
      <p>
        I'm an enthusiastic technology learner with a strong interest in web
        development and software engineering. I enjoy exploring new
        technologies, solving problems, and building responsive, user-friendly
        web applications. Currently, I'm continuously improving my skills in
        HTML, CSS, JavaScript, and TypeScript while expanding my knowledge of
        modern web development. I'm passionate about learning, growing, and
        turning ideas into functional digital experiences.
      </p>
    </section>
  );
}
export default About;

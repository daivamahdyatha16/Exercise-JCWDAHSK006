import About from "./About";
import Contact from "./Contact";
import Skills from "./Skills";
import profilePhoto from "../assets/Foto Diri.png";

function Sidebar() {
  return (
    <aside className="sidebar">
        <img src={profilePhoto}
        alt="Foto Profil"
        className="profile-photo"/>
      <About />
      <Contact />
      <Skills />
    </aside>
  );
}

export default Sidebar;

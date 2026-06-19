import { useState } from "react";
import "./Navbar.css";

import {
  FaHome,
  FaUser,
  FaCode,
  FaProjectDiagram,
  FaEnvelope,
  FaBars,
  FaTimes
} from "react-icons/fa";

import { MdWork } from "react-icons/md";
import { HiDocumentDownload } from "react-icons/hi";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  return (
    <nav className="navbar">

      <div className="nav-logo">

        <div className="logo-circle">
          ⚡
        </div>

        <h2>PK</h2>

      </div>

      <ul className={menu ? "nav-menu active" : "nav-menu"}>

        <li>
          <FaHome />
          <a href="#home">Home</a>
        </li>

        <li>
          <FaUser />
          <a href="#about">About</a>
        </li>

        <li>
          <MdWork />
          <a href="#experience">Experience</a>
        </li>

        <li>
          <FaCode />
          <a href="#skills">Skills</a>
        </li>

        <li>
          <FaProjectDiagram />
          <a href="#projects">Projects</a>
        </li>

        <li>
          <FaEnvelope />
          <a href="#contact">Contact</a>
        </li>

        <button className="mobile-resume">
          <HiDocumentDownload />
          Resume
        </button>

      </ul>

      <button className="resume-btn">

        <HiDocumentDownload />

        Resume

      </button>

      <div
        className="menu-icon"
        onClick={() => setMenu(!menu)}
      >
        {menu ? <FaTimes /> : <FaBars />}
      </div>

    </nav>
  );
};

export default Navbar;
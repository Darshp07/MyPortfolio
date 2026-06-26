import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";
import "../css/Navbar.css";

function Navbar() {
    const [sticky, setSticky] = useState(false);
    const [menu, setMenu] = useState(false);

    useEffect(() => {
        window.addEventListener("scroll", () => {
            setSticky(window.scrollY > 60);
        });
    }, []);

    return (
        <nav className={sticky ? "navbar active" : "navbar"}>
            <div className="logo">

                {/* ==============================
            CHANGE YOUR NAME HERE
        ============================== */}

                Darshak<span>Patel{"  "}</span>

            </div>

            <ul className={menu ? "nav-links mobile" : "nav-links"}>

                <li><a href="#hero">Home</a></li>

                <li><a href="#about">About</a></li>

                <li><a href="#skills">Skills</a></li>

                <li><a href="#experience">Experience</a></li>

                <li><a href="#projects">Projects</a></li>

                <li><a href="#education">Education</a></li>
                <li><a href="#Certificates">Certificates</a></li>

                <li><a href="#contact">Contact</a></li>

            </ul>

            <div className="social">


                {/* ==============================
           CHANGE GITHUB LINK
        ============================== */}

                <a href="https://github.com/Darshp07" target="_blank"
                    rel="noopener noreferrer">

                    <FaGithub />

                </a>

                {/* ===========================
                        CHANGE LINKEDIN
                    =========================== */}

                <a href="https://www.linkedin.com/in/darshak-patel-2ab0a0187/" target="_blank"
                    rel="noopener noreferrer">

                    <FaLinkedin />

                </a>

                {/* <button className="resume">

                    Resume

                </button> */}

            </div>

            <div
                className="menu-btn"
                onClick={() => setMenu(!menu)}
            >

                {menu ? <FaTimes /> : <FaBars />}

            </div>

        </nav>
    );
}

export default Navbar;
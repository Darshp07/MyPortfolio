import "../css/Hero.css";


import Typed from "typed.js";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
    FaGithub,
    FaLinkedin,
    FaInstagram
} from "react-icons/fa";

import profile from "../assets/profile.jpeg";

function Hero() {
    const typingRef = useRef<HTMLSpanElement>(null);
    // const [projectCount, setProjectCount] = useState(0);
    // const [techCount, setTechCount] = useState(0);
    // const [yearCount, setYearCount] = useState(0);

    useEffect(() => {
        //     let project = 0;
        //     let tech = 0;
        //     let year = 0;

        // const timer = setInterval(() => {
        //     //     if (project < 10) {
        //     //         project++;
        //     //         setProjectCount(project);
        //     //     }

        //     //     if (tech < 15) {
        //     //         tech++;
        //     //         setTechCount(tech);
        //     //     }

        //     //     if (year < 2) {
        //     //         year++;
        //     //         setYearCount(year);
        //     //     }

        //     //     if (project >= 10 && tech >= 15 && year >= 2) {
        //     //         clearInterval(timer);
        //     //     }
        //}, 100);

        const typed = new Typed(typingRef.current!, {
            strings: [
                "Java Full Stack Developer",
                "Spring Boot Developer",
                "React Developer",
                "Backend Developer",
                "Problem Solver"
            ],
            typeSpeed: 0,
            backSpeed: 0,
            loop: true
        });

        return () => {
            // clearInterval(timer);
            typed.destroy();
        };
    }, []);

    return (

        <section
            className="hero"
            id="hero"
        >

            <div className="hero-left">

                <span className="welcome">

                    👋 Welcome To My Portfolio

                </span>

                <h3>

                    Hello I'm

                </h3>

                {/* ===========================
                    CHANGE YOUR NAME HERE
                =========================== */}

                <h1>

                    Darshak Patel

                </h1>

                {/* ===========================
                    Typing Animation
                    Next Part ma add karishu
                =========================== */}

                <h2>

                    <span ref={typingRef}></span>

                </h2>

                {/* ===========================
                    CHANGE CURRENT COMPANY
                =========================== */}

                <p>

                    Passionate

                    <span>

                        {" "}Java Developer{" "}

                    </span>
                    currently working at
                    Virmati Software & Telecommunications Ltd.
                </p>
                <p className="company">

                    Java Full Stack Developer

                    |

                    Since 16 January 2025

                </p>

                <p className="description">
                    I develop secure, scalable and user-friendly web applications,
                    I enjoy turning business requirements into efficient software
                    solutions while continuously improving my technical and problem-solving skills.

                </p>
                {/* <div className="counter-section">

                    <div>

                        <h3>{projectCount}+</h3>

                        <p>Projects</p>

                    </div>

                    <div>

                        <h3>{techCount}+</h3>

                        <p>Technologies</p>

                    </div>

                    <div>

                        <h3>{yearCount}+</h3>

                        <p>Years Learning</p>

                    </div>

                </div> */}
                {/* <h3>{projectCount}+</h3> */}
                <div className="hero-buttons">

                    <button

                        className="hire"

                        onClick={() => {

                            document

                                .getElementById("contact")

                                ?.scrollIntoView({

                                    behavior: "smooth"

                                })

                        }}

                    >

                        Hire Me

                    </button>

                    <a

                        href="/resume.pdf"

                        download

                    >

                        <a
                            href="/Darshak_resume.pdf"
                            download="Darshak_Patel_Resume.pdf"
                        >
                            <button className="resume">
                                Download Resume
                            </button>
                        </a>

                    </a>

                </div>

                <div className="social-icons">

                    {/* ===========================
                        CHANGE GITHUB
                    =========================== */}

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

                    {/* ===========================
                        CHANGE INSTAGRAM
                    =========================== */}

                    <a href="https://www.instagram.com/darsh_patel.07?igsh=MW82MG1mMmt6N2Yxcw==" target="_blank"
                        rel="noopener noreferrer">

                        <FaInstagram />

                    </a>

                </div>

            </div>

            <div className="hero-right">

                <motion.div

                    className="circle"

                    animate={{

                        y: [0, -15, 0],

                        rotate: [0, 2, -2, 0]

                    }}

                    transition={{

                        duration: 5,

                        repeat: Infinity

                    }}

                >

                    {<img

                        src={profile}

                        alt="profile"

                    />}

                </motion.div>

            </div>

        </section>

    );

}

export default Hero;
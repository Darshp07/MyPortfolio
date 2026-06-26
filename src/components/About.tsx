import "../css/About.css";
import profile from "../assets/profile2.jpeg";
import { FaJava, FaReact, FaDatabase } from "react-icons/fa";
import { SiSpringboot, SiHibernate } from "react-icons/si";
import { motion } from "framer-motion";

function About() {
    return (
        <section className="about" id="about">

            <motion.div
                className="about-image"
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 1 }}
            >
                {/* ===========================
                    CHANGE YOUR PHOTO HERE
                    src/assets/profile.png
                =========================== */}

                {<img src={profile} alt="profile" />}

            </motion.div>

            <motion.div
                className="about-content"
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 1 }}
            >

                <span className="section-tag">

                    About Me

                </span>

                <h2>

                    Passionate

                    <span>

                        Java Full Stack Developer

                    </span>

                </h2>

                <p>

                    {/* ===========================
                        CHANGE DESCRIPTION HERE
                    =========================== */}

                    I am currently working as a Java Developer and
                    passionate about building scalable web applications.

                    I have experience in Java, Spring Boot,
                    Hibernate, React, REST APIs and MySQL.

                    I love solving real-world problems and
                    continuously learning new technologies.

                </p>

                <div className="about-info">

                    <div>

                        <h4>

                            Name

                        </h4>

                        <span>

                            Darshak Patel

                        </span>

                    </div>

                    <div>

                        <h4>

                            Experience

                        </h4>

                        <span>

                            2+ Years Learning

                        </span>

                    </div>

                    <div>

                        <h4>

                            Location

                        </h4>

                        <span>

                            Ahmedabad, Gujarat

                        </span>

                    </div>

                    <div>

                        <h4>

                            Current Role

                        </h4>

                        <span>

                            Java Developer

                        </span>

                    </div>

                </div>

                <div className="tech-icons">

                    <FaJava />

                    <SiSpringboot />

                    <SiHibernate />

                    <FaReact />

                    <FaDatabase />

                </div>

            </motion.div>

        </section>
    );
}

export default About;
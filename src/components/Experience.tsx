import "../css/Experience.css";
import { motion } from "framer-motion";
import { FaBriefcase, FaCode, FaLaptopCode } from "react-icons/fa";

function Experience() {
    return (
        <section
            className="experience"
            id="experience"
        >

            <span className="section-tag">
                Experience
            </span>

            <h2>
                My Professional Journey
            </h2>

            <div className="timeline">

                <motion.div
                    className="timeline-card"
                      initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: .7 }}
                   
                >

                    <div className="icon">

                        <FaLaptopCode />

                    </div>

                    <div>

                        <h3>

                            Java Developer Training

                        </h3>

                        <h4>

                            TOPS Technologies

                        </h4>

                        <span>

                            2024 - 2025

                        </span>

                        <p>

                            Learned Java, JDBC, Servlet, JSP,
                            Hibernate, Spring Boot,
                            React, MySQL and REST API.

                        </p>

                    </div>

                </motion.div>

                {/* =======================================
                    CHANGE CURRENT COMPANY DETAILS HERE
                ======================================= */}

                <motion.div
                    className="timeline-card"
                  

                       initial={{ opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: .7 }}
                >

                    <div className="icon">

                        <FaBriefcase />

                    </div>

                    <div>

                        <h3>

                            Java Developer

                        </h3>

                        <h4>

                            Virmati Software & Telecommunications Ltd

                        </h4>

                        <span>

                            Jan 2025 - Present

                        </span>

                        <p>

                            Working on enterprise web applications using Java,
                            Spring Boot, React, REST APIs and MySQL.

                        </p>

                    </div>

                </motion.div>

                {/* =======================================
                    TRAINING
                ======================================= */}

                {/* =======================================
                    PROJECT EXPERIENCE
                ======================================= */}

                <motion.div
                    className="timeline-card"
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: .7 }}
                >

                    <div className="icon">

                        <FaCode />

                    </div>

                    <div>

                        <h3>

                            Real Time Projects

                        </h3>

                        <h4>

                            Java Full Stack

                        </h4>

                        <span>

                            2025 - 2026

                        </span>

                        <p>

                            CDV (Certificate Data Viewer),
                            CDA (Certificate Data Archival),
                            MIS (Managemnet infromation Syatem)

                        </p>

                    </div>

                </motion.div>

            </div>

        </section>
    );
}

export default Experience;
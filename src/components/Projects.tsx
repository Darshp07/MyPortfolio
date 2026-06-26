// function Project() {

//     const projects = [

//          {
//             name: "CDV (Control Data Viewer)",
//             Purpose: "CDV is used to view and analyze archived or control data for reporting and reference.",
//             tech: "React + Spring Boot + MySQL + Jasper Report"
//         },
//          {
//             name: "CDA (Control Data Archival)",
//             Purpose: "CDA archives historical data to improve database performance and preserve records for future reporting and auditing.",
//             tech: "React + Spring Boot + MySQL + Jasper Report"
//         },
//          {
//             name: "MIS (Management Information System)",
//             Purpose: "MIS is a system that collects, processes, stores, and presents business data in the form of reports to help management make informed decisions.",
//             tech: "React + Spring Boot + MySQL + Jasper Report"
//         },
//         // {
//         //     name: "SIM Management System",
//         //     tech: "React + Spring Boot + MySQL"
//         // },

//         // {
//         //     name: "Employee Management",
//         //     tech: "JSP + Servlet + JDBC"
//         // },

//         // {
//         //     name: "Student CRUD System",
//         //     tech: "Spring MVC + Hibernate"
//         // }

//     ]
//     return (
//         <section id="projects">

//             <h2>Projects</h2>

//             <div className="project-container">

//                 {projects.map((p) => (

//                     <div className="project-card">

//                         <h3>{p.name}</h3>
//                         <h5>{p.Purpose}</h5>
//                         <br></br>
//                         <p>{p.tech}</p>

//                     </div>

//                 ))}

//             </div>

//         </section>
//     );
// }
// export default Project;
import "../css/Projects.css";
import { motion } from "framer-motion";
// import {
//     FaGithub,
//     FaExternalLinkAlt
// } from "react-icons/fa";

// ===========================
// CHANGE PROJECT IMAGES HERE
// src/assets/projects/
// ===========================

// import sim from "../assets/sim.png";
// import employee from "../assets/employee.png";
// import ecommerce from "../assets/ecommerce.png";

function Projects() {

    const projects = [

        {

            title: " CDV (Certificate Data Viewer)",

            //   image: sim,

            description:
                "CDV is used to view and analyze archived or control data for reporting and reference.",

            tech: [

                "Java",
                "Spring Boot",
                "orecal",
                "JDBC",
                "React",

                "MySQL", "Jasper Report"
            ],

            github: "#",

            live: "#"

        },

        {

            title: "CDA (Certificate Data Archival)",

            //  image: employee,

            description:
                "CDA archives historical data to improve database performance and preserve records for future reporting and auditing.",

            tech: [


                "Java",
                "Spring Boot",
                "orecal",
                "JDBC",
                "React",

                "MySQL", "Jasper Report"

            ],

            github: "#",

            live: "#"

        },

        {

            title: "MIS (Management Information System)",

            // image: ecommerce,

            description:
                "MIS is a system that collects, processes, stores, and presents business data in the form of reports to help management make informed decisions.",

            tech: [


                "Java",
                "Spring Boot",
                "orecal",
                "JDBC",
                "React",

                "MySQL", "Jasper Report"


            ],

            github: "#",

            live: "#"

        }

    ];

    return (

        <section
            className="projects"
            id="projects"
        >

            <span className="section-tag">

                Projects

            </span>

            <h2>

                Featured Projects

            </h2>

            <div className="project-grid">

                {

                    projects.map((project, index) => (

                        <motion.div

                            key={index}

                            className="project-card"

                            initial={{
                                opacity: 0,
                                y: 80
                            }}

                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}

                            transition={{
                                duration: .6,
                                delay: index * .2
                            }}

                        >

                            {/* <img

                             //   src={project.image}

                                alt={project.title}

                            /> */}

                            <div className="project-body">

                                <h3>

                                    {project.title}

                                </h3>

                                <p>

                                    {project.description}

                                </p>

                                <div className="tech-list">

                                    {

                                        project.tech.map((item, i) => (

                                            <span key={i}>

                                                {item}

                                            </span>

                                        ))

                                    }

                                </div>

                                {/* <div className="project-btn">

                                    <a

                                        href={project.github}

                                        target="_blank"

                                    >

                                        <FaGithub />

                                        GitHub

                                    </a>

                                    <a

                                        href={project.live}

                                        target="_blank"

                                    >

                                        <FaExternalLinkAlt />

                                        Live

                                    </a>

                                </div> */}

                            </div>

                        </motion.div>

                    ))

                }

            </div>

        </section>

    );

}

export default Projects;
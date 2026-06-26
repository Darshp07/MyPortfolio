import "../css/Skills.css";
import { motion } from "framer-motion";

function Skills() {

    const skills = [

        {
            name: "Java",
            percent: 95
        },

        {
            name: "Spring Boot",
            percent: 90
        },

        {
            name: "Hibernate",
            percent: 60
        },

        {
            name: "React",
            percent: 50
        },

        {
            name: "TypeScript",
            percent: 55
        },

        {
            name: "MySQL",
            percent: 90
        },

        {
            name: "JDBC",
            percent: 95
        },

        {
            name: "REST API",
            percent: 88
        },
           {
            name: "Jasper Report",
            percent: 87
        }

    ];

    return (

        <section
            className="skills"
            id="skills"
        >

            <span className="section-tag">

                My Skills

            </span>

            <h2>

                Technical Expertise

            </h2>

            <div className="skills-grid">

                {

                    skills.map((skill, index) => (

                        <motion.div

                            key={index}

                            className="skill-card"

                            initial={{
                                opacity: 0,
                                y: 80
                            }}

                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}

                            transition={{
                                duration: .5,
                                delay: index * .1
                            }}

                        >

                            <div className="skill-top">

                                <span>

                                    {skill.name}

                                </span>

                                <span>

                                    {skill.percent}%

                                </span>

                            </div>

                            <div className="progress">

                                <div

                                    className="progress-fill"

                                    style={{
                                        width: `${skill.percent}%`
                                    }}

                                ></div>

                            </div>

                        </motion.div>

                    ))

                }

            </div>

        </section>

    );

}

export default Skills;
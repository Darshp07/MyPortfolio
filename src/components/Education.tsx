// function Education() {
//     return (
//         <section id="education">

//             <h2>Education</h2>

//             <div className="education-card">

//                 {/* Change your details */}

//                 <h3>Java Devloper Course</h3>

//                 <p>tops technologies</p>

//                 <p>2024</p>

//             </div>
//             <br></br>
//             <div className="education-card">

//                 {/* Change your details */}

//                 <h3>M.Sc (Master Of Science)</h3>

//                 <p>Bhagwan Mahavir University</p>

//                 <p>2021</p>

//             </div>
//             <br></br>
//             <div className="education-card">

//                 {/* Change your details */}

//                 <h3>B.Sc (Beachler Of Science)</h3>

//                 <p>Bhagwan Mahavir College Of Science</p>

//                 <p>2019</p>

//             </div>

//         </section>
//     );
// }
// export default Education;
import "../css/Education.css";
import { motion } from "framer-motion";
import {
    FaGraduationCap,
    FaSchool,
    FaUniversity
} from "react-icons/fa";

function Education() {

    const education = [

        {
            icon: <FaUniversity />,
            degree: "Master of Science in Chemistry (M.Sc)",

            // ==========================
            // CHANGE COLLEGE NAME
            // ==========================

            college: "Bhagwan Mahavir University",

            year: "2019 - 2021",

            description:
                "Completed Master of Science in Chemistry with strong analytical, research, laboratory, and problem-solving skills."

        },

        {
            icon: <FaGraduationCap />,
            degree: "Bachelor of Science in Chemistry (B.Sc)",

            college: "bhagwan mahavir college of applied science",

            year: "2018 - 2021",

            description:
                "Built a strong foundation in Chemistry, laboratory techniques, analytical thinking, and scientific research."

        },

        {
            icon: <FaSchool />,
            degree: "Higher Secondary (HSC)",

            college: "Sadhna Vidhyabhavan ",

            year: "2016 - 2018",

            description:
                "Science Stream."

        }

    ];

    return (

        <section
            className="education"
            id="education"
        >

            <span className="section-tag">

                Education

            </span>

            <h2>

                Academic Journey

            </h2>

            <div className="education-container">

                {

                    education.map((item, index) => (

                        <motion.div

                            key={index}

                            className="edu-card"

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

                            <div className="edu-icon">

                                {item.icon}

                            </div>

                            <div>

                                <h3>

                                    {item.degree}

                                </h3>

                                <h4>

                                    {item.college}

                                </h4>

                                <span>

                                    {item.year}

                                </span>

                                <p>

                                    {item.description}

                                </p>

                            </div>

                        </motion.div>

                    ))

                }

            </div>

        </section>

    );

}

export default Education;
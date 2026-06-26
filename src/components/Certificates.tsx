import "../css/Certificates.css";

import NSDCCertificate from "../assets/NSDC_Certificate.jpg";
import TopsCertificate from "../assets/TOPS_Certificate.jpg";

import { FaEye, FaDownload } from "react-icons/fa";

function Certificates() {

    const certificates = [

        {
            title: "Java Backend Development",
            organization: "TOPS Technologies",
            image: TopsCertificate
        },

        {
            title: "Java Full Stack Development",
            organization: "NSDC Certificate",
            image: NSDCCertificate
        }

    ];

    return (

        <section
            className="certificate-section"
            id="Certificates"
        >

            <span className="section-tag">
                Certificates
            </span>

            <h2>
                My Achievements
            </h2>

            <div className="certificate-grid">

                {
                    certificates.map((item, index) => (

                        <div
                            className="certificate-card"
                            key={index}
                        >

                            <img
                                src={item.image}
                                alt={item.title}
                            />

                            <div className="certificate-content">

                                <h3>
                                    {item.title}
                                </h3>

                                <p>
                                    {item.organization}
                                </p>

                                <div className="certificate-buttons">

                                    <a
                                        href={item.image}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <FaEye />
                                        View
                                    </a>

                                    <a
                                        href={item.image}
                                        download
                                    >
                                        <FaDownload />
                                        Download
                                    </a>

                                </div>

                            </div>

                        </div>

                    ))
                }

            </div>

        </section>

    );

}

export default Certificates;
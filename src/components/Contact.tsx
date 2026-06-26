// function Contact() {
//     return (
//         <section id="contact">

//             <h2>Contact Me</h2>

//             {/* Change details */}

//             <p>Email : darshhakp81@gmail.com</p>

//             <p>Mobile : +91 9099474359</p>

//             <p>LinkedIn : <a href="https://www.linkedin.com/in/darshak-patel-2ab0a0187/">https://www.linkedin.com/in/darshak-patel-2ab0a0187/</a></p>

//             <p>GitHub : <a href="https://github.com/Darshp07">https://github.com/Darshp07</a></p>

//         </section>
//     );
// }
// export default Contact;
import "../css/Contact.css";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaGithub,
    FaLinkedin,
    FaMapMarkerAlt,
    FaPaperPlane
} from "react-icons/fa";

function Contact() {

    return (

        <section
            className="contact"
            id="contact"
        >

            <span className="section-tag">

                Contact Me

            </span>

            <h2>

                Let's Work Together

            </h2>

            <div className="contact-container">

                <div className="contact-left">

                    {/* ==========================
                        CHANGE YOUR DETAILS HERE
                    ========================== */}

                    <div className="contact-card">

                        <FaPhoneAlt />

                        <div>

                            <h4>

                                Phone

                            </h4>

                            <p>

                                +91 9099474359

                            </p>

                        </div>

                    </div>

                    <div className="contact-card">

                        <FaEnvelope />

                        <div>

                            <h4>

                                Email

                            </h4>

                            <p>

                                darshakp81@gmail.com

                            </p>

                        </div>

                    </div>

                    <div className="contact-card">

                        <FaMapMarkerAlt />

                        <div>

                            <h4>

                                Location

                            </h4>

                            <p>

                                Ahmedabad, Gujarat

                            </p>

                        </div>

                    </div>

                    <div className="social-links">

                        {/* CHANGE GITHUB */}

                        <a href="https://github.com/Darshp07" target="_blank"
                            rel="noopener noreferrer">

                            <FaGithub />

                        </a>

                        {/* CHANGE LINKEDIN */}

                        <a href="https://www.linkedin.com/in/darshak-patel-2ab0a0187/" target="_blank"
                            rel="noopener noreferrer">

                            <FaLinkedin />

                        </a>

                    </div>

                </div>

                <div className="contact-right">

                    <form>

                        <input

                            type="text"

                            placeholder="Your Name"

                        />

                        <input

                            type="email"

                            placeholder="Email"

                        />

                        <textarea

                            rows={6}

                            placeholder="Write Your Message..."

                        ></textarea>

                        <button>

                            <FaPaperPlane />

                            Send Message

                        </button>

                    </form>

                </div>

            </div>

        </section>

    );

}

export default Contact;
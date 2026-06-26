import "../css/Footer.css";

import {
    FaGithub,
    FaLinkedin,
    FaInstagram,
    FaHeart
} from "react-icons/fa";

function Footer() {

    const year = new Date().getFullYear();

    return (

        <footer className="footer">

            <h2>

                Darshak Patel

            </h2>

            <p>

                Java Full Stack Developer

            </p>

            <div className="footer-social">

                {/* ===========================
                    CHANGE GITHUB LINK
                =========================== */}

                <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaGithub />
                </a>

                {/* ===========================
                    CHANGE LINKEDIN LINK
                =========================== */}

                <a
                    href="https://linkedin.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaLinkedin />
                </a>

                {/* ===========================
                    CHANGE INSTAGRAM LINK
                =========================== */}

                <a
                    href="https://instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaInstagram />
                </a>

            </div>

            <hr />

            <p className="copyright">

                © {year} Darshak Patel |

                Made with

                <FaHeart className="heart" />

                React & TypeScript

            </p>

        </footer>

    );

}

export default Footer;
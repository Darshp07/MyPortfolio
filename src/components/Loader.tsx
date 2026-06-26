import "../css/Loader.css";
import { motion } from "framer-motion";

function Loader() {

    return (

        <div className="loader">

            <motion.div

                className="loader-circle"

                animate={{

                    rotate:360

                }}

                transition={{

                    duration:2,

                    repeat:Infinity,

                    ease:"linear"

                }}

            >

            </motion.div>

            <h2>

                Darshak Portfolio

            </h2>

        </div>

    );

}

export default Loader;
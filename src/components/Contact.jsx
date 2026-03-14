import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = () => {
  return (
    <div
      className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-black-100 p-8 rounded-2xl"
      >
        <p className={styles.sectionSubText}>Disponible para oportunidades</p>
        <h3 className={styles.sectionHeadText}>Contacto.</h3>

        <div className="mt-12 flex flex-col gap-6">
          <div className="bg-tertiary py-4 px-6 text-white rounded-lg outline-none border-none font-medium flex items-center gap-4">
            <FiMail className="text-[22px]" />
            <div className="flex flex-col">
              <span className="text-sm text-secondary">Correo</span>
              <span>{"agustinguzmanzenteno" + "@" + "gmail.com"}</span>
            </div>
          </div>

          <a
            href="https://github.com/agustinguzmanzenteno"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-tertiary py-4 px-6 text-white rounded-lg outline-none border-none font-medium flex items-center gap-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-md hover:shadow-primary"
          >
            <FaGithub className="text-[22px]" />
            <div className="flex flex-col">
              <span className="text-sm text-secondary">GitHub</span>
              <span>github.com/agustinguzmanzenteno</span>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/agustin-guzman-zenteno"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-tertiary py-4 px-6 text-white rounded-lg outline-none border-none font-medium flex items-center gap-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-md hover:shadow-primary"
          >
            <FaLinkedin className="text-[22px]" />
            <div className="flex flex-col">
              <span className="text-sm text-secondary">LinkedIn</span>
              <span>linkedin.com/in/agustin-guzman-zenteno</span>
            </div>
          </a>
        </div>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
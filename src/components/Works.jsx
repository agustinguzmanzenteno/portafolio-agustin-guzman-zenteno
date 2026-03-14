import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github, preview } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { AiFillGithub } from "react-icons/ai";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  live_site_link,
}) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <Tilt
        tiltMaxAngleX={15}
        tiltMaxAngleY={15}
        scale={1.02}
        transitionSpeed={450}
        glareEnable={false}
        className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full"
      >
        <div className="relative w-full h-[230px]">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-contain rounded-2xl bg-gray-100"
            loading="lazy"
          />

          <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
            <div className="flex gap-2">
              {live_site_link && (
                <button
                  type="button"
                  onClick={() => window.open(live_site_link, "_blank", "noreferrer")}
                  title="Vista previa"
                  className="w-10 h-10 rounded-full flex justify-center items-center cursor-pointer bg-tertiary/90 border border-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-white/20"
                >
                  <MdOutlineRemoveRedEye className="text-white text-[20px]" />
                </button>
              )}

              {source_code_link && (
                <button
                  type="button"
                  onClick={() => window.open(source_code_link, "_blank", "noreferrer")}
                  title="GitHub"
                  className="w-10 h-10 rounded-full flex justify-center items-center cursor-pointer bg-tertiary/90 border border-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-white/20"
                >
                  <AiFillGithub className="text-white text-[20px]" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px]">{name}</h3>
          <p className="mt-2 text-secondary text-[14px]">{description}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <div
              key={`${name}-${tag.name}`}
              title={tag.name}
              className="w-10 h-10 rounded-full flex justify-center items-center bg-stone-200 border border-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-white/20"
            >
              <img
                src={tag.icon}
                alt={tag.name}
                className="w-6 h-6 object-contain"
              />
            </div>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Mi trabajo</p>
        <h2 className={styles.sectionHeadText}>Proyectos.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          Los siguientes proyectos muestran mis habilidades y experiencia mediante 
          ejemplos prácticos de mi trabajo. Cada proyecto se describe brevemente 
          con enlaces a repositorios de código y demostraciones en vivo. 
          Esto refleja mi capacidad para resolver problemas complejos, trabajar 
          con diferentes tecnologías y gestionar proyectos eficazmente.
        </motion.p>
      </div>

      <div className="mt-20 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
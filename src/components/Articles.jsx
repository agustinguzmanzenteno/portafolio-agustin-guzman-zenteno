import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { articles } from "../constants";

const ArticleCard = ({
  index,
  title,
  summary,
  journal,
  role,
  year,
  status,
  image,
}) => (
  <motion.div
    variants={fadeIn("", "spring", index * 0.3, 0.75)}
    className="w-full bg-black-200 rounded-2xl p-5 flex gap-6 items-start hover:bg-black-300 transition-all duration-300"
  >
    <div className="w-[140px] h-[90px] bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden shrink-0">
      <img
        src={image}
        alt={title}
        className="w-[70%] h-[70%] object-contain"
      />
    </div>

    <div className="flex flex-col flex-1">
      <p className="text-secondary text-[12px] mb-1">
        {year}
      </p>

      <h3 className="text-white text-[18px] font-semibold leading-[26px]">
        {title}
      </h3>

      <p className="text-secondary text-[14px] mt-1 leading-[22px]">
        {summary}
      </p>

      <div className="flex items-center gap-3 mt-3 text-[12px] text-secondary">
        <span>{journal}</span>
      </div>
    </div>
  </motion.div>
);

const Articles = () => {
  return (
    <div className="mt-12 bg-black-100 rounded-[20px]">
      <div className={`bg-tertiary rounded-2xl ${styles.padding} min-h-[200px]`}>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Producción académica</p>
          <h2 className={styles.sectionHeadText}>Artículos.</h2>
        </motion.div>
      </div>

      <div className={`-mt-10 pb-14 ${styles.paddingX} flex flex-col gap-6`}>
        {articles.map((article, index) => (
          <ArticleCard key={article.title} index={index} {...article} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Articles, "articles");
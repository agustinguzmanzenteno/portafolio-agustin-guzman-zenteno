import React from "react";

import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const Tech = () => {
  return (
    <div className="flex flex-row flex-wrap justify-center gap-10">
      {technologies.map((technology) => (
        <div
          key={technology.name}
          className="w-28 flex flex-col items-center justify-start"
        >
          <div className="w-28 h-28">
            <BallCanvas icon={technology.icon} />
          </div>

          <p className="mt-3 text-white text-[14px] font-medium text-center leading-snug">
            {technology.name}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");
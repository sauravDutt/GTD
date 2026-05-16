import { useState } from "react";

import useMeasure from "react-use-measure";
import { motion, MotionConfig } from "framer-motion";

const OriginStoryContent = () => {
  return (
    <p className="originPtag">
      <strong>Good Time Design</strong>, or <strong>"GTD"</strong> is a platform to monitise and exhibit my conceptual design projects and my learnings towards sustainable design and manufacturing practices, the platform offers a shop to exclusive one of a kind limited manufactured products.<br/><br/>
      <br/>
      <span className="smallText-two">HQ - DLF city 5, Gurugram, HR, <strong>INDIA</strong>
      <br/>
      <strong>+91</strong> 99584 79837
      <br/>
      sauravd069<strong>@</strong>gmail.com
      </span>
    </p>
  );
};

const AboutGTD = () => {
    let [ref, { height }] = useMeasure();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <MotionConfig transition={{ duration: 0.5 }}>
            <motion.div style={{ marginBottom: "15px" }} animate={{ height }}>
                <div ref={ref} className="left-discover">
                <div className="div-left">
                    <h1>
                    good time. design{" "}
                    <span className="small"> About</span>
                    </h1>
                    {isOpen ? <OriginStoryContent /> : null}
                    <button onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? "Read Less" : "Read More"}
                    </button>
                </div>
                <img
                    className={
                    isOpen ? "oneImage-discover-new" : "oneImage-discover"
                    }
                    src={process.env.PUBLIC_URL + "/img/dlf.png"}
                    alt="Img"
                /> 
                </div>
            </motion.div>
        </MotionConfig>
    )
}

export default AboutGTD;
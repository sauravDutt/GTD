import { useState } from "react";

import useMeasure from "react-use-measure";
import { motion, MotionConfig } from "framer-motion";

const OriginStoryContent = () => {
  return (
    <p className="originPtag">
      <strong>Good Time Design</strong>, or <strong>"GTD"</strong> is a platform for young independent designers and design enthusiasts to raise awareness about their conceptual design projects the platform provides a means to sell and raise capital against their CADs.<br/><br/>
      <br/>
      <span className="smallText-two"></span>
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
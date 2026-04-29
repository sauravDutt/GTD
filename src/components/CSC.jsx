import { motion, MotionConfig } from "framer-motion";
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';

const CSC = () => {

    return(
        <MotionConfig transition={{ duration: 0.5 }}>
        <motion.div 
            whileHover={{ scale: 1.02 }}
            className="csc-outter"
        >
            <div className="Behind-product-text">
                <h1>treat dispenser</h1>
                <p>Conceptual Design</p>
            </div>
            <div className="control-btns-outter">
                <button><RestartAltRoundedIcon style={{ fontSize: 30}}/></button>
                <button><NavigateNextIcon style={{ fontSize: 30}}/></button>
            </div>
            
            <img src={process.env.PUBLIC_URL+"/img/DesignOne.png"} alt="profile" className="designIntroduction-img" />
        </motion.div>
        </MotionConfig>
    )
}


export default CSC;
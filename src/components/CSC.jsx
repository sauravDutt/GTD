import { motion, MotionConfig } from "framer-motion";
const CSC = () => {

    return(
        <MotionConfig transition={{ duration: 0.5 }}>
        <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.9 }}
            className="csc-outter"
        >
            <div className="Behind-product-text">
                <h1 className="test-back-text">Product Design</h1>
                
            </div>
            
            <img src={process.env.PUBLIC_URL+"/img/DesignOne.png"} alt="profile" className="designIntroduction-img" />
        </motion.div>
        </MotionConfig>
    )
}


export default CSC;


import { motion, MotionConfig } from "framer-motion";
import { useNavigate } from "react-router-dom";

const LCAC = () => {
    const navigate = useNavigate();

    const showFolioLCA = () => {
        navigate("/lca");
    };

    return (
        <MotionConfig transition={{ duration: 0.5 }}>
            <motion.div 
            className="lca-card-outter"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={showFolioLCA}
            >
            <h1 className="lca-title"><i>life cycle assessment calculator</i></h1>
            <h2 className="subHeading-last">Sustainable approach towards conceptual product design.</h2>
            <div className="folio-card-icon-outter-lca">
            <h3>...</h3>
            </div>
            </motion.div>
        </MotionConfig>
    )
}

export default LCAC;

import LCAC from './LCAC';

import { MotionConfig } from "framer-motion";
import AboutDispenser from './AboutDispenser';
import SchoolIcon from '@mui/icons-material/School';
const Acadmic = () => {
    return (
        <MotionConfig transition={{ duration: 0.5 }}>
        <div className="article-outter">
              <div className='upper-spacing'></div>
              <div className="page-title-div">
                <h1 className="page-title">Eruditions</h1>
                <div className="page-title-icon">
                    <SchoolIcon fontSize="large" sx={{ width: "100%" }} />
                </div>
              </div>
              <div style={{ height: "3px", width: "100%" }}></div>
              
                <AboutDispenser/>
                <LCAC/>
              <div className='upper-spacing-two'></div>
        </div>

              </MotionConfig>
    )
}

export default Acadmic;
import DesignerIntro from './DesignerIntro';
import MusicPlay from './MusicPlay';
import Github from './Github';
import AboutDispenser from './AboutDispenser'
import CSC from './CSC';
import { MotionConfig } from "framer-motion";
import AboutGTD from './AboutGTD';

const Home = () => {
    return (
        <div className="article-outter">
              <div className='upper-spacing'></div>
              <MotionConfig transition={{ duration: 0.5 }}>
                
                <CSC/>
                <AboutDispenser/>
                
                <Github/>
                <MusicPlay/>
                
                <img src= {process.env.PUBLIC_URL + "/img/golfMain.jpg"} alt="Description" className="golf-image"/>
                <AboutGTD/>
                <DesignerIntro/>
                
              </MotionConfig>
              <div className='upper-spacing-two'></div>
        </div>
    )
}

export default Home;
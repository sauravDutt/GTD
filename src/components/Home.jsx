import DesignerIntro from './DesignerIntro';
import MusicPlay from './MusicPlay';
import Github from './Github';
import CSC from './CSC';
import { MotionConfig } from "framer-motion";
import About from './About';

const Home = () => {
    return (
        <div className="article-outter">
              <div className='upper-spacing'></div>
              <MotionConfig transition={{ duration: 0.5 }}>
                
                <About/>
                <CSC/>
                
                
                <Github/>
                <MusicPlay/>
                
                <DesignerIntro/>
                
              </MotionConfig>
              <div className='upper-spacing-two'></div>
        </div>
    )
}

export default Home;
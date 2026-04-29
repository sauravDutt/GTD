
import NavBar from './components/NavBar';
import './index.css';
import Buttons from './components/Buttons';
import DesignerIntro from './components/DesignerIntro';
import WorkOne from './components/WorkOne';
import MusicPlay from './components/MusicPlay';
import Github from './components/Github';
import AboutDispenser from './components/AboutDispenser'
import CSC from './components/CSC';

import { MotionConfig } from "framer-motion";

function App() {
  return (
    
      <div className="App">
        <NavBar />
        <Buttons/>
        <div className="article-outter">
              <div className='upper-spacing'></div>
              <MotionConfig transition={{ duration: 0.5 }}>
                
                <CSC/>
                <AboutDispenser/>
                
                <Github/>
                <MusicPlay/>
                
                <WorkOne/>
                <WorkOne/>
                
                <DesignerIntro/>
              </MotionConfig>
              <div className='upper-spacing-two'></div>
        </div>
          
        
      </div>
  );
}

export default App;

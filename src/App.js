
import NavBar from './components/NavBar';
import './index.css';
import Buttons from './components/Buttons';
import DesignerIntro from './components/DesignerIntro';
import WorkOne from './components/WorkOne';
import MusicPlay from './components/MusicPlay';
import Github from './components/Github';

function App() {
  return (
    <div className="App">
      <NavBar />
      <Buttons/>
      <div className="article-outter">
            <div className='upper-spacing'></div>
            <DesignerIntro/>
            <MusicPlay/>
            <Github/>
            <WorkOne/>
            <WorkOne/>
            <WorkOne/>
            <WorkOne/>
            <WorkOne/>
            <WorkOne/>
            <WorkOne/>
            <WorkOne/>
            <div className='upper-spacing-two'></div>
      </div>
        
      
    </div>
  );
}

export default App;

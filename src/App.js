
import NavBar from './components/NavBar';
import './index.css';
import Buttons from './components/Buttons';
import DesignerIntro from './components/DesignerIntro';

function App() {
  return (
    <div className="App">
      <NavBar />
      <Buttons/>
      <div className="article-outter">
            <div className='upper-spacing'></div>
            <DesignerIntro/>
            <DesignerIntro/>
            <DesignerIntro/>
            <DesignerIntro/>
            <DesignerIntro/>
            <DesignerIntro/>
            <DesignerIntro/>
            <DesignerIntro/>
            <div className='upper-spacing-two'></div>
      </div>
        
      
    </div>
  );
}

export default App;

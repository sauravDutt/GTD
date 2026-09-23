
import NavBar from './components/NavBar';
import './index.css';
import Buttons from './components/Buttons';
import {AppProvider} from './components/AppContext';



function App() {

  return ( 
    <AppProvider>
      <div className="App">
        <NavBar />
        <Buttons />
      </div>
    </AppProvider>

  );
}

export default App;

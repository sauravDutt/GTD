
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import NavBar from './components/NavBar';
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import StoreRoundedIcon from '@mui/icons-material/StoreRounded';
import PaymentsIcon from '@mui/icons-material/Payments';
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import './index.css';

function App() {
  return (
    <div className="App">
      <NavBar />
      {/* <div className="header-outter">
        <div className="buttons-outter">
          <Link to="/" className="button-outter">
            <HomeRoundedIcon fontSize="large" sx={{ width: "100%" }} />
          </Link>
          <Link to="/designer_marketplace" className="button-outter">
            <StoreRoundedIcon fontSize="large" sx={{ width: "100%" }} />
          </Link>
          <Link to="/treasury" className="button-outter">
            <PaymentsIcon fontSize="large" sx={{ width: "100%" }} />
          </Link>
          
            <Link to="/login" className="button-outter">
              <AccountCircleOutlinedIcon
                fontSize="large"
                sx={{ width: "100%" }}
              />
            </Link>
          
        </div>
      </div> */}
      <div className="buttons-outter">
        <HomeRoundedIcon fontSize="large" sx={{ width: "100%" }} />
        <StoreRoundedIcon fontSize="large" sx={{ width: "100%" }} />
        <PaymentsIcon fontSize="large" sx={{ width: "100%" }} />
        <AccountCircleOutlinedIcon fontSize="large" sx={{ width: "100%" }} />
      </div>
      
    </div>
  );
}

export default App;

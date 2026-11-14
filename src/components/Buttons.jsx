
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';
import SchoolIcon from '@mui/icons-material/School';
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import Home from "./Home";
import Acadmic from "./Acadmic";
import Shop from "./Shop";
import UserDashboard from "./UserDashboard";
import LCAestimationInCD from "./LCAestimationInCD";
import User from "./User";
// import Member from "./Member";

const Buttons = () => {

  console.log(localStorage.getItem('photoURL'));
  
    return (
      <Router>
        <div className="header-outter">
          <div className="buttons-outter">
            <Link to="/" className="button-outter">
              <HomeRoundedIcon fontSize="large" sx={{ width: "100%" }} />
            </Link>
            <Link to="/acadmic" className="button-outter">
              <SchoolIcon fontSize="large" sx={{ width: "100%" }} />
            </Link>
            <Link to="/shop" className="button-outter">
              <ShoppingCartRoundedIcon fontSize="large" sx={{ width: "100%" }} />
            </Link>
            {!localStorage.getItem('photoURL') ? (
               <Link to="/user" className="button-outter">
                <AccountCircleOutlinedIcon fontSize="large" sx={{ width: "100%" }} />
              </Link>
            ):(
              <Link className="button-outter-logout" to="/user">
              <img
                src={localStorage.getItem('photoURL')}
                alt="userImage"
                className="logOutBtnImg"
              />
            </Link>
            )}
           
          </div>
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/acadmic" element={<Acadmic />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/login" element={<UserDashboard  />} />
          <Route path="/lca" element={<LCAestimationInCD />} />
          <Route path="/user" element={<User />} />
          {/* <Route  path="/user" element={<Member />}/> */}
        </Routes>
      </Router>
    )
}

export default Buttons;
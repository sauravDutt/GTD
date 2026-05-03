
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';
import SchoolIcon from '@mui/icons-material/School';
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";

const Buttons = () => {

    return (
        <div className="header-outter">
         <div className="buttons-outter">
          <div className="button-outter">
            <HomeRoundedIcon fontSize="large" sx={{ width: "100%" }} />
          </div>
          <div className="button-outter">
            <SchoolIcon fontSize="large" sx={{ width: "100%" }} />
          </div>
          <div className="button-outter">
            <ShoppingCartRoundedIcon fontSize="large" sx={{ width: "100%" }} />
          </div>
          <div className="button-outter">
            <AccountCircleOutlinedIcon fontSize="large" sx={{ width: "100%" }} />
          </div>
        </div>
      </div>
    )
}

export default Buttons;
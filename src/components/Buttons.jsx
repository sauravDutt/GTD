
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import StoreRoundedIcon from '@mui/icons-material/StoreRounded';
import PaymentsIcon from '@mui/icons-material/Payments';
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";

const Buttons = () => {

    return (
        <div className="header-outter">
         <div className="buttons-outter">
          <div className="button-outter">
            <HomeRoundedIcon fontSize="large" sx={{ width: "100%" }} />
          </div>
          <div className="button-outter">
            <StoreRoundedIcon fontSize="large" sx={{ width: "100%" }} />
          </div>
          <div className="button-outter">
            <PaymentsIcon fontSize="large" sx={{ width: "100%" }} />
          </div>
          <div className="button-outter">
            <AccountCircleOutlinedIcon fontSize="large" sx={{ width: "100%" }} />
          </div>
        </div>
      </div>
    )
}

export default Buttons;
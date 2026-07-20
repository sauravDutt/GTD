
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';
import DigitalArt from "./DigitalArt";
import DigitalArtOne from "./DigitalArtOne";
import DigitalArtTwo from "./DigitalArtTwo";

const Shop = () => {
    return (
        <div className="article-outter">
              <div className='upper-spacing'></div>
              <div className="page-title-div">
                    <h1 className="page-title">Shop</h1>
                    <div className="page-title-icon">
                        <ShoppingCartRoundedIcon fontSize="large" sx={{ width: "100%" }} />
                    </div>
              </div>
              <div className="main-artwork-outter">
                <DigitalArt />
                <DigitalArtOne />
                <DigitalArtTwo />
            </div>
              <div className='upper-spacing-two'></div>
        </div>
    )
}

export default Shop;
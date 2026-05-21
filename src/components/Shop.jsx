
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';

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
              <hr style={{width : "100%"}}/>
              <div className='shop-outter'>

              </div>
              <hr style={{width : "100%"}}/>
              <div className='upper-spacing-two'></div>
        </div>
    )
}

export default Shop;
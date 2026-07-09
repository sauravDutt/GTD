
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
              <div className='shop-outter'>
                <p>
                    Good Time <strong>Shop</strong> is a members only marketplace for independent designers and manufacturers. Enter your unique membership number below. If you are not a member yet, you can apply for membership by chicking at the user icon below.
                </p>
                <input type="password" name="membershipId" id="memberId" />
              </div>
              <div className='upper-spacing-two'></div>
        </div>
    )
}

export default Shop;
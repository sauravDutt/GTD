
const CSC = () => {

    return(
        <div className="csc-outter">
            <div className="Behind-product-text">
                <h1 className="test-back-text">Product Design</h1>
                <button className="productDesign-btn">My Projects</button>
            </div>
            
            <img src={process.env.PUBLIC_URL+"/img/DesignOne.png"} alt="profile" className="designIntroduction-img" />
        </div>
    )
}


export default CSC;
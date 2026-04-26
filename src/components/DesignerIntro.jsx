const DesignerIntro = () => {

    return(
        <div className="designer-intro-outter">
            <img src={process.env.PUBLIC_URL+"/img/profileImg.jpeg"} alt="profile" className="profile-img" />
            <h1>Saurav Dutt</h1>
            <h3>Industrial Product Designer</h3>
            <p>
                Welcome to <strong>Good Time Design</strong> or <strong>GTD</strong>, a personal design portfolio, expressing my various domains of sustainable design solutions following design methodologies and philosophies. 
            </p>
            <button>Read more</button>
        </div>
    )
}

export default DesignerIntro;
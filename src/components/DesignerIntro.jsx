const DesignerIntro = () => {

    return(
        <div className="designer-intro-outter">
            <img src={process.env.PUBLIC_URL+"/img/profileImg.jpeg"} alt="profile" className="profile-img" />
            <h1>Saurav Dutt</h1>
            <h3>Industrial Product Designer</h3>
            <p>
                Welcome to Good Time Design or GTD my personal design portfolio, click on the box to know more about me, or explore my other projects.  
            </p>
        </div>
    )
}

export default DesignerIntro;
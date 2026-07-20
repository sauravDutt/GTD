const UserDashboard = () => {
  return (
    <div className="article-outter">
              <div className='upper-spacing'></div>
              <img src={process.env.PUBLIC_URL+"/img/LoginImg.png"} alt="Golf" className='login-img' />
              <div className='loginOutter'>
                <div></div>
                <div className='loginContent'>
                  <h3>membership no.</h3>
                  <input type="password"  id="memberId" />
                </div>
              </div>
              <img src={process.env.PUBLIC_URL+"/img/podcast.png"} alt="Golf" className='login-img' />
              <div className='signupOutter'>
                <p>For any membership inquiries, please contact our support team. at <a href="mailto:goodtimedesign.team@gmail.com">goodtimedesign.team</a> or call us at +91 99584 79837</p>
              </div>
              <div className='upper-spacing-two'></div>
        </div>
  );
};

export default UserDashboard;
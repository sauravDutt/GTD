const UserDashboard = () => {
  return (
    <div className="article-outter">
              <div className='upper-spacing'></div>
              <img src={process.env.PUBLIC_URL+"/img/podcast.png"} alt="Golf" className='login-img' />
              <div className='loginOutter'>
                <div className='login-content'>
                  <h1 className='login-heading'>
                    signin
                  </h1>
                  <h1 className='login-heading-right'>
                    signup
                  </h1>
                  <br/>
                  <br/>
                  <br/>
                  <input type="email" placeholder="Enter your email" className='login-input' />
                  <input type="password" placeholder="Enter your password" className='login-input' />
                  <input type="submit" value="Sign In" className='login-button' />
                </div>
                <div className='google-login-content'>

                </div>
              </div>
              <div className='signupOutter'>
                <p>For any membership inquiries, please contact our support team. at <a href="mailto:goodtimedesign.team@gmail.com">goodtimedesign.team</a> or call us at +91 99584 79837</p>
              </div>
              <div className='upper-spacing-two'></div>
        </div>
  );
};

export default UserDashboard;
import GoogleIcon from '@mui/icons-material/Google';

const UserDashboard = () => {
  return (
    <div className="article-outter">
              <div className='upper-spacing'></div>
              <img src={process.env.PUBLIC_URL+"/img/podcast.png"} alt="Golf" className='login-img' />
              <div className='loginOutter'>
                <div className='login-content'>
                  <h1 className='login-heading'>
                    Signin
                  </h1>
                  <br/>
                  <br/>
                  <br/>
                  <input type="email" placeholder="email" className='login-input' />
                  <input type="password" placeholder="password" className='login-input' />
                  <input type="submit" value="Sign In" className='login-button' />
                </div>
                <div className='google-login-content'>
                  <GoogleIcon fontSize="large"/>
                </div>
              </div>
              <div className='signupOutter'>
                <p>If you wish to signup with email click here, for inquiries contact support team at <a href="mailto:goodtimedesign.team@gmail.com">goodtimedesign.team</a> or call us at +91 99584 79837</p>
              </div>
              <div className='upper-spacing-two'></div>
        </div>
  );
};

export default UserDashboard;
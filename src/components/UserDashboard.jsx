const UserDashboard = () => {
  return (
    <div className="article-outter">
              <div className='upper-spacing'></div>
              <img src={process.env.PUBLIC_URL+"/img/LoginImg.png"} alt="Golf" className='login-img' />
              <div className='loginOutter'>
                <div></div>
                <div className='loginContent'>
                  <h3>membership no.</h3>
                  <input type="password"  id="memberId" placeholder="********"/>
                </div>
              </div>
              <div className='signupOutter'>
                <p>
                  New to Good Time Design, Join the community by clicking here.
                </p>
              </div>
              <div className='upper-spacing-two'></div>
        </div>
  );
};

export default UserDashboard;
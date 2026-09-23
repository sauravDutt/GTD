import { Link } from 'react-router-dom'
import GoogleIcon from '@mui/icons-material/Google';
import {auth, googleProvider} from '../firebaseConfig';
import { signInWithPopup } from 'firebase/auth';
import { useGlobalContext } from './AppContext';

const UserDashboard = () => {

  const { setGlobalValue } = useGlobalContext();
  const { globalValue } = useGlobalContext();

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      setGlobalValue(user);
      console.log(globalValue);
      console.log('User signed in with Google:', user);
    } catch (error) {
      console.error(error);
    }
  };  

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
                  <form >
                    <input 
                      type="email"  
                      autoComplete='email'
                      required
                      placeholder="email" 
                      className='login-input' 
                    />
                    <input 
                      type="password" 
                      autoComplete='current-password'
                      required
                      placeholder="password" 
                      className='login-input' 
                    />
                     <button
                            type="submit"
                            className="login-button"
                        >
                           Sign In
                        </button>
                  </form>
                 
                </div>
                <div className='google-login-content' onClick={loginWithGoogle}>
                  <GoogleIcon fontSize="large"/>
                </div>
              </div>
              <div className='signupOutter'>
                <p>If you wish to signup with email <Link to={'/register'}>click here</Link>, for inquiries contact support team at <a href="mailto:goodtimedesign.team@gmail.com">goodtimedesign.team</a> or call us at +91 99584 79837</p>
              </div>
              <div className='upper-spacing-two'></div>
        </div>
  );
};

export default UserDashboard;
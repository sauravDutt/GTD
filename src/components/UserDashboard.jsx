// import { Link } from 'react-router-dom'
// import GoogleIcon from '@mui/icons-material/Google';
import {auth, googleProvider} from '../firebaseConfig';
import { signInWithPopup } from 'firebase/auth';
import { useGlobalContext } from './AppContext';
import { useNavigate } from 'react-router-dom';
// import { Unstable_Popup as Popup } from '@mui/base/Unstable_Popup';

const UserDashboard = () => {

  let navigate = useNavigate()

  const { setGlobalValue } = useGlobalContext();
  const { globalValue } = useGlobalContext();

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      setGlobalValue(user);
      console.log(globalValue);
      const name= result.user.displayName;
      const email= result.user.email;
      const photoURL= result.user.photoURL;
      localStorage.setItem('name', name);
      localStorage.setItem('email', email);
      localStorage.setItem('photoURL', photoURL);
      navigate('/user')
      window.location.reload()
    } catch (error) {
      console.error(error);
    }
  };  

  return (
    <div className="article-outter">
              <div className='upper-spacing'></div>
              <img src={process.env.PUBLIC_URL+"/img/podcast.png"} alt="Golf" className='login-img' />
              <div className='loginOutter'>
                <h1 className='login-heading'>Sign in with<mark><span onClick={loginWithGoogle}><strong>google.</strong></span></mark></h1>
              </div>
              <div className='upper-spacing-two'></div>
        </div>
  );
};

export default UserDashboard;
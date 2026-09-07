import React, { useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import GoogleIcon from '@mui/icons-material/Google';
import { doSignInWithEmailAndPassword, doSignInWithGoogle } from '../firebase/auth'
import {useAuth} from '../contexts/authContext'
const UserDashboard = () => {

    // const { userLoggedIn } = useAuth()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isSigningIn, setIsSigningIn] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    const onSubmit = async (e) => {
        e.preventDefault()
        if(!isSigningIn) {
            setIsSigningIn(true)
            await doSignInWithEmailAndPassword(email, password)
            //doSendEmailVerification()
            setErrorMessage('error')
        }
    }

    const onGoogleSignIn = (e) => {
        e.preventDefault()
        if (!isSigningIn) {
            setIsSigningIn(true)
            doSignInWithGoogle().catch(err => {
                setIsSigningIn(false)
            })
        }
    }
  return (
    <div className="article-outter">
      {/* {userLoggedIn && (<Navigate to={'/'} replace={true} />)} */}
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
                  <form  onSubmit={onSubmit}>
                    <input 
                      type="email"  
                      autoComplete='email'
                      required
                      value={email} 
                      onChange={(e) => { setEmail(e.target.value) }} 
                      placeholder="email" 
                      className='login-input' 
                    />
                    <input 
                      type="password" 
                      autoComplete='current-password'
                      required
                      value={password} onChange={(e) => { setPassword(e.target.value) }} 
                      placeholder="password" 
                      className='login-input' 
                    />
                    {errorMessage && (
                            <span>{errorMessage}</span>
                        )}
                     <button
                            type="submit"
                            disabled={isSigningIn}
                            className="login-button"
                        >
                            {isSigningIn ? 'Signing In...' : 'Sign In'}
                        </button>
                  </form>
                 
                </div>
                <div className='google-login-content'
                        onClick={(e) => { onGoogleSignIn(e) }}>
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
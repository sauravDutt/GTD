import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const User = () => {
    let navigate = useNavigate();

    useEffect(() => {
    if (!localStorage.getItem('name')) {
      navigate("/login");
    }
  });

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            localStorage.removeItem('name');
            localStorage.removeItem('email');
            localStorage.removeItem('photoURL');
            navigate('/login');
        } catch (error) {
            console.error("Error signing out: ", error);
        }
    };

    return(
        <div style={{marginTop: '100px'}}>
            <img src={localStorage.getItem('photoURL')} alt="UserImage" style={{width:"60px", height:"60px", borderRadius: '50px', marginLeft:"20px"}}/>
            <h1 style={{marginLeft: "20px"}}>
                {localStorage.getItem('name')}<br/>
                {localStorage.getItem('email')}
            </h1>
            <button onClick={handleSignOut}>Sign Out</button>
        </div>
    )
}

export default User;
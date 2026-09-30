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
        <div className="user-cr-outter">
            <div className="user-cr-img">
            <img src={localStorage.getItem('photoURL')} alt="UserImage" />
            </div>
            <div className="user-cr-info">
                <h1 >
                    {localStorage.getItem('name')}
                </h1>
                <button onClick={handleSignOut}>Signout</button>
            </div>
        </div>
    )
}

export default User;
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { useNavigate } from "react-router-dom";
import {useRef, useEffect } from "react";
import {db} from "../firebaseConfig";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { motion, MotionConfig } from "framer-motion";
import {useState} from "react";

const Modal = ({ isOpen, onClose, children}) => {
    if (!isOpen) return null;

    return (
        <div style={backdropStyle} onClick={onClose}>
        {/* stopPropagation prevents closing the modal when clicking inside its content */}
        <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
            <button style={closeButtonStyle} onClick={onClose}>&times;</button>
            {children}
        </div>
        </div>
    );
}  

const User = () => {
    const optionsRef = useRef(null);
    const showAbout = useRef(null);
    const [isDesignerModalOpen, setIsDesignerModalOpen] = useState(false);
    const [isDeveloperModalOpen, setIsDeveloperModalOpen] = useState(false);
    const [newAbout, setNewAbout] = useState("");
    const [designerData, setDesignerData] = useState([]);
    const [developerData, setDeveloperData] = useState([]);

    let navigate = useNavigate();
    const designerCollectionRef = collection(db, "designer");
    const developerCollectionRef = collection(db, "developer");
     const handleDesignerClick = async () => {
    try {
      await addDoc(designerCollectionRef, {
        name: localStorage.getItem('name'),
        email: localStorage.getItem('email'),
        photoURL: localStorage.getItem('photoURL'),
        about: localStorage.getItem('about')
      });
      localStorage.setItem('category', 'Designer');
      setIsDesignerModalOpen(false)
      if (optionsRef.current) {
      optionsRef.current.style.display = "none";
    }
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  }
  const handleDeveloperClick = async () => {
    try {
      await addDoc(developerCollectionRef, {
        name: localStorage.getItem('name'),
        email: localStorage.getItem('email'),
        photoURL: localStorage.getItem('photoURL'),
        about: localStorage.getItem('about')
      });
      
      setIsDeveloperModalOpen(false)
      if (optionsRef.current) {
      optionsRef.current.style.display = "none";
    }
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  }

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            localStorage.removeItem('name');
            localStorage.removeItem('email');
            localStorage.removeItem('photoURL');
            localStorage.removeItem('about');
            localStorage.removeItem('category')
            navigate('/login');
            window.location.reload()
        } catch (error) {
            console.error("Error signing out: ", error);
        }
    };

    useEffect(() => {
        
    const getData = async () => {
        const designerData = await getDocs(designerCollectionRef);
        const developerData = await getDocs(developerCollectionRef);
        setDesignerData(designerData.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
        setDeveloperData(developerData.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
        
    }
    getData();

    if (localStorage.getItem('name') === designerData.find(designer => designer.name === localStorage.getItem('name'))?.name) {
        localStorage.setItem('about', designerData.find(designer => designer.name === localStorage.getItem('name'))?.about);
    }
    if (localStorage.getItem('name') === developerData.find(developer => developer.name === localStorage.getItem('name'))?.name) {
        localStorage.setItem('about', developerData.find(developer => developer.name === localStorage.getItem('name'))?.about);
    }
    if (!localStorage.getItem('name')) {
      navigate("/login");
    }
    if (localStorage.getItem('about')) {
        optionsRef.current.style.display = "none"
      showAbout.current.style.display = "block";
    }
  });

 

    return(
        <MotionConfig transition={{ duration: 0.5 }}>
        <div className="user-cr">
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
        <div ref={optionsRef}>
            <h2>who are you?</h2>
            <div className="user-cr-choice">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.9 }} onClick={() => {setIsDesignerModalOpen(true); localStorage.setItem('category', 'Designer');}}>
                    <h1>Designer</h1>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.9 }} onClick={() => {setIsDeveloperModalOpen(true); localStorage.setItem('category', 'Manufacturing');}}>
                    <h1>Developer</h1>
                </motion.div>
            </div>
        </div>
        <div ref={showAbout} style={{display: "none", margin:"0 auto",marginTop: "15px", textAlign: "justify", width: "80%", borderRadius: "10px"}}>
            <h2 style={{fontFamily: "news", fontWeight:'300', fontSize: '35px', margin:'0', padding:'0', textAlign: 'left', color:'#00000084'}}>{localStorage.getItem('category')}</h2>
            <p style={{marginTop:"2px"}}>
                {localStorage.getItem('about')}
            </p>
            <button onClick={() => {setIsDesignerModalOpen(true)}} style={{float:"right"}}>Edit About</button>
        </div>
        
        </div>
        {/* Modal Component */}
      <Modal isOpen={isDesignerModalOpen} onClose={() => setIsDesignerModalOpen(false)}>
        <h2>Designer</h2>
        <p>Welcome <strong>{localStorage.getItem('name')}</strong> to the designers community, please tell us more about yourself.</p>
        <textarea
          value={newAbout}
          style={{width: "100%", height: "100px", marginBottom: "10px"}}
          onChange={(e) => {setNewAbout(e.target.value); localStorage.setItem('about', e.target.value); }}
          placeholder="Tell us about yourself..."
        />
        <button onClick={handleDesignerClick}>Submit</button>
      </Modal>
      <Modal isOpen={isDeveloperModalOpen} onClose={() => setIsDeveloperModalOpen(false)}>
        <h2>Developer</h2>
        <p>Welcome <strong>{localStorage.getItem('name')}</strong> to the developers community, please tell us more about yourself.</p>
        <textarea
          value={newAbout}
          style={{width: "100%", height: "100px", marginBottom: "10px"}}
          onChange={(e) => {setNewAbout(e.target.value); localStorage.setItem('about', e.target.value); }}
          placeholder="Tell us about yourself..."
        />
        <button onClick={handleDeveloperClick}>Submit</button>
      </Modal>
        </MotionConfig>
    )
}

export default User;

// Basic Inline Styles for demonstration
const backdropStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.28)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 9000
};

const modalStyle = {
  backgroundColor: '#fff',
  padding: '20px',
  borderRadius: '8px',
  maxWidth: '300px',
  width: '100%',
  position: 'relative'
};

const closeButtonStyle = {
  position: 'absolute',
  top: '10px',
  right: '10px',
  border: 'none',
  background: 'none',
  fontSize: '20px',
  cursor: 'pointer'
};
// import { useState, useRef } from "react";
// import PlayArrowIcon from '@mui/icons-material/PlayArrow';
// import PauseIcon from '@mui/icons-material/Pause';

import { useNavigate } from "react-router-dom";

const MusicPlay = () => {
    let navigate = useNavigate();
    // const[isPlaying, setIsPlaying] = useState(false);
    // const audioRef = useRef(null);

    // const togglePlay = () => {
    //     if(isPlaying) {
    //         audioRef.current.pause();
    //     } else {
    //         audioRef.current.play();
    //     }
    //     setIsPlaying(!isPlaying);
    // }

    return(
         <div className="music-outter" onClick={() => navigate("/dashboard")}>
            <h1>Manufacturers</h1>
            <h3>Buy Research backed Conceptual Designs</h3>
            <p>
                Buy Production ready conceptual designs and manufacturing rights.
            </p>
            {/* <audio ref={audioRef} src={process.env.PUBLIC_URL+"/music/backgroundMusic.mp3"} />
            <button onClick={togglePlay} className={isPlaying ? "musicActive" : "musicBtn"}>
                {isPlaying ? <PauseIcon style={{ fontSize: 30}}/> : <PlayArrowIcon style={{ fontSize: 30}}/>}
            </button> */}
        </div>
    )
} 

export default MusicPlay;
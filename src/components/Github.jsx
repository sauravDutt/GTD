// import GitHubIcon from '@mui/icons-material/GitHub

import { useNavigate } from "react-router-dom";

const Github = () => {
    let navigate = useNavigate();

    // const openInNewTab = (url) => {
    //     window.open(url, "_blank", "noreferrer");
    // };

    return(
         <div className="workOne-outter" onClick={() => navigate("/dashboard")}>
            <h1>Designers</h1>
            <h3>Monitize your Concept Designs</h3>
            <p>
                Upload your CAD or 3D renders with a PDS.
            </p>
            {/* <button onClick={() => openInNewTab("https://github.com/sauravDutt")}>
                <GitHubIcon style={{ fontSize: 30}} />
            </button> */}
        </div>
    )
} 

export default Github;
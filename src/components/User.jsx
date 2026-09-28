
import { useGlobalContext } from './AppContext';

const User = () => {

    const { globalValue } = useGlobalContext();
    console.log(globalValue);

    return(
        <div style={{marginTop: '100px'}}>
            <img src={globalValue.photoURL} alt="UserImage" style={{width:"60px", height:"60px", borderRadius: '50px', marginLeft:"20px"}}/>
            <h1 style={{marginLeft: "20px"}}>
                {globalValue.displayName}
            </h1>
        </div>
    )
}

export default User;
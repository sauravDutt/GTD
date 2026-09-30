

const User = () => {


    return(
        <div style={{marginTop: '100px'}}>
            <img src={localStorage.getItem('photoURL')} alt="UserImage" style={{width:"60px", height:"60px", borderRadius: '50px', marginLeft:"20px"}}/>
            <h1 style={{marginLeft: "20px"}}>
                {localStorage.getItem('name')}<br/>
                {localStorage.getItem('email')}
            </h1>
        </div>
    )
}

export default User;
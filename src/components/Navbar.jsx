

function Navbar(){
    return(
        <div className="Navbar" >
            <h2 style={{color:"white",fontSize:"30px"}}>Logo</h2>
            <div className="Navbar-list" >
                <select style={{padding:" 10px 20px",borderRadius:"5px"}} name="" id="">
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    
                </select>
            </div>
        </div>
    )
}


export default Navbar;
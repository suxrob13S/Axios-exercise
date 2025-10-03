import { Link } from "react-router-dom";

function Sidebar(){
    return(
        <div className="Sidebar" >
            <div className="Route-list" >
                <Link className="link" to={"/"} >Home</Link>
                <Link  className="link" to={"/about"} >About</Link>
                <Link  className="link" to={"/Informations"} >Infos</Link>
            </div>
        </div>
    )
}


export default Sidebar;
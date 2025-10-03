import { useRef } from "react";
import { PostUser } from "../services/userservice";



function Infos() {

    const nameInput = useRef()
    const emailInput = useRef()
    const avatarInput = useRef()
    const bioInput = useRef()
    const roleInput = useRef()



    async function PostAllUser() {
        let user = {
            name: nameInput.current.value,
            email: emailInput.current.value,
            avatar: avatarInput.current.value,
            bio: bioInput.current.value,
            role: roleInput.current.value
        }
        const res = await PostUser(user)  
       
    }
    return (
        <div className="Infos" >

            <div className="PostDiv" >
                <input ref={nameInput} type="text" placeholder="Enter your name" />
                <input ref={emailInput} type="text" placeholder="Enter your email" />
                <input ref={avatarInput} type="text" placeholder="Enter your avatar" />
                <input ref={bioInput} type="text" placeholder="Enter your bio" />
                <input ref={roleInput} type="text" placeholder="Enter your role" />
                <button onClick={PostAllUser} className="adduserBtn" >Add User</button>
            </div>

        </div>
    )
}


export default Infos;
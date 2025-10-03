import { useEffect, useRef, useState } from "react";
import { DeleteUser, getAllUser, UpdateUser } from "../services/userservice";
import Infos from "./Infos";

function Home(props) {
  const [users, setUsers] = useState([]);
  const [ismodal, setIsModal] = useState(false)
  const [updateUser, setUpdateUser] = useState();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState("");
  const [bio, setBio] = useState("");
  const [role, setRole] = useState("");


  async function fetchAllUser() {
    const res = await getAllUser();
    setUsers(res.data);
  }
  useEffect(() => {
    fetchAllUser();
  }, [])



  async function DeleteAllUser(id) {
    const res = await DeleteUser(id)


    fetchAllUser()
  }


  function UpdateModalUser(item) {
    setIsModal(true)
    setName(item.name)
    setEmail(item.email)
    setAvatar(item.avatar)
    setBio(item.bio)
    setRole(item.role)
  }

  async function UpdateAllUser(){
    const res  = await UpdateUser()
  }

  return (
    <>
      <div className="Home" >
        <div>
          <table className="Home-table" border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead >
              <tr  >
                <th  >Name</th>
                <th>Email</th>
                <th>Avatar</th>
                <th>Bio</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="tbody" >

              {
                users.map((item, index) => {
                  return (
                    <tr >
                      <th  >{item.name}</th>
                      <th>{item.email}</th>
                      <th>{item.avatar}</th>
                      <th>{item.bio}</th>
                      <th>{item.role}</th>
                      <th style={{ display: "flex", justifyContent: "space-around" }} >
                        <button className="DeleteBtn" onClick={() => DeleteAllUser(item.id)} >Delete</button>
                        <button className="UpdateBtn" onClick={() => UpdateModalUser(item)} >Update</button>
                      </th>
                    </tr>
                  )
                })
              }


            </tbody>
          </table>

        </div>
        <div style={ismodal ? { width: "20%", height: "50%", background: "green", position: "absolute", top: "30%", left: "49%", borderRadius: "15px", display: "block" } : { display: "none" }} >
          <input value={name} onChange={(e) => setName(e.target.value)} className="updateInput" type="text" />
          <input value={email} onChange={(e) => setName(e.target.value)} className="updateInput" type="text" />
          <input value={avatar} onChange={(e) => setName(e.target.value)} className="updateInput" type="text" />
          <input value={bio} onChange={(e) => setName(e.target.value)} className="updateInput" type="text" />
          <input value={role} onChange={(e) => setName(e.target.value)} className="updateInput" type="text" />
          <div style={{ display: "flex" }}>
            <button className="updateBtn" onClick={UpdateAllUser()} >Update</button>
            <button className="CloseBtn" onClick={() => setIsModal(false)}>Close</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home



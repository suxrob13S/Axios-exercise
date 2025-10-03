

import { data } from "autoprefixer";
import { api } from "./api";



export async function getAllUser() {
    try {
        const response = await api.get("/users");
        return response.data;
    }catch(err){
       alert(err)
    }
}


export async function PostUser(data){
    try{
        const response = await api.post("/users" , data)
        return response;
    }catch(err){
        alert(err)
    }
}

export async function DeleteUser(id){
    try{
        const response = await api.delete("/users/"+id)
        return response ;
    }catch(err){
        alert(err)
    }
}


export async function UpdateUser(id,data){
    try{
        const response = await api.put("/users/"+id,data )
        return response
    }catch(err){
        alert(err)
    }
}





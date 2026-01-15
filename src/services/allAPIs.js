import commonAPI from "./commonAPIs"
import { serverURL } from "./serverURL"

//1.register user 
export const registerUserAPI = async(reqBody)=>{
  return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})  
}
//2.Login User
export const loginUserAPI = async(reqBody)=>{
  return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})  
}

export const addEventAPI = async(reqBody,reqHeader)=>{
  return await commonAPI('POST',`${serverURL}/api/addevent`,reqBody,reqHeader)  
}

export const getEventAPI = async()=>{
  return await commonAPI('GET',`${serverURL}/api/getevent`,{},{})  
}
export const deleteEventAPI = async(id,reqHeader)=>{
  return await commonAPI('DELETE',`${serverURL}/api/delete/${id}`,{},reqHeader)  
}
export const updateEventAPI = async(id,reqBody,reqHeader)=>{
  return await commonAPI('PUT',`${serverURL}/api/update/${id}`,reqBody,reqHeader)  
}
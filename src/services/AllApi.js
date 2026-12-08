import AxiosConfig from "./AxiosConfig";
import { BASEURL } from "./BaseURL";

export const addUser = async(reqBody) => {
    return await AxiosConfig('post',`${BASEURL}/users`, reqBody)
}

export const getUsers = async() => {
    return await AxiosConfig('get',`${BASEURL}/users`,"")
}

export const deleteUser = async(id) => {
    return await AxiosConfig('delete',`${BASEURL}/users/${id}`,"")
}

export const updateUser = async(id,reqBody) => {
    return await AxiosConfig('put',`${BASEURL}/users/${id}`,reqBody)
}

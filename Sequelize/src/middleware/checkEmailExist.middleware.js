import usersModel from "../DB/model/users.model.js";

export async function checkEmailExist(email) {
    return await usersModel.findOne({ where: { email } })
}
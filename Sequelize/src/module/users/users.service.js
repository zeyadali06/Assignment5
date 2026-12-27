import { ValidationError } from "sequelize";
import { badRequestException, conflictException } from "../../common/exceptions/app.exceptions.js";
import usersModel from "../../DB/model/users.model.js";
import { checkEmailExist } from "../../middleware/checkEmailExist.middleware.js";

export async function signup(userData) {
    const result = await checkEmailExist(userData.email)

    if (result) {
        throw conflictException("Email already Exist")
    }

    try {
        const newUser = usersModel.build(userData)

        await newUser.save()

        return {
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        }
    } catch (error) {
        if (error instanceof ValidationError) {
            throw badRequestException("User Data is not Correct",
                {
                    errors: error.errors.map(err => err.message)
                }
            );
        }
    }
}

export async function updateUserData(userId, userData) {
    const result = await checkEmailExist(userData.email)

    if (result) {
        throw conflictException("Email already Exist")
    }

    try {
        userData.id = userId
        const [user, created] = await usersModel.upsert(userData, { validate: false })

        return {
            userStatus: created ? "created" : "updated",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        }
    } catch (error) {
        if (error instanceof ValidationError) {
            throw badRequestException("User Data is not Correct",
                {
                    errors: error.errors.map(err => err.message)
                }
            );
        }
    }
}

export async function findUserByEmail(userEmail) {
    const result = await checkEmailExist(userEmail)

    if (result) {
        return {
            user: {
                id: result.id,
                name: result.name,
                email: result.email,
                role: result.role,
                createdAt: result.createdAt,
                updatedAt: result.updatedAt,
            }
        }
    } else {
        return { message: "no user found" }
    }
}

export async function findUserById(userId) {
    const result = await usersModel.findByPk(userId)

    if (result) {
        return {
            user: {
                id: result.id,
                name: result.name,
                email: result.email,
                createdAt: result.createdAt,
                updatedAt: result.updatedAt,
            }
        }
    } else {
        return { message: "no user found" }
    }
}
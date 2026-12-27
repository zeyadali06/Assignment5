import { DataTypes, ValidationError, ValidationErrorItem } from "sequelize";
import { sequelize } from "../connection.js";

const usersModel = sequelize.define("users",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Name is required"
                },
                notEmpty: {
                    msg: "Name cannot be empty"
                },
            },
        },
        email: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Email is required"
                },
                notEmpty: {
                    msg: "Email cannot be empty"
                },
                isEmail: {
                    msg: "Email address is not valid"
                }
            },
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                checkPasswordLength(value) {
                    if (value.length <= 6) {
                        throw new Error("Password must be greater than 6 characters");
                    }
                },
            },
        },
        role: {
            type: DataTypes.ENUM("user", "admin"),
            defaultValue: "user",
            validate: {
                isIn: {
                    args: [["user", "admin"]],
                    msg: "Role must be either user or admin"
                }
            }
        },
    },
    {
        createdAt: true,
        updatedAt: true,
        hooks: {
            beforeCreate: checkNameLength
        }
    }
)

function checkNameLength(user) {
    if (user.name.length <= 2) {
        throw new ValidationError("Username must be greater than 2 characters",
            [{ message: "Username must be greater than 2 characters" }]
        );
    }
}

export default usersModel
import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connection.js";
import usersModel from "./users.model.js";

export default class postsModel extends Model { }

postsModel.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notNull: {
                msg: "Title is required"
            },
            notEmpty: {
                msg: "Title cannot be empty"
            },
        },
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
            notNull: {
                msg: "Content is required"
            },
            notEmpty: {
                msg: "Content cannot be empty"
            },
        },
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: usersModel,
            key: "id",
        },
        onUpdate: "RESTRICT",
        onDelete: "RESTRICT",
    }
},
    {
        sequelize,
        modelName: "posts",
        createdAt: true,
        updatedAt: true,
        paranoid: true,

    },
)
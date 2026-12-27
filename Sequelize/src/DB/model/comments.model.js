import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connection.js";
import postsModel from "./posts.model.js";
import usersModel from "./users.model.js";

export default class commentsModel extends Model { }

commentsModel.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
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
    postId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: postsModel,
            key: "id",
        },
        onUpdate: "RESTRICT",
        onDelete: "RESTRICT",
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
        modelName: "comments",
        createdAt: true,
        updatedAt: true,
    }
)
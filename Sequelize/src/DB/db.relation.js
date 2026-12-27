import commentsModel from "./model/comments.model.js";
import postsModel from "./model/posts.model.js";
import usersModel from "./model/users.model.js";

usersModel.hasMany(postsModel, {
    foreignKey: {
        allowNull: false,
        name: "userId",
    },
    onUpdate: "RESTRICT",
    onDelete: "RESTRICT"
});

postsModel.belongsTo(usersModel, {
    foreignKey: {
        allowNull: false,
        name: "userId",
    },
    onUpdate: "RESTRICT",
    onDelete: "RESTRICT"
});


postsModel.hasMany(commentsModel, {
    foreignKey: {
        allowNull: false,
        name: "postId",
    },
    onUpdate: "RESTRICT",
    onDelete: "RESTRICT"
});

commentsModel.belongsTo(postsModel, {
    foreignKey: {
        allowNull: false,
        name: "postId",
    },
    onUpdate: "RESTRICT",
    onDelete: "RESTRICT"
});


usersModel.hasMany(commentsModel, {
    foreignKey: {
        allowNull: false,
        name: "userId",
    },
    onUpdate: "RESTRICT",
    onDelete: "RESTRICT"
});

commentsModel.belongsTo(usersModel, {
    foreignKey: {
        allowNull: false,
        name: "userId",
    },
    onUpdate: "RESTRICT",
    onDelete: "RESTRICT"
});


export default ""
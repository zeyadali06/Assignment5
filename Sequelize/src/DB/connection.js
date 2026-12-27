import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("blog_app_sequelize", "root", "", {
    host: "localhost",
    port: 3306,
    pool: {
        max: 10,
    },
    dialect: "mysql",

})

export async function testDBConnection() {
    try {
        await sequelize.authenticate();
        console.log("DB Connected");
    } catch (error) {
        console.log("DB Failed");
        console.log(error);
    }
}

export async function DBSync(obj = { alter: false, force: false }) {
    try {
        await sequelize.sync(obj);
    } catch (error) {
        console.log("DB Sync Failed");
        console.log(error);
    }
}
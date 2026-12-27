import { config } from 'dotenv';

config({ path: 'Assignments/Assignment5/Sequelize/src/config/.dev.env' })

export const PORT = Number(process.env.PORT) || 3000
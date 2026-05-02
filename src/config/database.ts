import {DataSource} from "typeorm";
import dotenv from "dotenv";
import {User} from "../models/user";
import {Plan} from "../models/plan";
import {Subscription} from "../models/subscription";
import {UsageRecord} from "../models/usageRecord";

dotenv.config();

const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || "5432"),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [User, Plan, Subscription, UsageRecord,],
    synchronize: true,
    logging: false,
});

export default AppDataSource;
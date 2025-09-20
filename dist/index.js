import express from "express";
import dotenv from "dotenv";
import connectDatabase from "./config/database.js";
import Express from "./services/Express.js";
dotenv.config();
const StartServer = async () => {
    try {
        const app = express();
        const PORT = process.env.PORT || 3000;
        app.use(express.json());
        app.use(express.urlencoded({ extended: true }));
        await connectDatabase();
        await Express(app);
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }
    catch (error) {
        console.error(" Server Error:", error);
        process.exit(1);
    }
};
StartServer();

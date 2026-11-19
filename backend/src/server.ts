import "dotenv/config"
import app from "./app";
import  ENV_CONFIG  from "./config/env.config";
import { connnectDatabase } from "./config/db.config";

const PORT = ENV_CONFIG.PORT;
const DB_URI = ENV_CONFIG.DB_URI!


//* connect Database
const startServer = async () => {
    try {
        await connnectDatabase(DB_URI);

        app.listen(PORT, () => {
            console.log(`server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
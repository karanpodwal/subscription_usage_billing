import express, { Application } from 'express';
import AppDataSource from './config/database';
import routes from './routes/routes';

const app: Application = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api", routes);

// Initialize database and start server
AppDataSource.initialize()
    .then(() => {
        console.log("Database connected successfully");
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error: any) => {
        console.error("Error connecting to the database", error);
    });

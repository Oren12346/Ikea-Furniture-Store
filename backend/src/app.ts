import express from "express";
import cors from "cors";
import furnitureTypeRoutes from "./5-routes/furniture-types-routes";
import furnitureRoutes from "./5-routes/furnitures-routes";


const app = express();

// Allows the React frontend to call this backend.
app.use(cors());

// Parses JSON requests. FormData requests are handled by multer in the routes.
app.use(express.json());

// All API routes are mounted under /api.
app.use("/api", furnitureTypeRoutes);
app.use("/api", furnitureRoutes);

// Serves uploaded images from the same folder used by multer.
app.use("/images",express.static("src/assets/images"));


// Handles routes that do not exist.
app.use("/{*splat}", (request, response) => {
    response.status(404).send("Route not found.");
});

// Central error handler for unexpected backend errors.
app.use((err: any, request: express.Request, response: express.Response, next: express.NextFunction) => {
    console.error("REAL ERROR:", err);

    response.status(500).json({
        message: err?.message || String(err),
        code: err?.code,
        errno: err?.errno,
        sqlMessage: err?.sqlMessage,
        sqlState: err?.sqlState,
        stack: err?.stack
    });
});

export default app;























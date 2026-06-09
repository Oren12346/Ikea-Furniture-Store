import "dotenv/config";
import app from "./app";

const port = 4000;

// Starts the Express backend server.
app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
});
import multer from "multer";

// Configures where uploaded images are saved and how their filenames are created.
const storage = multer.diskStorage({
    destination: (request, file, callback) => {

        // This folder must match the static images folder in app.ts.
        callback(null, "src/assets/images")
    },

    filename: (request, file, callback) => {
        // Date.now makes the filename unique and prevents overriding files with the same name.
        const uniqueName = Date.now() + "-" + file.originalname
        callback(null, uniqueName);
    }
});

const upload = multer({ storage });

export default upload;
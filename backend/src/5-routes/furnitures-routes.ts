import express from "express";
import upload from "../2-utils/upload";
import furnitureController from "../4-controllers/furniture-controller";

const router = express.Router();

router.get("/furnitures", furnitureController.getAllFurnitures);

router.get("/furnitures/:code", furnitureController.getOneFurniture);

router.delete("/furnitures/:code", furnitureController.deleteFurniture)

// upload.single("image") handles the optional image file before the controller runs.
router.put("/furnitures/:code", upload.single("image"), furnitureController.updatedFurniture)

// upload.single("image") saves the uploaded image and adds request.file.
router.post("/furnitures", upload.single("image"), furnitureController.addFurniture)
  



export default router;
import express, { Request, Response, NextFunction } from "express";
import furnitureService from "../3-services/furniture-service";

const router = express.Router();


// Returns all furniture types for the frontend select input.
router.get("/furniture-types", async (request: Request, response: Response, next: NextFunction) => {
    try {
        const types = await furnitureService.getAllFurnitureTypes();
        response.json(types);
    }
    catch(err){
        next(err)
    }
});

router.delete("/furnitures/:code", async (request:Request,response: Response, next: NextFunction)=>{
    try {
        const codeParam = request.params.code;

        if (!codeParam) {
            response.status(400).send("Missing code");
            return;
        }

        const code = +codeParam;
        await furnitureService.deleteFurniture(code);
        response.sendStatus(204);
    }
    catch(err){
        next(err);
    }
})




export default router;
import { NextFunction, Request, Response } from "express";
import furnitureService from "../3-services/furniture-service";
import FurnitureModel from "../1-models/furniture-model";


async function getAllFurnitures(request: Request, response: Response, next: NextFunction) {
    try {
        const furnitures = await furnitureService.getAllFurnitures();
        response.json(furnitures);
    }
    catch (err) {
        next(err);
    }
}

async function getOneFurniture(request: Request, response: Response, next: NextFunction) {
    try {

        // The furniture code is taken from the route parameter.
        const codeParam = request.params.code;

        if (!codeParam) {
            response.status(400).send("Missing code");
            return;
        }

        const code = +codeParam;


        const furniture = await furnitureService.getOneFurniture(code);
        if (!furniture) {
            response.status(404).send("Furniture not found");
            return;
        }

        response.json(furniture);
    }
    catch (err) {
        next(err)
    }
}

async function deleteFurniture(request: Request, response: Response, next: NextFunction) {
    try {
        const codeParam = request.params.code;

        if (!codeParam) {
            response.status(400).send("Missing code");
            return;
        }

        const code = +codeParam;
        await furnitureService.deleteFurniture(code)
        response.status(200).send("The furniture has been deleted")
    }
    catch (err) {
        next(err);
    }
};

async function updatedFurniture(request: Request, response: Response, next: NextFunction) {
    try {

        const codeParam = request.params.code;

        if (!codeParam) {
            response.status(400).send("Missing code");
            return;
        }
        const code = +codeParam;

        // With FormData, regular fields arrive in request.body and the file arrives in request.file.
        const furniture = request.body as FurnitureModel;
        furniture.code = code;

        // If a new image was uploaded, use its new filename. Otherwise keep the old imageName from the body.
        if (request.file) {
            furniture.imageName = request.file.filename
        }
        else {
            furniture.imageName = request.body.imageName
        }
        const updatedFurniture = await furnitureService.updatedFurniture(furniture);
        response.status(200).json(updatedFurniture)
    }
    catch (err) {
        next(err);
    }
};


async function addFurniture(request: Request, response: Response, next: NextFunction) {
    try {

        const furniture = request.body as FurnitureModel;

        // multer saves the image and exposes its generated filename on request.file.
        if (request.file) {
            furniture.imageName = request.file.filename
        }

        // Basic server-side validation before inserting into the database.
        if (
            furniture.typeId == null ||
            !furniture.dimensions ||
            !furniture.color ||
            furniture.price == null
        ) {
            response.status(400).send("Missing required fields.");
            return;
        }

        const addedFurniture = await furnitureService.addFurniture(furniture);
        response.status(201).json(addedFurniture);
    }
    catch (err) {
        console.error("POST /furnitures error:", err);
        next(err);
    }
};

export default {
    getAllFurnitures,
    getOneFurniture,
    deleteFurniture,
    updatedFurniture,
    addFurniture
};
import axios from "axios";
import FurnitureModel from "../models/FurnitureModel";
import FurnitureTypeModel from "../models/FurnitureTypeModel";
import appConfig from "./app.config";

// Gets all furniture items from the backend.
async function getAllFurnitures(): Promise<FurnitureModel[]> {
    const response = await axios.get(appConfig.furnitureUrl);
    return response.data;
}

// Gets the furniture type list used by the select inputs.
async function getAllFurnitureTypes(): Promise<FurnitureTypeModel[]> {
    const response = await axios.get(appConfig.furnitureTypesUrl);
    return response.data;
}

// Sends FormData because adding furniture can include an image file.
async function addFurniture(formData: FormData): Promise<FurnitureModel> {
    const response = await axios.post(appConfig.furnitureUrl, formData);
    return response.data;
}

// Deletes one furniture item by its code.
async function deleteFurniture(code: number): Promise<void> {
    await axios.delete(appConfig.furnitureUrl + code);
}

// Gets one furniture item before editing it.
async function getOneFurniture(code: number): Promise<FurnitureModel | undefined> {
    const response = await axios.get(appConfig.furnitureUrl + code);
    return response.data;
}

// Updates furniture by code and sends FormData so the image can be optional.
async function updatedFurniture(code: number, formData: FormData): Promise<FurnitureModel> {
    const response = await axios.put(appConfig.furnitureUrl + code,formData);
    return response.data;
}

const furnitureService = {
    getAllFurnitures,
    getAllFurnitureTypes,
    addFurniture,
    deleteFurniture,
    getOneFurniture,
    updatedFurniture
};

export default furnitureService;
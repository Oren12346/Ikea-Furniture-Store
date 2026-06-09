import dal from "../2-utils/dal";
import FurnitureModel from "../1-models/furniture-model";
import FurnitureTypeModel from "../1-models/furniture-type-model";
import fs from "fs/promises";
import path from "path";

// Returns all furniture types for the frontend select list.
async function getAllFurnitureTypes(): Promise<FurnitureTypeModel[]> {
    const sql = `
        SELECT typeId, typeName
        FROM furniture_types
        ORDER BY typeName
    `;

    const result = await dal.execute(sql);
    return result as FurnitureTypeModel[];
}

async function deleteFurniture(code: number): Promise<void> {
    // First get the furniture so we know which image file belongs to it.
    const oldFurniture = await getOneFurniture(code);

    const sql = `DELETE FROM furnitures WHERE code = ?`;
    await dal.execute(sql, [code]);

    if (!oldFurniture) {
        return
    }

    // Delete the image file from the folder after the DB row is deleted.
    if (oldFurniture.imageName) {
        try {
            const oldImagePath = path.join(process.cwd(), "src","assets","images", oldFurniture.imageName);
            await fs.unlink(oldImagePath);

        }
        catch (err) {
            console.log("Image file was not deleted:", err);
        }
    }

}




async function getAllFurnitures(): Promise<FurnitureModel[]> {
    const sql = `
        SELECT
            f.code,
            f.typeId,
            ft.typeName,
            f.dimensions,
            f.color,
            f.price,
            f.imageName
        FROM furnitures f
        JOIN furniture_types ft
            ON f.typeId = ft.typeId
    `;

    const result = await dal.execute(sql);
    return result as FurnitureModel[];
}

async function addFurniture(furniture: FurnitureModel): Promise<FurnitureModel> {
    const sql = `
        INSERT INTO furnitures (typeId, dimensions, color, price,imageName)
         VALUES (?, ?, ?, ?,?)
    `;

    const params = [
        furniture.typeId,
        furniture.dimensions,
        furniture.color,
        furniture.price,
        furniture.imageName
    ];

    const info: any = await dal.execute(sql, params);

    // Save the new auto-increment id back on the returned model.
    furniture.code = info.insertId;

    return furniture;
}

async function getOneFurniture(code: number): Promise<FurnitureModel | undefined> {
    const sql = `
    SELECT
        f.code,
        f.typeId,
        ft.typeName,
        f.dimensions,
        f.color,
        f.price,
        f.imageName
    FROM furnitures f
    JOIN furniture_types ft
        ON f.typeId = ft.typeId
    WHERE f.code = ?
`;
    const furniture = await dal.execute(sql, [code]) as FurnitureModel[];
    return furniture[0];
}

async function updatedFurniture(furniture: FurnitureModel): Promise<FurnitureModel> {
    // Get the current furniture before updating, mainly to compare image names.
    const oldFurniture = await getOneFurniture(furniture.code!);

    if (!oldFurniture) {
        throw new Error("Furniture not found.");
    }

    const sql = `UPDATE furnitures
SET
    typeId = ?,
    dimensions = ?,
    color = ?,
    price = ?,
    imageName = ? 
WHERE code = ?`

    await dal.execute(sql, [
        furniture.typeId,
        furniture.dimensions,
        furniture.color,
        furniture.price,
        furniture.imageName,
        furniture.code
    ]);


    // If the image was replaced, remove the old image file from the images folder.
    if (oldFurniture.imageName && oldFurniture.imageName !== furniture.imageName) {
        try {
            const oldImagePath = path.join(__dirname, "..", "assets", "images", oldFurniture.imageName);
            await fs.unlink(oldImagePath);
        }
        catch (err) {
            console.log("Old image was not deleted:", err);
        }
    }

    return furniture;




}


export default {
    getAllFurnitureTypes,
    getAllFurnitures,
    addFurniture,
    deleteFurniture,
    getOneFurniture,
    updatedFurniture

};
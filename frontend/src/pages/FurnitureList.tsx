import { useEffect, useState } from "react";
import FurnitureModel from "../models/FurnitureModel";
import furnitureService from "../services/FurnitureService";
import { useNavigate } from "react-router-dom";
import "./FurnitureList.css"
import appConfig from "../services/app.config";

function FurnitureList() {
    const [furnitures, setFurnitures] = useState<FurnitureModel[]>([]);

    // Loads all furniture items when the list page opens.
    useEffect(() => {
        furnitureService
            .getAllFurnitures()
            .then(data => setFurnitures(data))
            .catch(err => console.log(err));


    }, []);

    const navigate = useNavigate();

    // Sends the user to the edit page with the selected furniture code in the URL.
    function editItem(code: number): void {
        navigate("/edit-furniture/" + code);
    }

    async function deleteItem(code: number): Promise<void> {
        try {
            const ok = window.confirm("Are you sure?");
            if (!ok) return;

            await furnitureService.deleteFurniture(code);

            // Update the local state after deletion so the UI changes without a full refresh.
            setFurnitures(prev => prev.filter(f => f.code !== code));
        }
        catch (err) {
            console.log(err);
        }
    }


    return (
        <main>
        <div className="list-card" >
            <h2 className="edit-title">Furniture List </h2>

            <table className="styled-table">
                <thead>
                    <tr>
                        <th>Code</th>
                        <th>Type Id</th>
                        <th>Dimensions</th>
                        <th> Furniture Name</th>
                        <th>Color</th>
                        <th>Price</th>
                        <th>Actions</th>
                        <th>Edit</th>
                        <th>Image</th>
                    </tr>
                </thead>
                 
                <tbody>
                    {furnitures.map(furniture => (
                        <tr key={furniture.code}>
                            <td>{furniture.code}</td>
                            <td>{furniture.typeId}</td>
                            <td>{furniture.dimensions}</td>
                            <td>{furniture.typeName}</td>
                            <td>{furniture.color}</td>
                            <td>{furniture.price}</td>
                            <td>
                                <button
                                    onClick={() => furniture.code !== undefined && deleteItem(furniture.code)}
                                >Delete</button>
                            </td>
                            <td>
                                <button onClick={() => furniture.code !== undefined && editItem(furniture.code)}>Edit</button>
                            </td>
                            <td className="image-cell">
                                {furniture.imageName && (
                                    <img
                                        className="furniture-image"
                                        src={appConfig.furnitureImageUrl + furniture.imageName}
                                    />
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </main>
    );

}

export default FurnitureList;
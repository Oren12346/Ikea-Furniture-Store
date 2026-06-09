import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FurnitureModel from "../models/FurnitureModel";
import furnitureService from "../services/FurnitureService";
import FurnitureTypeModel from "../models/FurnitureTypeModel";
import "./AddFurniture.css"


function AddFurniture() {
    // Holds the regular text/number fields of the furniture form.
    const [furniture, setFurniture] = useState<FurnitureModel>({
        typeId: 0,
        dimensions: "",
        color: "",
        price: 0,
        typeName: ""
    });


    const [furnitureTypes, setFurnitureTypes] = useState<FurnitureTypeModel[]>([])

    // Loads furniture types once when the component opens, so the select can show real DB values.
    useEffect(() => {
        furnitureService
            .getAllFurnitureTypes()
            .then(data => setFurnitureTypes(data))
            .catch(err => console.log(err));
    }, []);

    // Updates the furniture state for text, select and number inputs.
    function handleChange(args: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>): void {
        const { name, value } = args.target;

        setFurniture({
            ...furniture,
            [name]: name === "typeId" || name === "price" ? Number(value) : value
        });
    }

    // The selected image file is stored separately because it is not a regular DB field yet.
    const [imageFile, setImageFile] = useState<File | null>(null);

    function handleImageChange(args: React.ChangeEvent<HTMLInputElement>): void {
        const file = args.target.files?.[0];

        if (!file) return;

        setImageFile(file);
    }

    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");


    // Validates the form before sending the request to the backend.
    function validateForms() {

        if (furniture.typeId === 0) {
            setErrorMessage("Missing Type")
            return false
        }
        if (furniture.dimensions.trim() === "") {
            setErrorMessage("Missing dimensions");
            return false
        }

        if (furniture.color.trim() === "") {
            setErrorMessage("Missing color");
            return false
        }

        if (furniture.price <= 0) {
            setErrorMessage("Price must be greater than 0");
            return false
        }


        if (imageFile === null) {
            setErrorMessage("Missing image");
            return false
        }

        return true

    }

    const navigate = useNavigate()

    async function send(): Promise<void> {
        try {
            // Clear old messages before a new submit attempt.
            setSuccessMessage("")
            setErrorMessage("")

            const isValid = validateForms()
            if (isValid === false) {
                return
            }

            // FormData is required because the request includes a file upload.
            const formData = new FormData();
            formData.append("typeId", furniture.typeId.toString());

            formData.append("dimensions", furniture.dimensions)
            formData.append("color", furniture.color)
            formData.append("price", furniture.price.toString())

            if (imageFile) {
                formData.append("image", imageFile);
            }


            await furnitureService.addFurniture(formData);
            setSuccessMessage("Furniture added successfully");
            setTimeout(() => {

                navigate("/furniture-List",);

            }, 1000)

        }
        catch (err) {
            console.log(err);
        }
    }

    return (
        <div className="add-furniture-card">
            <h2 className="add-furniture-title">Add Furniture</h2>

            <label>Type Id:</label>
            <select name="typeId" value={furniture.typeId} onChange={handleChange}>
                <option value={0}>Choose Type</option>

                {furnitureTypes.map(type => (
                    <option key={type.typeId} value={type.typeId}>
                        {type.typeName}
                    </option>
                ))}
            </select>

            <label>Dimensions:</label>
            <input type="text" name="dimensions" onChange={handleChange} />

            <label>Color:</label>
            <input type="text" name="color" onChange={handleChange} />

            <label>Price:</label>
            <input type="number" name="price" onChange={handleChange} />

            <label>Picture:</label>
            <input type="file" name="image" onChange={handleImageChange} />

            <button className="add-furniture-button" onClick={send}>Add</button>

            {/* User feedback appears on the page instead of using alert popups. */}
            {successMessage && <p className="success-message">{successMessage}</p>}
            {errorMessage && <p className="error-message">{errorMessage}</p>}
        </div>
    );
}

export default AddFurniture;
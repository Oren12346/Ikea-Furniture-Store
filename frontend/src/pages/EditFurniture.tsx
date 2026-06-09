import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import furnitureService from "../services/FurnitureService";
import FurnitureModel from "../models/FurnitureModel";
import "./EditFurniture.css"




function EditFurniture() {

    // Holds the furniture data loaded from the backend for editing.
    const [furniture, setFurniture] = useState<FurnitureModel>({
        code: 0,
        typeId: 0,
        dimensions: "",
        color: "",
        price: 0,
        imageName: "",
        typeName: ""

    });

    const params = useParams();

    if (!params.code) {
        return <div>Missing code</div>;
    }
    const code = +params.code;

    // Loads the existing furniture item according to the code from the URL.
    useEffect(() => {
        furnitureService
            .getOneFurniture(code)
            .then(data => {
                if (data) {
                    setFurniture(data);
                }
            })
            .catch(err => console.log(err));


    }, [code]);

    // Updates the furniture state when the user edits the form fields.
    function handleChange(args: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>): void {
        const { name, value } = args.target;

        setFurniture({
            ...furniture,
            [name]: name === "typeId" || name === "price" ? +value : value
        });

    }

    // New image is optional in edit mode, so it stays null if the user does not choose a file.
    const [imageFile, setImageFile] = useState<File | null>(null);

    function handleImageChange(args: React.ChangeEvent<HTMLInputElement>): void {
        const file = args.target.files?.[0];

        if (!file) return;

        setImageFile(file);
    }

    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");


    // Validates editable fields before sending the update request.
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

        return true

    }

    const navigate = useNavigate()

    async function save(): Promise<void> {
        try {
            // Clear old messages before validating and saving again.
            setSuccessMessage("")
            setErrorMessage("")

            const isValid = validateForms()
            if (isValid === false) {
                return
            }


            // FormData allows updating regular fields and optionally replacing the image.
            const formData = new FormData();
            formData.append("typeId", furniture.typeId.toString());

            formData.append("dimensions", furniture.dimensions)
            formData.append("color", furniture.color)
            formData.append("price", furniture.price.toString())

            // Send the old image name so the backend can keep it if no new image was selected.
            formData.append("imageName", furniture.imageName || "")

            if (imageFile) {
                formData.append("image", imageFile);
            }
            await furnitureService.updatedFurniture(code, formData)


            setSuccessMessage("Furniture updated successfully");
            setTimeout(() => {

                navigate("/furniture-List")

            }, 1000);
        }
        catch (err) {
            console.log(err);
        }
    }

    return (<div className="edit-furniture"><h2>Edit Furniture {code} - {furniture.typeName} </h2>
        <div className="form-group">
            <label >TypeId</label>
            <input type="text" name="TypeId" value={furniture.typeId} />
        </div>


        <div className="form-group"><label >dimensions</label>
            <input type="text" name="dimensions" value={furniture.dimensions} onChange={handleChange} />
        </div>

        <div className="form-group"><label >Color</label>
            <input type="text" name="color" value={furniture.color} onChange={handleChange} />
        </div>


        <div className="form-group">  <label >Price</label>
            <input type="number" name="price" value={furniture.price} onChange={handleChange} />
        </div>


        <div className="form-group"> <label>Picture:</label>
            <input type="file" name="image" onChange={handleImageChange} />
        </div>

        <button className="save-button" onClick={save}>Save</button>

        {/* User feedback appears on the page instead of using alert popups. */}
        {successMessage && <p className="success-message">{successMessage}</p>}
        {errorMessage && <p className="error-message">{errorMessage}</p>}

    </div>
    );
}



export default EditFurniture;
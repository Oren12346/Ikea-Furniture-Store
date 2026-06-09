class FurnitureModel {
    public code?: number;
    public typeId: number = 0;
    public dimensions: string = "";
    public color: string = "";
    public price: number = 0;

    // imageName is created by the backend after the uploaded file is saved.
    public imageName?: string;

    // typeName comes from the JOIN query with the furniture_types table.
    public typeName: string = "";
}

export default FurnitureModel;
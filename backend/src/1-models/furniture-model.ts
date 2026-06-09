class FurnitureModel {
    public code?: number;
    public typeId: number = 0;
    public dimensions: string = "";
    public color: string = "";
    public price: number = 0;

    // Stores only the saved image file name, not the image file itself.
    public imageName?: string;

    public constructor(
        typeId: number,
        dimensions: string,
        color: string,
        price: number,
        imageName: string

    ) {
        this.typeId = typeId;
        this.dimensions = dimensions;
        this.color = color;
        this.price = price;
        this.imageName=imageName;
    }
}




export default FurnitureModel;
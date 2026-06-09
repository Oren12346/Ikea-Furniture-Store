class AppConfig {
    // Base backend API URL.
    public apiUrl = "http://localhost:4000/api/";

    public furnituresUrl = this.apiUrl + "furnitures/";
    public furnitureTypesUrl = this.apiUrl + "furniture-types/";
}

const appConfig = new AppConfig();

export default appConfig;
class AppConfig {
    // Central API URLs used by the frontend services.
    public furnitureUrl = "http://localhost:4000/api/furnitures/";
    public furnitureTypesUrl = "http://localhost:4000/api/furniture-types/";

    // Base URL for images served statically from the backend.
    public furnitureImageUrl= "http://localhost:4000/images/"
}

const appConfig = new AppConfig();

export default appConfig;
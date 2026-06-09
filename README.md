# IKEA Furniture Store

A full-stack furniture management project built with React, TypeScript, Node.js, Express, MySQL, and file uploads.

The system allows users to view furniture items, add new furniture with an image, edit furniture details, optionally replace an image, and delete furniture together with its related image file.

## Technologies Used

### Frontend
- React
- TypeScript
- React Router
- Axios
- CSS
- Vite

### Backend
- Node.js
- Express
- TypeScript
- MySQL
- Multer for image uploads
- CORS

### Tools
- Postman
- MySQL Workbench
- Git / GitHub

## Main Features

- Display all furniture items in a styled furniture list.
- Add a new furniture item with required image upload.
- Edit existing furniture details.
- Replace an image during edit only if a new image is selected.
- Keep the old image when editing without selecting a new image.
- Delete furniture from the database.
- Delete the related image file from the server folder when furniture is deleted.
- Form validation for required fields.
- Success and error messages displayed on the page instead of browser alerts.
- Static image serving from the backend.

## Project Structure

```txt
ikea furniture
├── backend
│   ├── src
│   │   ├── 1-models
│   │   ├── 2-utils
│   │   ├── 3-services
│   │   ├── 4-controllers
│   │   ├── 5-routes
│   │   ├── assets/images
│   │   ├── app.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
│
├── frontend
│   ├── src
│   │   ├── models
│   │   ├── pages
│   │   ├── services
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
└── database
    └── ikea-furniture.sql



    Database Setup
Open MySQL Workbench.
Import the database file from:
database/ikea-furniture.sql
Make sure the database includes the required tables:
furniture_types
furnitures
Check that the backend database connection details match your local MySQL settings.
Backend Setup

Open a terminal inside the backend folder:

cd backend

Install dependencies:

npm install

Run the backend server:

npm start

The backend should run on:

http://localhost:4000

Main backend routes:

GET    /api/furnitures
GET    /api/furnitures/:code
POST   /api/furnitures
PUT    /api/furnitures/:code
DELETE /api/furnitures/:code
GET    /api/furniture-types

Uploaded images are served from:

http://localhost:4000/images/<image-name>
Frontend Setup

Open a second terminal inside the frontend folder:

cd frontend

Install dependencies:

npm install

Run the frontend:

npm start

The frontend should open on:

http://localhost:5173
Postman

A Postman collection is included with the project files.

Use it to test the backend routes, especially:

GET all furniture items
GET one furniture item
POST furniture with form-data and image
PUT furniture with optional image update
DELETE furniture
GET furniture types

For image upload requests, use form-data and send the image field with the name:

image
Important Notes
Run the backend before using the frontend.
The frontend API URLs point to http://localhost:4000.
Uploaded images are saved in the backend images folder.
When editing furniture without selecting a new image, the old image is kept.
When editing furniture with a new image, the database is updated with the new image name.
When deleting furniture, the related image file is deleted from the images folder.
Author

Oren Meshulam
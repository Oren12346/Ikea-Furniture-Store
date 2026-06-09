import AddFurniture from "./pages/AddFurniture";
import FurnitureList from "./pages/FurnitureList";
import EditFurniture from "./pages/EditFurniture";
import { NavLink, Routes, Route } from "react-router-dom";
import "./index.css"

function App() {
    return (
        <>
            {/* Main layout header - stays visible on all pages. */}
            <header className="Main">
                <h1>Furniture Store</h1>

                {/* Navigation links between the main pages. */}
                <nav>
                    <NavLink to="/add-furniture">Add Furniture</NavLink>
                    <NavLink to="/furniture-list">Furniture List</NavLink>
                </nav>
            </header>

            {/* Page content changes according to the current route. */}
            <main className="page-content">
                <Routes>

                    <Route path="/" element={<FurnitureList />} />

                    <Route path="add-furniture" element={<AddFurniture />} />

                    <Route path="furniture-list" element={<FurnitureList />} />

                    <Route path="/edit-furniture/:code" element={<EditFurniture />} />

                </Routes>
            </main>

        </>


    );
}

export default App;
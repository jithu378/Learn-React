import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./components/Register";
import Login from "./components/Login";
import ViewBooks from "./components/ViewBook";
import ComingSoon from "./components/ComingSoon";
import AddBook from "./components/addBook";

function App() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/viewBooks" element={<ViewBooks />} />
                <Route path="/addBooks" element={<AddBook />} />
                <Route path="/categories" element={<ComingSoon />} />
                <Route path="/about" element={<ComingSoon />} />
                <Route path="/contact" element={<ComingSoon />} />
                <Route path="/profile" element={<ComingSoon />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
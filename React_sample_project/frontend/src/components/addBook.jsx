import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { BASEURL } from "../config";
import "./AddBook.css";

function AddBook() {

    const navigate = useNavigate();

    const [book, setBook] = useState({
        book_name: "",
        book_price: "",
        stock: "",
        image: null
    });

    const [loading, setLoading] = useState(false);
    const [preview, setPreview] = useState(null);

    // Handle input changes
    const changed = (e) => {

        const { name, value, files } = e.target;

        if (name === "image") {

            const file = files[0];

            setBook({
                ...book,
                image: file
            });

            if (file) {
                setPreview(URL.createObjectURL(file));
            }

        } else {

            setBook({
                ...book,
                [name]: value
            });

        }
    };


    // Submit book details
    const sendData = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            let token = localStorage.getItem("accessToken");

            const formData = new FormData();

            formData.append("book_name", book.book_name);
            formData.append("book_price", book.book_price);
            formData.append("stock", book.stock);

            if (book.image) {
                formData.append("image", book.image);
            }

            let res;

            try {

                res = await axios.post(
                    `${BASEURL}api/book/`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

            } catch (error) {

                if (error.response?.status !== 401) {
                    throw error;
                }

                // Refresh expired access token
                const refreshResult = await axios.post(
                    `${BASEURL}auth/refresh`,
                    {},
                    {
                        withCredentials: true
                    }
                );

                token = refreshResult.data.accessToken;

                localStorage.setItem("accessToken", token);

                // Retry request with new token
                res = await axios.post(
                    `${BASEURL}api/book/`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

            }

            console.log(res.data);

            alert("Book added successfully!");

            navigate("/viewBooks");

        } catch (error) {

            console.log(
                error.response?.data || error.message
            );

            if (error.response?.status === 401) {
                localStorage.removeItem("accessToken");
                navigate("/login");
            } else {

                alert(
                    error.response?.data?.message ||
                    "Unable to add book. Please try again."
                );

            }

        }

    };


    return (

        <div className="addbook-page">

            <div className="addbook-container">

                <div className="addbook-header">

                    <div>
                        <span className="addbook-eyebrow">
                            BOOKHAVEN COLLECTION
                        </span>

                        <h1>Add a New <em>Book.</em></h1>

                        <p>
                            Expand your collection with another great story.
                        </p>
                    </div>

                    <Link to="/viewBooks" className="addbook-back">
                        ← BACK TO BOOKS
                    </Link>

                </div>


                <form onSubmit={sendData} className="addbook-form">

                    <div className="addbook-fields">

                        <div className="addbook-field">
                            <label>BOOK TITLE</label>

                            <input
                                type="text"
                                name="book_name"
                                placeholder="Enter book title"
                                value={book.book_name}
                                onChange={changed}
                                required
                            />
                        </div>


                        <div className="addbook-row">

                            <div className="addbook-field">
                                <label>BOOK PRICE</label>

                                <input
                                    type="number"
                                    name="book_price"
                                    placeholder="Enter price"
                                    value={book.book_price}
                                    onChange={changed}
                                    min="0"
                                    step="0.01"
                                    required
                                />
                            </div>


                            <div className="addbook-field">
                                <label>AVAILABLE STOCK</label>

                                <input
                                    type="number"
                                    name="stock"
                                    placeholder="Enter quantity"
                                    value={book.stock}
                                    onChange={changed}
                                    min="0"
                                    step="1"
                                    required
                                />
                            </div>

                        </div>


                        <div className="addbook-field">

                            <label>BOOK COVER IMAGE</label>

                            <input
                                type="file"
                                name="image"
                                accept="image/*"
                                onChange={changed}
                            />

                        </div>


                        <button
                            type="submit"
                            className="addbook-submit"
                            disabled={loading}
                        >
                            {loading ? "ADDING BOOK..." : "ADD BOOK TO COLLECTION"}
                            <span>→</span>
                        </button>

                    </div>


                    <div className="addbook-preview">

                        <span className="preview-label">
                            BOOK COVER PREVIEW
                        </span>

                        {preview ? (

                            <img
                                src={preview}
                                alt="Book cover preview"
                            />

                        ) : (

                            <div className="preview-placeholder">
                                <span>B.</span>
                                <p>YOUR BOOK COVER</p>
                            </div>

                        )}

                        <small>
                            Preview of your selected book cover.
                        </small>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default AddBook;
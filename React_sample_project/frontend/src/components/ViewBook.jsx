import axios from "axios";
import { useEffect, useState } from "react";
import { BASEURL } from "../config";
import { useNavigate } from "react-router-dom";
import "./ViewBooks.css";

function ViewBooks() {

    const [useBook, setBook] = useState([]);
    const navigate = useNavigate();

    // Existing book fetching and authentication logic
    const fetchBooks = async () => {
        try {
            let token = localStorage.getItem("accessToken");
            let result;

            try {
                result = await axios.get(`${BASEURL}/api/book`,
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

            }

            const refreshResult = await axios.post(
                `${BASEURL}/api/user/refresh`,
                {},
                { withCredentials: true }
            );

            token = refreshResult.data.accessToken;
            localStorage.setItem("accessToken", token);

            result = await axios.get(`${BASEURL}/api/book/`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setBook(result.data);

        }
        catch (error) {

            console.log(error);
            localStorage.removeItem("accessToken");
            navigate("/login");

        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    return (

        <div className="bookhaven-store">

            {/* NAVBAR */}

            <nav className="store-navbar">

                <a href="/viewBooks" className="store-logo">
                    BOOK<span>HAVEN</span><b>.</b>
                </a>

                <div className="store-nav-links">
                    <a href="/viewBooks" className="active">BOOKS</a>
                    <a href="/">ABOUT</a>
                </div>

                <div className="store-nav-right">
                    <span>YOUR READING SPACE</span>
                </div>

            </nav>


            {/* HERO SECTION */}

            <section className="store-hero">

                <div className="store-hero-content">

                    <span className="store-eyebrow">
                        THE BOOKHAVEN COLLECTION
                    </span>

                    <h1>
                        Find your next<br />
                        <span>great read.</span>
                    </h1>

                    <p>
                        Explore stories, discover new ideas,
                        and find books worth remembering.
                    </p>

                </div>

                <div className="store-hero-decoration">

                    <div className="hero-circle hero-circle-one"></div>
                    <div className="hero-circle hero-circle-two"></div>

                    <div className="hero-decoration-text">
                        OPEN A BOOK.<br />
                        OPEN A WORLD.
                    </div>

                </div>

            </section>


            {/* BOOK COLLECTION */}

            <section className="store-collection">

                <div className="collection-heading">

                    <div>
                        <span className="collection-eyebrow">
                            EXPLORE OUR LIBRARY
                        </span>

                        <h2>
                            Discover <span>books.</span>
                        </h2>
                    </div>

                    <p>
                        {useBook.length} BOOKS IN COLLECTION
                    </p>

                </div>


                {/* BOOK GRID */}

                <div className="book-grid">

                    {useBook.map((c) => (

                        <div className="store-book-card" key={c._id}>

                            <div className="store-book-image">

                                <img
                                    src={`${BASEURL}/${c.image}`}
                                    alt={c.book_name}
                                />

                                <span className="book-stock-badge">
                                    {c.stock > 0 ? "AVAILABLE" : "OUT OF STOCK"}
                                </span>

                            </div>


                            <div className="store-book-details">

                                <h3>{c.book_name}</h3>

                                <div className="store-book-bottom">

                                    <div>
                                        <span className="book-price-label">
                                            PRICE
                                        </span>

                                        <p className="book-price">
                                            ₹{c.book_price}
                                        </p>
                                    </div>

                                    <span className="book-stock">
                                        {c.stock} IN STOCK
                                    </span>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </section>


            {/* FOOTER */}

            <footer className="store-footer">

                <a href="/viewBooks" className="store-footer-logo">
                    BOOKHAVEN.
                </a>

                <p>
                    Every great story begins with turning a page.
                </p>

                <span>
                    BOOKHAVEN © 2026
                </span>

            </footer>

        </div>

    );
}

export default ViewBooks;
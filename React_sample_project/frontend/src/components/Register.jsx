import { useState } from "react";
import { BASEURL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./Register.css";

function Register() {

    const navigate = useNavigate();

    let [user, setUser] = useState({
        username: "",
        useremail: "",
        userpassword: ""
    });

    // Controls password visibility
    const [showPassword, setShowPassword] = useState(false);

    // This function executes whenever the user types something in an input field
    const changed = (e) => {

        // Get the name and value of the input field
        let { name, value } = e.target;

        // Update the state with the new input value
        // ...user preserves the existing values
        // [name]: value updates the corresponding field dynamically
        setUser({ ...user, [name]: value });

    };

    // This function executes when the registration form is submitted
    const sendData = async (e) => {

        // Prevent the browser from refreshing the page after form submission
        e.preventDefault();

        try {

            // Send user registration details to the Express backend using POST
            const res = await axios.post(
                `${BASEURL}/api/user/register`,
                user
            );

            // Display the response received from the backend
            console.log(res.data);
            navigate("/login");

        }
        catch (error) {

            // Display the backend error response or general error message
            console.log(error.response?.data || error.message);

        }
    };

    return (

        <div className="bookhaven-page">

            <div className="container-fluid">

                <div className="row min-vh-100">

                    {/* LEFT: BRAND AND BOOKSTORE VISUAL */}
                    <div className="col-lg-6 bookhaven-visual">

                        <div className="visual-inner">

                            {/* Brand */}
                            <div className="brand-logo">
                                BOOK<span>HAVEN</span>
                                <span className="brand-dot">.</span>
                            </div>

                            <div className="visual-main">

                                <span className="eyebrow">
                                    YOUR PERSONAL BOOKSTORE
                                </span>

                                <h1>
                                    Find your next
                                    <br />
                                    <span>great read.</span>
                                </h1>

                                <p className="visual-description">
                                    Explore stories that move you,
                                    ideas that inspire you, and books
                                    that stay with you forever.
                                </p>

                                {/* Decorative book composition */}
                                <div className="featured-books">

                                    <div className="featured-book book-a">
                                        <div className="book-top">01 / FICTION</div>
                                        <div className="book-title">
                                            THE ART
                                            <br />
                                            OF
                                            <br />
                                            STORY
                                            <br />
                                            TELLING
                                        </div>
                                        <div className="book-author">
                                            BOOKHAVEN EDITION
                                        </div>
                                    </div>

                                    <div className="featured-book book-b">
                                        <div className="book-top">02 / IDEAS</div>
                                        <div className="book-title">
                                            THINK
                                            <br />
                                            BEYOND
                                        </div>
                                        <div className="book-author">
                                            A WORLD OF IDEAS
                                        </div>
                                    </div>

                                    <div className="featured-book book-c">
                                        <div className="book-top">03 / CLASSICS</div>
                                        <div className="book-title">
                                            ENDLESS
                                            <br />
                                            CHAPTERS
                                        </div>
                                        <div className="book-author">
                                            TIMELESS STORIES
                                        </div>
                                    </div>

                                </div>

                                <div className="visual-bottom">
                                    <span>READ MORE. DISCOVER MORE.</span>
                                    <span>EST. 2026</span>
                                </div>

                            </div>

                        </div>

                    </div>


                    {/* RIGHT: REGISTRATION FORM */}
                    <div className="col-lg-6 bookhaven-form-area">

                        <div className="form-wrapper">

                            <div className="form-top">
                                <span>ALREADY A MEMBER?</span>

                                <a href="/login">
                                    SIGN IN
                                    <span className="arrow"> →</span>
                                </a>
                            </div>

                            <div className="register-content">

                                <div className="form-intro">

                                    <span className="form-label-top">
                                        JOIN OUR COMMUNITY
                                    </span>

                                    <h2>
                                        Your story
                                        <br />
                                        starts here<span>.</span>
                                    </h2>

                                    <p>
                                        Create an account and make room
                                        for your next favourite book.
                                    </p>

                                </div>


                                <form onSubmit={sendData}>

                                    {/* Full Name */}
                                    <div className="book-input-group">

                                        <label>FULL NAME</label>

                                        <input
                                            type="text"
                                            name="username"
                                            placeholder="Enter your full name"
                                            onChange={changed}
                                            required
                                        />

                                    </div>


                                    {/* Email */}
                                    <div className="book-input-group">

                                        <label>EMAIL ADDRESS</label>

                                        <input
                                            type="email"
                                            name="useremail"
                                            placeholder="you@example.com"
                                            onChange={changed}
                                            required
                                        />

                                    </div>


                                    {/* Password */}
                                    <div className="book-input-group">

                                        <label>PASSWORD</label>

                                        <div className="password-wrapper">

                                            <input
                                                type={showPassword ? "text" : "password"}
                                                name="userpassword"
                                                placeholder="Create a password"
                                                onChange={changed}
                                                required
                                            />

                                            <button
                                                type="button"
                                                className="password-toggle"
                                                onClick={() => setShowPassword(!showPassword)}
                                            >
                                                {showPassword ? "HIDE" : "SHOW"}
                                            </button>

                                        </div>

                                    </div>


                                    {/* Register Button */}
                                    <button
                                        type="submit"
                                        className="book-register-button"
                                    >
                                        CREATE ACCOUNT
                                        <span> →</span>
                                    </button>

                                </form>


                                <div className="form-footer">

                                    <p>
                                        By creating an account, you're
                                        joining a community of readers.
                                    </p>

                                    <div className="footer-line"></div>

                                    <span>BOOKHAVEN © 2026</span>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Register;
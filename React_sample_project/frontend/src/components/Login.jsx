import { useState } from "react";
import axios from "axios";
import { BASEURL } from "../config";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    // Existing login state
    let [user, setUser] = useState({
        useremail: "",
        userpassword: ""
    });

    const [showPassword, setShowPassword] = useState(false);

    // Existing input handler - unchanged
    const changed = (e) => {

        let { name, value } = e.target;

        setUser({ ...user, [name]: value });

    };

    // Existing login function - unchanged
    const sendData = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                `${BASEURL}/api/user/login`,
                user,
                { withCredentials: true }
            );

            localStorage.setItem("accessToken", res.data.accessToken);

            console.log(res.data);
            navigate("/viewBooks");

        }
        catch (error) {

            console.log(error.response?.data || error.message);

        }
    };

    return (

        <div className="midnight-login-page">

            {/* HEADER */}

            <header className="midnight-header">

                <a href="/" className="midnight-logo">
                    BOOK<span>HAVEN</span><b>.</b>
                </a>

                <div className="midnight-header-right">

                    <span>NEW HERE?</span>

                    <a href="/">
                        CREATE ACCOUNT <span>↗</span>
                    </a>

                </div>

            </header>


            {/* MAIN CONTENT */}

            <main className="midnight-main">


                {/* LEFT SECTION */}

                <section className="midnight-showcase">

                    <div className="midnight-showcase-content">

                        <div className="midnight-eyebrow">
                            <span></span>
                            THE ART OF READING
                        </div>


                        <h1>
                            Somewhere<br />
                            between the<br />
                            <span>pages.</span>
                        </h1>


                        <p className="midnight-description">
                            Find your next favourite story.
                            Explore new perspectives.
                            Let every page take you somewhere extraordinary.
                        </p>


                        {/* DECORATIVE BOOK DISPLAY */}

                        <div className="midnight-book-display">

                            <div className="midnight-book midnight-book-one">

                                <div className="midnight-book-decoration">
                                    B.
                                </div>

                                <span>THE COLLECTION</span>

                                <strong>
                                    THE<br />
                                    ART OF<br />
                                    STORIES
                                </strong>

                                <small>BOOKHAVEN EDITION</small>

                            </div>


                            <div className="midnight-book midnight-book-two">

                                <span>VOL. 02</span>

                                <strong>
                                    BEYOND<br />
                                    THE<br />
                                    HORIZON
                                </strong>

                                <small>A WORLD OF IDEAS</small>

                            </div>


                            <div className="midnight-book midnight-book-three">

                                <span>CLASSICS</span>

                                <strong>
                                    TIMELESS<br />
                                    WORDS
                                </strong>

                                <small>FOREVER REMEMBERED</small>

                            </div>

                        </div>


                        <div className="midnight-showcase-footer">

                            <span>TURN THE PAGE.</span>

                            <span>DISCOVER MORE.</span>

                        </div>

                    </div>

                </section>


                {/* RIGHT SECTION */}

                <section className="midnight-login-section">

                    <div className="midnight-login-card">


                        <div className="midnight-card-top">

                            <span className="midnight-card-label">
                                MEMBER ACCESS
                            </span>

                            <div className="midnight-card-number">
                                01 / 01
                            </div>

                        </div>


                        <div className="midnight-login-heading">

                            <span>WELCOME BACK</span>

                            <h2>
                                Good to see<br />
                                <em>you again.</em>
                            </h2>

                            <p>
                                Your next great read is waiting for you.
                            </p>

                        </div>


                        {/* LOGIN FORM */}

                        <form onSubmit={sendData}>

                            <div className="midnight-input-group">

                                <label htmlFor="useremail">
                                    EMAIL ADDRESS
                                </label>

                                <input
                                    id="useremail"
                                    type="email"
                                    name="useremail"
                                    placeholder="Enter your email address"
                                    onChange={changed}
                                    required
                                />

                            </div>


                            <div className="midnight-input-group">

                                <label htmlFor="userpassword">
                                    PASSWORD
                                </label>

                                <div className="midnight-password-wrapper">

                                    <input
                                        id="userpassword"
                                        type={showPassword ? "text" : "password"}
                                        name="userpassword"
                                        placeholder="Enter your password"
                                        onChange={changed}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="midnight-password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? "HIDE" : "SHOW"}
                                    </button>

                                </div>

                            </div>


                            <button
                                type="submit"
                                className="midnight-signin-button"
                            >

                                <span>SIGN IN TO BOOKHAVEN</span>

                                <span className="midnight-button-arrow">
                                    →
                                </span>

                            </button>

                        </form>


                        <div className="midnight-card-footer">

                            <span className="midnight-footer-symbol">
                                B.
                            </span>

                            <p>
                                Every story deserves<br />
                                another chapter.
                            </p>

                        </div>


                    </div>


                    <div className="midnight-copyright">
                        BOOKHAVEN © 2026
                    </div>

                </section>

            </main>

        </div>

    );

}

export default Login;
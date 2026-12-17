import { Link, useLocation } from "react-router-dom";
import StoreNavbar from "./StoreNavbar";
import "./ComingSoon.css";

function ComingSoon() {

    const location = useLocation();

    const pageDetails = {
        "/categories": {
            number: "01",
            name: "Categories",
            eyebrow: "EXPLORE THE LIBRARY",
            title: "Discover your next favourite genre.",
            description: "We're building a collection of genres and carefully organised books to help you find your next great read."
        },

        "/about": {
            number: "02",
            name: "About Us",
            eyebrow: "THE STORY BEHIND BOOKHAVEN",
            title: "Every great story has a beginning.",
            description: "Our story is still being written. Soon, you'll discover more about BookHaven, our vision and our love for books."
        },

        "/contact": {
            number: "03",
            name: "Contact",
            eyebrow: "LET'S TALK BOOKS",
            title: "We'd love to hear from you.",
            description: "We're preparing a better way for readers to reach us. Our contact experience will be available soon."
        },

        "/profile": {
            number: "04",
            name: "My Account",
            eyebrow: "YOUR PERSONAL READING SPACE",
            title: "Your reading journey starts here.",
            description: "We're creating a personal space to make your BookHaven experience even better."
        }
    };

    const page = pageDetails[location.pathname] || {
        number: "00",
        name: "New Experience",
        eyebrow: "BOOKHAVEN",
        title: "Something new is on its way.",
        description: "We're working on a new experience for our readers."
    };

    return (

        <div className="under-development-page">

            <StoreNavbar />

            <main className="development-main">

                {/* LEFT SECTION */}

                <section className="development-content">

                    <div className="development-top-label">
                        <span className="development-label-line"></span>
                        BOOKHAVEN / {page.name.toUpperCase()}
                    </div>

                    <div className="development-badge">
                        <span className="development-live-dot"></span>
                        CURRENTLY UNDER DEVELOPMENT
                    </div>

                    <h1>
                        {page.title}
                    </h1>

                    <p className="development-description">
                        {page.description}
                    </p>

                    <div className="development-info">

                        <div className="development-info-icon">
                            i
                        </div>

                        <div>
                            <strong>We're working on it.</strong>
                            <p>
                                This page is not ready just yet.
                                Check back soon for updates.
                            </p>
                        </div>

                    </div>

                    <Link
                        to="/viewBooks"
                        className="development-button"
                    >
                        EXPLORE AVAILABLE BOOKS
                        <span>→</span>
                    </Link>

                    <div className="development-bottom-note">
                        <span>GOOD THINGS TAKE TIME.</span>
                        <span>EST. 2026</span>
                    </div>

                </section>


                {/* RIGHT SECTION */}

                <section className="development-visual">

                    <div className="visual-decoration visual-decoration-one"></div>
                    <div className="visual-decoration visual-decoration-two"></div>

                    <div className="visual-top">

                        <span>DEVELOPMENT STATUS</span>

                        <span>
                            PAGE {page.number} / 04
                        </span>

                    </div>


                    <div className="development-poster">

                        <div className="poster-top">
                            <span>BOOKHAVEN</span>
                            <span>NEW EXPERIENCE</span>
                        </div>

                        <div className="poster-content">

                            <span className="poster-eyebrow">
                                {page.eyebrow}
                            </span>

                            <h2>
                                UNDER
                                <span>DEVELOPMENT</span>
                            </h2>

                            <div className="poster-divider"></div>

                            <div className="poster-coming">
                                <span>COMING</span>
                                <span>SOON<span className="poster-dot">.</span></span>
                            </div>

                        </div>

                        <div className="poster-bottom">

                            <div>
                                <span className="poster-status-dot"></span>
                                IN PROGRESS
                            </div>

                            <span>CHAPTER {page.number}</span>

                        </div>

                    </div>


                    <div className="visual-bottom">
                        <span>MORE TO DISCOVER</span>
                        <span>BOOKHAVEN © 2026</span>
                    </div>

                </section>

            </main>

        </div>

    );
}

export default ComingSoon;
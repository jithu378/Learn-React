import { Link, useLocation } from "react-router-dom";
import StoreNavbar from "./StoreNavbar";
import BookScene from "./BookScene";
import "./ComingSoon.css";

function ComingSoon() {

    const location = useLocation();

    const pageNames = {
        "/categories": "Categories",
        "/about": "About Us",
        "/contact": "Contact",
        "/profile": "My Account"
    };

    const pageName = pageNames[location.pathname] || "Something New";

    const pageContent = {
        "/categories": {
            eyebrow: "EXPLORE THE LIBRARY",
            first: "Every genre",
            second: "has a world.",
            description: "We're organising a collection of stories, knowledge and discoveries for every kind of reader."
        },

        "/about": {
            eyebrow: "OUR STORY",
            first: "Every book",
            second: "has a beginning.",
            description: "We're preparing to share the story behind BookHaven and our love for reading."
        },

        "/contact": {
            eyebrow: "LET'S CONNECT",
            first: "Every great",
            second: "story connects.",
            description: "Our contact experience is being prepared. We'll soon make it easier to get in touch with us."
        },

        "/profile": {
            eyebrow: "YOUR PERSONAL SPACE",
            first: "Your reading",
            second: "journey awaits.",
            description: "A personal space for your BookHaven experience is currently being created."
        }
    };

    const content = pageContent[location.pathname] || {
        eyebrow: "BOOKHAVEN EXCLUSIVE",
        first: "Something",
        second: "beautiful is coming.",
        description: "There's more to discover at BookHaven."
    };

    return (

        <div className="coming-soon-page">

            <StoreNavbar />

            <main className="chapter-main">

                <section className="chapter-copy">

                    <div className="chapter-eyebrow">
                        <span></span>
                        {content.eyebrow}
                    </div>

                    <h1>
                        {content.first}<br />
                        <em>{content.second}</em>
                    </h1>

                    <p className="chapter-description">
                        {content.description}
                    </p>

                    <div className="chapter-status">
                        <span className="chapter-status-dot"></span>
                        CURRENTLY UNDER DEVELOPMENT
                    </div>

                    <Link
                        to="/viewBooks"
                        className="chapter-button"
                    >
                        EXPLORE OUR BOOKS
                        <span>→</span>
                    </Link>

                    <div className="chapter-caption">
                        BOOKHAVEN — EVERY STORY DESERVES A PLACE.
                    </div>

                </section>


                <section className="chapter-visual">

                    <div className="visual-label">
                        THE ART OF READING
                    </div>

                    <BookScene />

                    <div className="visual-bottom-label">
                        A WORLD BETWEEN THE PAGES
                    </div>

                </section>

            </main>

        </div>

    );

}

export default ComingSoon;
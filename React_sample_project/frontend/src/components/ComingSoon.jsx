import { Link, useLocation } from "react-router-dom";
import StoreNavbar from "./StoreNavbar";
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

    return (

        <div className="coming-soon-page">

            <StoreNavbar />

            <main className="coming-soon-content">

                <div className="coming-soon-decoration">
                    <span>B.</span>
                </div>

                <div className="coming-soon-label">
                    <span></span>
                    BOOKHAVEN EXCLUSIVE
                </div>

                <h1>
                    Something<br />
                    <em>beautiful</em> is<br />
                    being written.
                </h1>

                <p className="coming-soon-description">
                    We're carefully preparing our {pageName.toLowerCase()} experience.
                    There's more to discover at BookHaven.
                </p>

                <div className="coming-soon-status">
                    <span className="status-dot"></span>
                    CURRENTLY UNDER DEVELOPMENT
                </div>

                <Link to="/viewBooks" className="coming-soon-button">
                    EXPLORE OUR BOOKS <span>→</span>
                </Link>

                <div className="coming-soon-footer">
                    EVERY GREAT EXPERIENCE STARTS WITH A STORY.
                </div>

            </main>

        </div>

    );
}

export default ComingSoon;
import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./StoreNavbar.css";

function StoreNavbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (

        <nav className="store-navbar">

            <div className="store-navbar-inner">

                <NavLink to="/viewBooks" className="store-logo" onClick={closeMenu}>
                    BOOK<span>HAVEN</span><b>.</b>
                </NavLink>


                <button
                    className={`store-menu-toggle ${menuOpen ? "menu-active" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>


                <div className={`store-nav-links ${menuOpen ? "show-menu" : ""}`}>

                    <NavLink to="/viewBooks" onClick={closeMenu}>
                        HOME
                    </NavLink>

                    <NavLink to="/viewBooks" onClick={closeMenu}>
                        BOOKS
                    </NavLink>

                    <NavLink to="/categories" onClick={closeMenu}>
                        CATEGORIES
                    </NavLink>

                    <NavLink to="/about" onClick={closeMenu}>
                        ABOUT US
                    </NavLink>

                    <NavLink to="/contact" onClick={closeMenu}>
                        CONTACT
                    </NavLink>

                    <NavLink
                        to="/profile"
                        className="store-account-link"
                        onClick={closeMenu}
                    >
                        MY ACCOUNT
                    </NavLink>

                </div>

            </div>

        </nav>

    );
}

export default StoreNavbar;
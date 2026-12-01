import './Navbar.css'

function NavbarFunction() {

    return (
        <nav className="navbar">

            <div className="logo">
                JB <span>DEVS</span>
            </div>

            <ul className="nav-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>

            <button className="nav-btn">
                Profile
            </button>

        </nav>
    );

}

export default NavbarFunction;
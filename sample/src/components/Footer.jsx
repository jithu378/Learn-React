import './Footer.css'

function Footer() {

    return (
        <footer className="footer">

            <div className="footer-content">

                <div className="footer-brand">
                    <h2>JB <span>DEVS</span></h2>
                    <p>Building ideas into digital experiences.</p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>

                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>

                <div className="footer-social">
                    <h3>Connect With Us</h3>

                    <a href="https://github.com/jithu378">GitHub</a>
                    <a href="https://www.linkedin.com/in/jithu-biju-/">LinkedIn</a>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 JB Devs. All Rights Reserved.</p>
            </div>

        </footer>
    )

}

export default Footer
import { NavLink } from 'react-router-dom'
import 'css/footer.css'

const footerLinks = [
    { label: 'Home', to: '/' },
    { label: 'Collection', to: '/collection' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
]

function Footer() {
    return (
        <footer className="footer">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Top Section */}
                <div className="footer-top">

                    {/* Brand */}
                    <div className="footer-brand">
                        <NavLink to="/" className="footer-logo">
                            <span>Hindia</span>
                            <strong>Living</strong>
                        </NavLink>

                        <p className="footer-description">
                            Thoughtful furniture for modern living.
                            Designed with simplicity, comfort, and character.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="footer-navigation">
                        <span className="footer-heading">
                            Explore
                        </span>

                        <nav className="footer-links">
                            {footerLinks.map((item) => (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    className="footer-link"
                                >
                                    {item.label}
                                </NavLink>
                            ))}
                        </nav>
                    </div>

                    {/* Contact */}
                    <div className="footer-contact">
                        <span className="footer-heading">
                            Get in touch
                        </span>

                        <a
                            href="mailto:hello@hindialiving.com"
                            className="footer-contact-link"
                        >
                            hello@hindialiving.com
                        </a>

                        <span className="footer-location">
                            Jakarta, Indonesia
                        </span>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="footer-bottom">

                    <span className="footer-copyright">
                        © {new Date().getFullYear()} Hindia Living
                    </span>

                    <div className="footer-socials">
                        <a
                            href="#"
                            aria-label="Instagram"
                            className="footer-social"
                        >
                            Instagram
                        </a>

                        <a
                            href="#"
                            aria-label="Pinterest"
                            className="footer-social"
                        >
                            Pinterest
                        </a>

                        <a
                            href="#"
                            aria-label="Facebook"
                            className="footer-social"
                        >
                            Facebook
                        </a>
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default Footer
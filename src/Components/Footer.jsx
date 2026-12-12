
import './App.css'
import { FaInstagram, FaFacebook } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";

let Footer = () => {

    return (
        <footer className="anime-footer">
            <div className="footer-container">
                <div className="footer-about">
                    <h1>MY<span>SHOP</span></h1>
                    <p>
                        Explore the world of anime. Discover your
                        favorite anime series, movies and characters on this site
                        all in one place .
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="">Home</a></li>
                        <li><a href="">Products</a></li>
                        <li><a href="">Grocery</a></li>
                        <li><a href="">Home-Equement</a></li>
                        <li><a href="">All Category</a></li>
                    </ul>
                </div>

                <div className="footer-links">
                    <ul>
                        <li><a href="">Modiles</a></li>
                        <li><a href="">Watch</a></li>
                        <li><a href="">Danmy</a></li>
                        <li><a href="">Laptop</a></li>
                        <li><a href="">Formal Shart</a></li>
                    </ul>
                </div>

                <div className="footer-social">
                    <h3>Follow us</h3>
                    <div className="social-icons">
                        <a href="https://www.instagram.com/s_o_n_u_m_a_h_a_r_a_n_a/?hl=en"><FaInstagram /></a>
                        <a href="https://www.facebook.com/"><FaFacebook /></a>
                        <a href="https://web.telegram.org/k/">Teligram</a>
                        <a href="https://github.com/Sonu-maharana"><IoLogoGithub /></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p> © 2026 MyShop. All Rights Reserved.</p>
                <p>Made with ❤️ for fashion Lovers</p>
            </div>

        </footer>
    )
}


export default Footer;

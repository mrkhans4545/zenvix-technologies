import { useState, useEffect } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { ArrowUpRight, Menu, X, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import Logo from "./Logo";
import { companyContact } from "../data/site";
const nav = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Process", "/process"],
];
export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="header">
        <div className="container nav-wrap">
          <Logo />
          <nav
            id="main-nav"
            className={open ? "nav nav-open" : "nav"}
            aria-label="Main navigation"
          >
            {nav.map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            <Link
              className="nav-mobile-cta"
              to="/contact"
              onClick={() => setOpen(false)}
            >
              Contact us <ArrowUpRight size={16} />
            </Link>
          </nav>
          <Link className="button button-small nav-cta" to="/contact">
            Contact us <ArrowUpRight size={16} />
          </Link>
          <button
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="main-nav"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
        >
          <Outlet />
        </motion.div>
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <Logo />
              <p className="footer-note">
                Innovating Technology.
                <br />
                Empowering Businesses.
              </p>
            </div>
            <div className="footer-cta">
              <span className="eyebrow">HAVE A GOOD ONE IN MIND?</span>
              <Link to="/contact">
                Let’s make it real <ArrowUpRight />
              </Link>
            </div>
          </div>
          <div className="footer-grid">
            <div>
              <span className="footer-label">Explore</span>
              <Link to="/about">About us</Link>
              <Link to="/services">Services</Link>
              <Link to="/projects">Projects</Link>
              <Link to="/process">Our process</Link>
            </div>
            <div>
              <span className="footer-label">Get in touch</span>
              <a href="mailto:support@zenvixtechnologies.com">
                support@zenvixtechnologies.com
              </a>
              <a href={`tel:${companyContact.phone.replace(/\s/g, "")}`}>
                {companyContact.phone}
              </a>
              <a
                className="footer-address"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyContact.address)}`}
              >
                {companyContact.address}
              </a>
              <Link to="/contact">Start a project</Link>
            </div>
            <div>
              <span className="footer-label">Start a conversation</span>
              <a href="mailto:support@zenvixtechnologies.com">
                <Mail size={18} /> Email our team
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Zenvix Technologies. All rights
              reserved.
            </span>
            <div>
              <Link to="/privacy">Privacy policy</Link>
              <Link to="/terms">Terms & conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

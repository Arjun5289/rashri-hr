import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import classes from "./Header.module.css";
import logo from "../assets/rashri-logo.png";
import { Burger } from "@mantine/core";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(window.scrollY);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={classes.headerContainer}
      style={{
        position: "fixed",
        top: visible ? "0" : "-80px",
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: "top 0.3s ease",
        padding: "0.5rem 1rem",
        backgroundColor: "#fff",
        boxShadow: "0px 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      <div className={classes.headerInner}>
        <img
          src={logo}
          alt="Rashri HR Logo"
          className={classes.logo}
          style={{ height: "65px", objectFit: "contain" }}
        />
        <Burger
          opened={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className={classes.burger}
          hiddenFrom="sm"
          aria-label="Toggle navigation"
        />
        <nav
          className={`${classes.navLinks} ${mobileMenuOpen ? classes.showMobile : ""}`}
        >
          <Link to="/" className={classes.navLink}>
            Home
          </Link>
          <Link to="/about" className={classes.navLink}>
            About
          </Link>
          <Link to="/services" className={classes.navLink}>
            Services
          </Link>
          <Link to="/contact" className={classes.navLink}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;

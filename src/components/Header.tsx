import { Link } from 'react-router-dom';
import { useState } from 'react';
import classes from './Header.module.css';
import logo from '../assets/rashri-logo.png';
import { Burger } from '@mantine/core';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className={classes.headerContainer}
      data-aos="fade-down"
      data-aos-duration="600"
    >
      <div className={classes.headerInner}>
        {/* Logo */}
        <img src={logo} alt="Rashri HR Logo" className={classes.logo} />

        {/* Burger icon (mobile) */}
        <Burger
          opened={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className={classes.burger}
          hiddenFrom="sm"
          aria-label="Toggle navigation"
        />

        {/* Navigation links */}
        <nav
          className={`${classes.navLinks} ${
            mobileMenuOpen ? classes.showMobile : ''
          }`}
        >
          <Link to="/" className={classes.navLink}>Home</Link>
          <Link to="/about" className={classes.navLink}>About</Link>
          <Link to="/services" className={classes.navLink}>Services</Link>
          <Link to="/contact" className={classes.navLink}>Contact</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;

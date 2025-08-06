import React, { useEffect } from 'react';
import logo from "../imgs/logo/logo.png";
import { Link } from 'react-router-dom';

function Navbar() {
  // Sticky effect on scroll like the original template
  useEffect(() => {
    const header = document.querySelector(".main-header");
    const handleScroll = () => {
      if (window.scrollY > 100) {
        header.classList.add("sticky-bar");
      } else {
        header.classList.remove("sticky-bar");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header>
      <div className="header-area header-transparent">
        <div className="main-header">
          <div className="container-fluid">
            <div className="row align-items-center">
              {/* Logo */}
              <div className="col-xl-2 col-lg-2 col-md-1">
                <div className="logo">
                  <Link to="/"><img src={logo} alt="Logo" /></Link>
                </div>
              </div>
              <div className="col-xl-10 col-lg-10 col-md-10">
                <div className="menu-main d-flex align-items-center justify-content-end">
                  {/* Main-menu */}
                  <div className="main-menu f-right d-none d-lg-block">
                    <nav>
                      <ul id="navigation">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/service">Services</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                      </ul>
                    </nav>
                  </div>
                  <div className="header-right-btn f-right d-none d-lg-block ml-30">
                    <a href="#" className="header-btn">8767520042</a>
                    
                  </div>
                </div>
              </div>
              {/* Mobile Menu */}
              <div className="col-12">
                <div className="mobile_menu d-block d-lg-none"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;

import React, {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import clsx from "clsx";
import { FormattedMessage } from "react-intl";
import {BsTriangleFill} from 'react-icons/bs'
import {MdKeyboardArrowDown} from 'react-icons/md'
import './navbar.scss'

import PortfolioMenu from './Megamenus/PortfolioMenu';
import ServicesMenu from './Megamenus/ServicesMenu';
import AboutMenu from './Megamenus/AboutMenu';

import MobileNav from '../MobileNav/MobileNav';
import { AiOutlineMenu } from 'react-icons/ai';
import ThemeSwitcher from '../Footer/ThemeSwitcher';

const Navbar = (props) => {  

    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
    const nav = document.querySelector(".nav");
    const navHeight = nav.scrollHeight;

    const handleScroll = () => {
      const scrollHeight = window.pageYOffset;
      setIsSticky(scrollHeight > 25 ? true : false);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div id="navbar" className={clsx(`nav ${props.styles}`, isSticky ? "nav__sticky" : "")} >
            <div className="left-side">
                {/* <button className='menu-button'>
                    <AiOutlineMenu />
                </button> */}
                <Link to='/' className='nav-logo'>
                    <div className='logo-container'></div>
                </Link>
            </div>

            <div className='nav-links'>

                <div className='nav-link services-link'>
                    <Link to='/' className='inner-nav-link'>
                        <FormattedMessage id="services" defaultMessage='Services'/> 
                        <MdKeyboardArrowDown className='arrow1'/>
                    </Link>
                    <div className='megamenu-arrow'><BsTriangleFill /></div>
                    <div className='line'></div>
                    <ServicesMenu />
                </div>

                <div className='nav-link portfolio-link'>
                    <Link to='/' className='inner-nav-link'>
                        <FormattedMessage id="portfolio" defaultMessage='Portfolio' />
                        <MdKeyboardArrowDown className='arrow1'/>
                    </Link>
                    <div className='megamenu-arrow'><BsTriangleFill /></div>
                    <div className='line'></div>
                    <PortfolioMenu /> 
                </div>

                <div className='nav-link home-link'>
                    <Link to='/'  className='inner-nav-link' >
                        <FormattedMessage id="academy" defaultMessage='Academy' />
                    </Link>
                    <div className='line'></div>
                </div>   

                <div className='nav-link support-link'>
                    <Link to='/' className='inner-nav-link'>
                        <FormattedMessage id="about" defaultMessage='About'/> 
                        <MdKeyboardArrowDown className='arrow1'/>
                    </Link>
                    <div className='megamenu-arrow'><BsTriangleFill /></div>
                    <div className='line'></div>
                    <AboutMenu /> 
                </div>           

                <div className='nav-link support-link'>
                    <Link to='/' className='inner-nav-link'>
                        <FormattedMessage id="support" defaultMessage='Support'/> 
                    </Link>
                    <div className='line'></div>
                </div>

                <div className='nav-link about-link'>
                    <Link to='/'  className='inner-nav-link' >
                        <FormattedMessage id="blog" defaultMessage='Blog' />
                    </Link>
                    <div className='line'></div>
                </div>     

             </div>

            <div className='nav-auth'>
                <ThemeSwitcher />
                <Link to='/' className='contact-us'>
                    <FormattedMessage id="contact-us" defaultMessage='Contact Us' />
                </Link>
            </div>

        <MobileNav />
        </div>
    )
}

export default Navbar
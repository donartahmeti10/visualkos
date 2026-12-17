import React, { useState } from 'react'
import { FormattedMessage } from 'react-intl'
import './styles/banner.scss'
import { Link } from 'react-router-dom'
import StyledLink from '../../shared/StyledLink/StyledLink'

const Banner = () => {
    return (
        <div className='banner'>
            <div className="rocket"></div>
            <div className="banner-img"></div>
            <div className="info" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
                <h1>
                    <FormattedMessage id='home-banner-title' 
                    defaultMessage='Visual champions for Meaningful transformation' />
                </h1>
                <p>
                    <FormattedMessage id='home-banner-text' 
                    defaultMessage='VisualKos is a creative agency that is obsessed with helping clients grow. We create strategies that drive global awareness and make your brand stand out.' />
                </p>
                <div className="links">
                    <StyledLink 
                        to='/'
                        link={<FormattedMessage id='work-with-us' defaultMessage='Work With Us' />}
                    />
                </div>
            </div>
        </div>
    )
}
export default Banner

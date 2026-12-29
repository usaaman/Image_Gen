import React from 'react'
import { assets } from '../assets/assets'

const CURRENT_YEAR = new Date().getFullYear()

const Footer = () => {
    return (
        <footer className='flex flex-wrap items-center justify-between gap-4 py-3 mt-20'>

            <img src={assets.logo} alt="Imagify logo" width={150} />

            <p className='flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'>Copyright © {CURRENT_YEAR} GreatStack.dev | All rights reserved.</p>

            <div className='flex gap-2.5' aria-label='Social media links'>
                <a href='#facebook' aria-label='Imagify on Facebook' className='hover:opacity-80 transition-opacity'>
                    <img src={assets.facebook_icon} alt="Facebook" width={35} />
                </a>
                <a href='#twitter' aria-label='Imagify on Twitter' className='hover:opacity-80 transition-opacity'>
                    <img src={assets.twitter_icon} alt="Twitter" width={35} />
                </a>
                <a href='#instagram' aria-label='Imagify on Instagram' className='hover:opacity-80 transition-opacity'>
                    <img src={assets.instagram_icon} alt="Instagram" width={35} />
                </a>
            </div>

        </footer>
    )
}

export default Footer


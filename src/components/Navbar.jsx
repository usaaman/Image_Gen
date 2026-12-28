import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContextObject'

const Navbar = () => {

    const { user, setUser, setShowLogin, credit } = useContext(AppContext)
    const navigate = useNavigate()

    return (
        <nav aria-label='Primary navigation' className='flex items-center justify-between py-4'>
            <Link to='/'>
                <img src={assets.logo} alt="Imagify logo" className='w-28 sm:w-32 lg:w-40' />
            </Link>

            <div>
                {
                    user ?
                        <div className='flex items-center gap-2 sm:gap-3'>
                            <button type='button' aria-label='View credit plans' onClick={() => navigate('/buy')} className='flex items-center gap-2 bg-blue-100 px-4 sm:px-6 py-1.5 sm:py-3 rounded-full cursor-pointer hover:scale-105 hover:bg-blue-200/70 transition-all duration-500'>
                                <img className='w-5' src={assets.credit_star} alt="Credit star" />
                                <p className='text-xs sm:text-sm font-medium text-gray-600'>Credits left : {credit}</p>
                            </button>
                            <p className='text-gray-600 max-sm:hidden pl-4'>Hi, GreatStack</p>
                            <div className='relative group'>
                                <button type='button' aria-label='Account menu' aria-haspopup='menu' className='rounded-full flex items-center cursor-pointer'>
                                    <img src={assets.profile_icon} className='w-10 drop-shadow' alt="User profile" />
                                </button>
                                <div className='absolute hidden group-hover:block group-focus-within:block top-0 right-0 z-10 text-black rounded pt-12'>
                                    <ul role='menu' className='list-none m-0 p-2 bg-white rounded-md border text-sm shadow-sm'>
                                        <li>
                                            <button type='button' onClick={() => setUser(null)} className='w-full text-left py-1 px-2 cursor-pointer pr-10 rounded hover:bg-gray-100'>Logout</button>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        :
                        <div className='flex items-center gap-2 sm:gap-5'>
                            <button type='button' onClick={() => navigate('/buy')} className='cursor-pointer hover:text-blue-600 transition-colors'>Pricing</button>
                            <button type='button' aria-label='Open login modal' onClick={() => setShowLogin(true)} className='bg-zinc-800 text-white px-7 py-2 sm:px-10 text-sm rounded-full cursor-pointer hover:bg-zinc-700 active:scale-95 transition-all'>Login</button>
                        </div>
                }
            </div>
        </nav>
    )
}

export default Navbar


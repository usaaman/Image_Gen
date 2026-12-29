import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContextObject'
import { motion } from 'framer-motion'

const Login = () => {

    const [state, setState] = useState('Login')
    const { setShowLogin } = useContext(AppContext)

    useEffect(() => {
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setShowLogin(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        }
    }, [setShowLogin])

    return (
        <div role='dialog' aria-modal='true' aria-labelledby='login-modal-title' onClick={(e) => { if (e.target === e.currentTarget) setShowLogin(false) }} className='fixed top-0 left-0 right-0 bottom-0 z-10 p-4 backdrop-blur-sm bg-black/30 flex justify-center items-center'>

            <motion.form onSubmit={(e) => { e.preventDefault(); setShowLogin(false); }}
                initial={{ opacity: 0.2, y: 50 }}
                transition={{ duration: 0.3 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className='relative bg-white p-8 sm:p-10 w-full max-w-sm rounded-xl text-slate-500 shadow-xl'>
                <h1 id='login-modal-title' className='text-center text-2xl text-neutral-700 font-medium'>{state}</h1>
                <p className='text-sm text-center mt-1'>{state === 'Login' ? 'Welcome back! Please sign in to continue' : 'Create your account to start generating images'}</p>

                {state !== 'Login' && <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
                    <img src={assets.user_icon} alt="" />
                    <input type="text" autoComplete="name" className='outline-none text-sm flex-1' placeholder='Full Name' required />
                </div>}

                <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-4'>
                    <img src={assets.email_icon} alt="" />
                    <input type="email" autoComplete="email" className='outline-none text-sm flex-1' placeholder='Email id' required />
                </div>

                <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-4'>
                    <img src={assets.lock_icon} alt="" />
                    <input type="password" autoComplete={state === 'Login' ? 'current-password' : 'new-password'} className='outline-none text-sm flex-1' placeholder='Password' required />
                </div>

                <p className='text-sm text-blue-600 my-4 cursor-pointer'>Forgot password?</p>

                <button type='submit' className='bg-blue-600 w-full text-white py-2 rounded-full cursor-pointer hover:bg-blue-700 transition-colors'>{state === 'Login' ? 'login' : 'create account'}</button>

                {state === 'Login' ? <p className='mt-5 text-center'>Don't have an account? <span className='text-blue-600 cursor-pointer' onClick={() => setState('Sign Up')}>Sign up</span></p>
                    :
                    <p className='mt-5 text-center'>Already have an account? <span className='text-blue-600 cursor-pointer' onClick={() => setState('Login')}>Login</span></p>}

                <button type='button' aria-label='Close login modal' onClick={() => setShowLogin(false)} className='absolute top-5 right-5 cursor-pointer p-1 rounded-full hover:bg-gray-100'>
                    <img src={assets.cross_icon} alt="" aria-hidden="true" />
                </button>
            </motion.form>

        </div>
    )
}

export default Login


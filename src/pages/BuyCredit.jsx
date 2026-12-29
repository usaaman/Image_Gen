import React, { useContext } from 'react'
import { assets, plans } from '../assets/assets'
import { AppContext } from '../context/AppContextObject'
import { motion } from 'framer-motion'

const BuyCredit = () => {

    const { user } = useContext(AppContext)

    return (
        <motion.section aria-labelledby='plans-heading'
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='min-h-[80vh] text-center pt-14 mb-10'>
            <button type='button' className='border border-gray-400 px-10 py-2 rounded-full mb-6'>Our Plans</button>
            <h1 id='plans-heading' className='text-center text-3xl font-medium mb-6 sm:mb-10'>Choose the plan</h1>

            <div className='flex flex-wrap justify-center gap-6 text-left'>
                {plans.map((item, index) => (
                    <div key={index}
                        className='bg-white drop-shadow-sm border border-gray-200 hover:border-blue-200 hover:shadow-md rounded-lg py-10 sm:py-12 px-6 sm:px-8 w-full max-w-72 text-gray-600 hover:scale-105 transition-all duration-500'>
                        <img width={40} src={assets.logo_icon} alt={`${item.id} plan icon`} />
                        <p className='mt-3 mb-1 font-semibold'>{item.id}</p>
                        <p className='text-sm'>{item.desc}</p>
                        <p className='mt-6'>
                            <span className='text-3xl font-medium'>${item.price} </span>/ {item.credits} credits</p>
                        <button type='button' className='w-full bg-gray-800 text-white mt-8 text-sm rounded-md py-2.5 min-w-44 cursor-pointer hover:bg-gray-900 active:scale-[0.98] transition-all'>{user ? 'Purchase' : 'Get Started'}</button>
                    </div>
                ))}
            </div>
        </motion.section>
    )
}

export default BuyCredit


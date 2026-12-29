import React from 'react'
import { stepsData } from '../assets/assets'
import { motion } from 'framer-motion'

const Steps = () => {
    return (
        <motion.section aria-labelledby='steps-heading'
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='flex flex-col items-center justify-center my-32'>
            <h2 id='steps-heading' className='text-3xl sm:text-4xl font-semibold mb-2'>How it works</h2>

            <p className='text-lg text-gray-600 mb-8'>Transform Words Into Stunning Images</p>

            <ol className='space-y-4 w-full max-w-3xl text-sm list-none p-0 m-0'>
                {stepsData.map((item, index) => (
                    <li key={index}
                        className='flex items-start sm:items-center gap-4 p-4 sm:p-5 px-5 sm:px-8 bg-white/20 shadow-md border border-gray-200 hover:border-blue-200 hover:shadow-lg cursor-pointer hover:scale-[1.02] transition-all duration-300 rounded-lg'>
                        <img width={40} src={item.icon} alt={`${item.title} icon`} />
                        <div>
                            <h3 className='text-xl font-medium'>{item.title}</h3>
                            <p className='text-gray-500'>{item.description}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </motion.section>
    )
}

export default Steps


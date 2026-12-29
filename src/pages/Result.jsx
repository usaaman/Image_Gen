import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { motion } from 'framer-motion'

const Result = () => {

    const [image] = useState(assets.sample_img_1)
    const [isImageLoaded, setIsImageLoaded] = useState(false)
    const [loading] = useState(false)
    const [input, setInput] = useState('')
    const [error, setError] = useState('')

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        if (!input.trim()) {
            setError('Please describe the image you want to generate.')
            return
        }
        setError('')
    }

    return (
        <motion.form
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={onSubmitHandler} className='flex flex-col min-h-[90vh] justify-center items-center'>
            <div>
                <div className='relative'>
                    <img src={image} alt="Generated image preview" className='max-w-sm w-full rounded' />
                    <span className={`absolute bottom-0 left-0 h-1 bg-blue-500 ${loading ? 'w-full transition-all duration-[10s]' : 'w-0'}`} />
                </div>
                <p role='status' aria-live='polite' className={!loading ? 'hidden' : 'mt-2 text-sm text-gray-600'}>Loading.....</p>
            </div>

            {!isImageLoaded &&
                <div className='flex w-full max-w-xl bg-neutral-500 text-white text-sm p-0.5 mt-10 rounded-full'>
                    <input
                        aria-label='Image prompt description'
                        onChange={e => { setInput(e.target.value); if (error) setError('') }} value={input}
                        type="text" placeholder='Describe what you want to generate' className='flex-1 bg-transparent outline-none ml-8 max-sm:w-20 placeholder-color' />
                    <button type='submit'
                        className='bg-zinc-900 px-10 sm:px-16 py-3 rounded-full cursor-pointer hover:bg-zinc-800 transition-colors'>Generate</button>
                </div>
            }
            {!isImageLoaded && error && (
                <p role='alert' className='text-sm text-red-600 mt-3'>{error}</p>
            )}

            {isImageLoaded && input.trim() && (
                <p className='text-sm text-gray-600 mt-4 max-w-md text-center'>Prompt: <span className='font-medium text-gray-800'>{input}</span></p>
            )}

            {isImageLoaded &&
                <div className='flex gap-2 flex-wrap justify-center text-white text-sm p-0.5 mt-10 rounded-full'>
                    <button type='button' onClick={() => { setIsImageLoaded(false) }}
                        className='bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer hover:bg-black/5 transition-colors'>Generate Another</button>
                    <a href={image} download='imagify-generated.jpg' aria-label='Download generated image' className='bg-zinc-900 px-10 py-3 rounded-full cursor-pointer hover:bg-zinc-800 transition-colors'>Download</a>
                </div>
            }

        </motion.form>
    )
}

export default Result

import React from 'react'

const Footer = () => {
  return (
    <footer className='mt-8 p-2 bg-violet-950 h-20 flex items-center justify-center'>
        <p className="text-center text-[10px] md:text-lg sm:text-sm text-gray-300 ">
            &copy; {new Date().getFullYear()} Preflix . All rights reserved | Made with  <span className='text-red-700'>&#10084;</span> by <span className="text-gradient">Banglurian</span>
        </p>

    </footer>
  )
}

export default Footer

import React from 'react'
import logo from '../../imgs/logo.png'

export default function Footer() {
  return (
<>
<div>
<footer className="mx-auto mt-32 w-full max-w-container px-4 sm:px-6 lg:px-8" aria-labelledby="footer-heading">
    <div className="items-centers grid grid-cols-1 justify-between gap-4 border-t border-gray-100 py-6 md:grid-cols-2">
        <img src={logo} className='w-50' alt="logo" />
        <p>Recipe</p>
        <div className="flex items-center justify-center space-x-4 text-sm/6 text-gray-500 md:justify-end">
            <p>Route</p>
        </div>
    </div>
    <hr></hr>
    <div className='mx-auto text-center'>
      <p>© 2025 Nagy Osama™. All Rights Reserved.</p>
    </div>
</footer>
</div>
</> 
 )
}

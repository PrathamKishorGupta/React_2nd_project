import React from 'react'
import Navbar2 from './Navbar2'

const Navbar = () => {
  return (
    <>
        <nav className='bg-amber-800 flex px-10 py-5 justify-between items-center'>
        <h2 className='text-2xl '>I am a Navbar</h2>
        <Navbar2/>
      </nav>
    </>
  )
}

export default Navbar
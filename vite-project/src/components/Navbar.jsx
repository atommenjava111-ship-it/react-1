import React from 'react'
import logo from "../assets/images/logo.png";
import BTNS from './BTNS';
const Navbar = () => {
    return (
        <div className='max-w-[90%] mx-auto flex justify-between py-[58px]'>
           <img src={logo} alt="" />
           <ul className='flex gap-[40px]'>
            <li>about</li>
            <li>about</li>
            <li>about</li>
            <li>about</li>
            <li>about</li>
           </ul>
          <BTNS/>
        </div>

    )
}

export default Navbar
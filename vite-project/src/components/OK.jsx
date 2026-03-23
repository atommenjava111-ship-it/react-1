import React from 'react'
import ok from "../assets/ok.svg";
function OK() {
  return (
    <div className='flex'>
        <img className='w-[20px] h-[20px]' src={ok} alt="ok" />
        <p>Powerfull online protection.</p>
    </div>
  )
}

export default OK
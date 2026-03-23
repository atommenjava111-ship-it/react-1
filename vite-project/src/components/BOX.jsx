import React from 'react'
import free from "../assets/Free.png"
import galochka from "../assets/galochka.svg"
import BTNS from './BTNS'
const BOX = () => {
  return (
    <div className='text-center flex flex-col gap-[30px] border border-[#DDDDDD] border-3 px-[69px] py-[79px] rounded-[10px]'>
        <img src={free} alt="free" />
        <p className='text-[18px]'>Free Plan</p>

        <div className='flex flex-col gap-[30px]'>
          <div className='flex'>
            <img src={galochka} alt="galochka" />
            <p>Unlimited Bandwitch</p>
          </div>
           <div className='flex'>
            <img src={galochka} alt="galochka" />
            <p>Unlimited Bandwitch</p>
          </div>
          <div className='flex'>
            <img src={galochka} alt="galochka" />
            <p>Unlimited Bandwitch</p>
          </div>
          <div className='flex'>
            <img src={galochka} alt="galochka" />
            <p>Unlimited Bandwitch</p>
          </div>
        </div>

        <div>
          Free
          <BTNS/>
        </div>
    </div>
  )
}

export default BOX
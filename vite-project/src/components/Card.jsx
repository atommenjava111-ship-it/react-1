import React from 'react'
import img from '../assets/girlphoto.svg'
import star from '../assets/star.png'
const Card = () => {
    return (
        <div className=' border border-[#DDDDDD] border-3 w-[400px] py-[30px] rounded-[10px] px-[30px] flex flex-col gap-[20px] hover:border-red-300'>
            <div className='flex items-center gap-[100px]'>
                <div className='flex items-center gap-[20px]'>
                    <img src={img} alt="" />
                    <div>
                        <p>Viezh Robert</p>
                        <p>Warsaw, Poland</p>
                    </div>
                </div>
                <div className='flex items-center'>
                    4.5
                    <img src={star} alt="" />
                </div>
            </div>

            <div>
                “Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best”.
            </div>
        </div>
    )
}

export default Card
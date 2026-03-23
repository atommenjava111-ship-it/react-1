import React from 'react'
import user from "../assets/user.svg"
const FOOTER = () => {
    return (
        <>
            <div className='flex pt-[70px] gap-[30px] '>
                <img src={user} alt="user" />
                <div>
                    <h1 className='text-[20px]'>90+</h1>
                    <p>users</p>
                </div>
            </div>
        </>
    )
}

export default FOOTER
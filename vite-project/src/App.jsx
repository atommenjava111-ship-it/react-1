import React from 'react'
import Navbar from './components/Navbar'
import BTNS from './components/BTNS'
import FOOTER from './components/FOOTER'
import two from './assets/two.png'
import OK from './components/OK'
import BOX from './components/box'
import Card from './components/card'
import Earth from './components/Earth'
const App = () => {
    return (
        <>
            <Navbar />
            <div className='max-w-[90%] mx-auto '>
                <div className='w-[555px] flex  flex-col gap-[20px]'>
                    <p className='text-[50px]'>Want anything to be easy with LaslesVPN.</p>
                    <p> Provide a network for all your needs with ease and fun using LaslesVPN discover interesting features from us.</p>
                    <BTNS />
                </div>
                <div className='grid grid-cols-3 divide-x-2 gap-[20px]'>
                    <FOOTER />
                    <FOOTER />
                    <FOOTER />
                </div>
            </div>
            <div className='max-w-[90%] mx-auto pt-[100px] flex  items-center justify-around'>
                <img src={two} alt="two" />
                <div className='w-[393px] flex flex-col  gap-[20px] '>
                    <h1 className='text-[35px]'>We Provide Many Features You Can Use</h1>
                    <p>You can explore the features that we provide with fun and have their own functions each feature.</p>
                    <div>
                        <OK />
                        <OK />
                        <OK />
                        <OK />
                        <OK />
                    </div>
                </div>
            </div>

            <div className='max-w-[90%] mx-auto flex pb-[30px] mt-[200px] justify-around'>
                <BOX />
                <BOX />
                <BOX />
            </div>
            <div className='flex justify-center h-[100vh] items-center flex-col gap-[50px]' >
                <div className='text-center w-[383px]'>
                    <p> Huge Global Network of Fast VPN</p>
                    <p>See LaslesVPN everywhere to make it easier for you when you move locations.</p>
                </div>
                <Earth />
            </div>
            <div className='max-w-[90%] mx-auto h-[100vh] flex items-center justify-around'>
                <Card />
                <Card />
                <Card />
            </div>
        </>

    )
}

export default App
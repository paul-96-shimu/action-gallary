import React from 'react';

const Footer = () => {
    return (

        <div className='container mx-auto text-center pt-28 '>
            <div className='bg-white'>

                <a className="btn btn-ghost text-2xl ">
                    <span className='text-blue-400 '>Auction</span> <span className='text-yellow-400'>Gallery</span>
                </a>
                <div className='flex  justify-center gap-4 text-lg text-[#000]'>
                    <h3>Bid</h3>
                    <h3>Win.</h3>
                    <h3>Own.</h3>
                </div>
                <ul className='flex justify-center gap-7 mt-5 text-sm font-normal text-[#000]'>
                    <li><a href="">Home</a></li>
                    <li><a href="">Auctions</a></li>
                    <li><a href="">Categories</a></li>
                    <li><a href="">How to works</a></li>
                </ul>
                <p className=' mt-5 text-sm text-[#000]'>&copy; 2025 AuctionHub. All rights reserved.</p>
            </div>
        </div>
    );
};

export default Footer

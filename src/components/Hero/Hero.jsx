import React from 'react';


const Hero = () => {
    return (
        <div
            className="relative bg-cover bg-center min-h-[80vh] flex items-center mt-6 container mx-auto"
            style={{
                backgroundImage: 'url("/assets/Banner-min.jpg")'
            }}
        >

            <div className="absolute inset-0 bg-opacity-50"></div>


            <div className="container mx-auto relative z-10 px-4 text-white max-w-3xl">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Bid on Unique Items from Around the World
                </h1>
                <p className="text-lg md:text-xl mb-6">
                    Discover rare collectibles, luxury goods, and vintage  <br />treasures in our curated auctions
                </p>
                <button className="btn bg-[#FFF] px-6 py-3 text-lg rounded-full">
                    Explore Auctions
                </button>
            </div>
        </div>
    );
};

export default Hero;





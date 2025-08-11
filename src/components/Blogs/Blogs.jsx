import React, { useEffect, useState } from 'react';
import Blog from '../Blog/Blog';



const Blogs = ({ handleButton, items }) => {

    const [blogs, setBlogs] = useState([])

    useEffect(() => {
        fetch("blog.json")
            .then(res => res.json())
            .then(data => setBlogs(data))
    }, [])

    return (
        <div className=' px-32 pb-28'>

            <h1 className='font-bold text-xl mt-32 '>Active Auctions </h1>
            <p className='font-bold text-xl mt-2 mb-4'>Discover and bid on extraordinary items</p>
            <div className=' bg-white p-4 rounded-xl '>
                <div className="grid grid-cols-12 py-3 px-2 font-semibold text-sm text-gray-600 border-b  mt-8">
                    <div className="col-span-5">Items</div>
                    <div className="col-span-2 text-center">Current Bid</div>
                    <div className="col-span-2 text-center">Time Left</div>
                    <div className="col-span-3 text-right pr-4">Bid Now</div>
                </div>

                <div className='all-blogs'>
                    {
                        blogs.map((blog) => <Blog key={blog.id} blog={blog} handleButton={handleButton} items={items}></Blog>)
                    }
                </div>
            </div>
        </div>
    );
};

export default Blogs;



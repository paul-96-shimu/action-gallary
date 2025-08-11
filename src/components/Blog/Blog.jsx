import React from 'react';
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";

const Blog = ({ blog, handleButton, items }) => {
    const isFavorited = items.find(item => item.id === blog.id);

    return (




        <div className="grid grid-cols-12 items-center border-b py-4 px-2 hover:bg-gray-50 border-2">


            <div className="col-span-5 flex items-center gap-4">
                <img src={blog.image} alt={blog.title} className="w-16 h-16 object-cover rounded" />
                <p className="font-medium">{blog.title}</p>
            </div>


            <div className="col-span-2 text-center font-semibold">
                ${blog.currentBidPrice.toLocaleString()}
            </div>


            <div className="col-span-2 text-center text-gray-500">
                {blog.timeLeft}
            </div>


            <div className="col-span-3 flex justify-end pr-4">
                <button onClick={() => handleButton(blog)}
                    disabled={isFavorited}
                    className={`transition text-xl 
                    ${isFavorited ? "text-red-600 cursor-not-allowed" : "text-blue-800 hover:scale-110"}`}>
                    {isFavorited ? <FaHeart /> : <CiHeart />}
                </button>
            </div>
        </div>


    );
};

export default Blog;

import React from 'react';

import { FaBell } from "react-icons/fa";


const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm container mx-auto mt-4">
                <div className="flex items-center justify-between w-full">
                    <a className="btn btn-ghost text-xl">
                        <span>Auction</span> <span className='text-yellow-400'>Gallery</span>
                    </a>

                    <ul className="flex  gap-6 mx-auto text-xm font-medium">
                        <li>Home</li>
                        <li>Auctions</li>
                        <li>Categories</li>
                        <li>How it works</li>
                    </ul>
                </div>
                <div className="flex-none">
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                            <div className="indicator">
                                <FaBell className="text-xl" />
                                <span className=" badge-sm  indicator-item">8</span>
                            </div>
                        </div>

                    </div>
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar mr-6">
                            <div className="w-10 rounded-full ">
                                <img
                                    alt="Tailwind CSS Navbar component"
                                    src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                            </div>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li>
                                <a className="justify-between">
                                    Profile
                                    <span className="badge">New</span>
                                </a>
                            </li>
                            <li><a>Settings</a></li>
                            <li><a>Logout</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>


    );
};

export default Navbar;




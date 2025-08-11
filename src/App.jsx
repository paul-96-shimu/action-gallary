

import './App.css'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import Blogs from './components/Blogs/Blogs'
import { useState } from 'react'


import { RxCross2 } from "react-icons/rx";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { FaHeart } from "react-icons/fa";
import Footer from './components/Footer/Footer'

function App() {


  const [items, setItems] = useState([])

  const handleButton = (data) => {
    const isExist = items.find(item => item.id === data.id);
    if (!isExist) {
      setItems([...items, data]);
      toast.success(`${data.title} added to your favorite list!`, {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    }
  }

  const handleRemove = (id) => {
    const updatedItems = items.filter(item => item.id !== id)
    setItems(updatedItems)
  }




  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>



      <div className='container mx-auto flex  bg-[#F1F6FA] w-[1816px] '>
        <div className='left-container w-[60%]'>
          <Blogs handleButton={handleButton} items={items} />
        </div>

        <div className='right-container w-[35%]  p-6  mt-48 mr-8 '>
          <div className='bg-white p-16 '>
            <h2 className='font-bold text-lg flex items-center gap-2 border-b  justify-center '>  <FaHeart /> Favorite Items</h2>
            {items.length === 0 && (
              <div className='text-center mt-4'>

                <h3 className=' font-bold text-xl mb-2'>No favorites yet</h3>
                <p className='text-sm mb-4  border-b '>Click the heart icon on any item  <br />to add it to your favorites</p>



              </div>
            )}

          </div>
          <div className=''>
            {items.map(item => (
              <div key={item.id} className='bg-white p-2  flex items-center gap-3 relative  '>
                <img src={item.image} alt="" className='w-16 h-16 rounded-lg object-cover p-2' />
                <div>
                  <h3 className='font-semibold text-sm '>{item.title}</h3>
                  <p className='text-sm'>${item.currentBidPrice}</p>
                  <p className='text-sm text-gray-500'>Bids: {item.bidsCount}</p>
                </div>
                <button onClick={() => handleRemove(item.id)} className='absolute top-2 right-2 text-gray-500 hover:text-red-500 p-8'>
                  <RxCross2 />
                </button>
              </div>
            ))}
          </div>
          <div className='flex justify-between  text-xl font-semibold bg-white p-4 '>
            <p>Total bids Amount</p>
            <p>
              ${items.reduce((total, item) => total + item.currentBidPrice, 0).toLocaleString()}
            </p>
          </div>

        </div>
      </div>


      <Footer></Footer>

      <ToastContainer />

    </>
  )
}

export default App






















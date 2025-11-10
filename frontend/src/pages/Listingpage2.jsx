import React from 'react'
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';

function Listingpage2() {

    let navigate = useNavigate()
  return (
    <div className='w-[100%] h-[100vh] bg-white flex items-center justify-center relative overflow-auto'>
      <div className='w-[50px] h-[50px] bg-[red] absolute top-[5%] left-[20px] rounded-[50%] flex items-center justify-center cursor-pointer' onClick={()=>navigate("/listingpage1")}>< FaArrowLeftLong className='w-[25px] h-[25px] text-[white]'/>
        </div>
        <div className='w-[200px] h-[50px] text-[20px] bg-[#f14242] text-[white] flex items-center justify-center rounded-[30px] absolute top-[5%] right-[10px] shadow-lg'>
            Set Your Category
        </div>
    </div>
    
  )
}

export default Listingpage2

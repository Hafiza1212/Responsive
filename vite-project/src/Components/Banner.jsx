import React from 'react'
import Leaves from '../assets/leaves.png'
import Slider from '../assets/slider.png'
import Herb from '../assets/herb.png'




const Banner = () => {
  return (
    <>
    <div className='banner  h-[791px] w-[1920px]  flex bg-[#F7F5EB]'>

        <img src={Leaves} />
        <div className='heading mx-[-675px] sm:py-[800px] my-[-600px]'>
          <div className='flex '>
            <img className='h-[26px] w-[27px]' src={Herb}/>
            <h6 className='h-[25px] w-[197px]'>100% genuine Products</h6>
            
          </div>
          <div>
          <h1 className='h-[165px] w-[535px] text-6xl font-bold  '>Tasty & Healthy organic Food</h1>
         <button className='bg-green-500 h-[54px] w-[195px]'>Explore Products</button>

</div>

        </div>
        <img className='mx-[295px]'src={Slider}/>

    </div>
</>
  )
}

export default Banner
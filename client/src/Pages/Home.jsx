import React from 'react'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'
import Img from '../Component/img'
// import bg from "../assets/bg.png.jpg"
const Home = () => { 
  return (
    <div>
     <Navbar/> 
     <Img/>
     {/* <img src={bg} className='w-full'/> */}
     <Footer/>

    </div>
  )
}

export default Home

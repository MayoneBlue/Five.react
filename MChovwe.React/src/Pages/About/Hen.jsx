import React, { useState } from 'react'
import "./Hen.css"
import Boxs from './Boxs'
import shoes from './Data'
import { FaSearch } from "react-icons/fa"
import { useParams } from 'react-router-dom'

const Hen = () => {
    const[input, setinput]=useState("")
    const [show, setshow]=useState(false)
    // const [item, setitem]=useState("")
    const searchbar = shoes.filter((e)=> e.name.toLowerCase().includes(input.toLowerCase()))
    // console.log(input)
  return (
    <div className='hen'>
        <div className="sea">
            {
                show ?  <div className="see" >
                <FaSearch fontSize={33} onClick={()=> setshow(false)}/>
                <input type="search" name="text" id="in" placeholder='What do you desire?' onChange={(e)=> setinput(e.target.value)}  />
            </div>
            : <FaSearch className='lick' onClick={()=> setshow(true)}/>
            }
           
        </div>
        {
            searchbar.map((product, i)=>(
                      <Boxs product={product} key={i}/>

            ))
        }
    </div>
  )
}

export default Hen

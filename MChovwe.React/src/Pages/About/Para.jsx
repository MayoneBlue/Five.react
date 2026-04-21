import React from 'react'
import "./Para.css"
import shoes from './Data'
import { useParams } from 'react-router-dom'

const Para = () => {
    const {id} = useParams()
    const details = shoes.find((item) => item.id == id)

    // console.log(details)
    // console.log(id)
  return (
    <div className='para'>
        <div className='boxs'>
        <div className="cadd">
          <img src={details.image} alt="" />
        </div>
        <div className="cadd1">
          <h2>{details.name}</h2>
        </div>
        <div className="cadd2"><h2>#{details.price}</h2></div>
        <div className="cadd3"><h2>{details.brand}</h2></div>
        <div className="cadd4"><h2>{details.stock}</h2></div>
        <div className="cadd5"><h2>{details.color}</h2></div>
    </div>
    </div>
  )
}

export default Para

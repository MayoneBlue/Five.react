import React from 'react'
import "./Boxs.css"
import { useNavigate } from 'react-router-dom'
import shoes from './Data'

const Boxs = ({product}) => {
  const Navigate = useNavigate()
  return (
    <div className='boxs' onClick={()=> Navigate(`/para/${product.id}`)}>
        <div className="cadd">
          <img src={product.image} alt="" />
        </div>
        <div className="cadd1">
          <h2>{product.name}</h2>
        </div>
        <div className="cadd2"><h2>#{product.price}</h2></div>
        <div className="cadd3"><h2>{product.brand}</h2></div>
        <div className="cadd4"><h2>{product.stock}</h2></div>
    </div>
  )
}

export default Boxs

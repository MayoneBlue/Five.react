import React from 'react'
import "./Box.css"


const Box = ({product}) => {
  return (
    <div className='box'>
        <div className="cad">
          <img src={product.img} alt="" />
        </div>
        <div className="cad1">
          <h1>{product.name}</h1>
        </div>
        <div className="cad2"><h2>#{product.price}</h2></div>
        <div className="cad3"><h2>{product.context}</h2></div>
        <div className="cad4" style={{color:`${product.stock === "out of stock" ? "red" : null}`}}><h2>{product.stock}</h2></div>
    </div>
  )
}

export default Box

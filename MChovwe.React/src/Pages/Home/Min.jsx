import React from 'react'
import "./Min.css"
import Box from './Box'

const Min = () => {
    const data = [
        {
            id:1,
            img:"https://i.pinimg.com/736x/22/9d/91/229d91f13e2307aeea7ef85fd1541583.jpg",
            name:"Adidas",
            price:2000,
            context:"Best",
            stock:"in stock"

        },
        {
            id:2,
            img:"https://i.pinimg.com/736x/22/9d/91/229d91f13e2307aeea7ef85fd1541583.jpg",
            name:"Nike",
            price:1000,
            context:"good",
            stock:"out of stock"
        },
        {
            id:3,
            img:"https://i.pinimg.com/1200x/4d/77/b9/4d77b9a39d3e3af1e903e197bb1e4f8d.jpg",
            name:"Supreme",
            price:5000,
            context:"premium",
            stock:"in stock"
        },
        {
            id:4,
            img:"https://i.pinimg.com/1200x/7d/01/ac/7d01acde9951ed36904d369ee913575c.jpg",
            name:"goodboy",
            price:500,
            context:"quality",
            stock:"out of stock"
        },
        // {
        //     id:5,
        //     img:"",
        //     name:"preacher",
        //     price:6000,
        //     context:"best",
        //     stock:"out of stock"
        // }
    ]
  return (
    <div className='min'>
        {
            data.map((product, i)=>(
                <Box product={product} key={i}/>
            ))
        }
      
    </div>
  )
}

export default Min

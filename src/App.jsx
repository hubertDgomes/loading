import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { GridLoader } from "react-spinners";

function App() {

  const [product , setProduct] = useState([])
  const [loading , setLoading] = useState(true)

  useEffect(()=>{
    setTimeout(()=>{
      fetch('https://dummyjson.com/products')
    .then((res)=>{
      return res.json()
    })
    .then((data)=>{
      setProduct(data.products)
      setLoading(!loading)
    })
    },3000)
  },[])
  
  return (
    <>
      {loading &&
      <div className="flex justify-center items-center h-screen">
        <GridLoader />
      </div>
      }
      {product.map((item)=>(
        <h1 className='text-center'>{item.title}</h1>
      ))}
    </>
  )
}

export default App

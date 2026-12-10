import { useState } from "react";

const Counter=() =>{
  const[increment,setIncrement]
  =useState(0)
  const[decrement,setDecrement]
  =useState(0)
  const handleIncrement=()=>{
    setIncrement(increment+1)
  }
  const handleDecrement=()=>{
    setDecrement(decrement-1)
  }

  return(
    <>
    <h1>Counter: {increment + decrement} </h1>

    <button onClick={handleIncrement}>Increment</button>
    <button onClick={handleDecrement }>Decrement  </button>
    </>
  )


} 
export default Counter
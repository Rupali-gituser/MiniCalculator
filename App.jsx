import { useState } from 'react'
import './App.css'

function App() {
  const [value,setValue] = useState('')

  return (
    <>
    <div className="container"> 
      <input className="text" type="text" value={value} readOnly/>
      <div  className ="button-0">
        <button onClick={()=>setValue('')} className="btn-C">C</button>
        <button onClick={()=>setValue(value.substring(0,value.length-1))}>CE</button>
      </div>
      <div className="button-1">
        <button  onClick={() => setValue(value + '1')}>1</button>
        <button  onClick={() => setValue(value + '2')}>2</button>
        <button  onClick={() => setValue(value + '3')}>3</button>
        <button onClick={()=>setValue(value + '+')}>+</button>
      </div>
      <div className="button-2">
        <button  onClick={() => setValue(value + '4')}>4</button>
        <button  onClick={() => setValue(value + '5')}>5</button>
        <button  onClick={() => setValue(value + '6')}>6</button>
        <button onClick={()=>setValue(value + '-')}>-</button>
      </div>
      <div className="button-3">
        <button  onClick={() => setValue(value + '7')}>7</button>
        <button  onClick={() => setValue(value + '8')}>8</button>
        <button  onClick={() => setValue(value + '9')}>9</button>
        <button onClick={()=>setValue(value + '*')}>*</button>
      </div>
      <div className="button-4">
        <button  onClick={() => setValue(value + '0')}>0</button>
        <button onClick={()=>setValue(value + '/')}>/</button>
        <button onClick={()=>setValue(eval(value))}className="btn-equal">=</button>
      </div>
    </div>
    </>
  )
}

export default App

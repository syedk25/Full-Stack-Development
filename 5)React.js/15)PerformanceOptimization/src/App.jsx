import { useState } from 'react'
import Child from './Child';
import './App.css'

function App() {
  const[count,setCount]=useState(0);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}> + </button>
      <Child name="k.syed" />
    </div>
  )
}

export default App

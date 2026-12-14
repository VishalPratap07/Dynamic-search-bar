import { useState } from 'react'
import './App.css'
import Search from './Components/Search'

function App() {
  const [count, setCount] = useState(0)

  return (
  <div style={ {backgroundColor: "grey", height:"100vh",width:"100vw",}}>
    <Search/>
    </div>
  )
}

export default App

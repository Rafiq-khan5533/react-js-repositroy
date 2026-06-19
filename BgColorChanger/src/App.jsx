import { useState } from 'react'
import { useEffect } from 'react'
import "./App.css"
function App() {
  const [color, updatColor] = useState("")
  let colors = ["green", "black", "red", "yellow","blue","gray","pink","aqua","brown","orange","tomato"]
  
  return (
    <>
    <div className="wrapper" style={{backgroundColor:color}}>
      <div className='color-bar'>
        <ul>
         {
          colors.map((col, key)=>(
               <li key={key} onClick={()=> updatColor(col)} style={{backgroundColor:col, color:"white"}}><b>{col.charAt(0).toUpperCase()+ col.slice(1)}</b></li>
            )
          )
         }
          
        </ul>
      </div>
    </div>

    </>
  )
}

export default App

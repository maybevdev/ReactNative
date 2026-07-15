import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText]=useState("");
  const [tasks, setTask]= useState<string[]>([]);
  return (
    <div>
      <h1>
          TO DO LIST
      </h1>
      <form>
          <input onChange={ (changedText) =>{
             setText(changedText.target.value)
            }}
           />
      </form>
      <button onClick={()=>{
        setTask((prev)=>{
          prev.push(text);
          setText("");
          return [...prev];
        })
      } 
      }> Add </button>
      <h2> My tasks: </h2>

      <ul>
        {tasks.map((task, index)=> (
          <li key={index}> {task} </li>
        ))}
      </ul>
    </div>



    
  )
}

export default App
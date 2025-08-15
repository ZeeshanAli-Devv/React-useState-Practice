import { useState } from "react"

const App = ()=>{
  const [show, setShow] = useState(true)
  const [div, setDiv] = useState('yellow')
  const [fontSize, setFontSize] = useState(20)
  const [input, setInput] = useState("")
  const [bgColor, setBgColor] = useState('red')
  return(

    
    <div>

      <h1 style={{ textDecoration: "underline" }}>REACT CLASS NO 14 BASIC USE STATE PRACTICE</h1>

      {/* Show and Hide Image using useState */}
      <div>

        <h2 style={{textTransform: "uppercase"}}>Show And Hide Picture</h2>

        {show && <img src="./Sea.jpg" alt="" style={{ width: "420px", borderRadius: "8px", boxShadow: "0px 0px 10px 0px white"}}/>}
        
        <br />
        
        <button 

          onClick={()=>setShow(!show)}
          style={{ background: "dodgerblue", marginTop: "10px" }}>
          
          {show ? 'Hide Picture' : 'Show Picture'}
        
        </button>

      </div>

      <hr />

      {/* Change the Div Color using useState */}

      <div>

        <h2 style={{textTransform: "uppercase"}}>Chnage The Background Color</h2>

        <div style={{ background: div ? 'Violet' : 'Yellow' , height: "140px", width: "140px", borderRadius: "10px"}} />

        <button
        
          onClick={()=>setDiv(!div)}
          style={{ marginTop: "10px", background: "dodgerblue" }}>
          
          {div === 'yellow' ? 'Show Yellow' : 'Show Violet' }
        
        </button>

      </div>

      <hr />

      {/* Change the Font Size Using Range */}

      <div>

        <h2 style={{textTransform: "uppercase"}}>Change Font Size Using Range</h2>

        <p style={{fontSize: fontSize}}>Play with me!</p>

        <input onChange={(e)=>setFontSize(Number(e.target.value))} type="range" min = "20" max= "100" />
        
      </div>

      <hr />

      {/* Live Preview Uding useState */}

      <div>

        <h2 style={{textTransform: "uppercase"}}>Live Preview Using useState</h2>

        <input onChange={(e)=>setInput(e.target.value)} type="text"  style={{ padding: "10px 20px", borderRadius: "6px", border: "1px solid gray"}}/>
        
        <h1>{input}</h1>

      </div>

      <hr />

      {/* Change Background Using Input */}

      <div>

        <h2 style={{textTransform: "uppercase"}}>Change Background Using Input</h2>

        <input 
          onChange={(e)=> setBgColor(e.target.value)} 
          type="text" 
          value={bgColor}  
          style={{ padding: "10px 20px", borderRadius: "6px", border: "1px solid gray"}}
        />
        
        <div style={{ background: bgColor, height: "140px", width: "140px", borderRadius: "10px", marginTop: "20px"}} />

      </div>

      <hr />

    </div>

    
  
  )
}
export default App
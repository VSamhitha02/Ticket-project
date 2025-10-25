"use client";
import { useState } from "react";

export default function Counter() {
    const [ count , setCount] = useState<number>(0);

    return(
        <div style={{margin: 8}}>
            <p>Count: <strong>{count}</strong></p>
        {/*increase button*/}
        <button onClick = {() => setCount(count + 1)} style={{ marginRight: 8}}>
          increase
          </button>  

          {/*decrease button*/}
        <button onClick = {() => setCount(count - 1)}>
          decrease
          </button> 
          <br></br>
        <button onClick={() => setCount(0)}>Reset</button>  
       
        </div>

    );
}
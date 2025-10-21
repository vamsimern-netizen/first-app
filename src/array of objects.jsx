import React, { useState } from 'react'
export default function StoringData(){
    const[obj,setObj]=useState([{country:"india",state:"andhra",population:"20cr"},
                               {country:"us",state:"losAngles",population:"30cr"}])
    return(
        <div>
        {
        marks.map((i)=>(
         <div>
            <p>{i}</p>
         </div>  
        

        ))
    }
    </div>
    )
} 
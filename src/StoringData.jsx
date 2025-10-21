import React, { useState } from 'react'

export default function Storingdata() {
  const [name,setName]=useState("React")
  const [age,setAge]=useState(2008)
  const [mySelf,setMySelf]=useState({name:"ravi",age:27,gender:"male"}) 
  const [marks,setMarks]=useState([34,45,67,78,98]) 
  return (
    <div>
      <h1>from storing data</h1>
      {/* <p>{name}  {age}</p> */}
      {/* <p>Name:{mySelf.name} Age:{mySelf.age}</p> */}
      {/* <p>{marks[0]}{marks[1]}</p> */}
      {
        marks.map((i)=>(
          <div>
            <p>hi</p>
          <span>{i} </span>
          </div>
        ))
      }
    </div>
  )
}
export function SecondComponent(){
  return (
    <div>
      second component
    </div>
  )
}


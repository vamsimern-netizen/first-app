import React, {useState}from 'react'

export default function List() {
   const [list,setList]=useState([
        {id:1,name:"vamsi",age:24,specilization:"cardio"},
        {id:2,name:"kranthi",age:25,specilization:"pediatric"},
        {id:3,name:"kittu",age:25,specilization:"proctologist"},
    ])
  return (
    <div>
        <h1>list of doctors</h1>
    {
        list.map((i)=>( 
          <div key={i.id}>
            <p>NAME:{i.name}</p>
            <p>Age:{i.age}</p>
            <p>SPECIALIZATION:{i.specilization}</p>
          </div>
        ))
    }
    </div>
  )
}

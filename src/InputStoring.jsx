import React, { useState } from 'react'

export default function InputStoring() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    function handleSubmit() {
        console.log(email, password)
    }
    function handleEmail(e) {
        setEmail(e.target.value)

    }
    function handlePassword(e) {
        setPassword(e.target.value)

    }

    return (
        <div>
            <div>
                <input type="email"
                    placeholder='enter email'
                    name='email'
                    onChange={handleEmail} />
                <button onClick={handleSubmit}>Click</button>
            </div>
            <div>
                <input type="password"
                    placeholder='enter password'
                    name="password"
                    onChange={handlePassword} />
                <button onClick={handleSubmit}>Click</button>
            </div>
        </div>
    )
}

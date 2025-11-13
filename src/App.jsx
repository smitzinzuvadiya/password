import React, { useCallback, useEffect, useState,useRef } from 'react'
import './index.css'

const App = () => {
  let [length,setLength] = useState(8);
  let [numberAllowed,setNumberAllowed] = useState(false)
  let [charAllowed,setcharAllowed] = useState(false)
  let [password,setPassword] = useState("")

  const passwordRef = useRef()

  const copyPasswordToClipboard = useCallback(()=>{
    window.navigator.clipboard.writeText(password)  
  },[password])

  const passwordGenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHSIJKLMNOPQRTVWXYZabcdfghsijklmnopqrtvwxyz"
    if(numberAllowed) str+= "0123456789"
    if(charAllowed) str+= "!@#$%^&*()~"
    for(let i = 0;i<length;i++){
      let char =Math.floor(Math.random()*str.length)
      pass += str.charAt(char)
    }
    setPassword(pass)
  },[length,numberAllowed,charAllowed,setPassword])

  useEffect(()=>{
    passwordGenerator()
  },[length,numberAllowed,charAllowed,passwordGenerator])

  return (
    <div className='flex flex-col text-white bg-black min-h-screen items-center py-6  text-3xl'>
        <div className='flex flex-col  w-full max-w-3xl mx-auto shadow-md rounded-lg px-4 my-8 bg-gray-700'>
            <div className='text-center py-2'>Password Generator</div>
            <div className='flex  py-2'>
              <input type='text' value={password} placeholder='Password' ref={passwordRef} className='bg-white w-full text-xl text-black px-3 px-4 rounded-l outline-none border border-gray-300 border-r-0'></input>
              <button className='bg-blue-500 rounded-r text-xl p-2 active:scale-95 transition' onClick={copyPasswordToClipboard}>copy</button>
            </div>
            <div className='flex gap-5 w-[70%] max-[700px]:flex-col max-[700px]:items-center max-[700px]:justify-center max-[700px]:w-full'>
            <div className='flex gap-5 w-70 '>
            <input type='range'min={8} max={30} value={length} className='cursor-pointer' onChange={(e)=>{setLength(e.target.value)}} />
            
              <label className=' py-2 text-2xl'>Length : {length}</label>
              </div>
              <div className='flex justify-center items-center gap-4 '>
                <label>Number</label>
                <input type='checkbox' className='w-6 h-6' defaultChecked={numberAllowed} id="numberInput" onChange={()=>{setNumberAllowed((prev) => !prev)}}></input>
              </div>
              <div className='flex justify-center items-center gap-5'>
                <label >Character</label>
                <input  type="checkbox" className='w-6 h-6' defaultChecked={charAllowed} id="charinput" onChange={()=>{setcharAllowed((prev) => !prev)}} />
              </div>

                
              </div>
              
            
            
            
        </div>

    </div>
  )
}

export default App
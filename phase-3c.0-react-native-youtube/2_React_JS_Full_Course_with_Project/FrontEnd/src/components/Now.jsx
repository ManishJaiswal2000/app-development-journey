import React, { useRef } from 'react'

function Now() {
  const headingRef=useRef(null)

  const changeText=()=>{
    headingRef.current.textContent="Hello React"
  }

  return (
    <>
        <h2 ref={headingRef}>Now</h2>
        <button onClick={changeText}>Change Heading</button>
    </>
  )
}

export default Now
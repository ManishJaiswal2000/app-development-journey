import React from 'react'

function Event() {

  const handleClick = () => {
    alert("Button has been clicked!!!")
  }


  const handleMouseHover = () => {
    alert("Mouse has been hover!!!")
  }


  return (
    <div>
      {/* <button onClick={handleClick}>Click Me</button> */}
      <div onMouseOver={handleMouseHover}>Mouse has hover</div>
    </div>
  )
}

export default Event
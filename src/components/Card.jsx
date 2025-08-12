import React, { useState } from 'react'

const Card = () => {

    const [val, setVal] = useState(false)

  return (
    <div>
      val: {val === false ? "Bahar jaao" : "Mat jaao"}
      <button onClick={()=>{setVal(!val)}}>Click it</button>
    </div>
  )
}

export default Card
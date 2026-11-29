import React, { useState } from 'react'

function LibraryButton(props) {
  const [count, setCount] = useState(0);

  function incrementNumber(){
    setCount(count + 1);
    console.log("This is incremented value: " +count)
  }
  return (
    <div>
      <div>
        <button onClick={props.buttonAction}>{props.buttonLabel}</button>
      </div>
        
      
    </div>
  )
}

export default LibraryButton

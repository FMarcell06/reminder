import React from 'react'

export const Counter = ({ pers, setPers }) => {
  return (
    <div className='row text-center' style={{maxWidth:"500px", margin:"auto", color:"white", borderBottom:"1px solid white"}}>
        <p>Persons: {pers.length} </p>
    </div>
  )
}
import React from 'react'

export const Counter = ({ pers, setPers }) => {
  return (
    <div className='text-center' style={{width:"40%", margin:" 0 auto", color:"white", borderBottom:"1px solid white"}}>
        <p>Persons: {pers.length} </p>
    </div>
  )
}
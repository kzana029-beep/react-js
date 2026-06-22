import React from 'react'

function Numbers({iconName, title, team}) {
  return (
    <div className='card'>
        <hr />
       <p>{iconName}</p>
       <h1>{title}</h1>
       <p>{team}</p>
    </div>
   
  )
}

export default Numbers
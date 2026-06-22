import React from 'react'

function TeamMembers({picture, title, direction, description}) {
  return (
     <div className="ourTeam">
      <p>{picture}</p>
      <h1>{title}</h1>
      <h6>{direction}</h6>
      <p>{description}</p>
     </div>
  )
}

export default TeamMembers
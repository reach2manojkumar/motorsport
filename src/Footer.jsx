import React from 'react'

const Footer = ({length}) => {
  return (
      <div>
        <h2> {length} Remaining {length <=1 ? "work" : "works"} </h2>
      </div>
    
  )
}

export default Footer

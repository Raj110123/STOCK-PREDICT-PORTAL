import React from 'react'

const Button = (props) => {
  return (

        <>
                <a className={`btn ${props.class || 'btn-outline-info'}`} href="">{props.text}</a>

        
        </>
)
}

export default Button
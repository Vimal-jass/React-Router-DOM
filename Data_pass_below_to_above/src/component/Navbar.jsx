import React from 'react'

const Navbar = (props) => {

    function themeChange(){
        props.settheme('dark')
    }

  return (
    <div class='c' onClick={themeChange} >change theme</div>
  )
}

export default Navbar
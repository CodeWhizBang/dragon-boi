import React from 'react'
import dragonIcon from '../assets/icon.png'
import Nav from './Nav'
const Header = ({className}) => {
  return (
    <div className={className}>
    <img className={'m-3 ml-10'} src={dragonIcon} alt="Dragon Icon" />
    <Nav/>
    </div>
  )
}

export default Header
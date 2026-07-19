import React from 'react';
import "./header.css";
const Header = () => {
  return (
    <div className='header'>
      <div className='header-menu'>
      <i class="fi fi-rr-apps-delete"></i>
      </div>

      <div className='header-leftFolder'>
        Microsoft Teams
      </div>
      
      <div className='header-rightFolder'>
        <div className='header-search'>
          <i class="fi fi-rr-search"></i>
          <input placeholder='Search'></input>
        </div>
        <div className='header-profile'>
          <div className='header-options'>
          <i class="fi fi-rr-menu-dots"></i>
          </div>
          <img className='header-avatar' src='https://cdn-icons.flaticon.com/png/512/2202/premium/2202112.png?token=exp=1644399170~hmac=cd633d8b940e93fe51194a4e54ac7ceb'></img>
        </div>
      </div>
    </div>
  )
}

export default Header;
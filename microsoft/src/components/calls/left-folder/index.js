import React from 'react';
import { CallsMenu, DialerList } from '../../data/calls';
import DialerItem from './dialer-item';
import "./LeftFolder.css";
import MenuItem from './menu-item';

const LeftFolder = () => {
  const menu = CallsMenu;
  const dialerList = DialerList;
  return (
    <div className='leftFolder'>
      <div className='leftFolder-menu'>
        <label className='menu-label'>Calls</label>
        <div className='menu-items'>
            {menu.map((items) => {
              return <div>
                <MenuItem item = {items}/>
              </div>
            })}
        </div>
      </div>
      <div className='leftFolder-dialer'></div>
            <label className='dialer-label'>Make a call</label>
            <div className='dialer-search'>
              <input placeholder='Type here for search'></input>
            </div>
            <div className='dialer-suggested'>
              <label className='suggested-label'>Suggested</label>
              <div className='suggested-list'>
                {dialerList.map((item) => {
                  return <DialerItem item = {item}/>
                })}
              </div>
            </div>
    </div>
  )
}

export default LeftFolder;
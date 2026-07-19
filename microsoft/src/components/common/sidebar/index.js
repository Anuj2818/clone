import React from 'react';
import { SidebarBottom, SidebarData, SidebarMore } from '../../data/sidebar';
import './sidebar.css';
import SidebarOption from './sidebar-option';

const Sidebar = () => {

  const topOptions = SidebarData;
  const more = SidebarMore;
  const bottomOptions = SidebarBottom; 
  return (
    <div className='sidebar'>
    <div className='sidebar-top'>
      <div>
        {topOptions.map((option) => {
          return <SidebarOption option = {option} isActive={option.name==='Calls' ? true : false}/>
        })}
      </div>
    </div>
    <div>
      <SidebarOption option = {more} />
    </div>
    <div className='sidebar-bottom'>
        {bottomOptions.map((e) => {
          return <div> 
            <SidebarOption option = {e} />
          </div>
        })}
    </div>
    </div>
  );
}

export default Sidebar;
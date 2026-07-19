import React from 'react'
import Header from '../common/header';
import Sidebar from '../common/sidebar';
import LeftFolder from './left-folder/index';
import RightFolder from './right-folder/index';
import "./calls.css" ;


const Calls = () => {
  return (
    <div className='calls-container'>
      <Header/>
      <div className='calls-body'>
        <div className='calls-sidebar'>
          <Sidebar/>
        </div >
        <div className='calls-leftFolder'>
          <LeftFolder/>
        </div>
        <div className='calls-rightFolder'>
          <RightFolder/>
        </div>
      </div>
    </div>
  )
}

export default Calls;
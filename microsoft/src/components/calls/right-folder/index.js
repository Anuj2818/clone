import React from 'react'
import { CallsContact } from '../../data/calls'
import ContactCard from './contact-card';
import './right-Folder.css'

const RightFolder = () => {
  const contacts = CallsContact;
  return (
    <div className='rightFolder'>
      <div className='rightFolder-heading'>
        <label className='heading-label'>Contacts</label>
      </div>
      <div className='rightFolder-options'>
        <div className='contact-search'>
        <input placeholder='Find a contact'/>
        <div className='contact-search-icon'>
        <i class="fi fi-rr-search"></i>
        </div>
        </div>
        <div className='add-button'>
          <div className='add-icon'>
          <i class="fi fi-rr-user-add"></i>
          </div>
          <label className='add-label'>Add Contact</label>
        </div>
      </div>
      <div className='contact-list'>
        {contacts.map((item) => {
          return <ContactCard item = {item}/>
        })}
      </div>
    </div>
  )
}

export default RightFolder;
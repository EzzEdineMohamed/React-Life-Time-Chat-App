import React from 'react'
import ChatList from './ChatList/ChatList'
import UserInfo from './UserInfo/UserInfo'


export default function List() {
  return (
    <div className='flex-1 flex flex-col'>
      <UserInfo/>
      <ChatList/>
    </div>
  )
}

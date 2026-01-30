import React from 'react'
import SideBar from '../SideBar/SideBar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'

export default function Layout() {
  return (
    <>
    <div className='grid grid-cols-6'>
      <div className=''>
        <SideBar/>
      </div>    
    <div className="col-span-5 colorr">
    <Outlet/>
    </div>
    </div>
    </>
  )
}

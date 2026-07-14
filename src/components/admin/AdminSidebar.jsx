import React from 'react'
import { Outlet } from 'react-router-dom'
export const AdminSidebar = () => {
  return (
    <div>
        <h1>Admin Sidebar</h1>
        <Outlet></Outlet>
    </div>
  )
}

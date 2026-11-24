import React from 'react'
import './Sidebar.css'
import {assets} from '../../assets/assets.js'
import { NavLink } from 'react-router-dom'
import Add from '../../pages/Add/Add.jsx'
import List from '../../pages/List/List.jsx'
import Orders from '../../pages/Orders/Orders.jsx'

const Sidebar = () => {
  return (
    <div className='sidebar'>
        <div className="sidebar-options">
            <NavLink to="/add" className="sidebar-option">
                <img src = {assets.add_icon} alt="Add Icon" />
                <p>Add Item</p>
            </NavLink>
            <NavLink to="/list" className="sidebar-option">
                <img src = {assets.order_icon} alt="Add Icon" />
                <p>List Items</p>
            </NavLink>
            <NavLink to="/orders" className="sidebar-option">
                <img src = {assets.order_icon} alt="Add Icon" />
                <p>Orders</p>
            </NavLink>
        </div>
      
    </div>
  )
}

export default Sidebar

import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Products() {
    return (
      <div>
        <ul>
          <li><Link to="/products/1" style ={{textDecoration:"none"}}>Apple</Link></li>
          <li><Link to="/products/2" style ={{textDecoration:"none"}}>Banana</Link></li>
          <li><Link to ="/products/3" style ={{textDecoration:"none"}}>Grapes</Link></li>
          <li><Link to ="/products/4" style ={{textDecoration:"none"}}>Orange</Link></li>
      </ul>
    <Outlet/>   
    </div> )
}

export default Products

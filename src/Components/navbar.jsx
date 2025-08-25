import React from 'react'

function navbar() {
  return (
   <>
   
   <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl hover:font-bold transistion-all duration">I Task</a>
  </div>
  <div className="flex-none cursor-pointer">
    <ul className="menu menu-horizontal px-1">
      <li><a> Home </a></li>
      <li>
   <a href="/"> Your Tasks</a>
      </li>
    </ul>
  </div>
</div>
   
   
   </>
  )
}

export default navbar

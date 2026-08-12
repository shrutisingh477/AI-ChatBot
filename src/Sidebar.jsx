import React from 'react'
import {BsCart3, BsGrid1X2Fill, BsFillArchiveFill, BsFillGrid3X3GapFill, BsPeopleFill, BsListCheck, BsMenuButtonWideFill, BsFillGearFill} from 'react-icons/bs'


function sidebar({openSidebarToggle , OpenSidebar , setActivePage}) {
  return (
   <aside id="sidebar" className={openSidebarToggle ? "sidebar-responsive" : ""}>
    <div className='sidebar-title'>
        <div className='sidebar-brand'>
            <BsCart3 className='icon_header'/> SHOP
        </div>
        <span className='icon close_icon' onClick={OpenSidebar}>X</span>
        </div>

        <ul className='sidebar-list'>
             <li
            className="sidebar-list-item"
            onClick={() => setActivePage("home")}
               >
             <a href="#" onClick={(e) => e.preventDefault()}>
                <BsGrid1X2Fill className="icon" />
                 Dashboard
               </a>
               </li>
              <li
                className="sidebar-list-item"
             onClick={() => setActivePage("products")}
              >
              <a href="#" onClick={(e) => e.preventDefault()}>
             <BsFillArchiveFill className="icon"/>
              Products
               </a>
             </li>
          <li
          className="sidebar-list-item"
          onClick={() => setActivePage("categories")}
              >
            <a href="#" onClick={(e) => e.preventDefault()}>
              <BsFillGrid3X3GapFill className="icon"/>
              Categories
               </a>
                </li>
           <li
            className="sidebar-list-item"
                  onClick={() => setActivePage("customers")}
                  >
                   <a href="#" onClick={(e) => e.preventDefault()}>
                  <BsPeopleFill className="icon"/>
                   Customers
                  </a>
                   </li>
            <li
             className="sidebar-list-item"
           onClick={() => setActivePage("inventory")}
            >
             <a href="#" onClick={(e) => e.preventDefault()}>
                 <BsListCheck className="icon" />
               Inventory
               </a>
              </li>
         <li
              className="sidebar-list-item"
             onClick={() => setActivePage("reports")}
                  >
            <a href="#" onClick={(e) => e.preventDefault()}>
              <BsMenuButtonWideFill className="icon" />
                Reports
              </a>
            </li>
            <li
              className="sidebar-list-item"
             onClick={() => setActivePage("settings")}
                 >
            <a href="#" onClick={(e) => e.preventDefault()}>
                <BsFillGearFill className="icon" />
                Settings
                  </a>
                 </li>
           </ul>
         </aside>
  )
}

export default sidebar
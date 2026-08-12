import { useState , useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import Header from './Header';
import Sidebar from './Sidebar';
import Home from './Home';
import Reports from './Module/Report/Report';
import Settings from './Module/Setting/setting';
import Inventory from './Module/Inventory/Inventory';
import Customers from './Module/Customer/Customer';
import Categories from './Module/Catagories/Catagories';
import Products from './Module/Product/Product';
function App(){
   const [openSidebarToggle, setOpenSidebarToggle] = useState(false)
  const [activePage, setActivePage] = useState("home");
 const OpenSidebar = () => {
    setOpenSidebarToggle(!openSidebarToggle)
 }
return (
  <>
   <div className="grid-container">
    <Header OpenSidebar={OpenSidebar}/>
    <Sidebar openSidebarToggle={openSidebarToggle} OpenSidebar={OpenSidebar} setActivePage={setActivePage}
   />
        {activePage === "home" && <Home />}
        {activePage === "settings" && <Settings />}
       {activePage === "reports" && <Reports />}
        {activePage === "inventory" && <Inventory />}
        {activePage === "customers" && <Customers />}
        {activePage === "categories" && <Categories />}
        {activePage === "products" && <Products />}
   </div>
  </>
)
}

export default App;




   






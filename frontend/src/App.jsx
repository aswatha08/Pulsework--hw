import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from "./components/Sidebar"
import Footer from "./components/Footer"
import DashBoard from './pages/DashBoard'
// import Login from './pages/Login'
// import Counter from './components/Counter'
// import UserInput from './components/UserInput'
import {Routes,Route} from "react-router-dom"
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'


const App = () => {
  return (
    <>
    <Navbar/>
    <div className = "flex">   
      <Sidebar/>
      <Routes>
        <Route path = "/" element = {<DashBoard/>}/>
        <Route path = "/about" element = {<About/>}/>
        <Route path = "/students" element = {<Students/>}/>
        <Route path = "/settings" element = {<Settings/>}/>
      </Routes>
      {/* <DashBoard/> */}
      {/* <Counter/> */}
    
    </div>
    <Footer/>
    {/* <Login/>
    <UserInput/>      */}
    </>
  )
}
export default App
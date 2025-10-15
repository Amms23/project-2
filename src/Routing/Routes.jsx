import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from '../pages/Home'
import AboutUs from '../pages/AboutUs'
import ContactUs from '../pages/ContactUs'
import Special from '../pages/Special'
import Login from '../pages/Login'



function Routes() {
    const routings = createBrowserRouter(
        [
            {path : "/" , element : <Home/>},
            {path : "/about-us" , element : <AboutUs/>},
            {path : "/contact-us", element: <ContactUs/>},
            {path : "/special-deals", element: <Special/>},
            {path : "/login-form", element: <Login/>}



        ]
    )
  return (
    <div>
      <RouterProvider router={routings}/>
    </div>
  )
}

export default Routes

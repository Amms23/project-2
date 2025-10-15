import React from 'react'
import Navbar from '../Component/Navbar'
import "../styling/main.css"

function Special() {
  return (
    <div>
        <Navbar/>
      <div class="container">

  {/* <!-- Chinese Section --> */}
  <h1 class="font text-center mt-3 mb-5 fw-bold text-danger">CHINESE DISHES</h1>
  <div class="row g-4 justify-content-center chinese-dishes px-3 mb-5">
    {/* <!-- JS will inject cards --> */}
  </div>
  
  <hr/>

  {/* <!-- Korean Section --> */}
  <h1 class="font text-center mt-3 mb-5 fw-bold text-danger">KOREAN DISHES</h1>
  <div class="row g-4 justify-content-center korean-dishes px-3 mb-5">
    {/* <!-- JS will inject cards --> */}
  </div>
  
  <hr/>
</div>
    </div>
  )
}

export default Special

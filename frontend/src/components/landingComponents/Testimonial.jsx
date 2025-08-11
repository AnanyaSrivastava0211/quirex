import React from 'react'

const Testimonial = () => {
  return (
   
      <>

<div className="row py-5 background ">
  <div className="text-center ">
      <div className="tagline ">Our Testimonial</div>
      <h2 className="section-title">Clients Feedback</h2>
    </div>
     <div className="col-sm-10 mx-auto ">
        <div className="row py-3">
           <div className='col-sm-4 '>
            <div className='card border border-0 shadow-lg mx-auto rounded-3 p-3 feedcard w-76 pb-3'>
              <span className='feedtop'><img src='/img/testimonial1.png'/></span>
              <p className='px-3 feedtext'>"Quirex made my home-buying experience so easy and stress-free. Their team understood exactly what I was looking for and helped me find my dream home within days!"</p>
              <div className='row g-0'>
                <div className='col-4'>
                  <img src='/img/1.jpg_1.jpeg' className='img-fluid feedimg' />
                </div>
                <div className='col-8'>
                  <span>
                    <b>Jacob William</b><br/>
                    <p className='color1'>SELLING AGENTS</p>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className='col-sm-4 '>
            <div className='card border border-0 shadow-lg mx-auto rounded-3 p-3 feedcard w-76 pb-3'>
              <span className='feedtop'><img src='/img/testimonial1.png'/></span>
              <p className='px-3 feedtext'>"Highly professional and dedicated team. They guided me through every step of the property purchase and ensured I got the best deal. Highly recommend Quirex!"</p>
              <div className='row g-0'>
                <div className='col-4'>
                  <img src='/img/2.jpg_1.jpeg' className='img-fluid feedimg' />
                </div>
                <div className='col-8'>
                  <span>
                    <b>Kelian Anderson</b><br/>
                    <p className='color1'>SELLING AGENTS</p>
                  </span>
                </div>
              </div>
            </div>
          </div>
        <div className='col-sm-4 '>
            <div className='card border border-0 shadow-lg mx-auto rounded-3 p-3 feedcard w-76 pb-3'>
              <span className='feedtop'><img src='/img/testimonial1.png'/></span>
              <p className='px-3 feedtext'>I was impressed with their prompt service and wide range of property options. Quirex truly knows how to make customers happy!.I got the best deal."</p>
              <div className='row g-0'>
                <div className='col-4'>
                  <img src='/img/3.jpg_2.jpeg' className='img-fluid feedimg' />
                </div>
                <div className='col-8'>
                  <span>
                    <b>Adam Joseph</b><br/>
                    <p className='color1'>SELLING AGENTS</p>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
</div>
 
  



    </>

  )
}

export default Testimonial

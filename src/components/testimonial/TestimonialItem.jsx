import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";

import "../../Navbar.css"
// import "../../boostrap.css"
const TestimonialItem = ({ src, title }) => {
  return (
    <div className="testimonial-item position-relative border-top border-bottom border-5 border-dark rounded p-4 my-4" style={{ marginRight: '20px' }}>
    <div className="d-flex align-items-center justify-content-center position-absolute top-0 start-0 ms-5 translate-middle bg-primary rounded-circle" style={{ width: '45px', height: '45px', marginTop: '-3px' }}>
      <i className="fa fa-quote-left text-white"></i>
    </div>
    <div className="d-flex align-items-center">
      <img className="img-fluid flex-shrink-0" src={src} style={{ width: '100px' }} alt={title} />
      <div className="ps-3">
        <h6 className="fw-bold mb-1">{title}</h6>
      </div>
    </div>
  </div>
  )
}

export default TestimonialItem

import { FaFacebookF, FaTwitter, FaInstagram, FaNewspaper } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <div style={{ backgroundColor: '#0a2237' }} className='container-fluid text-light pt-5 pb-4'>
      <div className='row mx-5'>
        <div className='col-lg-5 col-md-6 mb-4'>
          <h2 className='fs-2 mb-2'>
            <FaNewspaper className='me-2' /> Seattle News</h2>
          <p className='fs-8 mt-4'> News Article Management Dashboard </p>
          <p className='fs-7'> Currently v5.3.2  </p>
        </div>
        <div className='col-lg-2 col-md-6 mb-4'>
          <p className='fs-5 mb-1'>About Us </p>
          <p className='fs-5 mb-1'>News</p>
          <p className='fs-5 mb-1'>Careers</p>
          <p className='fs-5 mb-1'>Press</p>
        </div>
        <div className='col-lg-2 col-md-6 mb-4'>
          <p className='fs-5 mb-1'>Expertise</p>
          <p className='fs-5 mb-1'>Project</p>
          <p className='fs-5 mb-1'>Contact</p>
          <p className='fs-5 mb-1'>Privacy</p>
        </div>
        <div className='col-lg-3 col-md-6 mb-4'>
          <p className='fs-5 mb-2'>Contact Us</p>
          <div className='d-flex align-items-center gap-2'>
            <input type="email" className='form-control' placeholder='Email Here' />
            <button>SEND</button> 
          </div>
          <div className='d-flex justify-content-between mt-4 fs-6'>
            <FaFacebookF />
            <FaTwitter />
            <FaWhatsapp />
            <FaInstagram />
          </div>
        </div>
      </div>
      <h5 className='text-center mt-5 fw-bold'>  © 2026 NewsHub. All Rights Reserved. </h5>
    </div>
  )
}

export default Footer
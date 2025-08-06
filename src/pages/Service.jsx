import React from 'react'
// import bgImage from '../assets/img/gallery/section_bg03.png';
import bgImg from '../assets/img/gallery/section_bg04.png';
import logo2 from "../assets/img/logo/logo2_footer.png"
function Service() {
  return (
    <div>
      {/* <!-- Hero Area Start --> */}
      <div className="slider-area2 slider-height2 d-flex align-items-center">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="hero-cap text-center pt-50">
                <h2>Services</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- Hero Area End --> */}
      {/* <!--? Our Services Start --> */}
      <div class="our-services section-padding30">
        <div class="container">
          <div class="row justify-content-sm-center">
            <div class="cl-xl-7 col-lg-8 col-md-10">
              {/* <!-- Section Tittle --> */}
              <div class="section-tittle text-center mb-70">
                <span>Our Professional Services</span><br />
                <h2>Best Pet Care Services</h2>
              </div>
            </div>
          </div>
          <div class="row g-4">

            <div class=" col-lg-4 col-md-6 col-sm-6">
              <div class="single-services text-center mb-30">
                <div class="services-ion">
                  <span class="flaticon-animal-kingdom"></span>
                </div>
                <div class="services-cap">
                  <i class="fa-solid fa-dog fs-1 mb-5"></i>
                  <h5><a href="#">Pet Boarding</a></h5>
                  <p>consectetur adipiscing elit, serfd dgo eiusmod tempor incididunt ut ore et dolore magna aliqua.</p>
                </div>
              </div>
            </div>
            <div class=" col-lg-4 col-md-6 col-sm-6">
              <div class="single-services text-center mb-30">
                <div class="services-ion">
                  <span class="flaticon-animals"></span>
                </div>
                <div class="services-cap">
                  <i class="fa-solid fa-user-doctor fs-1 mb-5"></i>
                  <h5><a href="#">Pet Treatment</a></h5>
                  <p>consectetur adipiscing elit, serfd dgo eiusmod tempor incididunt ut ore et dolore magna aliqua.</p>
                </div>
              </div>
            </div>
            <div class=" col-lg-4 col-md-6 col-sm-6">
              <div class="single-services text-center mb-30">
                <div class="services-ion">
                  <span class="flaticon-animals-1"></span>
                </div>
                <div class="services-cap">
                  <i class="fa-solid fa-syringe fs-1 mb-5"></i>
                  <h5><a href="#">Vaccinations</a></h5>
                  <p>consectetur adipiscing elit, serfd dgo eiusmod tempor incididunt ut ore et dolore magna aliqua.</p>
                </div>
              </div>
            </div>
            <div class=" col-lg-4 col-md-6 col-sm-6">
              <div class="single-services text-center mb-30">
                <div class="services-ion">
                  <span class="flaticon-animals"></span>
                </div>
                <div class="services-cap">
                  <i class="fa-solid fa-stethoscope fs-1 mb-5"></i>
                  <h5><a href="#">Pet Treatment</a></h5>
                  <p>consectetur adipiscing elit, serfd dgo eiusmod tempor incididunt ut ore et dolore magna aliqua.</p>
                </div>
              </div>
            </div>
            <div class=" col-lg-4 col-md-6 col-sm-6">
              <div class="single-services text-center mb-30">
                <div class="services-ion">
                  <span class="flaticon-animals-1"></span>
                </div>
                <div class="services-cap">
                  <i class="fa-solid fa-syringe fs-1 mb-5"></i>
                  <h5><a href="#">Vaccinations</a></h5>
                  <p>consectetur adipiscing elit, serfd dgo eiusmod tempor incididunt ut ore et dolore magna aliqua.</p>
                </div>
              </div>
            </div>
            <div class=" col-lg-4 col-md-6 col-sm-6">
              <div class="single-services text-center mb-30">
                <div class="services-ion">
                  <span class="flaticon-animal-kingdom"></span>
                </div>
                <div class="services-cap">
                  <i class="fa-solid fa-dog fs-1 mb-5"></i>
                  <h5><a href="#">Pet Boarding</a></h5>
                  <p>consectetur adipiscing elit, serfd dgo eiusmod tempor incididunt ut ore et dolore magna aliqua.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- Our Services End --> */}

       {/* contact animal owner start */}
            <div
                className="contact-animal-owner section-bg"
                style={{
                    backgroundImage: `url(${bgImg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    padding: '100px 0',
                }}
            >
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="contact_text text-center">
                                <div className="section_title text-center">
                                    <h3>Any time you can call us!</h3>
                                    <p>
                                        Because we know that even the best technology is only as good
                                        as the people behind it. 24/7 tech support. 
                                    </p>
                      
                                </div>
                                <div className="contact_btn d-flex align-items-center justify-content-center">
                                    <a href="/contact" className="btn white-btn">
                                        Contact Us
                                    </a>
                                    <p className="phone-text" style={{ marginLeft: '10px' }}>
                                        Or <a href="tel:+8804664216">+880 4664 216</a><br />
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- contact-animal-owner End --> */}

             {/* footer start */}
            <footer>
                <div class="footer-area footer-padding">
                    <div class="container">
                        <div class="row d-flex justify-content-between">
                            <div class="col-xl-4 col-lg-4 col-md-4 col-sm-6">
                                <div class="single-footer-caption mb-50">
                                    <div class="single-footer-caption mb-30">
                                        {/* <!-- logo --> */}
                                        <div class="footer-logo mb-25">
                                           <a href="index.html"><img src={logo2} alt="" /></a>


                                        </div>
                                        <div class="footer-tittle">
                                            <div class="footer-pera">
                                                <p>Lorem ipsum dolor sit amet, adipiscing elit, sed do eiusmod tempor elit. </p>
                                            </div>
                                        </div>
                                        {/* <!-- social --> */}
                                        <div class="footer-social">
                                            <a href="https://www.facebook.com/sai4ull"><i
                                                class="fab fa-facebook-square"></i></a>
                                            <a href="#"><i class="fab fa-twitter-square"></i></a>
                                            <a href="#"><i class="fab fa-linkedin"></i></a>
                                            <a href="#"><i class="fab fa-pinterest-square"></i></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-xl-2 col-lg-2 col-md-4 col-sm-5">
                                <div class="single-footer-caption mb-50">
                                    <div class="footer-tittle">
                                        <h4>Company</h4>
                                        <ul>
                                            <li><a href="index.html">Home</a></li>
                                            <li><a href="about.html">About Us</a></li>
                                            <li><a href="single-blog.html">Services</a></li>
                                            <li><a href="#">Cases</a></li>
                                            <li><a href="contact.html"> Contact Us</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div class="col-xl-3 col-lg-3 col-md-4 col-sm-7">
                                <div class="single-footer-caption mb-50">
                                    <div class="footer-tittle">
                                        <h4>Services</h4>
                                        <ul>
                                            <li><a href="#">Commercial Cleaning</a></li>
                                            <li><a href="#">Office Cleaning</a></li>
                                            <li><a href="#">Building Cleaning</a></li>
                                            <li><a href="#">Floor Cleaning</a></li>
                                            <li><a href="#">Apartment Cleaning</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div class="col-xl-3 col-lg-3 col-md-4 col-sm-5">
                                <div class="single-footer-caption mb-50">
                                    <div class="footer-tittle">
                                        <h4>Get in Touch</h4>
                                        <ul>
                                            <li><a href="#">152-515-6565</a></li>
                                            <li><a href="#"> patilmonil1234@gmail.com</a></li>
                                            <li><a href="#">Gujrat, INDIA</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <!-- footer-bottom area --> */}
                <div class="footer-bottom-area">
                    <div class="container">
                        <div class="footer-border">
                            <div class="row d-flex align-items-center">
                                <div class="col-xl-12 ">
                                    <div class="footer-copy-right text-center">
                                          {/* <p>
                                            © <script>document.write(new Date().getFullYear());</script> Monil Patil | A project fueled by coffee, code, and creativity.
                                        </p> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
                {/* <!-- Footer End--> */}
        


    </div>
  )
}

export default Service

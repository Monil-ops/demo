import React from 'react'
import { Link } from 'react-router-dom';
import logo from "../assets/img/logo/logo.png";
import aboutImg from '../assets/img/gallery/about.png';
import team1 from "../assets/img/gallery/team1.png";
import team2 from "../assets/img/gallery/team2.png";
import team3 from "../assets/img/gallery/team3.png";
import blog1 from "../assets/img/gallery/blog1.png";
import blog2 from "../assets/img/gallery/blog2.png";
import blog3 from "../assets/img/gallery/blog3.png";
import bgImg from '../assets/img/gallery/section_bg04.png';
import logo2 from "../assets/img/logo/logo2_footer.png"
function About() {
  return (
    <div>
      {/* <!-- Hero Area Start --> */}
      <div class="slider-area2 slider-height2 d-flex align-items-center">
        <div class="container">
          <div class="row">
            <div class="col-xl-12">
              <div class="hero-cap text-center pt-50">
                <h2>About Us</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- Hero Area End --> */}

      {/* <!-- About Details Start --> */}
      <div class="about-details section-padding30">
        <div class="container">
          <div class="row">
            <div class="offset-xl-1 col-lg-8">
              <div class="about-details-cap mb-50">
                <h4>Our Mission</h4>
                <p>Consectetur adipiscing elit, sued do eiusmod tempor ididunt udfgt labore et dolore magna aliqua. Quis <br></br>ipsum suspendisces gravida. Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan<br></br> lacus. Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan lacus.
                </p>
                <p> Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan lacus. Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan.</p>
              </div>

              <div class="about-details-cap mb-50">
                <h4>Our Vision</h4>
                <p>Consectetur adipiscing elit, sued do eiusmod tempor ididunt udfgt labore et dolore magna aliqua. Quis ipsum suspendisces gravida. Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan lacus. Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan lacus.
                </p>
                <p> Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan lacus. Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- About Details End --> */}


      {/* <!--? About Area Start--> */}
            <div className="about-area fix">
                {/* <!--Right Contents  --> */}
                <div className="about-img">
                    <img src={aboutImg} alt="" srcset="" />
                    <div className="info-man text-center">
                        <div className="head-cap">
                            <svg xmlns="http://www.w3.org/2000/svg" width="28px" height="39px">
                                {/* SVG path content here... */}
                            </svg>
                            <h3>354</h3>
                        </div>
                        <p>Success<br />Treatment</p>
                    </div>

                    <div className="info-man info-man2 text-center">
                        <div className="head-cap">
                            <svg xmlns="http://www.w3.org/2000/svg" width="28px" height="39px">
                                {/* SVG path content here... */}
                            </svg>
                            <h3>354</h3>
                        </div>
                        <p>Success<br />Treatment</p>
                    </div>
                </div>

                {/* <!-- left Contents --> */}
                <div className="about-details">
                    <div className="right-caption">
                        {/* <!-- Section Tittle --> */}
                      
                        <div className="section-tittle mb-50">
                            <h2>We are committed for <br />better service</h2>
                        </div>
                        <div className="about-more">
                            <p className="pera-top">
                                Mollit anim laborum duis adseu dolor iuyn voluptcate velit esscillum dolore egru lofrre dsu.
                            </p>
                            <p className="mb-65 pera-bottom">
                                Mollit anim laborum. Dvcuis aute serunt iruxvfg dhjkolohr indd re voluptate velit esscillumlore eu quife
                                nrulla parihatur. Excghcepteur sfwsignjnt occa cupidatat non aute iruxvfg dhjinulpadeserunt moll.
                            </p>
                            <a href="#" className="btn">Read More</a>
                            
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- About Area End--> */}


{/* <!--? Team Start --> */}
            <div class="team-area section-padding30">
                <div class="container">
                    <div class="row justify-content-sm-center">
                        <div class="cl-xl-7 col-lg-8 col-md-10">
                            {/* <!-- Section Tittle --> */}
                            <div class="section-tittle text-center mb-70">
                                <span>Our Professional members </span>
                                <h2>Our Team Mambers</h2>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        {/* <!-- single Tem --> */}
                        <div class="col-xl-4 col-lg-4 col-md-6 col-sm-">
                            <div class="single-team mb-30">
                                <div class="team-img">
                                    <img src={team1} alt=""></img>
                                </div>
                                <div class="team-caption">
                                    <span>Mike Janathon</span>
                                    <h3><a href="#">Doctor</a></h3>
                                </div>
                            </div>
                        </div>
                        <div class="col-xl-4 col-lg-4 col-md-6 col-sm-">
                            <div class="single-team mb-30">
                                <div class="team-img">
                                    <img src={team2} alt=""></img>
                                </div>
                                <div class="team-caption">
                                    <span>Mike J Smith</span>
                                    <h3><a href="#">Doctor</a></h3>
                                </div>
                            </div>
                        </div>
                        <div class="col-xl-4 col-lg-4 col-md-6 col-sm-">
                            <div class="single-team mb-30">
                                <div class="team-img">
                                    <img src={team3} alt=""></img>
                                </div>
                                <div class="team-caption">
                                    <span>Pule W Smith</span>
                                    <h3><a href="#">Doctor</a></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Team End --> */}

{/* :::::blog start */}
            <div className="home_blog-area section-padding30">
                <div className="container">
                    <div className="row justify-content-sm-center">
                        <div className="cl-xl-7 col-lg-8 col-md-10">
                            {/* Section Title */}
                            <div className="section-tittle text-center mb-70">
                                <span>Our recent news</span>
                                <h2>Our Recent Blog</h2>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-xl-4 col-lg-4 col-md-6">
                            <div className="single-blogs mb-30">
                                <div className="blog-img">
                                    <img src={blog1} alt="Blog 1" />
                                </div>
                                <div className="blogs-cap">
                                    <div className="date-info">
                                        <span>Pet food</span>
                                        <p>Nov 30, 2020</p>
                                    </div>
                                    <h4>Amazing Places To Visit In Summer</h4>
                                    <a href="/blog_details" className="read-more1">Read more</a>
                                </div>
                            </div>
                        </div>

                        <div className="col-xl-4 col-lg-4 col-md-6">
                            <div className="single-blogs mb-30">
                                <div className="blog-img">
                                    <img src={blog2} alt="Blog 2" />
                                </div>
                                <div className="blogs-cap">
                                    <div className="date-info">
                                        <span>Pet food</span>
                                        <p>Nov 30, 2020</p>
                                    </div>
                                    <h4>Developing Creativity Without Losing Visual</h4>
                                    <a href="/blog_details" className="read-more1">Read more</a>
                                </div>
                            </div>
                        </div>

                        <div className="col-xl-4 col-lg-4 col-md-6">
                            <div className="single-blogs mb-30">
                                <div className="blog-img">
                                    <img src={blog3} alt="Blog 3" />
                                </div>
                                <div className="blogs-cap">
                                    <div className="date-info">
                                        <span>Pet food</span>
                                        <p>Nov 30, 2020</p>
                                    </div>
                                    <h4>Winter Photography Tips from Glenn</h4>
                                    <a href="/blog_details" className="read-more1">Read more</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* :::::blog end */}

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
                                        Or <a href="tel:+8804664216">+880 4664 216</a>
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

export default About

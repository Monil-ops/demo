import React from 'react'
import aboutImg from '../assets/img/gallery/about.png';
import g1 from "../assets/img/gallery/gallery1.png";
import g2 from "../assets/img/gallery/gallery2.png";
import g3 from "../assets/img/gallery/gallery3.png";
import g4 from "../assets/img/gallery/gallery4.png";
import team1 from "../assets/img/gallery/team1.png";
import team2 from "../assets/img/gallery/team2.png";
import team3 from "../assets/img/gallery/team3.png";
import bgImage from '../assets/img/gallery/section_bg03.png';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import blog1 from "../assets/img/gallery/blog1.png";
import blog2 from "../assets/img/gallery/blog2.png";
import blog3 from "../assets/img/gallery/blog3.png";
import bgImg from '../assets/img/gallery/section_bg04.png';
import logo2 from "../assets/img/logo/logo2_footer.png"
function Home() {
    const testimonials = [
        {
            image: team1, // make sure these images are imported at the top
            name: "Margaret Lawson",
            role: "Creative Director",
            message: `“I am at an age where I just want to be fit and healthy — our bodies are our responsibility! So start caring for your body and it will care for you. Eat clean and workout hard.”`
        },
        {
            image: team2,
            name: "John Doe",
            role: "Fitness Coach",
            message: `“Discipline is the bridge between goals and accomplishment. Push yourself because no one else is going to do it for you.”`
        },
        {
            image: team3,
            name: "Emily Rose",
            role: "Pet Groomer",
            message: `“Grooming is not just about looks—it’s health, happiness, and love for your pet.”`
        }
    ];

    return (
        <div>
            {/* <!--? Slider Area Start--> */}
            <div class="slider-area">
                <div class="slider-active dot-style">
                    {/* <!-- Slider Single --> */}
                    <div class="single-slider d-flex align-items-center slider-height">
                        <div class="container">
                            <div class="row align-items-center">
                                <div class="col-xl-7 col-lg-8 col-md-10 ">
                                    {/* <!-- Video icon --> */}
                                    <div class="video-icon">
                                        <a class="popup-video btn-icon" href="https://www.youtube.com/watch?v=up68UAfH0d0" data-animation="bounceIn" data-delay=".4s">
                                            <i class="fa-solid fa-play text-decoration-none"></i>
                                        </a>
                                    </div>
                                    <div class="hero__caption">
                                        <span data-animation="fadeInUp" data-delay=".3s">We help to groom your pet</span>
                                        <h1 data-animation="fadeInUp" data-delay=".3s">We Care Your Pets.</h1>
                                        <p data-animation="fadeInUp" data-delay=".6s">Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna sectetur adipisci.</p>
                                        <a href="#" class="hero-btn" data-animation="fadeInLeft" data-delay=".3s" >Contact Now <i class="fa-solid fa-arrow-right"></i> </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <!-- Slider Single --> */}
                </div>
                {/* <!-- slider Social --> */}
                <div class="button-text d-none d-md-block">
                    <span>Screll</span>
                </div>
            </div>
            {/* <!-- Slider Area End --> */}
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
                    <div class="row">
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
                    </div>
                </div>
            </div>
            {/* <!-- Our Services End --> */}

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
                            <h2>We are committed for<br />better service</h2>
                        </div>
                        <div className="about-more">
                            <p className="pera-top">
                                Mollit anim laborum duis adseu dolor iuyn voluptcate velit ess<br />cillum dolore egru lofrre dsu.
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



            {/* <!--? Gallery Area Start --> */}
            <div class="gallery-area section-padding30">
                <div class="container fix">
                    <div class="row justify-content-sm-center">
                        <div class="cl-xl-7 col-lg-8 col-md-10">
                            {/* <!-- Section Tittle --> */}
                            <div class="section-tittle text-center mb-70">
                                <span>Our Recent Photos</span>
                                <h2>Pets Photo Gallery</h2>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-lg-4 col-md-6 col-sm-6">
                            <div class="single-gallery mb-30">
                                {/* <!-- <a href="assets/img/gallery/gallery1.png" class="img-pop-up">View Project</a> --> */}
                                <div className="gallery-img size-img">
                                    <img src={g1} alt="" className='img-fluid ' />
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-8 col-md-6 col-sm-6">
                            <div class="single-gallery mb-30">
                                <div className="gallery-img size-img" >
                                    <img src={g2} alt="" />
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-8 col-md-6 col-sm-6">
                            <div class="single-gallery mb-30">
                                <div className="gallery-img size-img" >
                                    <img src={g3} alt="" />
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-4  col-md-6 col-sm-6">
                            <div class="single-gallery mb-30">
                                <div className="gallery-img size-img" >
                                    <img src={g4} alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Gallery Area End --> */}



            {/* <!--? Team Start --> */}
            <div class="team-area section-padding30">
                <div class="container">
                    <div class="row justify-content-sm-center">
                        <div class="cl-xl-7 col-lg-8 col-md-10">
                            {/* <!-- Section Tittle --> */}
                            <div className="section-tittle text-center">
                                <span>Our Professional Members</span><br></br>
                                <h2>Our Members</h2>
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


            {/* testimonial start */}
            {/* <!--? Testimonial Start --> */}
            <div
                className="testimonial-area testimonial-padding section-bg"
                style={{
                    backgroundImage: `url(${bgImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            >
                <div className="container">
                    {/* <!-- Testimonial contents --> */}
                    <div className="row d-flex justify-content-center">
                        <div className="col-xl-8 col-lg-8 col-md-10">
                            <Swiper
                                modules={[Autoplay, Pagination, Navigation]} // ✅ Must register these modules
                                spaceBetween={30}
                                pagination={{ clickable: true }}
                                navigation={true} // ✅ Arrow navigation
                                autoplay={{ delay: 1900, disableOnInteraction: false }} // ✅ Auto-slide
                                loop={true} // ✅ Infinite loop
                            >
                                {testimonials.map((testimonial, i) => (
                                    <SwiperSlide key={i}>
                                        <div className="single-testimonial text-center">
                                            <div className="testimonial-caption">
                                                <div className="testimonial-founder">
                                                    <div className="founder-img mb-40">
                                                        <img src={testimonial.image} alt={testimonial.name} />
                                                        <span>{testimonial.name}</span>
                                                        <p>{testimonial.role}</p>
                                                    </div>
                                                </div>
                                                <div className="testimonial-top-cap">
                                                    <p>{testimonial.message}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Testimonial End --> */}

            {/* :::::blog start */}
            <div className="home_blog-area section-padding30">
                <div className="container">
                    <div className="row justify-content-sm-center">
                        <div className="cl-xl-7 col-lg-8 col-md-10">
                            {/* Section Title */}
                            <div className="section-tittle text-center mb-70">
                                <span>Our recent news</span><br></br>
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

export default Home

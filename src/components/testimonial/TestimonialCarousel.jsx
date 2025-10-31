import React from 'react'
import TestimonialItem from './TestimonialItem'
import "bootstrap/dist/css/bootstrap.min.css";
import "../../Navbar.css"

import android from "../../img/tech-main/android.png"
import aws from "../../img/tech-main/AWS-Cloud.svg.png"
import cpp from "../../img/tech-main/cpps.png"
import html from "../../img/tech-main/html-png.png"
import dot from "../../img/tech-main/dot-net.png"
import java from "../../img/tech-main/Java_logo_icon.png"
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
const TestimonialCarousel = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        responsive: [
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 1,
            }
          },
          {
            breakpoint: 992,
            settings: {
              slidesToShow: 2,
            }
          }
        ]
      };
    
      return (
        <Slider {...settings}>
          <TestimonialItem src={android} title="Android" />
          <TestimonialItem src={aws} title="AWS Cloud" />
          <TestimonialItem src={cpp} title="c++" />
          <TestimonialItem src={dot} title=".Net" />
          <TestimonialItem src={html} title="HTML" />
          <TestimonialItem src={java} title="Java" />
          {/* <TestimonialItem src="img/tech-main/Microsoft-Azure.png" title="Azure Cloud" /> */}
        </Slider>
      );
}

export default TestimonialCarousel

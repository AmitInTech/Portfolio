import React from 'react';
import Slider from "react-slick";
import men from '../../assets/men.jpg';
import women from '../../assets/women.jpg';
import './Testimonial.css';
import { FaStar } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonialData = [
  {
    id: 1,
    name: "Rahul Sharma",
    title: "Tech Solutions Pvt Ltd",
    image: men,
    rating: 5,
    text: "Excellent service! Highly recommended. Very professional team."
  },
  {
    id: 2,
    name: "Priya Verma",
    title: "Creative Minds",
    image: women,
    rating: 4,
    text: "Great experience working with them. Delivered on time."
  },
  {
    id: 3,
    name: "Amit Singh",
    title: "NextGen IT",
    image: men,
    rating: 5,
    text: "Amazing quality and support. Will definitely work again."
  },
  {
    id: 4,
    name: "Neha Gupta",
    title: "Startup Hub",
    image: women,
    rating: 3,
    text: "Good service but can improve response time."
  },
  {
    id: 5,
    name: "Vikas Mehta",
    title: "Digital World",
    image: men,
    rating: 4,
    text: "Nice experience overall. Worth the price."
  }
];

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
};

const Testimonial = () => {
  const renderTestimonialData = testimonialData.map(review => (
    <div className='card' key={review.id}>
      <div className='flex gap-2'>
        <div className="profile">
          <img src={review.image} alt={review.name} />
        </div>
        <div>
          <h4>{review.name}</h4>
          <p>{review.title}</p>
          <span>
            {Array.from({ length: review.rating }, (_, i) => (
              <FaStar key={i} className='rating-star' />
            ))}
          </span>
        </div>
      </div>
      <div>
        <p className='para'>{review.text}</p>
      </div>
    </div>
  ));

  return (
    <section>
      <div className="wrapper p-block-9 border-btn">
        <div className='text-center'>
          <span className="sub-text overlay-text middle" data-type="Client Testimonial">
            Client Testimonials
          </span>
          <h2>Testimonials that<br /><span className='green-text'>Speak to My Journey</span></h2>
        </div>
        <Slider {...settings}>
          {renderTestimonialData}
        </Slider>
      </div>
    </section>
  );
};

export default Testimonial;

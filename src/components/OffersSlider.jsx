import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import './OffersSlider.css';


const OffersSlider = () => {
  const offers = [
    { id: 1, image: "/images/offer1.jpg", title: "خصم 30% على القصات" },
    { id: 2, image: "/images/offer2.jpg", title: "باقة العناية بالبشرة" },
    { id: 3, image: "/images/offer3.jpg", title: "خصومات نهاية الأسبوع" },
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false
  };

  return (
    <div className="offers-slider">
      <Slider {...settings}>
        {offers.map((offer) => (
          <div key={offer.id} className="offer-slide">
            <img src={offer.image} alt={offer.title} />
            <p>{offer.title}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default OffersSlider;
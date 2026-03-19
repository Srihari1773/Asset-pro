import React from 'react';
import Slider from 'react-slick';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import './ListSlider.css'
import { Card } from 'react-bootstrap';

const CustomArrow = ({ className, style, onClick, direction }) => (
  <div
    className={className}
    style={{
      ...style,
      display: 'block',
      background: 'rgba(0, 0, 0, 0.5)',
      borderRadius: '50%',
      position: 'absolute',
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 2,
      [direction]: '10px', // Position the arrow to the left or right
    }}
    onClick={onClick}
  >
    {direction === 'left' ? <FaArrowLeft /> : <FaArrowRight />}
  </div>
);

const ListSlider = ({ type, items, title, autoplaySpeed }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: parseInt(autoplaySpeed),  
    nextArrow: <CustomArrow direction="right" />,
    prevArrow: <CustomArrow direction="left" />,
  };

  return (
    <Card className="mt-2"> 
        <Card.Body className='p-2 pb-0'>
            <h6 className='fs-6 text-primary fw-bold'>{title}</h6>
            <Slider {...settings}>
                {items.map((item, index) => (
                    <div key={index} className="image-slide">
                        <img src={`/assets/${type}/${index+1}.png`} alt={item.name} className="slider-image" style={{ width: '100%' }} />
                        <div className="image-caption"> 
                            <span className='name'>{item.name}</span> 
                            <img src={`/assets/staff/${item.image}`} alt={item.name} />
                        </div>
                    </div>
                ))}
            </Slider>
        </Card.Body>
    </Card> 
  );
};

export default ListSlider;

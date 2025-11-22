"use client"
import Carousel from 'react-bootstrap/Carousel';
import Button from 'react-bootstrap/Button';
import Link from 'next/link';

interface Slide {
    title: string;
    subtitle: string;
    imageUrl: string;
    actionText: string;
    actionLink: string;
}

const HeroSection = () => {
    const slides: Slide[] = [
        {
            title: "DEFEND THE NATION",
            subtitle: "Strength lies not in defense but in attack. Join the elite.",
            imageUrl: "/images/banner_01.JPG",
            actionText: "START YOUR JOURNEY",
            actionLink: "#contact"
        },
        {
            title: "ELITE TECHNOLOGY",
            subtitle: "Master the battlefield with advanced warfare systems.",
            imageUrl: "/images/banner_02.JPG",
            actionText: "VIEW CAREERS",
            actionLink: "/divisions"
        },
        {
            title: "LEAD WITH HONOR",
            subtitle: "Forged in fire. Defined by valor. Become a leader.",
            imageUrl: "/images/banner_03.jpg",
            actionText: "OFFICER TRAINING",
            actionLink: "/officer-training"
        },
    ]

    return (
        <Carousel fade interval={5000} controls={false} indicators={true}>
            {slides.map((slide, index) => (
                <Carousel.Item key={index}>
                    <div 
                        className="position-relative"
                        style={{
                            backgroundImage: `url(${slide.imageUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            height: "85vh",
                        }}
                    >
                        <div 
                            className="position-absolute top-0 start-0 w-100 h-100"
                            style={{ backgroundColor: "rgba(0, 0, 0, 0.6)" }} 
                        ></div>
                        
                        <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center text-center text-white px-4">
                            <h1 className="display-3 fw-bolder text-uppercase mb-3" style={{ letterSpacing: "2px" }}>
                                {slide.title}
                            </h1>
                            <div className="bg-success mb-4" style={{ width: "100px", height: "5px" }}></div>
                            <p className="lead fs-4 mb-5 text-white-50" style={{ maxWidth: "800px" }}>
                                {slide.subtitle}
                            </p>
                            <Link href={slide.actionLink}>
                                <Button variant="outline-light" size="lg" className="text-uppercase fw-bold px-5 py-3 rounded-0 border-2">
                                    {slide.actionText}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </Carousel.Item>
            ))}
        </Carousel>
    )
}

export default HeroSection;
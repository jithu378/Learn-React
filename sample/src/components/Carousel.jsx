import { useState, useEffect } from 'react'
import './Carousel.css'

function Carousel() {

    const slides = [
    {
        image: "https://images.unsplash.com/photo-1787839193855-766a9d729b91?w=1600&auto=format&fit=crop",
        title: "Build Your Vision",
        description: "Every great idea starts with a single line of code."
    },
    {
        image: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=1600&auto=format&fit=crop",
        title: "Beyond the Keyboard",
        description: "Creativity, logic and technology come together."
    },
    {
        image: "https://images.unsplash.com/photo-1763568258314-24ef37bb52e2?w=1600&auto=format&fit=crop",
        title: "Code Your Future",
        description: "Turning imagination into meaningful digital experiences."
    }
]

    const [current, setCurrent] = useState(0)

    // Next Slide
    const nextSlide = () => {
        setCurrent((current + 1) % slides.length)
    }

    // Previous Slide
    const prevSlide = () => {
        setCurrent((current - 1 + slides.length) % slides.length)
    }

    // Automatic Slide
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent(prev => (prev + 1) % slides.length)
        }, 4000)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="carousel">

            <img
                src={slides[current].image}
                alt={slides[current].title}
                className="carousel-image"
            />

            <div className="carousel-content">
                <h1>{slides[current].title}</h1>
                <p>{slides[current].description}</p>
            </div>

            <button className="prev" onClick={prevSlide}>
                ❮
            </button>

            <button className="next" onClick={nextSlide}>
                ❯
            </button>

            <div className="indicators">
                {slides.map((slide, index) => (
                    <button
                        key={index}
                        className={current === index ? "dot active" : "dot"}
                        onClick={() => setCurrent(index)}
                    />
                ))}
            </div>

        </div>
    )
}

export default Carousel
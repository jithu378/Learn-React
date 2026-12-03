import { useState, useEffect } from 'react'
import BootstrapCarousel from 'react-bootstrap/Carousel'

function Home() {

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

    useEffect(() => {

        const interval = setInterval(() => {
            setCurrent(prev => (prev + 1) % slides.length)
        }, 4000)

        return () => clearInterval(interval)

    }, [])

    return (

        <div className="container-fluid px-3 px-md-5 my-4">

            <BootstrapCarousel
                activeIndex={current}
                onSelect={(selectedIndex) => setCurrent(selectedIndex)}
                interval={null}
                indicators={true}
                controls={true}
                className="rounded-4 overflow-hidden bg-dark"
            >

                {slides.map((slide, index) => (

                    <BootstrapCarousel.Item key={index}>

                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="d-block w-100"
                            style={{
                                height: '550px',
                                objectFit: 'cover',
                                filter: 'brightness(55%)'
                            }}
                        />

                        <BootstrapCarousel.Caption className="text-start mb-5">
                            <h1 className="fw-bold display-5">
                                {slide.title}
                            </h1>

                            <p className="fs-5">
                                {slide.description}
                            </p>
                        </BootstrapCarousel.Caption>

                    </BootstrapCarousel.Item>

                ))}

            </BootstrapCarousel>

        </div>

    )

}

export default Home
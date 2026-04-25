import BookingCard from "./BookingCard";

export default function HeroCarousel() {
  return (
    <div className="hero position-relative">

      <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">

          <div className="carousel-item active">
            <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7" className="d-block w-100" />
          </div>

          <div className="carousel-item">
            <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d" className="d-block w-100" />
          </div>

        </div>
      </div>

      <div className="overlay"></div>

      <div className="position-absolute text-white text-center top-50 start-50 translate-middle">
        <h1 className="display-4 fw-bold">
          Book Trucks Across India
        </h1>
      </div>

      <BookingCard />
    </div>
  );
}
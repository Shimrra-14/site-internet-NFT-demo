import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Slider() {
  return (
    <div id="slider" className="carousel slide mx-auto w-75" data-bs-ride="carousel">
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
      </div>

      <div className="carousel-inner">
        {/* Slide 1 */}
        <div className="carousel-item active">
          <div className="row text-center">
            {[1, 2, 3].map((i) => (
              <div className="col-4 position-relative" key={i}>
                <img src="/image/NFT.jpg" className="d-block w-100" alt={`Image ${i}`} />
                <div className="position-absolute bottom-0 start-0 w-100 p-2 bg-dark bg-opacity-50 text-white text-start">
                  <h5>Titre image {i}</h5>
                  <p>Paragraphe 1</p>
                  <p>Paragraphe 2</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item middle-slide">
          <div className="row text-center">
            {[4, 5, 6].map((i) => (
              <div className="col-4 position-relative" key={i}>
                <img src="/image/NFT.jpg" className="d-block w-100" alt={`Image ${i}`} />
                <div className="position-absolute bottom-0 start-0 w-100 p-2 bg-dark bg-opacity-50 text-white text-start">
                  <h5>Titre image {i}</h5>
                  <p>Paragraphe 1</p>
                  <p>Paragraphe 2</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <div className="row text-center">
            {[7, 8, 9].map((i) => (
              <div className="col-4 position-relative" key={i}>
                <img src="/image/NFT.jpg" className="d-block w-100" alt={`Image ${i}`} />
                <div className="position-absolute bottom-0 start-0 w-100 p-2 bg-dark bg-opacity-50 text-white text-start">
                  <h5>Titre image {i}</h5>
                  <p>Paragraphe 1</p>
                  <p>Paragraphe 2</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Boutons navigation */}
      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Précédent</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Suivant</span>
      </button>
    </div>
  );
}

export default Slider;

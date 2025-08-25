import React from "react";
import Bootstrap from "bootstrap/dist/js/bootstrap.min.js";

function Grille() {
  return (
    <div className="container"id="grille">
      <h3>
        Explorer The <u>Best NFT</u> Assets
      </h3>
      <div className="row">
        <ul className="col-12">
          <a className="cta-Latest" href="#">
            Latest
          </a>
          <a className="cta-3" href="#">
            Art
          </a>
          <a className="cta-3" href="#">
            Memes
          </a>
          <a className="cta-3" href="#">
            Musics
          </a>
          <a className="cta-3" href="#">
            Videos
          </a>
          <a className="cta-3" href="#">
            Photos
          </a>
          <a className="cta-show-more" href="#">
            Show More
          </a>
          <a className="cta-filter" href="#">
            <svg
              width="21"
              height="18"
              viewBox="0 0 21 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g opacity="0.82">
                <path
                  d="M6.3 0C4.60673 -7.32019e-08 3.1943 1.18922 2.87001 2.76923L4.89568e-07 2.76923L4.28373e-07 4.15385H2.87001C3.1943 5.73386 4.60673 6.92308 6.3 6.92308C7.99327 6.92308 9.4057 5.73386 9.72999 4.15385L21 4.15385V2.76923L9.72999 2.76923C9.4057 1.18922 7.99327 7.32019e-08 6.3 0Z"
                  fill="#FF3392"
                />
                <path
                  d="M14.7 11.0769C13.0067 11.0769 11.5943 12.2661 11.27 13.8462H0L1.27395e-06 15.2308H11.27C11.5943 16.8108 13.0067 18 14.7 18C16.3933 18 17.8057 16.8108 18.13 15.2308L21 15.2308V13.8461L18.13 13.8462C17.8057 12.2661 16.3933 11.0769 14.7 11.0769Z"
                  fill="#FF3392"
                />
              </g>
            </svg>{" "}
            Filter & sort
          </a>
        </ul>

        <div
          id="container"
          className="row row-cols-2 row-cols-md-4 g-4"
          style={{ marginTop: "20px" }}
        >
          <div className="col">
            <div className="card">
              <img className="card-img-top" alt="..."></img>
              <div className="card-body">
                <h4 className="card-title">Crystal Current Art</h4>
              </div>

              <div className="container">
                <div className="row align-items-start">
                  <div className="col">
                    <p className="p1">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Highest bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 1.003 ETH</span>
                    </p>
                  </div>
                  <div className="col">
                    <p className="p2">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Minimum bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 0.050 ETH</span>
                    </p>
                  </div>
                  <a className="cta-place" href="#">
                    Place a bid
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img className="card-img-top" alt="..."></img>
              <div className="card-body">
                <h4 className="card-title">Deep Darkness Wave</h4>
              </div>

              <div className="container">
                <div className="row align-items-start">
                  <div className="col">
                    <p className="p1">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Highest bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 1.003 ETH</span>
                    </p>
                  </div>
                  <div className="col">
                    <p className="p2">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Minimum bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 0.050 ETH</span>
                    </p>
                  </div>
                  <a className="cta-place" href="#">
                    Place a bid
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img className="card-img-top" alt="..."></img>
              <div className="card-body">
                <h4 className="card-title">Deep Darkness Wave</h4>
              </div>

              <div className="container">
                <div className="row align-items-start">
                  <div className="col">
                    <p className="p1">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Highest bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 1.003 ETH</span>
                    </p>
                  </div>
                  <div className="col">
                    <p className="p2">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Minimum bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 0.050 ETH</span>
                    </p>
                  </div>
                  <a className="cta-place" href="#">
                    Place a bid
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img className="card-img-top" alt="..."></img>
              <div className="card-body">
                <h4 className="card-title">Olympian Crystal</h4>
              </div>

              <div className="container">
                <div className="row align-items-start">
                  <div className="col">
                    <p className="p1">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Highest bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 1.003 ETH</span>
                    </p>
                  </div>
                  <div className="col">
                    <p className="p2">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Minimum bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 0.050 ETH</span>
                    </p>
                  </div>
                  <a className="cta-place" href="#">
                    Place a bid
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          id="container"
          className="row row-cols-1 row-cols-md-4 g-4"
          style={{ marginTop: "20px" }}
        >
          <div className="col">
            <div className="card">
              <img className="card-img-top" alt="..."></img>
              <div className="card-body">
                <h4 className="card-title">Dimensional Crystal</h4>
              </div>

              <div className="container">
                <div className="row align-items-start">
                  <div className="col">
                    <p className="p1">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Highest bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 1.003 ETH</span>
                    </p>
                  </div>
                  <div className="col">
                    <p className="p2">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Minimum bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 0.050 ETH</span>
                    </p>
                  </div>
                  <a className="cta-place" href="#">
                    Place a bid
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img className="card-img-top" alt="..."></img>
              <div className="card-body">
                <h4 className="card-title">Aurora Of Courage</h4>
              </div>

              <div className="container">
                <div className="row align-items-start">
                  <div className="col">
                    <p className="p1">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Highest bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 1.003 ETH</span>
                    </p>
                  </div>
                  <div className="col">
                    <p className="p2">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Minimum bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 0.050 ETH</span>
                    </p>
                  </div>
                  <a className="cta-place" href="#">
                    Place a bid
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img className="card-img-top" alt="..."></img>
              <div className="card-body">
                <h4 className="card-title">Eye Paradox Art</h4>
              </div>

              <div className="container">
                <div className="row align-items-start">
                  <div className="col">
                    <p className="p1">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Highest bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 1.003 ETH</span>
                    </p>
                  </div>
                  <div className="col">
                    <p className="p2">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Minimum bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 0.050 ETH</span>
                    </p>
                  </div>
                  <a className="cta-place" href="#">
                    Place a bid
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img className="card-img-top" alt="..."></img>
              <div className="card-body">
                <h4 className="card-title">Rainbow Waterfall</h4>
              </div>

              <div className="container">
                <div className="row align-items-start">
                  <div className="col">
                    <p className="p1">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Highest bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 1.003 ETH</span>
                    </p>
                  </div>
                  <div className="col">
                    <p className="p2">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Minimum bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 0.050 ETH</span>
                    </p>
                  </div>
                  <a className="cta-place" href="#">
                    Place a bid
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          id="container"
          className="row row-cols-1 row-cols-md-4 g-4"
          style={{ marginTop: "20px" }}
        >
          <div className="col">
            <div className="card">
              <img className="card-img-top" alt="..."></img>
              <div className="card-body">
                <h4 className="card-title">Manabu Painting</h4>
              </div>

              <div className="container">
                <div className="row align-items-start">
                  <div className="col">
                    <p className="p1">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Highest bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 1.003 ETH</span>
                    </p>
                  </div>
                  <div className="col">
                    <p className="p2">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Minimum bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 0.050 ETH</span>
                    </p>
                  </div>
                  <a className="cta-place" href="#">
                    Place a bid
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img className="card-img-top" alt="..."></img>
              <div className="card-body">
                <h4 className="card-title">Deep Darkness Wave</h4>
              </div>

              <div className="container">
                <div className="row align-items-start">
                  <div className="col">
                    <p className="p1">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Highest bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 1.003 ETH</span>
                    </p>
                  </div>
                  <div className="col">
                    <p className="p2">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Minimum bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 0.050 ETH</span>
                    </p>
                  </div>
                  <a className="cta-place" href="#">
                    Place a bid
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img className="card-img-top" alt="..."></img>
              <div className="card-body">
                <h4 className="card-title">Sea ​​Green City</h4>
              </div>

              <div className="container">
                <div className="row align-items-start">
                  <div className="col">
                    <p className="p1">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Highest bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 1.003 ETH</span>
                    </p>
                  </div>
                  <div className="col">
                    <p className="p2">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Minimum bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 0.050 ETH</span>
                    </p>
                  </div>
                  <a className="cta-place" href="#">
                    Place a bid
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img className="card-img-top" alt="..."></img>
              <div className="card-body">
                <h4 className="card-title">Deep Darkness Wave</h4>
              </div>

              <div className="container">
                <div className="row align-items-start">
                  <div className="col">
                    <p className="p1">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Highest bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 1.003 ETH</span>
                    </p>
                  </div>
                  <div className="col">
                    <p className="p2">
                      <span className="high" style={{ color: "#9797B4" }}>
                        Minimum bid{" "}
                      </span>{" "}
                      <br />
                      <span className="ETH"> 0.050 ETH</span>
                    </p>
                  </div>
                  <a className="cta-place" href="#">
                    Place a bid
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <a className="cta-load-more" href="#">
          {" "}
          <pan className ="load">Load more{" "}</pan>
        </a>
      </div>
    </div>
  );
}

export default Grille;

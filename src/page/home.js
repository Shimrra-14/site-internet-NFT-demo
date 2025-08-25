import React from "react";
import Bootstrap from "bootstrap/dist/js/bootstrap.min.js";
import Block1 from "../compotment/page/block1";
import Slider from "../compotment/page/slider";
import Grille from "../compotment/page/grille";
import Grille2 from "../compotment/page/grille2";
import Block2 from "../compotment/page/block2";
import Fin from "../compotment/page/fin";

function Home() {
  return (


    <div>
    <Block1/>
    <Slider/>
    <Grille/>
    <Grille2/>
    <Block2/>
    <Fin/>
  
  </div> 
  );
  
}
export default Home;
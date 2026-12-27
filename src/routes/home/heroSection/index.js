import React from "react";
import "./hero.scss";
import Himage from "../../../assets/images/privat-B6iSHUd7.svg";
export default function HeroSection() {
  return (
    <div class="hero">
      <div class="privat-icon">
        <a>
          <img src={Himage} alt="Himage" />
        </a>
      </div>
      <div class="container-md">
        <div class="text-style">
          <h1>Energieoptimierung für Unternehmen</h1>
          <p>
            Individuelle Strom- und Gasstrategien, Einkauf über die Energiebörse
            und Beratung zu Effizienz & Förderung
          </p>
        </div>
      </div>
    </div>
  );
}

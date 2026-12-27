import React from "react";
import "./leistungen.scss";
import Limage from "../../../assets/images/Limage.svg";
// import Limage1 from '../../../assets/images/Limage1.svg'
// import Limage2 from '../../../assets/images/Limage2.svg'
import right from "../../../assets/logo/arrow.svg";
export default function LeistungenSection() {
  return (
    <div class="leistungen-alignment">
      <div class="container-md3">
        <div class="text">
          <span>Leistungen</span>
          <h2>
            Wir helfen dir dabei, Energiekosten zu senken und dein Zuhause fit
            für die Zukunft zu machen.
          </h2>
        </div>
        <div class="web-view">
          <div class="cards">
            <div class="card">
              <div class="box">
                <div class="icons">
                  <img src={Limage} alt="Limage" />
                </div>
                <div class="card-text">
                  <h3>Kostenlose Vertragsprüfung</h3>
                  <p>
                    Direkter Zugang zur Energiebörse, Nutzung von
                    Marktvolatilität, strukturierte Beschaffung und volle
                    Transparenz über Preisentwicklungen.
                  </p>
                  <a>
                    <div class="icon-text">
                      <span>Energieeinkauf optimieren</span>
                      <img src={right} alt="right" />
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div class="card">
              <div class="box">
                <div class="icons">
                  <img src={Limage} alt="Limage" />
                </div>
                <div class="card-text">
                  <h3>Kostenlose Vertragsprüfung</h3>
                  <p>
                    Direkter Zugang zur Energiebörse, Nutzung von
                    Marktvolatilität, strukturierte Beschaffung und volle
                    Transparenz über Preisentwicklungen.
                  </p>
                  <a>
                    <div class="icon-text">
                      <span>Energieeinkauf optimieren</span>
                      <img src={right} alt="right" />
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div class="card">
              <div class="box">
                <div class="icons">
                  <img src={Limage} alt="Limage" />
                </div>
                <div class="card-text">
                  <h3>Kostenlose Vertragsprüfung</h3>
                  <p>
                    Direkter Zugang zur Energiebörse, Nutzung von
                    Marktvolatilität, strukturierte Beschaffung und volle
                    Transparenz über Preisentwicklungen.
                  </p>
                  <a>
                    <div class="icon-text">
                      <span>Energieeinkauf optimieren</span>
                      <img src={right} alt="right" />
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import "./Überuns.scss";
import rightfill from "../../../assets/logo/whitefill.svg";
import uber from "../../../assets/images/uber-CO1fDNeX.png";
export default function UberUnsSection() {
  return (
    <div class="uber-uns">
      <div class="container-md2">
        <div class="section-header-alignment">
          <div class="left-alignment">
            <p>01</p>
            <h2>Über uns</h2>
          </div>
          <span>2025</span>
        </div>
        <div class="grid">
          <div class="grid-items">
            <p>
              Niluenergy Business steht für unabhängige Energieberatung, die
              Unternehmen dabei unterstützt, ihre Energiekosten zu senken und
              nachhaltiger zu wirtschaften.
            </p>
            <p>
              Wir entwickeln individuelle Strategien für den Energieeinkauf,
              prüfen Verträge, analysieren Verbrauchsdaten und begleiten
              Investitionen in erneuerbare Lösungen wie Photovoltaik,
              Effizienzmaßnahmen und Energiemanagement.
            </p>
            <p>
              Anstelle wechselnder Ansprechpartner bekommst du eine feste
              Betreuung, die deine Prozesse versteht und Entscheidungen
              transparent vorbereitet.
            </p>
            <p>Unser Ziel:</p>
            <p>
              planbare Kosten, moderne Energiekonzepte und ein zukunftssicherer
              Betrieb.
            </p>
            <div class="line"></div>
            <a>
              <div class="btn">
                <div class="text">kostenlose Energieanalyse anfordern</div>
                <div class="icon">
                  <img src={rightfill} alt="rightfill" />
                </div>
              </div>
            </a>
          </div>
          <div class="grid-items1">
            <div class="image">
              <img src={uber} alt="uber" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

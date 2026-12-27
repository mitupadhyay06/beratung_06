import React from "react";
import "./header.scss";
import logo from "../../assets/logo/main_logo.svg";
import arrow from "../../assets/logo/arrow.svg";
export default function HeaderSection() {
  return (
    <header>
      <div class="container">
        <div class="header-alignment">
          <div class="logo">
            <img src={logo} alt="logo" />
          </div>
          <div class="menu-alignment">
            <a>Vertragsprüfung</a>
            <a>Energie-Lösungen</a>
            <a>Energieberatung & Förderung</a>
            <a>Über uns</a>
            {/* <a> */}
              <div class="btn">
                <div class="text">Kontakt</div>
                <div class="arrowicon">
                  <img src={arrow} alt="arrow" />
                </div>
              </div>
            {/* </a> */}
          </div>
        </div>
      </div>
    </header>
  );
}

import React from "react";
import "./footer.scss";
import logo1 from "../../assets/logo/footerlogo.svg";
import insta from "../../assets/logo/insta.svg";
import linkedin from "../../assets/logo/linkedin.svg";
export default function FooterSection() {
  return (
    <footer>
      <div class="container-md4">
        <div class="grid">
          <div class="footer-logo">
            <img src={logo1} alt="logo1" />
          </div>
          <div class="all-content-alignment">
            <div class="first">
              <p>
                Niluenergy <br />
                eine Marke der
              </p>
              <p>
                NILUSALES GmbH <br />
                Lichtenhainer Str. 26 <br />
                28205 Bremen
              </p>
              <a>+49 152 04000666</a>
              <a>info@nilusales.de</a>
              <div class="social-link">
                <a>
                  <img src={insta} alt="insta" />
                </a>
                <a>
                  <img src={linkedin} alt="linkedin" />
                </a>
              </div>
            </div>
            <div>
              <a>Energielösungen für <b>Privatkunden</b></a>
              <a>Energielösungen für <b>Geschäftskunden</b></a>
            </div>
            <div>
                <a>Karriere</a>
                <a>Kontakt</a>
                <a>Impressum</a>
                <a>Datenschutz</a>
                <a>Cookie-Einstellungen</a>
            </div>
          </div>
        </div>
        <div class="copy-right">
            <p>Copyright 2025 - JESAM Consulting GmbH</p>
        </div>
      </div>
    </footer>
  );
}

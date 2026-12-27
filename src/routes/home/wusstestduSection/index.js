import React from "react";
import "./wusstestdu.scss";
import arrow from "../../../assets/logo/arrow.svg";
import crossright from "../../../assets/logo/crossright.svg";
export default function WusstestduSection() {
  return (
    <div class="wusstestdu">
      <div class="container-md3">
        <div class="grid">
          <div class="grid-items">
            <div class="text-style">
              <p>Wusstest du?</p>
              <h2>
                Fakten, die Unternehmen beim Energiemanagement weiterbringen.
              </h2>
              <div class="btn-style">
                <div class="text">Geschäftskunde werden</div>
                <div class="arrow">
                  <img src={arrow} alt="arrow" />
                </div>
              </div>
            </div>
          </div>
          <div class="grid-items">
            <div class="white-box">
              <div class="alignment">
                <h3>Wusstest du, dass…</h3>
                <div class="icons">
                  <img src={crossright} alt="crossright" />
                </div>
              </div>
              <div class="cursor-hover">
                <p>
                  {" "}
                  …Unternehmen über strukturierte Beschaffung jährlich vier- bis
                  fünfstellige Beträge sparen können?
                </p>
              </div>
            </div>
            <div class="white-box">
              <div class="alignment">
                <h3>Wusstest du, dass…</h3>
                <div class="icons">
                  <img src={crossright} alt="crossright" />
                </div>
              </div>
              <div class="cursor-hover">
                <p>
                  …Unternehmen über strukturierte Beschaffung jährlich vier- bis
                  fünfstellige Beträge sparen können?
                </p>
              </div>
            </div>
            <div class="white-box">
              <div class="alignment">
                <h3>Wusstest du, dass…</h3>
                <div class="icons">
                  <img src={crossright} alt="crossright" />
                </div>
              </div>
              <div class="cursor-hover">
                <p>
                  …Unternehmen über strukturierte Beschaffung jährlich vier- bis
                  fünfstellige Beträge sparen können?
                </p>
              </div>
            </div>
            <div class="white-box">
              <div class="alignment">
                <h3>Wusstest du, dass…</h3>
                <div class="icons">
                  <img src={crossright} alt="crossright" />
                </div>
              </div>
              <div class="cursor-hover">
                <p>
                  …Unternehmen über strukturierte Beschaffung jährlich vier- bis
                  fünfstellige Beträge sparen können?
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

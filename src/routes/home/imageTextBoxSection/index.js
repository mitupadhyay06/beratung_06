import React from "react";
import "./imagetextbox.scss";
import Iimage from "../../../assets/images/banner-img-BEcvvCvU.jpg";
import roundicon from "../../../assets/images/roundicon.svg";
import NE from "../../../assets/images/NE.svg";
export default function ImageTextBoxSection() {
  return (
    <div class="imagetextbox">
      <img src={Iimage} alt="Iimage" class="img" />
      <div class="white-round">
        <img src={roundicon} alt="roundicon" />
      </div>
      <div class="box-alignment">
        <div class="sub-box">
          <div class="icons">
            <img src={NE} alt="NE" />
          </div>
          <p>
            Effektive Energiekonzepte für Betriebe – transparent, unabhängig und
            wirtschaftlich.
          </p>
        </div>
      </div>
    </div>
  );
}

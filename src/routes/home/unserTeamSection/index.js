import React from "react";
import "./unserteam.scss";
import profile2 from "../../../assets/images/profile2-CtEzvutr.jpg";
import profile3 from "../../../assets/images/profile3-BjGLXYYU.jpg";
import profile4 from "../../../assets/images/profile4-B_IFXHmn.jpg";
import team from "../../../assets/images/team-mMhhqWZW.png";
export default function UnserTeamSection() {
  return (
    <div class="unser-team-alignment">
      <div class="container-md3">
        <div class="section-title">
          <p>Unser Team</p>
          <h2>
            Expert:innen für professionelles Energiemanagement.
            <br />
            Wir verbinden Markterfahrung, technische Kenntnisse und unabhängige
            Beratung.{" "}
          </h2>
        </div>
        <div class="grid">
          <div class="card">
            <div class="team-box">
              <div class="image">
                <img src={profile2} alt="profile2" />
              </div>
              <div class="content">
                <p>Levis Aydos</p>
                <span>Energie Einkauf Nord</span>
              </div>
            </div>
          </div>
          <div class="card">
            <div class="team-box">
              <div class="image">
                <img src={profile3} alt="profile3" />
              </div>
              <div class="content">
                <p>Levis Aydos</p>
                <span>Energie Einkauf Nord</span>
              </div>
            </div>
          </div>
          <div class="card">
            <div class="team-box">
              <div class="image">
                <img src={profile4} alt="profile4" />
              </div>
              <div class="content">
                <p>Levis Aydos</p>
                <span>Energie Einkauf Nord</span>
              </div>
            </div>
          </div>
          <div class="card">
            <div class="team-box">
              <div class="image">
                <img src={team} alt="team" />
              </div>
              <div class="content">
                <p>Levis Aydos</p>
                <span>Energie Einkauf Nord</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

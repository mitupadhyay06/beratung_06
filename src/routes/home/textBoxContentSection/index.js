import React from "react";
import "./textboxcontent.scss";
import rightfill from '../../../assets/images/rightfill.svg'
export default function TextBoxContentSection() {
  return (
    <div class="textboxcontent">
      <div class="container-md">
        <div class="grid">
          <div class="grid-items">
            <div class="icons"></div>
            <div>
              <h3>12-28%</h3>
              <p>
                durchschnittliche <br /> Ersparnis <br /> im Energieeinkauf{" "}
              </p>
            </div>
          </div>
          <div class="grid-items">
            <div class="icons"></div>
            <div>
              <h3>12-28%</h3>
              <p>
                durchschnittliche <br /> Ersparnis <br /> im Energieeinkauf{" "}
              </p>
            </div>
          </div>
          <div class="grid-items">
            <div class="icons"></div>
            <div>
              <h3>12-28%</h3>
              <p>
                durchschnittliche <br /> Ersparnis <br /> im Energieeinkauf{" "}
              </p>
            </div>
          </div>
          <div class="grid-items">
            <div class="icons"></div>
            <div>
              <h3>12-28%</h3>
              <p>
                durchschnittliche <br /> Ersparnis <br /> im Energieeinkauf{" "}
              </p>
            </div>
          </div>
        </div>
        <div class="text">
          <div>
            <p>
              Energiekonzepte, die Betriebe finanziell und nachhaltig stärken.
            </p>
            <h2>
              Strategische Beschaffung, Verbrauchsoptimierung und unabhängige
              Beratung aus einer Hand.
            </h2>
          </div>
          <a>
            <div class='btn-style'>
                <div class='text'>
                    Geschäftskunde werden
                </div>
                <div class='arrow'>
                    <img src={rightfill} alt="rightfill"/>
                </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

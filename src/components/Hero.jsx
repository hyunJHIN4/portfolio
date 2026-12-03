import SkyMap from "./SkyMap.jsx";
// 👀 from Google's Noto Color Emoji (Unicode 17.0 release, Apache 2.0 license),
// so it looks the same on every phone and computer
import eyesEmoji from "../assets/noto-eyes.svg";
import "./Hero.css";

// The big intro card at the top of the page.
// The right side shows a live map of tonight's sky above Atlanta.
// To show a photo there instead: put it in "public/images" and set HERO_IMAGE
// to "images/<filename>". Leave it as "" to keep the sky map.
const HERO_IMAGE = "";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p>
          <span className="hero-nowrap">
            Hello there <img className="hero-emoji" src={eyesEmoji} alt="" />,
          </span>
          <br />
          I’m Hyunjin.
        </p>
        <p>
          I translate complex human behavior into intuitive experiences for emerging technology, from neural
          wearables and VR to everyday digital products.
        </p>
        <p className="hero-credentials">
          Georgia Tech MS-HCI (Psychology Track) • Ex-Meta Reality Labs
        </p>
      </div>
      {HERO_IMAGE ? (
        <img className="hero-image" src={`${import.meta.env.BASE_URL}${HERO_IMAGE}`} alt="" />
      ) : (
        <SkyMap className="hero-image" />
      )}
    </section>
  );
}

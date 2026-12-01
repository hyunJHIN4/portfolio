import "./Hero.css";

// The big intro card at the top of the page.
// To add a picture: put it in "public/images" and set HERO_IMAGE to
// "images/<filename>". Leave it as "" to show the empty dashed box.
const HERO_IMAGE = "";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p>
          <span className="hero-nowrap">
            Hello there <span aria-hidden="true">👀</span>,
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
        <div className="hero-image hero-image--empty" />
      )}
    </section>
  );
}

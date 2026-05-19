import React, { useState } from "react";
import "./styles.css";

const business = {
  name: "Danny's Barbershop",
  phone: "",
  phoneDisplay: "",
  address: "3546 St Johns Bluff Rd S, Jacksonville, FL 32224",
  mapQuery: "3546 St Johns Bluff Rd S Jacksonville FL 32224",
};

const images = {
  hero: "/images/hero.png",
  kids: "/images/kids.png",
  beard: "/images/beard.png",
  color: "/images/color.png",
  interior: "/images/interior.png",
};

const services = [
  {
    name: "Men's Haircut",
    price: "$30",
    desc: "Clean classic cuts, tapers, fades, and modern styles.",
    image: images.hero,
  },
  {
    name: "Kids Cut",
    price: "$25",
    desc: "Patient, clean, and family-friendly cuts for kids.",
    image: images.kids,
  },
  {
    name: "Beard Trim",
    price: "$15",
    desc: "Shape, line-up, and clean beard detail work.",
    image: images.beard,
  },
  {
    name: "Haircut + Beard",
    price: "$40",
    desc: "A full fresh look with cut, beard trim, and line-up.",
    image: images.beard,
  },
  {
    name: "Hair Coloring",
    price: "Ask",
    desc: "Color service pricing depends on style, length, and product needed.",
    image: images.color,
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapQuery)}`;

  return (
    <main>
      <header className="nav">
        <a className="brand" href="#home">
          <span className="brandIcon">✂</span>
          <span>
            <strong>Danny's</strong>
            <small>Barbershop</small>
          </span>
        </a>

        <nav className={menuOpen ? "links open" : "links"}>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#location">Location</a>
        </nav>

        <div className="navActions">
          <a className="btn ghost" href={mapUrl} target="_blank">Directions</a>
          <a className="btn dark" href="#location">Call Now</a>
        </div>

        <button className="menuBtn" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </header>

      <section id="home" className="hero">
        <img src={images.hero} className="heroBg" alt="Barber giving a haircut" />
        <div className="heroOverlay" />
        <div className="heroContent">
          <div className="heroText">
            <p className="pill">★ Jacksonville, FL Barbershop</p>
            <h1>Look sharp. Feel confident. Leave fresh.</h1>
            <p className="subtitle">
              Clean men's cuts, kids cuts, beard trims, and hair coloring with a friendly family-owned feel.
            </p>
            <div className="ctaRow">
              <a className="btn gold big" href="#location">Call to Book</a>
              <a className="btn outline big" href="#services">View Services →</a>
            </div>
            <div className="trustGrid">
              <div>✓ Open 7 Days</div>
              <div>✓ Walk-ins Welcome</div>
              <div>✓ Family Friendly</div>
            </div>
          </div>

          <div className="bookingCard">
            <p className="label">Call to book</p>
            <h2>Ready for a fresh cut?</h2>
            <p>Walk in or call ahead to check availability. Fast service, clean cuts, and friendly local barbers.</p>
            <a className="btn gold full" href="#location">Call to Book</a>
            <div className="hours">
              <div><span>Monday – Saturday</span><strong>7:00 AM – 7:00 PM</strong></div>
              <div><span>Sunday</span><strong>7:00 AM – 3:00 PM</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="sectionHead">
          <div>
            <p className="eyebrow">Services</p>
            <h2>Simple pricing, clean results.</h2>
          </div>
          <p>MVP pricing shown for demo purposes. Final prices can be updated after confirming with the owner.</p>
        </div>

        <div className="servicesGrid">
          {services.map((service) => (
            <article className="serviceCard" key={service.name}>
              <div className="serviceImgWrap">
                <img src={service.image} alt={service.name} />
                <span>{service.price}</span>
              </div>
              <div className="serviceBody">
                <h3>{service.name}</h3>
                <p>{service.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about">
        <div className="aboutCard">
          <img src={images.interior} alt="Barbershop interior" />
          <p className="eyebrow goldText">About us</p>
          <h2>A neighborhood barbershop with a family feel.</h2>
          <p>
            Danny's Barbershop is positioned as a reliable local shop for customers who want a clean haircut,
            a sharp beard, and an easy way to call or get directions.
          </p>
        </div>
        <div className="photoStack">
          <ImageTile title="Clean men's haircuts" image={images.hero} tall />
          <ImageTile title="Family-friendly kids cuts" image={images.kids} />
          <ImageTile title="Sharp beard trims" image={images.beard} />
        </div>
      </section>

      <section id="gallery" className="section">
        <div className="sectionHead">
          <div>
            <p className="eyebrow">Gallery</p>
            <h2>Show the work. Build trust fast.</h2>
          </div>
          <p>These polished demo visuals make the MVP feel real. Replace them with actual shop photos later.</p>
        </div>
        <div className="galleryGrid">
          <ImageTile title="Fresh men's cuts" image={images.hero} wide />
          <ImageTile title="Kids cuts" image={images.kids} />
          <ImageTile title="Beard grooming" image={images.beard} />
          <ImageTile title="Hair coloring" image={images.color} />
          <ImageTile title="Premium shop feel" image={images.interior} />
        </div>
      </section>

      <section className="promo">
        <img src={images.color} alt="Hair coloring service" />
        <div>
          <p className="pill">✦ Premium grooming experience</p>
          <h2>Make the first impression feel professional.</h2>
          <p>
            A clean website helps customers quickly see services, pricing, hours, location,
            and call to book without needing to message back and forth.
          </p>
          <a className="btn gold big" href="#location">Book Appointment</a>
        </div>
      </section>

      <section id="location" className="location">
        <div>
          <p className="eyebrow goldText">Location</p>
          <h2>Visit Danny's Barbershop</h2>
          <p>📍 {business.address}</p>
          <p>🕒 Monday–Saturday 7–7, Sunday 7–3</p>
          <div className="ctaRow">
            <a className="btn light big" href={mapUrl} target="_blank">Get Directions</a>
            <a className="btn outline big" href="#location">Call to Book</a>
          </div>
        </div>
        <iframe
          title="Danny's Barbershop map"
          src={`https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`}
          loading="lazy"
        />
      </section>

      <footer>
        <strong>Danny's Barbershop</strong>
        <span>MVP demo website — update real photos, prices, booking link, and social media later.</span>
      </footer>
    </main>
  );
}

function ImageTile({ title, image, tall, wide }) {
  return (
    <div className={`tile ${tall ? "tall" : ""} ${wide ? "wide" : ""}`}>
      <img src={image} alt={title} />
      <div>
        <h3>{title}</h3>
        <p>Danny's Barbershop</p>
      </div>
    </div>
  );
}

export default App;
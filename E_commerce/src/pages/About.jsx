import { Link } from "react-router-dom";

function About() {
  return (
    <div className="about-page">
      <p className="small-heading">GET TO KNOW US</p>

      <h1>About <span>Pebble Market.</span></h1>

      <p>
        Pebble Market is a small online store created
        for people who appreciate simple, useful and
        beautiful everyday products.

        Our collection includes home decor, stationery
        and accessories that bring a little happiness
        to everyday routines.

        We believe that even the smallest things can
        make a difference.
      </p>

      <Link to="/" className="home-link">
        ← Back to Home
      </Link>
    </div>
  );
}

export default About;
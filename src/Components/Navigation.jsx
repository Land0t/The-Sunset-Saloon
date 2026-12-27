import { Link } from "react-router";

export default function Navigation() {
  return (
    <nav>
      <strong>
        <ul className="contact-links">
          <li>
            <Link to="/contact">Here's my business card</Link>
          </li>
          <li>
            <Link to="/counters">Check out my Counter of counters!</Link>
          </li>
          <li>
            <Link to="/cocktail">Head on over to the bar</Link>
          </li>
          <li>
            <Link to="/The-Sunset-Saloon">Go back to the entrance</Link>
          </li>
        </ul>
      </strong>
    </nav>
  );
}

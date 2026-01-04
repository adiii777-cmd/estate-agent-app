import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Services() {
  return (
    <>
      <Header />

      <main className="page">
        <h1>Our Services</h1>

        <p>
          We provide a range of digital and property services designed to make
          buying and searching for property simple and efficient.
        </p>

        <ul>
          <li>Residential property listings</li>
          <li>Advanced property search and filtering</li>
          <li>Favourite property management</li>
          <li>Detailed property information and galleries</li>
          <li>Location-based property browsing</li>
        </ul>

        <p>
          Our services are continuously improved using modern web technologies
          to enhance user experience.
        </p>
      </main>

      <Footer />
    </>
  );
}

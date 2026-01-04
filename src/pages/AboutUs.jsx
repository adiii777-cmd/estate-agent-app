import Header from "../components/Header";
import Footer from "../components/Footer";

export default function AboutUs() {
  return (
    <>
      <Header />

      <main className="page">
        <h1>About Us</h1>

        <p>
          Estate Agent is a modern real estate company established in 2020,
          dedicated to helping people find their ideal homes quickly and
          efficiently.
        </p>

        <p>
          We focus on user-friendly digital solutions combined with expert
          property knowledge to deliver a seamless experience.
        </p>

        <h2>Our Team</h2>

        <ul>
          <li><strong>Sarah Williams</strong> – Managing Director</li>
          <li><strong>Daniel Brown</strong> – Senior Property Consultant</li>
          <li><strong>Emma Johnson</strong> – Customer Relations Manager</li>
          <li><strong>Michael Lee</strong> – Technical Lead</li>
        </ul>

        <p>
          Our team works closely with clients to ensure transparency, trust,
          and satisfaction throughout the property journey.
        </p>
      </main>

      <Footer />
    </>
  );
}

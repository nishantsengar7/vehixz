import heroImage from "../images/hero.jpg";

function App() {
  return (
    <div style={{ textAlign: 'center', paddingTop: '0px' }}>
      <NavBar />
      <Hero />
      <About />
      <WhyPartnerWithUs />
      <OurCapabilities />
      <Footer />
    </div>
  );
}

function NavBar() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'lightgreen', padding: '0rem 2rem', position: 'fixed', top: 0, width: '100%', zIndex: 1000 }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'darkgreen' }}>Vehixz EV</div>
      <ul style={{ listStyle: 'none', display: 'flex', marginRight: '4rem', padding: 0 }}>
        <li style={{ marginLeft: '2rem' }}><a href="#home" style={{ color: 'darkgreen', textDecoration: 'none' }}>Home</a></li>
        <li style={{ marginLeft: '2rem' }}><a href="#about" style={{ color: 'darkgreen', textDecoration: 'none' }}>About</a></li>
        <li style={{ marginLeft: '2rem' }}><a href="#contact" style={{ color: 'darkgreen', textDecoration: 'none' }}>Contact</a></li>
      </ul>
    </nav>
  );
}

function Hero() {
  return (
    <section style={{ height: '100vh', backgroundImage: `url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
      <div style={{ maxWidth: '600px', padding: '20px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome to Vehixz</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Your journey starts here.</p>
        <button style={{ backgroundColor: '#61dafb', border: 'none', padding: '10px 20px', fontSize: '1.2rem', borderRadius: '5px', cursor: 'pointer' }}>Get Started</button>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{ padding: '4rem 2rem', backgroundColor: '#59fcb8ff', textAlign: 'center' }}>
      <h1>About Vehixz EV</h1>
      <div style={{ display: 'flex', justifyContent: 'space-around', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ width: '22%', margin: '1rem', padding: '1rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <p style={{ fontSize: '1.5rem' }}>Leading bus manufacturing & EV innovation company</p>
        </div>
        <div style={{ width: '22%', margin: '1rem', padding: '1rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <p style={{ fontSize: '1.5rem' }}>Based in Karnataka, India </p>
        </div>
        <div style={{ width: '22%', margin: '1rem', padding: '1rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <p style={{ fontSize: '1.5rem' }}>13+ Year experience in bus manufacturing</p>
        </div>
        <div style={{ width: '22%', margin: '1rem', padding: '1rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <p style={{ fontSize: '1.5rem' }}>Expertise in R&D, technical design, and custom projects</p>
        </div>
      </div>
    </section>
  );
}

function WhyPartnerWithUs() {
  return (
    <section id="why-partner" style={{ padding: '4rem 2rem', backgroundColor: '#e0f7fa', textAlign: 'center' }}>
      <h1>Why Partner With Us?</h1>
      <div style={{ display: 'flex', justifyContent: 'space-around', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ width: '22%', margin: '1rem', padding: '1rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <p style={{ fontSize: '1.5rem' }}>Strong engineering + manufacturing synergy</p>
        </div>
        <div style={{ width: '22%', margin: '1rem', padding: '1rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <p style={{ fontSize: '1.5rem' }}>Flexible contract manufacturing model</p>
        </div>
        <div style={{ width: '22%', margin: '1rem', padding: '1rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <p style={{ fontSize: '1.5rem' }}>Proven delivery track record</p>
        </div>
        <div style={{ width: '22%', margin: '1rem', padding: '1rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <p style={{ fontSize: '1.5rem' }}>End-to-end project handling</p>
        </div>
      </div>
    </section>
  );
}

function OurCapabilities() {
  return (
    <section id="capabilities" style={{ padding: '4rem 2rem', backgroundColor: '#89f7e4ff', textAlign: 'center' }}>
      <h1>Our Capabilities</h1>
      <div style={{ display: 'flex', justifyContent: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ flex: 1, margin: '0 1rem' }}>
          <ul style={{ listStyle: 'none', padding: 0, textAlign: 'left' }}>
            <li style={{ fontSize: '1.2rem', marginBottom: '1rem', padding: '0.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>EV School Bus Development</li>
            <li style={{ fontSize: '1.2rem', marginBottom: '1rem', padding: '0.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>Sleeper & Seater Bus Design</li>
            <li style={{ fontSize: '1.2rem', marginBottom: '1rem', padding: '0.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>Lab Testing Vehicles</li>
          </ul>
        </div>
        <div style={{ flex: 1, margin: '0 1rem' }}>
          <ul style={{ listStyle: 'none', padding: 0, textAlign: 'left' }}>
            <li style={{ fontSize: '1.2rem', marginBottom: '1rem', padding: '0.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>Cancer Screening vans</li>
            <li style={{ fontSize: '1.2rem', marginBottom: '1rem', padding: '0.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>Double Decker Theme Buses</li>
            <li style={{ fontSize: '1.2rem', marginBottom: '1rem', padding: '0.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>Over 1000+ Buses Delivered</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ backgroundColor: 'black', padding: '2rem', color: 'white' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', maxWidth: '1200px', margin: '0 auto', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '200px', margin: '1rem' }}>
          <h3>Vehixz EV</h3>
          <p>Leading bus manufacturing & EV innovation company based in Karnataka, India.</p>
        </div>
        <div style={{ flex: '1', minWidth: '200px', margin: '1rem' }}>
          <h3>Services</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="#capabilities" style={{ color: 'white', textDecoration: 'none' }}>• EV School Bus Development</a></li>
            <li><a href="#capabilities" style={{ color: 'white', textDecoration: 'none' }}>• Sleeper & Seater Bus Design</a></li>
            <li><a href="#capabilities" style={{ color: 'white', textDecoration: 'none' }}>• Lab Testing Vehicles</a></li>
            <li><a href="#capabilities" style={{ color: 'white', textDecoration: 'none' }}>• Custom Projects</a></li>
          </ul>
        </div>
        <div style={{ flex: '1', minWidth: '200px', margin: '1rem' }}>
          <h3>About</h3>
          <p>With 13+ years of experience in bus manufacturing, we specialize in R&D, technical design, and EV innovations.</p>
        </div>
        <div style={{ flex: '1', minWidth: '200px', margin: '1rem' }}>
          <h3>Contact</h3>
          <p>vehixz innovation LLP</p>
          <p>Managing Director: Sayyed Ubes</p>
          <p>Email: info@vehixz.com</p>
          <p>Phone: +91-XXXX-XXXXXX</p>
          <p>Address: Karoshi, Belagavi, Karnataka, India</p>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '2rem', borderTop: '1px solid white', paddingTop: '1rem' }}>
        <p>&copy; 2025 Vehixz EV. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default App;

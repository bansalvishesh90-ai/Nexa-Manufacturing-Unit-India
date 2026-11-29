import content from './data/pageContent.json';
import Header from './components/Header';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import Approach from './components/Approach';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a className="skipLink" href="#main">
        Skip to main content
      </a>
      <Header brand={content.shortName} navigation={content.navigation} />
      <main id="main">
        <Hero hero={content.hero} />
        <Capabilities
          heading={content.capabilitiesHeading}
          intro={content.capabilitiesIntro}
          items={content.capabilities}
        />
        <Approach heading={content.approachHeading} steps={content.approach} />
        <RegistrationForm registration={content.registration} />
      </main>
      <Footer brand={content.shortName} footer={content.footer} />
    </>
  );
}

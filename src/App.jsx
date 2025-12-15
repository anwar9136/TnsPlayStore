import React from 'react';
import Navbar from './components/Navbar';
import AppHeader from './components/AppHeader';
import ActionSection from './components/ActionSection';
import Screenshots from './components/Screenshots';
import AboutSection from './components/AboutSection';
import DataSafety from './components/DataSafety';
import RatingsReviews from './components/RatingsReviews';
import WhatsNew from './components/WhatsNew';
import AppSupport from './components/AppSupport';
import SimilarApps from './components/SimilarApps';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-[1100px] mx-auto px-4 md:px-8 pt-4 pb-12">
        <AppHeader />
        <ActionSection />
        <Screenshots />

        <div className="max-w-3xl">
          {/* The main content usually has a tighter width for readability on Play Store web */}
          <AboutSection />
          <DataSafety />
          <RatingsReviews />
          <WhatsNew />
          <AppSupport />
          <SimilarApps />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;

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
import InstallPopup from './components/InstallPopup';
import InstallInstructions from './components/InstallInstructions';

function App() {
  const [installState, setInstallState] = React.useState('idle'); // idle, pending, downloading, installed
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    let interval;
    if (installState === 'downloading') {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setInstallState('installed');
            // Trigger download
            const link = document.createElement('a');
            link.href = '/app-tradenstocko.apk';
            link.download = 'app-tradenstocko.apk';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            return 100;
          }
          // Simulate variable speed
          return prev + Math.random() * 5;
        });
      }, 200);
    }
    return () => clearInterval(interval);
  }, [installState]);

  const handleInstallClick = () => {
    setInstallState('pending');
    // Fake pending delay
    setTimeout(() => {
      setInstallState('downloading');
      setProgress(0);
    }, 1500);
  };

  const handleCancelClick = () => {
    setInstallState('idle');
    setProgress(0);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-[1100px] mx-auto px-4 md:px-8 pt-4 pb-12">
        <AppHeader installState={installState} progress={progress} />
        <InstallPopup
          isOpen={installState === 'downloading' || installState === 'pending'}
          progress={progress}
          onClose={handleCancelClick}
        />
        <InstallInstructions
          isOpen={installState === 'installed'}
          onClose={() => setInstallState('idle')}
        />
        <ActionSection
          installState={installState}
          progress={progress}
          onInstall={handleInstallClick}
          onCancel={handleCancelClick}
        />
        <Screenshots />

        <div className="max-w-3xl">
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

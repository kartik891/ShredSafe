import { useState } from "react";
import { LoginPage } from "@/components/auth/LoginPage";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DownloadsSection } from "@/components/sections/DownloadsSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { SubscriptionSection } from "@/components/sections/SubscriptionSection";
import { TutorialSection } from "@/components/sections/TutorialSection";

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState('downloads');

  if (!isAuthenticated) {
    return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'downloads':
        return <DownloadsSection />;
      case 'certificates':
        return <CertificatesSection />;
      case 'subscription':
        return <SubscriptionSection />;
      case 'tutorial':
        return <TutorialSection />;
      default:
        return <DownloadsSection />;
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-auto p-6">
          {renderActiveSection()}
        </main>
        
        <Footer />
      </div>
    </div>
  );
};

export default Index;

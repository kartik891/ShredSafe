import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthState } from "react-firebase-hooks/auth";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DownloadsSection } from "@/components/sections/DownloadsSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { SubscriptionSection } from "@/components/sections/SubscriptionSection";
import { TutorialSection } from "@/components/sections/TutorialSection";

export default function DashboardPage() {
  const [user, loading] = useAuthState(auth);
  const [activeSection, setActiveSection] = useState('downloads');
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      toast.success("Signed out successfully");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  if (!user) {
    navigate("/auth");
    return null;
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
        <header className="h-16 border-b border-border bg-background px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-foreground">Dashboard</h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user.email}</span>
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="gap-2 text-destructive hover:text-destructive">
              Sign Out
            </Button>
          </div>
        </header>
        
        <main className="flex-1 overflow-auto p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">Welcome to ShredSafe Dashboard</h1>
            <p className="text-muted-foreground">Manage your data erasure operations and certificates</p>
          </div>
          {renderActiveSection()}
        </main>
        
        <Footer />
      </div>
    </div>
  );
}
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LandingHeader } from "@/components/layout/LandingHeader";
import { Footer } from "@/components/layout/Footer";
import { Shield, FileCheck, HardDrive, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  return (
    <>
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      <div className="min-h-screen bg-background flex flex-col">
        <LandingHeader />

        {/* Main Content */}
        <main>
          {/* Hero Section */}
          <section className="relative pt-24 pb-28 px-4 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background opacity-70" />
            <Shield className="absolute -top-6 -left-6 text-primary/10 h-52 w-52 animate-pulse" />
            <HardDrive className="absolute -bottom-12 -right-12 text-primary/10 h-60 w-60 animate-pulse" />

            <div className="container relative mx-auto max-w-4xl">
              <Badge variant="outline" className="mb-4">
                DoD 5220.22-M & NIST 800-88 Compliant
              </Badge>
              <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent leading-tight tracking-tighter mb-6">
                Irreversible Data Erasure, <br /> Ultimate Peace of Mind.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                ShredSafe provides certified, compliant, and user-friendly data wiping solutions to protect your sensitive information during device disposal, resale, or recycling.
              </p>
              <div className="flex justify-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-indigo-600 hover:opacity-90 shadow-lg rounded-xl"
                >
                  <Link to="/auth">Get Started</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 rounded-xl shadow-sm">
                  <a href="#pricing">View Plans</a>
                </Button>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-20 px-4 bg-muted/40">
            <div className="container mx-auto max-w-7xl">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-4xl font-bold tracking-tight">The Most Secure & Simple Erasure Tool</h2>
                <p className="mt-4 text-muted-foreground">
                  From bootable flash drives to legally-binding certificates, we provide everything you need for secure data sanitization.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: <HardDrive className="h-8 w-8 text-primary" />,
                    title: "Drive Wiping",
                    desc: "Utilize our powerful bootable tool to securely wipe any internal or external drive, regardless of the operating system.",
                  },
                  {
                    icon: <FileCheck className="h-8 w-8 text-primary" />,
                    title: "Signed Certificates",
                    desc: "Generate a tamper-proof, signed certificate after every successful erasure for audits and compliance.",
                  },
                  {
                    icon: <Shield className="h-8 w-8 text-primary" />,
                    title: "Flash-Drive Solution",
                    desc: "Our tool runs from a USB flash drive, ensuring a secure, offline environment that is system-independent.",
                  },
                ].map((f, i) => (
                  <Card
                    key={i}
                    className="bg-background/80 shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl border border-border/50"
                  >
                    <CardHeader className="flex flex-row items-center gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">{f.icon}</div>
                      <CardTitle>{f.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{f.desc}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* How It Works Section */}
          <section className="py-20 px-4">
            <div className="container mx-auto max-w-7xl">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-4xl font-bold tracking-tight">A Simple 3-Step Process</h2>
                <p className="mt-4 text-muted-foreground">
                  Erase your data securely in minutes. No technical expertise required.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-10 text-center">
                {["Boot from USB", "Select & Erase", "Get Certified"].map((step, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-r from-primary to-indigo-600 text-white font-bold text-2xl mb-4 shadow-lg">
                      {i + 1}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{step}</h3>
                    <p className="text-muted-foreground max-w-xs">
                      {i === 0
                        ? "Start your computer from the ShredSafe USB drive to launch our secure erasure environment."
                        : i === 1
                        ? "Choose the drive you want to wipe and start the process with a single click."
                        : "Once complete, save your digitally signed PDF certificate as proof of erasure."}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Pricing Section */}
          <section id="pricing" className="py-20 px-4 bg-muted/40">
            <div className="container mx-auto max-w-7xl">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-4xl font-bold tracking-tight">Choose Your Plan</h2>
                <p className="mt-4 text-muted-foreground">Simple, transparent pricing for every need. Get started today.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
                {[
                  {
                    title: "Single Use",
                    desc: "Perfect for one-time erasure needs",
                    price: "$25",
                    features: ["One device erasure", "Signed certificate", "Military-grade security", "24/7 support"],
                    button: "Choose Plan",
                    highlight: false,
                  },
                  {
                    title: "Basic Plan",
                    desc: "Great for small businesses",
                    price: "$99/month",
                    features: ["10 erasures per month", "Signed certificates", "Military-grade security", "Priority support"],
                    button: "Choose Plan",
                    highlight: true,
                  },
                  {
                    title: "Enterprise",
                    desc: "For large organizations",
                    price: "$499/month",
                    features: ["Customizable erasures", "Signed certificates", "Military-grade security", "Dedicated support"],
                    button: "Contact Sales",
                    highlight: false,
                  },
                ].map((plan, i) => (
                  <Card
                    key={i}
                    className={`flex flex-col h-full rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 ${
                      plan.highlight ? "border-2 border-primary relative" : ""
                    }`}
                  >
                    {plan.highlight && (
                      <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white shadow-md">
                        Most Popular
                      </Badge>
                    )}
                    <CardHeader className="text-center">
                      <CardTitle className="text-2xl font-bold">{plan.title}</CardTitle>
                      <CardDescription>{plan.desc}</CardDescription>
                      <div className="text-4xl font-extrabold text-primary mt-4">{plan.price}</div>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-3">
                      {plan.features.map((f, idx) => (
                        <p key={idx} className="flex items-center text-sm">
                          <Check className="h-5 w-5 text-green-500 mr-2" /> {f}
                        </p>
                      ))}
                    </CardContent>
                    <div className="p-6 pt-0">
                      <Button
                        className={`w-full rounded-xl ${
                          plan.highlight ? "bg-gradient-to-r from-primary to-indigo-600 text-white" : ""
                        }`}
                        variant={plan.highlight ? "default" : "outline"}
                      >
                        {plan.button}
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

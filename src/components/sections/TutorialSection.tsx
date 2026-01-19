import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, BookOpen, Download, Shield } from "lucide-react";

const tutorialSteps = [
  {
    id: 1,
    title: "Download & Install",
    description: "Download SredSafe.exe and run as administrator",
    icon: Download
  },
  {
    id: 2, 
    title: "License Validation",
    description: "Enter your license key to activate the software",
    icon: Shield
  },
  {
    id: 3,
    title: "Select Device",
    description: "Choose the storage device you want to securely erase",
    icon: BookOpen
  },
  {
    id: 4,
    title: "Confirm & Erase",
    description: "Review settings and start the secure erasure process",
    icon: Play
  }
];

export function TutorialSection() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Tutorial</h2>
        <p className="text-muted-foreground">Learn how to use SredSafe for secure data erasure</p>
      </div>

      {/* Video Tutorial */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-security rounded-lg flex items-center justify-center">
              <Play className="h-5 w-5 text-white" />
            </div>
            Getting Started Video
          </CardTitle>
          <CardDescription>
            Complete walkthrough of SredSafe features and secure data erasure process
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                <Play className="h-8 w-8 text-primary ml-1" />
              </div>
              <div>
                <h4 className="font-medium">SredSafe Tutorial Video</h4>
                <p className="text-sm text-muted-foreground">Duration: 8:42</p>
              </div>
              <Button className="bg-gradient-security hover:opacity-90 transition-opacity">
                <Play className="h-4 w-4 mr-2" />
                Play Tutorial
              </Button>
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground">
            <p>This tutorial covers:</p>
            <ul className="mt-2 space-y-1 ml-4">
              <li>• Software installation and setup</li>
              <li>• License activation process</li>
              <li>• Device selection and erasure methods</li>
              <li>• Certificate generation and compliance</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Step-by-Step Guide */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Quick Start Guide</CardTitle>
          <CardDescription>Follow these steps to perform your first secure data erasure</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {tutorialSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.id} className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
                    {step.id}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="h-4 w-4 text-primary" />
                      <h4 className="font-medium">{step.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Additional Resources */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Additional Resources</CardTitle>
          <CardDescription>Documentation and support materials</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            <Button variant="outline" className="justify-start gap-3 h-auto p-4">
              <BookOpen className="h-5 w-5" />
              <div className="text-left">
                <div className="font-medium">User Manual</div>
                <div className="text-sm text-muted-foreground">Complete documentation</div>
              </div>
            </Button>
            <Button variant="outline" className="justify-start gap-3 h-auto p-4">
              <Shield className="h-5 w-5" />
              <div className="text-left">
                <div className="font-medium">Compliance Guide</div>
                <div className="text-sm text-muted-foreground">Standards & regulations</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
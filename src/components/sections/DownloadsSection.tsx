import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSubscription } from "@/context/SubscriptionContext"; // ✅ import the context

export function DownloadsSection() {
  const [filePath, setFilePath] = useState("");
  const { toast } = useToast();
  
  // ✅ Get current plan and decrement function from context
  const { currentPlan, decrementErasures } = useSubscription();

  const handleDownload = () => {
    if (currentPlan.runsLeft <= 0) {
      toast({
        title: "No erasures left",
        description: "You have used all your allowed erasures for this month.",
        variant: "destructive"
      });
      return;
    }

    // Decrement erasure count
    decrementErasures();

    toast({
      title: "Download Started",
      description: `Your download of usb.bat should begin shortly. ${currentPlan.runsLeft - 1} erasures remaining.`,
    });
  };

  const handleRunApp = () => {
    toast({
      title: "Opening SredSafe",
      description: "The desktop application is launching...",
    });
  };
  
  const handleEraseFile = () => {
    if (!filePath) {
      toast({
        title: "No file path provided",
        description: "Please enter the path to the file you want to erase.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Erasure Request Sent",
      description: `Attempting to erase file at: ${filePath}`,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Downloads</h2>
        <p className="text-muted-foreground">Download the ShredSafe desktop application</p>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-security rounded-lg flex items-center justify-center">
              <Download className="h-6 w-6 text-white" />
            </div>
            ShredSafe Desktop Application
          </CardTitle>
          <CardDescription>
            Secure data erasure tools for Windows systems. Professional-grade software for banks, enterprises, and individuals.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {/* The main download for the USB wipe tool */}
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <h4 className="font-medium">USB Wipe Tool (wipe_tool.bat)</h4>
                <p className="text-sm text-muted-foreground">A secure script to erase data from a USB drive.</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Erasures remaining: {currentPlan.runsLeft} / {currentPlan.totalRuns}
                </p>
              </div>
              {/* This anchor tag handles the actual download */}
              <a href="/wipe_tool.bat" download="wipe_tool.bat">
                <Button 
                  onClick={handleDownload}
                  className="bg-gradient-security hover:opacity-90 transition-opacity"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </a>
            </div>
          </div>

          <div className="pt-4 border-t">
            <h5 className="font-medium mb-2">System Requirements</h5>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Windows 10/11 (64-bit)</li>
              <li>• Administrator privileges required</li>
              <li>• 100 MB free disk space</li>
              <li>• Internet connection for license validation</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

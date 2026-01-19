import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, Calendar, Shield, Upload, X } from "lucide-react";

// Define a type for the certificate object
interface Certificate {
  id: string;
  name: string;
  timestamp: string;
  file: File;
}

export function CertificatesSection() {
  // State to hold the list of uploaded certificates
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDownloadCertificate = (certId: string) => {
    const certificateToDownload = certificates.find(cert => cert.id === certId);
    if (certificateToDownload) {
      // Create a URL for the file blob to trigger the download
      const url = URL.createObjectURL(certificateToDownload.file);
      const a = document.createElement('a');
      a.href = url;
      a.download = certificateToDownload.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url); // Clean up the object URL
      console.log(`Downloading certificate: ${certificateToDownload.name}`);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      // Create a new certificate object from the selected file
      const newCertificate: Certificate = {
        id: `CERT-${Date.now()}`, // Use a timestamp for a unique ID
        name: selectedFile.name,
        timestamp: new Date().toLocaleString(),
        file: selectedFile,
      };

      // Add the new certificate to the list
      setCertificates(prevCerts => [...prevCerts, newCertificate]);
      
      // Reset the file input state
      setSelectedFile(null);
      if(fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      console.log(`Uploaded and added certificate: ${selectedFile.name}`);
    }
  };

  // Triggers the hidden file input field
  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Certificates</h2>
        <p className="text-muted-foreground">Upload, download, and manage your data erasure certificates.</p>
      </div>

      {/* --- FILE UPLOAD CARD --- */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
             <div className="w-10 h-10 bg-gradient-security rounded-lg flex items-center justify-center">
               <Upload className="h-5 w-5 text-white" />
             </div>
            Upload New Certificate
          </CardTitle>
          <CardDescription>
            Manually upload a certificate file from your computer.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div 
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-muted rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
            onClick={triggerFileSelect}
          >
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileSelect}
              className="hidden"
              accept=".pdf,.doc,.docx,.txt"
            />
            <Upload className="h-8 w-8 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">
              {selectedFile ? "File selected:" : "Click or drag file to this area to upload"}
            </p>
            {selectedFile && (
              <div className="mt-2 flex items-center gap-2 bg-muted py-1 px-2 rounded-md text-sm">
                <FileText className="h-4 w-4 flex-shrink-0" />
                <span className="font-medium truncate">{selectedFile.name}</span>
                <button 
                  onClick={(e) => { 
                    e.stopPropagation(); // Prevents the file dialog from re-opening
                    setSelectedFile(null); 
                  }} 
                  className="text-muted-foreground hover:text-foreground ml-2"
                  aria-label="Remove file"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
          <div className="flex justify-end">
            <Button 
              onClick={handleUpload} 
              disabled={!selectedFile}
              className="gap-2"
            >
              <Upload className="h-4 w-4" />
              Upload File
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {/* --- DYNAMIC CERTIFICATES LIST --- */}
      <h3 className="text-xl font-semibold pt-4 border-t mt-8">Your Certificates</h3>
      <div className="grid gap-4">
        {certificates.map((cert) => (
          <Card key={cert.id} className="shadow-card hover:shadow-enterprise transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-trust rounded-lg flex items-center justify-center">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{cert.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <Calendar className="h-4 w-4" />
                      Uploaded on {cert.timestamp}
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                  Uploaded
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="pt-3 border-t flex justify-end">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleDownloadCertificate(cert.id)}
                  className="gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download File
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {certificates.length === 0 && (
          <Card className="shadow-card">
            <CardContent className="py-12 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No certificates yet</h3>
              <p className="text-muted-foreground">
                Uploaded certificates will appear here.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}


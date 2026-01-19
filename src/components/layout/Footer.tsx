import { Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-gradient-to-r from-background via-muted/40 to-background px-6 py-8">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        
        {/* Left - Brand */}
        <p className="text-muted-foreground">
          © {new Date().getFullYear()} <span className="font-semibold text-foreground">ShredSafe</span>. All rights reserved.
        </p>

        {/* Center - Links */}
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-primary transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Terms of Service
          </a>
        </div>

        {/* Right - Socials */}
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-primary transition-colors" aria-label="GitHub">
            <Github className="h-5 w-5" />
          </a>
          <a href="#" className="hover:text-primary transition-colors" aria-label="Twitter">
            <Twitter className="h-5 w-5" />
          </a>
          <a href="#" className="hover:text-primary transition-colors" aria-label="LinkedIn">
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Download, FileText, CreditCard, Users, Video, Shield } from "lucide-react";
import sredsafeLogo from "@/assets/sredsafe-logo.png";

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const navigation = [
  { id: 'downloads', label: 'Downloads', icon: Download },
  { id: 'certificates', label: 'Certificates', icon: FileText },
  { id: 'subscription', label: 'Subscription', icon: CreditCard },
  { id: 'tutorial', label: 'Tutorial', icon: Video },
];

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <div className="flex h-full w-64 flex-col bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex items-center gap-3 p-6 border-b border-sidebar-border">
        <img src={sredsafeLogo} alt="SredSafe" className="w-10 h-10" />
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-sidebar-foreground">SredSafe</h1>
          <p className="text-sm text-sidebar-foreground/70">Data Erasure Platform</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              variant={activeSection === item.id ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-12",
                activeSection === item.id
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
              onClick={() => onSectionChange(item.id)}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Button>
          );
        })}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-sidebar-accent rounded-full flex items-center justify-center">
            <Shield className="h-4 w-4 text-sidebar-accent-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">
              Basic Plan
            </p>
            <p className="text-xs text-sidebar-foreground/70">10 Erasure Plan</p>
          </div>
        </div>
      </div>
    </div>
  );
}
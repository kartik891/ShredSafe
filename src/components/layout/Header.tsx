import { Button } from "@/components/ui/button";
import { LogOut, User } from "lucide-react";

export function Header() {
  return (
    <header className="h-16 border-b border-border bg-blue-600 px-6 flex items-center justify-between shadow-lg">
      {/* Left: Title */}
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold tracking-tight text-white">
          Dashboard
        </h2>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          className="gap-2 border-white/30 text-white hover:bg-white/20 hover:text-white"
        >
          <User className="h-4 w-4" />
          Profile
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-2 text-white hover:bg-red-500/20 hover:text-red-200"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </header>
  );
}

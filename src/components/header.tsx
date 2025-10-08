import { Search } from "lucide-react";
import { UserNav } from "./user-nav";
import { MainNav } from "./main-nav";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { Input } from "./ui/input";

export default function Header() {
  return (
    <header className={cn("sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm border-b border-border/50")}>
      <div className="container mx-auto flex h-20 items-center">
        <Logo />
        <MainNav className="hidden md:flex mx-auto" />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <div className="relative flex-1 md:grow-0 max-w-xs ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search anime..."
              className="w-full rounded-full bg-card pl-10 h-12 border-none focus-visible:ring-primary"
            />
          </div>
          <UserNav />
        </div>
      </div>
    </header>
  );
}

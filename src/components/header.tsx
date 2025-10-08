import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { UserNav } from "./user-nav";
import { MainNav } from "./main-nav";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

export default function Header() {
  return (
    <header className={cn("sticky top-0 z-40 w-full bg-background/60 backdrop-blur-sm border-b")}>
      <div className="container mx-auto flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex gap-6 md:gap-10">
           <Logo />
           <MainNav className="hidden md:flex" />
        </div>
      
        <div className="flex flex-1 items-center justify-end space-x-4">
          <div className="relative flex-1 md:grow-0 max-w-sm ml-auto">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full rounded-full bg-secondary pl-8"
            />
          </div>
          <UserNav />
        </div>
      </div>
    </header>
  );
}


import Link from "next/link";
import Image from "next/image";
import {
  Home,
  Search,
  Bookmark,
  User,
  Settings,
  AppWindow,
} from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#", icon: Home, label: "Home" },
  { href: "#", icon: Search, label: "Search" },
  { href: "#", icon: Bookmark, label: "Saved" },
  { href: "#", icon: User, label: "Profile" },
  { href: "#", icon: Settings, label: "Settings" },
];

const NavLink = ({
  item,
  isMobile = false,
}: {
  item: (typeof navItems)[0];
  isMobile?: boolean;
}) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <Link
        href={item.href}
        className={cn(
          "flex items-center justify-center rounded-lg p-2 text-muted-foreground transition-all duration-200 hover:bg-accent hover:text-accent-foreground hover:scale-110",
          isMobile ? "h-12 w-12" : "h-10 w-10",
          item.label === "Home" && "bg-accent text-accent-foreground"
        )}
      >
        <item.icon className="h-6 w-6" />
        <span className="sr-only">{item.label}</span>
      </Link>
    </TooltipTrigger>
    {!isMobile && (
      <TooltipContent side="right">
        <p>{item.label}</p>
      </TooltipContent>
    )}
  </Tooltip>
);

export function AppSidebar() {
  const userAvatar = PlaceHolderImages.find((img) => img.id === "user-avatar");

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-20 flex-col items-center justify-between border-r bg-card p-4">
        <TooltipProvider delayDuration={0}>
          <nav className="flex flex-col items-center gap-4">
            <Link
              href="#"
              className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform duration-200 hover:scale-110"
            >
              <AppWindow className="h-6 w-6" />
              <span className="sr-only">Clarity</span>
            </Link>
            {navItems.map((item) => (
              <NavLink key={item.label} item={item} />
            ))}
          </nav>
          <div className="flex flex-col items-center gap-4">
            <Avatar className="h-10 w-10 border">
              {userAvatar && (
                <AvatarImage
                  src={userAvatar.imageUrl}
                  alt="User Avatar"
                  data-ai-hint={userAvatar.imageHint}
                />
              )}
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </TooltipProvider>
      </aside>

      {/* Mobile Bottom Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-card p-2 md:hidden">
        <TooltipProvider>
          <div className="grid h-full max-w-lg grid-cols-5 mx-auto">
            {navItems.map((item) => (
              <div key={item.label} className="flex justify-center">
                <NavLink item={item} isMobile={true} />
              </div>
            ))}
          </div>
        </TooltipProvider>
      </nav>
    </>
  );
}

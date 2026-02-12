import { useTheme } from "@/context/ThemeContext";
import { Sun, Moon, Search, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const Header = ({ title }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      data-testid="header"
      className="sticky top-0 z-30 h-14 flex items-center justify-between px-6 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="flex items-center gap-4">
        <h1
          data-testid="page-title"
          className="text-lg font-semibold tracking-tight"
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            data-testid="header-search"
            placeholder="Search..."
            className="w-64 pl-9 h-9 bg-muted/50 border-0 focus-visible:ring-1"
          />
        </div>

        <Separator orientation="vertical" className="h-6 hidden md:block" />

        {/* Theme toggle */}
        <Button
          data-testid="theme-toggle"
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="h-9 w-9"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </Button>

        {/* Notifications */}
        <Button
          data-testid="notifications-btn"
          variant="ghost"
          size="icon"
          className="h-9 w-9 relative"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
        </Button>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              data-testid="user-menu-trigger"
              variant="ghost"
              className="h-9 gap-2 pl-2 pr-3"
            >
              <Avatar className="h-7 w-7">
                <AvatarImage src="https://images.unsplash.com/photo-1589220286904-3dcef62c68ee?w=80&h=80&fit=crop&crop=face" />
                <AvatarFallback>AC</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium hidden sm:inline">Alice Chen</span>
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 hidden sm:inline">
                Owner
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">Alice Chen</p>
                <p className="text-xs text-muted-foreground">alice.chen@airhr.ai</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem data-testid="menu-profile">Profile</DropdownMenuItem>
            <DropdownMenuItem data-testid="menu-preferences">Preferences</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem data-testid="menu-logout" className="text-destructive">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

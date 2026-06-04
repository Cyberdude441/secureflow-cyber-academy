import { Outlet, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import {
  LayoutDashboard,
  FileText,
  User,
  Search,
  AtSign,
  Beaker,
  ShieldCheck,
  Bell,
  Menu,
  ChevronsLeft,
  LogOut,
  Settings,
  Command,
  SunMedium,
  MoonStar,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { useTheme } from "@/hooks/use-theme";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/blog", label: "Blog", icon: FileText },
  { to: "/profile", label: "Profile", icon: User },
  { to: "/user-search", label: "User Search", icon: Search },
  { to: "/username-checker", label: "Username Checker", icon: AtSign },
  { to: "/scenarios", label: "Scenario Hub", icon: Beaker },
  { to: "/admin", label: "Admin Panel", icon: ShieldCheck },
] as const;

export function AppShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="page-dashboard flex min-h-screen bg-background bg-paper-grid">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex flex-col border-r border-sidebar-border bg-sidebar/95 shadow-card transition-all duration-300 lg:static",
          collapsed ? "w-[72px]" : "w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
          {!collapsed && <Logo />}
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="hidden h-8 w-8 items-center justify-center radius-angled text-muted-foreground transition hover:bg-sidebar-accent hover:text-foreground lg:inline-flex"
          >
            <ChevronsLeft
              className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")}
            />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {nav.map((item) => {
            const active =
              path === item.to || (item.to !== "/dashboard" && path.startsWith(item.to));
            return (
              <a
                key={item.to}
                href={item.to}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "group flex items-center gap-3 radius-soft px-3 py-2 text-sm font-medium transition-all",
                  active
                    ? "bg-sidebar-accent text-foreground shadow-card"
                    : "text-muted-foreground hover:bg-sidebar-accent/70 hover:text-foreground",
                )}
              >
                <item.icon className={cn("h-4 w-4 shrink-0", active && "text-primary")} />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </a>
            );
          })}
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <div
            className={cn(
              "flex items-center gap-3 radius-soft p-2",
              !collapsed && "hover:bg-sidebar-accent",
            )}
          >
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-[color-mix(in_oklab,var(--primary)_20%,transparent)] text-primary text-xs">
                AM
              </AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Alex Morgan</p>
                <p className="text-xs text-muted-foreground truncate">alex@secureflow.io</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Overlay mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-border/70 bg-[color-mix(in_oklab,var(--background)_90%,transparent)] px-4 backdrop-blur-sm lg:px-8">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search anything..."
              className="radius-soft border-border/60 bg-card/70 pl-9 pr-16"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden items-center gap-1 radius-soft border border-border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground sm:inline-flex">
              <Command className="h-3 w-3" /> K
            </kbd>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
            </Button>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
                </Button>
              </PopoverTrigger>
              <PopoverContent>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Notifications</p>
                  <div className="text-xs text-muted-foreground">No new notifications</div>
                </div>
              </PopoverContent>
            </Popover>
            <a href="/profile">
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </a>
            <Button variant="ghost" size="icon" asChild>
              <a href="/login">
                <LogOut className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </header>

        <main className="flex-1 px-4 py-8 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

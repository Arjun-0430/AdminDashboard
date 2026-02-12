import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export const Layout = ({ children, title }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="min-h-screen bg-background" data-testid="layout-wrapper">
      {/* Desktop sidebar */}
      {!isMobile && (
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      )}

      {/* Main content */}
      <motion.div
        initial={false}
        animate={{ marginLeft: isMobile ? 0 : collapsed ? 64 : 256 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="flex flex-col min-h-screen"
      >
        {/* Header with mobile menu */}
        <div className="flex items-center">
          {isMobile && (
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  data-testid="mobile-menu-trigger"
                  variant="ghost"
                  size="icon"
                  className="ml-2 h-9 w-9"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64">
                <Sidebar collapsed={false} onToggle={() => {}} />
              </SheetContent>
            </Sheet>
          )}
          <div className="flex-1">
            <Header title={title} />
          </div>
        </div>

        {/* Page content */}
        <motion.main
          key={title}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="flex-1 p-4 md:p-8"
        >
          {children}
        </motion.main>
      </motion.div>
    </div>
  );
};

import AppSidebar from "@/components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import type { SidebarLinks } from "@/types/commanTypes";
import { Outlet } from "react-router";
import { FileJson, LayoutDashboard, Rocket, Search } from "lucide-react";
import { motion } from "motion/react";
import Navbar from "@/components/Navbar";

const DocsLayout = () => {
  const items: SidebarLinks[] = [
    {
      title: "Overview",
      url: "/docs/overview",
      icon: LayoutDashboard,
    },
    {
      title: "Quickstart",
      url: "/docs/quick-start",
      icon: Rocket,
    },
    {
      title: "Api Format",
      url: "/docs/api-format",
      icon: FileJson,
    },
    {
      title: "Search Queries",
      url: "/docs/search-queries",
      icon: Search,
    },
  ];
  return (
    <SidebarProvider>
      <AppSidebar items={items} />
      <main className="w-full">
        <Navbar />
        <motion.main
          className="px-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          <SidebarTrigger />
          <Outlet />
        </motion.main>
      </main>
    </SidebarProvider>
  );
};

export default DocsLayout;

import { Outlet } from "react-router-dom";
import Sidebar from "../components/AppBar/Sidebar";
import Navbar from "../components/AppBar/Navbar";
import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import EditLabelsModal from "../components/Modals/EditLabelsModal";
import ShortcutModal from "../components/Modals/ShortcutModal";

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useLocalStorage(
    "sidebar_open",
    true,
  );

  const [labels, setLabels] = useLocalStorage("keep_labels", []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isShortcutModalOpen, setIsShortcutModalOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-white dark:bg-[#202124] transition-colors duration-200">
      <Navbar
        onToggleSidebar={toggleSidebar}
        onOpenShortcutModal={() => setIsShortcutModalOpen(true)}
      />

      <Sidebar
        isOpen={isSidebarOpen}
        labels={labels}
        onEditLabels={() => setIsModalOpen(true)}
      />

      <main
        className={`transition-all duration-150 pt-16 ${isSidebarOpen ? "ml-70" : "ml-18"
          }`}
      >
        <div className="p-4">
          <Outlet />
        </div>
      </main>

      <EditLabelsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        labels={labels}
        setLabels={setLabels}
      />

      <ShortcutModal
        isOpen={isShortcutModalOpen}
        onClose={() => setIsShortcutModalOpen(false)}
      />
    </div>
  );
};

export default MainLayout;

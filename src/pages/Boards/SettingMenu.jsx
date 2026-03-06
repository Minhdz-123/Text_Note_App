import { useState } from "react";
import { NAVBAR_ACTIONS } from "../../utils/constants";
import { iconMap } from "../../utils/Icon";
import IconButton from "../Commons/IconButton";
import SettingMenu from "./SettingMenu";
import { useDisclosure } from "../../hooks/useDisclosure";

const Navbar = ({ onToggleSidebar }) => {
  const {
    isOpen: isSettingOpen,
    onToggle: toggleSetting,
    onClose: closeSetting,
  } = useDisclosure();
  const [isDark, setIsDark] = useState(false);

  const handleToggleDarkMode = () => {
    const newDarkState = !isDark;
    setIsDark(newDarkState);
    if (newDarkState) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const handleAction = (action) => {
    if (action === "settings") {
      toggleSetting();
    } else {
      console.log(`Action: ${action}`);
    }
  };

  return (
    <nav className="fixed top-0 w-full h-16 bg-white dark:bg-[#202124] border-b border-gray-200 dark:border-[#5f6368] flex items-center px-4 justify-between z-1000 transition-colors duration-200">
      <div clas sName="flex items-center">
        <IconButton
          icon={iconMap.menu}
          title="Trình đơn chính"
          onClick={onToggleSidebar}
        />
        <div className="flex items-center ml-2 cursor-pointer">
          <img
            src="https://www.gstatic.com/images/branding/product/1x/keep_2020q4_48dp.png"
            alt="Keep Logo"
            className="w-10 h-10"
          />
          <span className="text-[#5f6368] dark:text-[#e8eaed] text-[22px] ml-2 font-normal family-google-sans">
            Keep
          </span>
        </div>
      </div>

      <div className="flex-1 max-w-[18px ml-10 mr-auto">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
            <IconButton
              icon={iconMap.search}
              title="Tìm kiếm"
              className="hover:bg-transparent w-6 h-6 dark:text-gray-400"
            />
          </div>
          <input
            type="text"
            placeholder="Tìm kiếm"
            className="w-full bg-[#f1f3f4] dark:bg-[#2d2e31] border-none rounded-lg py-3 pl-14 pr-10 focus:bg-white dark:focus:bg-[#202124] focus:shadow-md focus:outline-none transition-all duration-200 text-base dark:text-[#e8eaed]"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2">
        {NAVBAR_ACTIONS.map((item) => (
          <div key={item.id} className="relative">
            <IconButton
              icon={iconMap[item.iconKey]}
              title={item.title}
              onClick={() => handleAction(item.action)}
              className="dark:text-gray-400"
            />
            {item.action === "settings" && (
              <SettingMenu
                isOpen={isSettingOpen}
                onClose={closeSetting}
                onToggleDarkMode={handleToggleDarkMode}
              />
            )}
          </div>
        ))}

        <div className="ml-4 pl-4 border-l border-gray-200 dark:border-[#5f6368]">
          <button className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm font-medium hover:shadow-inner">
            B
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

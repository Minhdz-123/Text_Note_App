import { useEffect } from "react";
import { NAVBAR_ACTIONS, SETTING_LIST_ACTION } from "../../utils/constants";
import { iconMap } from "../../utils/Icon";
import IconButton from "../Commons/IconButton";
import Dropdown from "../Commons/DropDown";
import useLocalStorage from "../../hooks/useLocalStorage";
import TextInput from "../Commons/TextInput";

const Navbar = ({ onToggleSidebar, onOpenShortcutModal }) => {
  const [isDark, setIsDark] = useLocalStorage("dark_mode", false);
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);
  const handleToggleDarkMode = () => {
    setIsDark(!isDark);
  };

  const dropdownOptions = SETTING_LIST_ACTION.map((item) => ({
    ...item,
    label: item.title,
    onClick: () => {
      if (item.action === "dark_mode") handleToggleDarkMode();
      else if (item.action === "shortcut") onOpenShortcutModal();
      else console.log(item.action);
    },
  }));

  return (
    <nav className="fixed top-0 w-full h-16 bg-white dark:bg-[#202124] border-b border-gray-200 dark:border-[#5f6368] flex items-center px-4 justify-between z-1000 transition-colors">
      <div className="flex items-center">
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

      <div className="flex-1 max-w-[720px] ml-10 mr-auto">
        <div className="relative group flex-1">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center z-10">
            <IconButton
              icon={iconMap.search}
              title="Tìm kiếm"
              className="hover:bg-transparent w-6 h-6 dark:text-gray-400"
            />
          </div>
          <TextInput
            placeholder="Tìm kiếm"
            className="w-full bg-[#f1f3f4] dark:bg-[#2d2e31] dark:text-[#e8eaed] border-transparent dark:border-transparent rounded-lg py-[11px] pl-14 pr-10 focus:bg-white dark:focus:bg-[#202124] focus:shadow-[0_1px_1px_0_rgba(65,69,73,0.3),0_1px_3px_1px_rgba(65,69,73,0.15)] focus:border-transparent dark:focus:border-transparent transition-all duration-200 text-base font-['Google_Sans',Roboto,Arial,sans-serif]"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2">
        {NAVBAR_ACTIONS.map((item) => {
          if (item.action === "settings") {
            return (
              <Dropdown
                key={item.id}
                options={dropdownOptions}
                trigger={
                  <IconButton icon={iconMap[item.iconKey]} title={item.title} />
                }
              />
            );
          }
          return (
            <IconButton
              key={item.id}
              icon={iconMap[item.iconKey]}
              title={item.title}
              onClick={() => console.log(`Action: ${item.action}`)}
            />
          );
        })}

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

import React from "react";
import TextInput from "./TextInput";
import { NOTE_BOX_BUTTON } from "../../utils/constants";
import IconButton from "./IconButton";
import { iconMap } from "../../utils/Icon";
function NoteBox() {
  return (
    <div className="flex justify-center w-full px-4 mt-8">
      <div className="w-full max-w-150 bg-white dark:bg-[#202124] dark:border dark:border-[#5f6368] rounded-lg shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] flex items-center min-h-11.5 transition-colors duration-200">
        <div className="flex-1 px-4 py-2">
          <TextInput
            placeholder="Ghi chú..."
            className="w-full bg-transparent border-none dark:border-none focus:border-transparent dark:focus:border-transparent p-0 h-full text-[15px] font-['Google_Sans',Roboto,Arial,sans-serif]"
          />
        </div>

        <div className="flex items-center pr-2">
          {NOTE_BOX_BUTTON.map((item) => (
            <IconButton
              key={item.id}
              icon={iconMap[item.iconKey]}
              title={item.title}
              onClick={() => console.log(`Action: ${item.action}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default NoteBox;

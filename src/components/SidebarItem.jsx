import * as MdIcons from "react-icons/md";
import * as IoIcons from "react-icons/io5";
import * as GrIcons from "react-icons/gr";
import * as FaIcons from "react-icons/fa";
import * as CiIcons from "react-icons/ci";
import * as FiIcons from "react-icons/fi";
import * as LuIcons from "react-icons/lu";

const allIcons = {
  ...MdIcons,
  ...IoIcons,
  ...GrIcons,
  ...FaIcons,
  ...CiIcons,
  ...FiIcons,
  ...LuIcons,
};

function SidebarItem({ children, iconName }) {
  const IconComponent = allIcons[iconName];

  if (!IconComponent) {
    console.error(`Icon "${iconName}" not found.`);
    return null;
  }
  return (
    <div className="flex gap-8 items-center cursor-pointer hover:bg-blue-400 transition-all duration-300 rounded-lg p-2 hover:text-white ">
      <IconComponent size={35} className="" />
      <h2 className="text-xl transition-all duration-300 ">{children}</h2>
    </div>
  );
}

export default SidebarItem;

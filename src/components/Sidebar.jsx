import SidebarHeader from "./SidebarHeader";
import SidebarItem from "./SidebarItem";

function Sidebar({ collapse, setCollapse }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden transition-all duration-300 backdrop-blur-xs  
        ${collapse ? "w-0 px-0 py-0" : "w-full"} `}
    >
      <div
        className={`bg-stone-100 h-[100dvh] overflow-hidden w-80 max-sm:w-70 absolute px-5 py-5`}
      >
        <div className="flex flex-col justify-between gap-28">
          <div className="flex flex-col gap-20">
            <SidebarHeader setCollapse={setCollapse} />
            <div className="flex flex-col gap-3 ">
              <SidebarItem iconName={"IoHomeOutline"}>Dashboard</SidebarItem>
              <SidebarItem iconName={"MdOutlineDashboard"}>
                Projects
              </SidebarItem>
              <SidebarItem iconName={"GrAnalytics"}>Analytics</SidebarItem>
              <SidebarItem iconName={"FaRegHeart"}>Likes</SidebarItem>
              <SidebarItem iconName={"LuWallet"}>Wallets</SidebarItem>
              <SidebarItem iconName={"FiMessageSquare"}>Messages</SidebarItem>
            </div>
          </div>
          <div className="flex flex-col gap-1 ">
            <SidebarItem iconName={"MdLogout"}>Logout</SidebarItem>
            <SidebarItem iconName={"MdOutlineSettings"}>Settings</SidebarItem>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;

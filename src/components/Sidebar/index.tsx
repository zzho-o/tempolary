import { menuList, MenuType, managementMenuList } from "@/common/const/menu";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const Sidebar = () => {
  const [currentMenu, setCurrentMenu] = useState<MenuType | null>(null);
  const [openSubMenu, setOpenSubMenu] = useState<boolean>(false);
  const router = useRouter();
  const pathname = usePathname();
  const handleMainMenu = (menu: MenuType) => {
    if (menu.children && menu.children.length > 0) {
      setCurrentMenu(menu);
      setOpenSubMenu(true);
    } else {
      if (menu.path) {
        router.push(menu.path);
      } else if (menu.url) {
        window.open(menu.url, menu.action);
      }
    }
  };

  const handleSubMenu = (path: string) => {
    setOpenSubMenu(false);
    router.push(path);
  };

  return (
    <div className="fixed lg:flex max-h-[calc(100%-60px)] h-full hidden z-[40] bg-[#fff]">
      <div className="flex w-[64px] h-full px-[8px] py-[10px] flex-col justify-between items-center flex-shrink-0 border-r border-[rgba(194,196,200,0.52)] bg-[#F7F7F8] justify-between">
        <div className="flex flex-col gap-[8px] ">
          {menuList.map((item, idx) => {
            const isActive = item.path === "/" ? pathname === "/" : pathname.startsWith(item.path || "-1");
            return (
              <div key={idx} onClick={() => handleMainMenu(item)}
                className={`${isActive ? "bg-[rgba(12,44,167,0.20)]" : ""} cursor-pointer rounded-[10px]`}
              >
                {item.icon && (<item.icon fill={isActive ? "#0C2CA7" : undefined} />)}
              </div>
            )
          })}
        </div>
        {managementMenuList.map((item, idx) => {
            const isActive = pathname.startsWith("/management");
            return (
              <div key={idx} onClick={() => handleMainMenu(item)}
                className={`${isActive ? "bg-[rgba(12,44,167,0.20)]" : ""} cursor-pointer rounded-[10px]`}
              >
                {item.icon && (<item.icon fill={isActive ? "#0C2CA7" : undefined} />)}
              </div>
            )
          })}
      </div>
      {!openSubMenu || !currentMenu?.children ? (
        <></>
      ) : (
        <div className="flex my-[8px] ml-[8px] w-[180px] max-h-[calc(100%-16px)] p-4 flex-col items-start gap-3 flex-shrink-0 rounded-[20px] border border-[rgba(136,136,136,0.5)] shadow-[2px_2px_4px_rgba(0,0,0,0.08),0px_1px_2px_rgba(0,0,0,0.08)_inset,0px_-1px_2px_rgba(64,64,64,0.25)_inset]">
          {currentMenu.children.map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                if (item.path) {
                  handleSubMenu(item.path);
                }
              }}
              className={`text-[14px] leading-[1.429] tracking-[0.203px] font-pretendard ${item.path === pathname ? "text-[#0C2CA7] font-semibold" : "text-[#171719] font-normal"} cursor-pointer`}
            >
              {item.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Sidebar;

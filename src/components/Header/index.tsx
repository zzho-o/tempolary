"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useAuthStore } from "@/stores/useStore";
import { menuList, managementMenuList, MenuType } from "@/common/const/menu";
import { useRouter, usePathname } from "next/navigation";
import { HeaderMenu } from "./menu";
import { NotificationsMenu } from "./notification";
import { tokenManager } from "@/lib/tokenManager";
import { apiRole } from "@/api/auth";
import { filterMenuByPermissions } from "@/common/utils";
import { BigDeleteIcon } from "@/common/icons";
import { MobileMenu } from "./menu/mobileMenu";

const Header = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuthStore();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [showSettingSubmenu, setShowSettingSubmenu] = useState(false);
  const [filteredManagementMenu, setFilteredManagementMenu] = useState<MenuType[]>([]);
  const [filteredMenuList, setFilteredMenuList] = useState<MenuType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUserPermissions = async () => {
      try {
        setIsLoading(true);
        const role = tokenManager.getRole();
        if (role) {
          const rolePermissions = await apiRole.getRolePermissionsByRoleId(role);
          const filteredManagementMenu = filterMenuByPermissions(
            managementMenuList,
            rolePermissions.permissionList
          );
          const filteredMenuList = filterMenuByPermissions(
            menuList,
            rolePermissions.permissionList
          );
          setFilteredManagementMenu(filteredManagementMenu);
          setFilteredMenuList(filteredMenuList);
        } else {
          // role이 없는 경우 관리 메뉴를 숨김
          setFilteredManagementMenu([]);
          setFilteredMenuList([]);
        }
      } catch {
        // 에러 발생 시 관리 메뉴를 숨김
        setFilteredManagementMenu([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadUserPermissions();
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[60px] z-[50]">
      <div className="mx-[12px]">{/* <CreateWebinar /> */}</div>
      <div
        className={`flex ${user?.name && user?.role ? "justify-center" : pathname === "/auth/signin" ? "justify-center" : "justify-start"}  relative lg:justify-between h-[60px] px-[20px] py-[12px] items-center flex-shrink-0 border-b border-[rgba(194,196,200,0.52)] bg-[#fff] z-[100] w-full`}
      >
        {pathname !== "/auth/signin" && (
          <MobileMenu 
            filteredManagementMenu={filteredManagementMenu} 
            filteredMenuList={filteredMenuList}
            pathname={pathname}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}

        <Image
          src="/HanyangLogo.svg"
          alt="Hanyang"
          width={105}
          height={40}
          className="w-[105px] h-[40px] cursor-pointer"
          draggable={false}
          onClick={() => router.push("/")}
        />
        
        {pathname !== "/auth/signin" && (
          <div
            className={`${user?.name && user?.role ? "" : "hidden"} lg:hidden  absolute right-[20px]`}
          >
            {isOpen ? (
              showSettingSubmenu ? (
                <div
                  onClick={() => {
                    setShowSettingSubmenu(false);
                  }}
                  className="w-[24px] h-[24px] cursor-pointer"
                >
                  <Image
                    src="/arrow_up.svg"
                    alt="back"
                    width={24}
                    height={24}
                    className="w-[24px] h-[24px]"
                    draggable={false}
                  />
                </div>
              ) : (
                <BigDeleteIcon width={24} height={24} fill="#46474C" onClick={() => {
                  setIsOpen(false);
                }} className="cursor-pointer"/>
              )
            ) : (
              <div className="flex items-center gap-[16px]">
                <NotificationsMenu />
              </div>
            )}
          </div>
        )}
        
        {pathname !== "/auth/signin" && (
          <div className="hidden lg:flex items-center h-full gap-[12px]">
            <NotificationsMenu />
            <HeaderMenu 
              filteredManagementMenu={filteredManagementMenu}
              filteredMenuList={filteredMenuList}
              isLoading={isLoading}
            />
            <div className="w-[1px] h-[32px] bg-[rgba(194,196,200,0.52)]" />
            <div className="flex cursor-pointer" onClick={() => {router.push("/my-profile")}}>
              <Image
                src="/avatar.svg"
                alt="avatar"
                width={32}
                height={32}
                className="w-[32px] h-[32px] rounded-[100px]"
                draggable={false}
              />
              <div className="w-[12px]" />
              <div className="flex flex-col w-[60px] justify-center">
                <div className="text-[#171719] text-[14px] font-semibold leading-[1.429] tracking-[0.203px] font-pretendard">
                  <span>{user?.name}</span>
                </div>
                <div className="text-[#959CA9] text-[12px] font-normal leading-[1.334] tracking-[0.302px] font-pretendard">
                  <span>{user?.role}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;

import { MenuType, thirdPartyMenuList } from "@/common/const/menu";
import { ArrowRightIcon } from "@/common/icons";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/useStore"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useState } from "react";

interface MobileMenuProps {
    filteredManagementMenu: MenuType[];
    filteredMenuList: MenuType[];
    pathname: string;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

export const MobileMenu = ({ filteredManagementMenu, filteredMenuList, pathname, isOpen, setIsOpen }: MobileMenuProps) => {
    const { user } = useAuthStore();
    const router = useRouter();
    const [showSettingSubmenu, setShowSettingSubmenu] = useState(false);
    const [selectedSetting, setSelectedSetting] = useState<MenuType | null>(null);

    return (
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
            <DropdownMenuTrigger asChild>
                <div
                    className={`${user?.name && user?.role ? "" : "hidden"} lg:hidden w-[28px] h-[28px] absolute left-[20px]`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <Image
                        src="/mobile_menu.svg"
                        alt="mobile_menu"
                        width={28}
                        height={28}
                        className={`w-[28px] h-[28px] cursor-pointer ${isOpen ? "hidden" : ""}`}
                        draggable={false}
                    />
                </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-screen left-0 mt-[10px] h-screen border-b border-[rgba(194,196,200,0.52)] shadow-none rounded-none px-[20px] pt-[20px] justify-between flex flex-col pb-[30px]">
                <div>
                    {showSettingSubmenu ? (
                        <>
                            {/* 뒤로가기 버튼 */}
                            <div
                                onClick={() => {
                                    setShowSettingSubmenu(false);
                                    setSelectedSetting(null);
                                }}
                                className="flex items-center cursor-pointer rounded-[10px] py-[10px] pl-[16px] gap-[16px] mb-[10px]"
                            >
                                <Image
                                    src="/arrow_up.svg"
                                    alt="back"
                                    width={20}
                                    height={20}
                                    className="w-[20px] h-[20px]"
                                    draggable={false}
                                />
                            </div>
                            {/* Setting 하위 메뉴 */}
                            {selectedSetting?.children?.map((child, idx) => {
                                const isActive = pathname.startsWith(child.path || "-1");
                                return (
                                    <div
                                        key={idx}
                                        onClick={() => {
                                            setIsOpen(false);
                                            setShowSettingSubmenu(false);
                                            setSelectedSetting(null);
                                            setTimeout(() => {
                                                if (child.path) {
                                                    router.push(child.path);
                                                }
                                            }, 10);
                                        }}
                                        className={`flex items-center cursor-pointer rounded-[10px] py-[10px] pl-[16px]`}
                                    >
                                        <div
                                            className={`font-pretendard text-[16px] font-normal leading-[1.625] tracking-[0.091px] ${isActive ? "text-hy-blue bold1-reading-bold" : "bold1-reading-regular"}`}
                                        >
                                            {child.name}
                                        </div>
                                    </div>
                                );
                            })}
                        </>
                    ) : (
                        <>
                            {/* 일반 메뉴 */}
                            {filteredMenuList.map((item, idx) => {
                                const isActive =
                                    item.path === "/"
                                        ? pathname === "/"
                                        : pathname.startsWith(item.path || "-1");
                                return (
                                    <div
                                        key={idx}
                                        onClick={() => {
                                            setIsOpen(false);
                                            setTimeout(() => {
                                                if (item.path) {
                                                    router.push(item.path);
                                                }
                                            }, 10);
                                        }}
                                        className={`flex items-center cursor-pointer rounded-[10px] py-[10px] pl-[16px] gap-[16px] ${isActive ? "bg-[rgba(12,44,167,0.20)]" : ""}`}
                                    >
                                        {item.icon && (
                                            <item.icon fill={isActive ? "#0C2CA7" : "#B7BFCB"} />
                                        )}
                                        <div
                                            className={`font-pretendard text-[16px] font-normal leading-[1.625] tracking-[0.091px] ${isActive ? "text-[#0C2CA7] font-semibold" : "text-[#B7BFCB]"}`}
                                        >
                                            {item.name}
                                        </div>
                                    </div>
                                );
                            })}
                            {/* Setting 메뉴 */}
                            {filteredManagementMenu.map((item, idx) => {
                                const isSettingActive = showSettingSubmenu || item.children?.some(child => pathname.startsWith(child.path || "-1"));
                                return (
                                    <div
                                        key={idx}
                                        onClick={() => {
                                            setSelectedSetting(item);
                                            setShowSettingSubmenu(true);
                                        }}
                                        className={`flex items-center cursor-pointer rounded-[10px] py-[10px] pl-[16px] gap-[16px] ${isSettingActive ? "bg-[rgba(12,44,167,0.20)]" : ""}`}
                                    >
                                        {item.icon && (
                                            <item.icon fill={isSettingActive ? "#0C2CA7" : "#B7BFCB"} />
                                        )}
                                        <div
                                            className={`font-pretendard text-[16px] font-normal leading-[1.625] tracking-[0.091px] ${isSettingActive ? "text-[#0C2CA7] font-semibold" : "text-[#B7BFCB]"}`}
                                        >
                                            {item.name}
                                        </div>
                                    </div>
                                );
                            })}
                            {thirdPartyMenuList.map((item, idx) => {
                                return (
                                    <div
                                        key={idx}
                                        onClick={() => {
                                            setIsOpen(false);
                                            setTimeout(() => {
                                                if (item.path) {
                                                    router.push(item.path);
                                                }
                                                else if (item.url) {
                                                    window.open(item.url, item.action);
                                                }
                                            }, 10);
                                        }}
                                        className={`flex items-center cursor-pointer rounded-[10px] py-[10px] pl-[16px] gap-[16px]`}
                                    >
                                        {item.icon && (
                                            <item.icon />
                                        )}
                                        {item.imageUrl && (
                                            <Image src={item.imageUrl} alt={item.name} width={24} height={24} />
                                        )}
                                        <div
                                            className={`font-pretendard text-[16px] font-normal leading-[1.625] tracking-[0.091px] text-[#B7BFCB]`}
                                        >
                                            {item.name}
                                        </div>
                                    </div>
                                );
                            })}
                        </>
                    )}
                </div>
                <div className={
                    cn(
                        "flex items-center gap-[12px]",
                        "border border-[rgba(194, 196, 200, 0.52)] rounded-[10px]",
                        "p-[8px] pr-[18px]",
                        "cursor-pointer",
                    )}
                    onClick={() => {
                        setIsOpen(false);
                        router.push("/my-profile");
                    }}
                >
                    <span>
                        <Image
                            src="/avatar.svg"
                            alt="avatar"
                            width={32}
                            height={32}
                            className="w-[32px] h-[32px] rounded-[100px]"
                            draggable={false}
                        />
                    </span>
                    <div className="flex-1">
                        <span className="headline1-bold mr-[10px]">{user?.name}</span>
                        <span className="caption1-medium text-[#B7BFCB]">{user?.role}</span>
                    </div>
                    <span>
                        <ArrowRightIcon />
                    </span>
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import Image from "next/image"
import { MenuType, thirdPartyMenuList } from "@/common/const/menu"
import { usePathname, useRouter } from "next/navigation"
import { ChevronDown, Divide } from "lucide-react"
import { useState } from "react"

interface HeaderMenuProps {
  filteredManagementMenu: MenuType[];
  filteredMenuList: MenuType[];
  isLoading: boolean;
}

export const HeaderMenu = ({ filteredManagementMenu, filteredMenuList, isLoading }: HeaderMenuProps) => {
  const pathname = usePathname();
  const navigate = useRouter();
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  const handleMenuClick = (e: React.MouseEvent<HTMLElement>, item: MenuType) => {
    e.preventDefault();
    setOpenDropdown(null);
    document.getElementById("header-menu-popover-trigger")?.click();
    setTimeout(() => {
      if (item.path) {
        navigate.push(item.path);
      } else if (item.url ) {
        window.open(item.url, item.action);
      }
    }, 100);
  }

  const handleDropdownClick = (e: React.MouseEvent<HTMLElement>, idx: number) => {
    e.stopPropagation();
    setOpenDropdown(openDropdown === idx ? null : idx);
  }

  return (
    <Popover>
      <PopoverTrigger className="cursor-pointer p-1 rounded-[10px]" id="header-menu-popover-trigger">
        <Image src="/thumbnail.svg" alt="menu" width={24} height={24} />
      </PopoverTrigger>
      <PopoverContent align="end" className="mr-[-14px] w-[260px]">
        <ul className="space-y-[8px]">
          {
            !isLoading && filteredMenuList.map((item, idx) => {
              const isActive = item.path === "/" ? pathname === "/" : pathname.startsWith(item.path || "-1");
              return (
                <li key={idx}
                  className={`${isActive ? "bg-[rgba(12,44,167,0.20)] text-hy-blue body1-reading-bold" : "hover:bg-[#F7F7F8] text-[#B7BFCB] body1-reading-medium"} cursor-pointer rounded-[10px] py-[11px]`}
                  onClick={(e) => handleMenuClick(e, item)}
                >
                  <div className="flex items-center gap-[8px]">
                    <div className="w-[48px] flex items-center justify-center">
                      {item.icon && <item.icon fill={isActive ? "#0C2CA7" : undefined} />}
                    </div>
                    <span>{item.name}</span>
                  </div>
                </li>
              )
            })
          }
          {
            !isLoading && filteredManagementMenu.map((item, idx) => {
              const isActive = item.path === "/" ? pathname === "/" : pathname.startsWith(item.path || "-1");
              return (
                <li key={idx} className="relative">
                  <div
                    className={`${isActive ? "bg-[rgba(12,44,167,0.20)] text-hy-blue" : "hover:bg-[#F7F7F8] text-semantic-label-alternative"} cursor-pointer rounded-[10px] flex items-center justify-between w-full py-[11px] pr-2`}
                    onClick={(e) => handleDropdownClick(e, idx)}
                  >
                    <div className="flex items-center gap-[8px]">
                      <div className="w-[48px] flex items-center justify-center">
                        {item.icon && <item.icon fill={isActive ? "#0C2CA7" : undefined} />}
                      </div>
                      <span className={`${isActive ? "text-hy-blue body1-reading-bold" : "text-[#B7BFCB] body1-reading-medium"}`}>{item.name}</span>
                    </div>
                    <ChevronDown className={`h-[20px] w-[20px] transition-transform ${openDropdown === idx ? 'rotate-180' : ''}`} />
                  </div>
                  {openDropdown === idx && item.children && (
                    <div className="space-y-1 mt-[8px]">
                      {item.children.map((child, childIdx) => (
                        <div
                          key={childIdx}
                          className="px-[20px] py-[11px] hover:bg-semantic-background-secondary hover:text-hy-blue cursor-pointer rounded-[10px] label1-reading-medium text-semantic-label-alternative"
                          onClick={(e) => handleMenuClick(e, child)}
                        >
                          <span className="label1-reading-medium ">{child.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              )
            })
          }
          <Divide className="w-full h-[1px] bg-[#E5E7EB]" />
          {
            thirdPartyMenuList.map((item, idx) => {
              return (
                <li key={idx}
                  className={`hover:bg-[#F7F7F8] text-[#B7BFCB] body1-reading-medium cursor-pointer rounded-[10px] py-[11px]`}
                  onClick={(e) => handleMenuClick(e, item)}
                >
                  <div className="flex items-center gap-[8px]">
                    <div className="w-[48px] flex items-center justify-center">
                      {item.icon && <item.icon />}
                      {item.imageUrl && <Image src={item.imageUrl} alt={item.name} width={24} height={24} />}
                    </div>
                    <span>{item.name}</span>
                  </div>
                </li>
              )
            })
          }
        </ul>
      </PopoverContent>
    </Popover>
  )
}
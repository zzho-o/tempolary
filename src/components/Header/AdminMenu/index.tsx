import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import { managementMenuList } from "@/common/const/menu";
import { usePathname, useRouter } from "next/navigation";

type AdminMenuProps = {
  adminOpen: boolean;
  setAdminOpen: (open: boolean) => void;
};

const AdminMenu = ({ adminOpen, setAdminOpen }: AdminMenuProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const handleSelect = (path?: string ) => {
    if (path) {
      router.push(path);
    }
    setAdminOpen(false);
  };
  return (
    <>
      <DropdownMenu open={adminOpen} onOpenChange={setAdminOpen}>
        <DropdownMenuTrigger asChild>
          <div className={"lg:hidden w-[28px] h-[28px]"}>
            {adminOpen ? (
              <Image
                src="/arrow_up.svg"
                alt="arrow_up"
                width={28}
                height={28}
                className="w-[28px] h-[28px] cursor-pointer"
                draggable={false}
              />
            ) : (
              <Image
                src="/arrow_down.svg"
                alt="arrow_down"
                width={28}
                height={28}
                className="w-[28px] h-[28px] cursor-pointer"
                draggable={false}
              />
            )}
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-screen left-0 mt-[10px] h-screen border-none shadow-none rounded-none p-0">
          {managementMenuList.length > 0 && managementMenuList[0].children?.map((item, idx) => (
            <div
              key={idx}
              onClick={() => handleSelect(item.path)}
              className={`px-[32px] pt-[28px] text-[16px] leading-[162.5%] tracking-[0.091px] font-pretendard
                    ${pathname === item.path ? "text-[#0C2CA7] font-semibold" : "text-[#171719] font-normal"}
                    cursor-pointer
                `}
            >
              {item.name}
            </div>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export default AdminMenu;

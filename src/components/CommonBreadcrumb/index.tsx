import React from 'react';
import Link from 'next/link';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

interface BreadcrumbItemType {
  label: string;
  href?: string;
  isCurrentPage?: boolean;
}

interface CommonBreadcrumbProps {
  items: BreadcrumbItemType[];
  className?: string;
}

const CommonBreadcrumb = ({ items, className = '' }: CommonBreadcrumbProps) => {
  return (
    <div className={`flex items-center gap-[12px] ${className}`}>
      <Breadcrumb>
        <BreadcrumbList>
          {items.map((item, index) => (
            <React.Fragment key={index}>
              <BreadcrumbItem>
                {item.isCurrentPage ? (
                  <BreadcrumbPage className="text-[#0F0F10] font-pretendard text-[28px] font-medium leading-[135.8%] tracking-[-0.661px]">
                    {item.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link 
                      href={item.href || '#'}
                      className="text-[#989BA2] font-pretendard text-[28px] font-medium leading-[135.8%] tracking-[-0.661px] hover:text-[#0626A9] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {index < items.length - 1 && (
                <BreadcrumbSeparator>
                  <svg
                    width="4"
                    height="12"
                    viewBox="0 0 4 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M1 1L3 6L1 11" stroke="#989BA2" strokeWidth="1" />
                  </svg>
                </BreadcrumbSeparator>
              )}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
};

export default CommonBreadcrumb; 
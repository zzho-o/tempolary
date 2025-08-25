
import { TableDataType, TableHeaderType } from "../table.type";
import { cn } from "@/lib/utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FilterButton } from "../components/filterButton";
import { SortButton } from "../components";

interface CardTableProps {
  headers: TableHeaderType[];
  data: TableDataType[];
  cardComponent?: (row: TableDataType) => React.ReactNode;
  onRowClick?: (row: TableDataType) => void;
}

export const CardTable = ({ headers, data, cardComponent, onRowClick }: CardTableProps) => {

  return (
    <>
      <div className={`${cardComponent ? "hidden" : "block"} lg:block`}>
        <Table className="bg-transparent mb-[16px] w-full border-separate border-spacing-0 border-spacing-y-[4px]">
          <TableHeader>
            <TableRow className="h-[48px] bg-semantic-fill-alternative hover:bg-semantic-fill-alternative">
              {headers.map((header, index) => (
                <TableHead
                  key={header.key}
                  className={cn(
                    "body1-reading-medium text-semantic-label-neutral bg-semantic-fill-alternative",
                    "border-none ",
                    index === 0 ? "rounded-s-[8px]" : "",
                    index === headers.length - 1 ? "rounded-e-[8px]" : "",
                    // "relative"
                  )}
                  style={{
                    width: header.width
                  }}
                >
                  <div className="flex items-center justify-start px-[20px] gap-1">
                    <span>{header.label}</span>
                    {header.filterable && (
                      <FilterButton options={header.filterOptions} onFilter={header.onFilter} />
                    )}
                    {header.sortable && (
                      <SortButton onSort={header.onSort} />
                    )}
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row, index) => (
              <TableRow key={index} className="bg-white hover:bg-gray-50 cursor-pointer" onClick={() => onRowClick?.(row)}>
                {headers.map((header, index_td) => (
                  <TableCell key={header.key}
                    className={cn(
                      "h-[54px] label1-reading-medium text-semantic-label-neutral bg-transparent px-[20px]",
                      "border-y border-line-non-opaque-primary",
                      index_td === 0 ? "rounded-s-[8px] border-l-[1px]" : "",
                      index_td === headers.length - 1 ? "rounded-e-[8px] border-r-[1px]" : "",
                    )}
                    style={{ width: header.width }}>
                    {row[header.key]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {
        cardComponent && <div className="grid grid-cols-1 gap-4 lg:hidden">
          {data.map((row, index) => (
            <div key={index} onClick={() => onRowClick?.(row)} className="cursor-pointer">
              {cardComponent(row)}
            </div>
          ))}
        </div>
      }
    </>
  );
};
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "../../ui/table";
import { TableDataType, TableHeaderType } from "../table.type";
import { SortButton } from "../components";

interface LxpTableProps {
  headers: TableHeaderType[];
  data: TableDataType[];
  onRowClick?: (row: TableDataType) => void;
}

const LxpTable = ({ headers, data, onRowClick }: LxpTableProps) => {
  return (
    <Table className="bg-transparent border-[1px] border-[rgba(219,220,223,0.52)] mb-[16px]">
      <TableHeader>
        <TableRow className="border-b border-[rgba(219,220,223,0.52)] h-[60px]">
          {headers.map((header) => (
            <TableHead key={header.key} className="text-[#171719] font-pretendard text-[14px] font-medium text-center" style={{ width: header.width }}>
              <div className="flex items-center justify-center">
                <span>{header.label}</span>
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
          <TableRow key={index} className="border-b border-[rgba(219,220,223,0.52)] hover:bg-gray-50 cursor-pointer" onClick={() => onRowClick?.(row)}>
            {headers.map((header) => (
              <TableCell key={header.key} className="h-[60px] text-[#171719] font-pretendard text-[14px] font-normal leading-[1.571] tracking-[0.0145em] text-center" style={{ width: header.width }}>
                {row[header.key]}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default LxpTable;
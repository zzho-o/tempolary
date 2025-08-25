export type TableHeaderType = {
  label: string;
  key: string;
  sortable?: boolean;
  onSort?: (direction: "ASC" | "DESC") => void;
  filterable?: boolean;
  filterOptions?: {
    label: string;
    value: string;
  }[];
  onFilter?: (key: string) => void;
  width?: string | number;
};

export type TableDataType = {
  [key: string]: string | number | boolean | React.ReactNode;
}
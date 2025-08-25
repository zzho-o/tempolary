import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  disabled?: boolean;
}

const getStrokeOpacity = (disabled: boolean) => {
  return disabled ? 0.2 : 0.68;
};

export const DoubleLeftArrowIcon = ({
  disabled = false,
  width = 13,
  height = 14,
  ...props
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 13 14"
      fill="none"
      stroke="#46474C"
      {...props}
    >
      <path
        d="M7 1L1 7L7 13M12 1L6 7L12 13"
        strokeOpacity={getStrokeOpacity(disabled)}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const LeftArrowIcon = ({
  disabled = false,
  width = 8,
  height = 14,
  ...props
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 8 14"
      fill="none"
      stroke="#46474C"
      {...props}
    >
      <path
        d="M7 1L1 7L7 13"
        strokeOpacity={getStrokeOpacity(disabled)}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const RightArrowIcon = ({
  disabled = false,
  width = 8,
  height = 14,
  stroke = "#46474C",
  ...props
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 8 14"
      fill="none"
      stroke={stroke}
      {...props}
    >
      <path
        d="M1 1L7 7L1 13"
        strokeOpacity={getStrokeOpacity(disabled)}
        strokeWidth={1.3}
        strokeLinecap="round"
      />
    </svg>
  );
};

export const DoubleRightArrowIcon = ({
  disabled = false,
  width = 13,
  height = 14,
  ...props
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 13 14"
      fill="none"
      stroke="#46474C"
      {...props}
    >
      <path
        d="M1 1L7 7L1 13M6 1L12 7L6 13"
        strokeOpacity={getStrokeOpacity(disabled)}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const SortIcon = ({
  width = 20,
  height = 20,
  fill = "#46474C",
  ...props
}: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M14.1215 3.54134L17.3222 7.101C17.4407 7.23463 17.5 7.38669 17.5 7.55719C17.5 7.74151 17.4471 7.88896 17.3412 7.99955C17.2396 8.11475 17.1063 8.17235 16.9412 8.17235C16.7845 8.17235 16.6533 8.11245 16.5474 7.99264L15.2202 6.50657L14.2041 5.22095L14.2612 6.81761L14.2612 16.052C14.2612 16.2317 14.2083 16.3791 14.1025 16.4943C13.9966 16.6095 13.8611 16.6671 13.696 16.6671C13.5309 16.6671 13.3933 16.6095 13.2832 16.4943C13.1774 16.3791 13.1245 16.2317 13.1245 16.052L13.1245 6.81761L13.188 5.22095L12.1655 6.50657L10.8446 7.99264C10.7345 8.11245 10.6033 8.17235 10.4509 8.17235C10.2858 8.17235 10.1503 8.11475 10.0445 7.99955C9.93861 7.88896 9.88569 7.7415 9.88569 7.55719C9.88569 7.38669 9.94708 7.23463 10.0699 7.101L13.2705 3.54134C13.3891 3.4031 13.5288 3.33398 13.6897 3.33398C13.8548 3.33398 13.9987 3.4031 14.1215 3.54134ZM5.87849 16.4667L2.67782 12.907C2.55927 12.7734 2.5 12.619 2.5 12.4439C2.5 12.2642 2.55292 12.1168 2.65876 12.0016C2.76037 11.891 2.89373 11.8357 3.05885 11.8357C3.21549 11.8357 3.34886 11.8933 3.45893 12.0085L4.77985 13.5015L5.80229 14.7871L5.73878 13.1904L5.73878 3.95606C5.73878 3.77635 5.7917 3.62659 5.89754 3.50678C6.00339 3.39158 6.14098 3.33398 6.31033 3.33398C6.47544 3.33398 6.61092 3.39158 6.71677 3.50678C6.82261 3.62659 6.87553 3.77635 6.87553 3.95606L6.87553 13.1904L6.81202 14.7871L7.83446 13.5015L9.16173 12.0085C9.26757 11.8933 9.39881 11.8357 9.55546 11.8357C9.72058 11.8357 9.85394 11.891 9.95555 12.0016C10.0614 12.1168 10.1143 12.2642 10.1143 12.4439C10.1143 12.619 10.055 12.7734 9.93649 12.907L6.73582 16.4667C6.61727 16.6003 6.47544 16.6671 6.31033 16.6671C6.14522 16.6717 6.00127 16.6049 5.87849 16.4667Z"
        fill={fill}
        fillOpacity={0.84}
      />
    </svg>
  );
};

export const ListIcon = ({
  width = 20,
  height = 20,
  ...props
}: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M2.5 4.90844C2.5 4.49841 2.83106 4.16602 3.23944 4.16602H16.7606C17.1689 4.16602 17.5 4.49841 17.5 4.90844C17.5 5.31847 17.1689 5.65086 16.7606 5.65086H3.23944C2.83106 5.65086 2.5 5.31847 2.5 4.90844Z"
        fill="#46474C"
        fillOpacity={0.84}
      />
      <path
        d="M2.5 15.0903C2.5 14.6802 2.83106 14.3478 3.23944 14.3478H11.6901C12.0985 14.3478 12.4296 14.6802 12.4296 15.0903C12.4296 15.5003 12.0985 15.8327 11.6901 15.8327H3.23944C2.83106 15.8327 2.5 15.5003 2.5 15.0903Z"
        fill="#46474C"
        fillOpacity={0.84}
      />
      <path
        d="M3.23944 9.25692C2.83106 9.25692 2.5 9.58932 2.5 9.99935C2.5 10.4094 2.83106 10.7418 3.23944 10.7418H16.7606C17.1689 10.7418 17.5 10.4094 17.5 9.99935C17.5 9.58932 17.1689 9.25692 16.7606 9.25692H3.23944Z"
        fill="#46474C"
        fillOpacity={0.84}
      />
    </svg>
  );
};

import { CheckCircleIcon } from "@/common/icons";

interface SnackbarProps {
  title: string;
  description?: string;
}

export default function Snackbar({ title, description }: SnackbarProps) {
  return (
    <article className="py-[6px] pl-3 pr-2 rounded-[8px] bg-semantic-label-neutral text-white flex items-center justify-between">
      <div>
        <p className="label1-reading-bold">{title}</p>
        <p className="caption1-regular text-semantic-line-opaque-secondary">{description}</p>
      </div>
      <CheckCircleIcon />
    </article>
  );
}

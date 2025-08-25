const Margin = ({ W = 0, H = 0 }: { W?: number; H?: number }) => {
  return <div className={`w-[${W}px] h-[${H}px]`} />;
};

export default Margin;

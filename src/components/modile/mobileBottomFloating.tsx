
const MobileBottomFloating = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 justify-center items-center lg:hidden shadow-[0px_-4px_6px_0px_rgba(0,0,0,0.10)] bg-white px-[20px] py-[11px] border-t rounded-t-[8px]">
        {children}
    </div>
  );
};

export default MobileBottomFloating;
type Props = {
  children: React.ReactNode;
};

const PageLayout = ({ children }: Props) => {
  return <div className="py-7 px-5 md:px-[60px] lg:py-[72px] lg:px-[320px] min-w-[320px] max-w-[1280px] mx-auto min-h-[calc(100vh-144px)]">{children}</div>;
};

export default PageLayout;

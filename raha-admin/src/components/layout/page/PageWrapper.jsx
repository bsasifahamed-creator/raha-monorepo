import { cn } from "@/utils/class-utils";

const PageWrapper = ({ children, className }) => {
  return <div className={cn("flex flex-col min-h-full", className)}>{children}</div>;
};

export default PageWrapper;

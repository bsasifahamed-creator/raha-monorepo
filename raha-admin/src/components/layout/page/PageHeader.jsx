import { cn } from "@/utils/class-utils";

const PageHeader = ({
  title,
  children,
  titleClassName,
  className,
  CustomPrimarySection,
}) => {
  return (
    <section className={cn("flex px-6 py-4 justify-between items-center border-b border-card_border", className)}>
      {CustomPrimarySection ? 
        CustomPrimarySection
       : (
        <h1
          className={cn(
            "text-primary_text text-base font-medium ",
            titleClassName
          )}
        >
          {title}
        </h1>
      )}
      <div className="flex gap-2 items-center">{children}</div>
    </section>
  );
};

export default PageHeader;

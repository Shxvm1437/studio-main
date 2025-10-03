import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type PromptCardProps = {
  icon: React.ReactNode;
  text: string;
  onClick?: () => void;
  className?: string;
};

const PromptCard: React.FC<PromptCardProps> = ({
  icon,
  text,
  onClick,
  className,
}) => {
  const isClickable = !!onClick;
  const Component = isClickable ? "button" : "div";

  return (
    <Component
      onClick={onClick}
      className={cn(
        "h-full w-full text-left",
        isClickable && "cursor-pointer"
      )}
    >
      <Card
        className={cn(
          "h-full rounded-2xl shadow-md transition-all group-hover:shadow-lg group-hover:scale-105",
          isClickable && "hover:shadow-lg hover:scale-105",
          className
        )}
      >
        <CardContent className="flex flex-col items-start gap-4 p-6">
          {icon}
          <p className="font-semibold text-foreground">{text}</p>
        </CardContent>
      </Card>
    </Component>
  );
};

export default PromptCard;

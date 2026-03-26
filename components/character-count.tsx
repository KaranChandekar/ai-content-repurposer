import { cn } from "@/lib/utils";

interface CharacterCountProps {
  current: number;
  max: number;
}

export function CharacterCount({ current, max }: CharacterCountProps) {
  const percentage = (current / max) * 100;
  const isOver = current > max;

  return (
    <span
      className={cn(
        "text-xs tabular-nums",
        isOver ? "text-destructive font-medium" : percentage > 90 ? "text-yellow-600" : "text-muted-foreground",
      )}
    >
      {current}/{max}
    </span>
  );
}

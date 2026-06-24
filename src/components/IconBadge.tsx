import {
  BarChart3,
  Bot,
  Boxes,
  Code2,
  Megaphone,
  MessageCircle,
  ShoppingCart,
  Sparkles,
  Workflow,
} from "lucide-react";

const icons = {
  bot: Bot,
  boxes: Boxes,
  cart: ShoppingCart,
  chart: BarChart3,
  code: Code2,
  megaphone: Megaphone,
  message: MessageCircle,
  spark: Sparkles,
  workflow: Workflow,
};

type IconBadgeProps = {
  name: string;
};

export function IconBadge({ name }: IconBadgeProps) {
  const Icon = icons[name as keyof typeof icons] ?? Sparkles;

  return (
    <span className="inline-flex size-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-teal-200 shadow-[0_0_30px_rgba(20,184,166,0.16)]">
      <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
    </span>
  );
}

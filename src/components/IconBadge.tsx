import { BarChart3, Bot, Boxes, Code2, Megaphone, MessageCircle, ShoppingCart, Sparkles, Workflow } from "lucide-react";
const icons={bot:Bot,boxes:Boxes,cart:ShoppingCart,chart:BarChart3,code:Code2,megaphone:Megaphone,message:MessageCircle,spark:Sparkles,workflow:Workflow};
export function IconBadge({name}:{name:string}) {
 const Icon=icons[name as keyof typeof icons]??Sparkles;
 return <span className="inline-flex size-12 items-center justify-center rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 text-blue-700 shadow-sm"><Icon size={22} strokeWidth={1.8} aria-hidden="true"/></span>;
}

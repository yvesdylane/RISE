import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  Award,
  BadgeCheck,
  Brain,
  Briefcase,
  CircleHelp,
  CirclePlus,
  Clapperboard,
  Coins,
  Compass,
  Eye,
  Flag,
  Globe,
  Handshake,
  Heart,
  House,
  LayoutList,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  MessagesSquare,
  MonitorPlay,
  Moon,
  Newspaper,
  Palette,
  PiggyBank,
  Play,
  QrCode,
  Radar,
  Rocket,
  Send,
  Share,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Sun,
  TrendingUp,
  User,
  Users,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  favorite: Heart,
  favorite_border: Heart,
  chat_bubble_outline: MessageSquare,
  chat: MessageCircle,
  sms: MessageSquare,
  forum: MessagesSquare,
  ios_share: Share,
  home: House,
  explore: Compass,
  add_circle: CirclePlus,
  person: User,
  mail: Mail,
  place: MapPin,
  send: Send,
  auto_awesome: Sparkles,
  smartphone: Smartphone,
  play_arrow: Play,
  qr_code: QrCode,
  radar: Radar,
  arrow_downward: ArrowDown,
  light_mode: Sun,
  dark_mode: Moon,
  business_center: Briefcase,
  storefront: Store,
  store: Store,
  savings: PiggyBank,
  groups: Users,
  diversity_3: Users,
  handshake: Handshake,
  rocket_launch: Rocket,
  feed: Newspaper,
  shield_person: ShieldCheck,
  web: Globe,
  smart_display: MonitorPlay,
  psychology: Brain,
  toll: Coins,
  verified: BadgeCheck,
  local_mall: ShoppingBag,
  palette: Palette,
  trending_up: TrendingUp,
  badge: BadgeCheck,
  dynamic_feed: LayoutList,
  workspace_premium: Award,
  video_spark: Clapperboard,
  flag: Flag,
  visibility: Eye,
};

interface IconProps {
  name: string;
  size?: number;
  filled?: boolean;
  className?: string;
}

export function Icon({ name, size = 24, filled = false, className = "" }: IconProps) {
  const IconComponent = iconMap[name] ?? CircleHelp;
  return (
    <IconComponent
      aria-hidden="true"
      size={size}
      className={className}
      {...(filled ? { fill: "currentColor" } : {})}
    />
  );
}
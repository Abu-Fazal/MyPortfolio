import React from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  ExternalLink,
  FileText,
  FolderOpen,
  Github,
  Heart,
  ImageOff,
  Loader2,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  Search,
  Settings,
  Shield,
  Sparkles,
  Star,
  Sun,
  User,
  X
} from "lucide-react";

const ICON_REGISTRY = Object.freeze({
  alert: AlertCircle,
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  bookmark: Bookmark,
  check: Check,
  chevronDown: ChevronDown,
  externalLink: ExternalLink,
  fileText: FileText,
  folderOpen: FolderOpen,
  github: Github,
  heart: Heart,
  imageOff: ImageOff,
  loader: Loader2,
  logout: LogOut,
  mail: Mail,
  menu: Menu,
  message: MessageSquare,
  moon: Moon,
  search: Search,
  settings: Settings,
  shield: Shield,
  sparkles: Sparkles,
  star: Star,
  sun: Sun,
  user: User,
  close: X
});

/**
 * Sushi Icon Atom wrapping Lucide monochrome icons with standardized sizing.
 */
export function SushiIcon({ name, size = 16, className = "", decorative = true, ...props }) {
  const IconComponent = ICON_REGISTRY[name] || AlertCircle;
  return (
    <IconComponent
      size={size}
      aria-hidden={decorative ? "true" : undefined}
      className={`shrink-0 ${className}`.trim()}
      {...props}
    />
  );
}

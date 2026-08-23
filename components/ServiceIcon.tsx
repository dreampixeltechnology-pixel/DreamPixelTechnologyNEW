'use client';

import React from 'react';
import {
  FileBadge,
  CreditCard,
  ShieldCheck,
  HeartPulse,
  ShoppingBag,
  Vote,
  Users,
  FileCheck,
  Award,
  GraduationCap,
  Coins,
  MapPinned,
  Activity,
  Globe,
  TrendingUp,
  Share2,
  Video,
  Sparkles,
  MapPin,
  MessageSquare,
  Image as ImageIcon,
  Smartphone,
  FileText,
  Layers,
  Keyboard,
  Building2,
  Utensils,
  Landmark,
  CodeXml,
  Printer,
  Briefcase,
  LayoutGrid,
  LucideProps
} from 'lucide-react';

interface ServiceIconProps extends LucideProps {
  name: string;
}

export default function ServiceIcon({ name, ...props }: ServiceIconProps) {
  switch (name) {
    case 'FileBadge': return <FileBadge {...props} />;
    case 'CreditCard': return <CreditCard {...props} />;
    case 'ShieldCheck': return <ShieldCheck {...props} />;
    case 'HeartPulse': return <HeartPulse {...props} />;
    case 'ShoppingBag': return <ShoppingBag {...props} />;
    case 'Vote': return <Vote {...props} />;
    case 'Users': return <Users {...props} />;
    case 'FileCheck': return <FileCheck {...props} />;
    case 'Award': return <Award {...props} />;
    case 'GraduationCap': return <GraduationCap {...props} />;
    case 'Coins': return <Coins {...props} />;
    case 'MapPinned': return <MapPinned {...props} />;
    case 'Activity': return <Activity {...props} />;
    case 'Globe': return <Globe {...props} />;
    case 'TrendingUp': return <TrendingUp {...props} />;
    case 'Share2': return <Share2 {...props} />;
    case 'Video': return <Video {...props} />;
    case 'Sparkles': return <Sparkles {...props} />;
    case 'MapPin': return <MapPin {...props} />;
    case 'MessageSquare': return <MessageSquare {...props} />;
    case 'Image': return <ImageIcon {...props} />;
    case 'Smartphone': return <Smartphone {...props} />;
    case 'FileText': return <FileText {...props} />;
    case 'Layers': return <Layers {...props} />;
    case 'Keyboard': return <Keyboard {...props} />;
    case 'Building2': return <Building2 {...props} />;
    case 'Utensils': return <Utensils {...props} />;
    case 'Landmark': return <Landmark {...props} />;
    case 'CodeXml': return <CodeXml {...props} />;
    case 'Printer': return <Printer {...props} />;
    case 'Briefcase': return <Briefcase {...props} />;
    case 'LayoutGrid': return <LayoutGrid {...props} />;
    default: return <FileText {...props} />;
  }
}

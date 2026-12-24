import {
  BriefcaseBusiness,
  GraduationCap,
  Languages,
  LayoutList,
  MessageSquareText,
  UserRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { isExtraSectionId, type FixedSectionId, type SectionId } from "@/entities/resume";

const ICONS: Record<FixedSectionId, LucideIcon> = {
  contacts: UserRound,
  summary: MessageSquareText,
  experience: BriefcaseBusiness,
  education: GraduationCap,
  skills: Wrench,
  languages: Languages,
};

export const getSectionIcon = (id: SectionId): LucideIcon =>
  isExtraSectionId(id) ? LayoutList : ICONS[id];

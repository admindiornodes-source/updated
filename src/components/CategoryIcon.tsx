import React from "react";
const COLOR = "#f5a623";
const SIZE = 28;

export function HerbalSupplementsIcon() {
  return (
    <svg width={SIZE} height={SIZE} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C12 2 7 6 7 11C7 13.76 9.24 16 12 16C14.76 16 17 13.76 17 11C17 6 12 2 12 2Z" fill={COLOR} opacity="0.9"/>
      <path d="M12 16V22" stroke={COLOR} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M9 19C9 19 10 17.5 12 17.5C14 17.5 15 19 15 19" stroke={COLOR} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M7 11C5 10 3 11 3 11C3 11 4 14 7 13" fill={COLOR} opacity="0.6"/>
      <path d="M17 11C19 10 21 11 21 11C21 11 20 14 17 13" fill={COLOR} opacity="0.6"/>
    </svg>
  );
}

export function OrganicFoodsIcon() {
  return (
    <svg width={SIZE} height={SIZE} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 10H19L17.5 18H6.5L5 10Z" fill={COLOR} opacity="0.85"/>
      <path d="M3 10H21" stroke={COLOR} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M8 10V7C8 5.34 9.34 4 11 4H13C14.66 4 16 5.34 16 7V10" stroke={COLOR} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <ellipse cx="12" cy="14" rx="3" ry="1.5" fill="white" opacity="0.3"/>
    </svg>
  );
}

export function TeasIcon() {
  return (
    <svg width={SIZE} height={SIZE} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 9H16L15 19H7L6 9Z" fill={COLOR} opacity="0.85"/>
      <path d="M16 11H18C19.1 11 20 11.9 20 13V13C20 14.1 19.1 15 18 15H16" stroke={COLOR} strokeWidth="1.6" strokeLinecap="round" fill="none"/>
      <path d="M5 9H17" stroke={COLOR} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M9 19H13" stroke={COLOR} strokeWidth="2" strokeLinecap="round"/>
      <path d="M9 5.5C9 5.5 9 4 10 4C11 4 11 5 12 5C13 5 13 4 14 4C15 4 15 5.5 15 5.5" stroke={COLOR} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.7"/>
    </svg>
  );
}

export function DetoxIcon() {
  return (
    <svg width={SIZE} height={SIZE} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3C8 3 5 6 5 10C5 12.5 6 14.5 8 16L9 21H15L16 16C18 14.5 19 12.5 19 10C19 6 16 3 12 3Z" fill={COLOR} opacity="0.8"/>
      <path d="M9 21H15" stroke={COLOR} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M10 10C10 10 11 12 12 12C13 12 14 10 14 10" stroke="white" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
      <circle cx="12" cy="8" r="1.5" fill="white" opacity="0.6"/>
    </svg>
  );
}

export function SugarIcon() {
  return (
    <svg width={SIZE} height={SIZE} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="14" r="4" fill={COLOR} opacity="0.9"/>
      <circle cx="15" cy="14" r="4" fill={COLOR} opacity="0.75"/>
      <circle cx="12" cy="9" r="3.5" fill={COLOR} opacity="0.85"/>
      <path d="M12 5.5C12 5.5 12.5 3 12 2C11.5 3 12 5.5 12 5.5Z" fill={COLOR}/>
      <path d="M12 5.5C13.5 4.5 15 4 15 4C14 5 12 5.5 12 5.5Z" fill={COLOR} opacity="0.7"/>
    </svg>
  );
}

export function OilsIcon() {
  return (
    <svg width={SIZE} height={SIZE} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L15 8H9L12 2Z" fill={COLOR} opacity="0.7"/>
      <path d="M9 8H15V18C15 20.21 13.21 22 11 22H13C10.79 22 9 20.21 9 18V8Z" fill={COLOR} opacity="0.85"/>
      <path d="M9 8H15V18C15 20.21 13.21 22 11 22C8.79 22 7 20.21 7 18V8H9Z" fill={COLOR}/>
      <ellipse cx="11" cy="14" rx="2" ry="3" fill="white" opacity="0.25"/>
    </svg>
  );
}

export function PersonalCareIcon() {
  return (
    <svg width={SIZE} height={SIZE} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C9.5 2 8 4 8 6V8H16V6C16 4 14.5 2 12 2Z" fill={COLOR} opacity="0.7"/>
      <rect x="7" y="8" width="10" height="12" rx="2" fill={COLOR} opacity="0.9"/>
      <path d="M10 12H14" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M10 15H13" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
      <circle cx="16" cy="7" r="1.5" fill={COLOR}/>
    </svg>
  );
}

export function CoffeeIcon() {
  return (
    <svg width={SIZE} height={SIZE} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 9H15L14 19H6L5 9Z" fill={COLOR} opacity="0.85"/>
      <path d="M15 11H17C18.1 11 19 11.9 19 13C19 14.1 18.1 15 17 15H15" stroke={COLOR} strokeWidth="1.6" strokeLinecap="round" fill="none"/>
      <path d="M4 9H16" stroke={COLOR} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M8 9V7C8 7 8.5 6 9 6" stroke={COLOR} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.7"/>
      <path d="M11 9V6C11 6 11.5 5 12 5" stroke={COLOR} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.7"/>
    </svg>
  );
}

const ICON_MAP: Record<string, () => React.ReactElement> = {
  herbal: HerbalSupplementsIcon,
  foods:  OrganicFoodsIcon,
  teas:   TeasIcon,
  detox:  DetoxIcon,
  sugar:  SugarIcon,
  oils:   OilsIcon,
  care:   PersonalCareIcon,
  coffee: CoffeeIcon,
};

export default function CategoryIcon({ id }: { id: string }) {
  const Comp = ICON_MAP[id];
  if (!Comp) return null;
  return <Comp />;
}

import React from 'react';
import { Briefcase, Code2, Layers, Settings2, Users } from 'lucide-react';

export function PeopleOpsLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5.5 3.5C7.8 3.5 9.8 5.2 11.4 7.7L14 11.6L16.6 7.7C18.2 5.2 20.2 3.5 22.5 3.5C23.6 3.5 24.5 4.4 24.5 5.5C24.5 7.8 22.8 9.8 20.3 11.4L16.4 14L20.3 16.6C22.8 18.2 24.5 20.2 24.5 22.5C24.5 23.6 23.6 24.5 22.5 24.5C20.2 24.5 18.2 22.8 16.6 20.3L14 16.4L11.4 20.3C9.8 22.8 7.8 24.5 5.5 24.5C4.4 24.5 3.5 23.6 3.5 22.5C3.5 20.2 5.2 18.2 7.7 16.6L11.6 14L7.7 11.4C5.2 9.8 3.5 7.8 3.5 5.5C3.5 4.4 4.4 3.5 5.5 3.5Z"
        fill="#161529"
      />
      <circle cx="14" cy="14" r="3" fill="#FFFFFF" />
    </svg>
  );
}

export function DepartmentIcon({
  type,
}: {
  type: 'engineering' | 'product' | 'sales' | 'operations' | 'hr';
}) {
  if (type === 'engineering') {
    return <Code2 className="h-5 w-5 text-[#6D58F2]" strokeWidth={2.1} />;
  }
  if (type === 'product') {
    return <Layers className="h-5 w-5 text-[#E06B47]" strokeWidth={2.1} />;
  }
  if (type === 'sales') {
    return <Briefcase className="h-5 w-5 text-[#49A6F2]" strokeWidth={2.1} />;
  }
  if (type === 'operations') {
    return <Settings2 className="h-5 w-5 text-[#34B36A]" strokeWidth={2.1} />;
  }
  return <Users className="h-5 w-5 text-[#6D58F2]" strokeWidth={2.1} />;
}

export function FlameBadgeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M10.4 2.2C10.9 4.8 9.2 6.4 8.2 7.6C7.3 8.7 6.8 9.9 6.8 11.2C6.8 11.7 6.9 12.1 7.1 12.5C6.2 11.9 5.7 10.9 5.7 9.8C5.7 9.4 5.8 9 5.9 8.6C4.4 9.8 3.5 11.5 3.5 13.4C3.5 16.5 6.4 18.5 10 18.5C13.6 18.5 16.5 16.1 16.5 12.6C16.5 8.8 13.8 5.2 10.4 2.2Z"
        fill="#6D58F2"
      />
      <path
        d="M10.3 12.1C9.5 13.1 8.8 14 8.8 15.1C8.8 16.4 9.6 17.3 10.6 17.3C11.8 17.3 12.7 16.4 12.7 15.1C12.7 13.8 11.6 12.8 10.3 12.1Z"
        fill="#DCD5FE"
      />
    </svg>
  );
}

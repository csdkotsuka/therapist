'use client';

import React from 'react';
import Link from 'next/link';
import { Users, Award } from 'lucide-react';

interface GuideRoleTabsProps {
  activeRole: 'customer' | 'therapist';
}

export const GuideRoleTabs: React.FC<GuideRoleTabsProps> = ({ activeRole }) => {
  return (
    <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
      <Link
        href="/guide/customer"
        className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
          activeRole === 'customer'
            ? 'bg-white text-blue-700 shadow-xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        <Users className="w-4 h-4 shrink-0" />
        <span>お客様向けご利用ガイド</span>
      </Link>
      <Link
        href="/guide/therapist"
        className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
          activeRole === 'therapist'
            ? 'bg-white text-emerald-700 shadow-xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        <Award className="w-4 h-4 shrink-0" />
        <span>施術者（セラピスト）向けガイド</span>
      </Link>
    </div>
  );
};

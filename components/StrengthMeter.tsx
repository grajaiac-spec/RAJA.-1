import React from 'react';
import { PasswordAnalysis, StrengthLevel } from '../types';
import { Shield, ShieldAlert, ShieldCheck, ShieldX } from 'lucide-react';

interface StrengthMeterProps {
  analysis: PasswordAnalysis;
}

export const StrengthMeter: React.FC<StrengthMeterProps> = ({ analysis }) => {
  const getColor = () => {
    switch (analysis.level) {
      case StrengthLevel.WEAK: return 'bg-red-500 text-red-400';
      case StrengthLevel.MEDIUM: return 'bg-yellow-500 text-yellow-400';
      case StrengthLevel.STRONG: return 'bg-emerald-500 text-emerald-400';
      case StrengthLevel.VERY_STRONG: return 'bg-cyan-500 text-cyan-400';
      default: return 'bg-slate-700 text-slate-400';
    }
  };

  const getIcon = () => {
    switch (analysis.level) {
      case StrengthLevel.WEAK: return <ShieldX className="w-12 h-12 text-red-500" />;
      case StrengthLevel.MEDIUM: return <ShieldAlert className="w-12 h-12 text-yellow-500" />;
      case StrengthLevel.STRONG: return <ShieldCheck className="w-12 h-12 text-emerald-500" />;
      case StrengthLevel.VERY_STRONG: return <Shield className="w-12 h-12 text-cyan-500" />;
      default: return <Shield className="w-12 h-12 text-slate-500" />;
    }
  };

  const segments = [1, 2, 3, 4, 5];

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-slate-400 text-sm uppercase tracking-wider font-semibold">Security Score</h3>
          <p className={`text-2xl font-bold mt-1 ${getColor().split(' ')[1]}`}>{analysis.level}</p>
        </div>
        <div className="p-3 bg-slate-900 rounded-full border border-slate-700">
            {getIcon()}
        </div>
      </div>

      <div className="flex gap-2 h-3 mb-6">
        {segments.map((s) => (
          <div
            key={s}
            className={`flex-1 rounded-full transition-all duration-500 ${
              s <= analysis.score ? getColor().split(' ')[0] : 'bg-slate-700'
            }`}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <RequirementItem met={analysis.hasLength} label="12+ Characters" />
        <RequirementItem met={analysis.hasUpper} label="Uppercase" />
        <RequirementItem met={analysis.hasLower} label="Lowercase" />
        <RequirementItem met={analysis.hasNumber} label="Numbers" />
        <RequirementItem met={analysis.hasSymbol} label="Symbols" />
      </div>
    </div>
  );
};

const RequirementItem: React.FC<{ met: boolean; label: string }> = ({ met, label }) => (
  <div className="flex items-center gap-2">
    <div className={`w-2 h-2 rounded-full ${met ? 'bg-emerald-400' : 'bg-slate-600'}`} />
    <span className={met ? 'text-slate-200' : 'text-slate-500'}>{label}</span>
  </div>
);

import React from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';

interface BreachAlertProps {
  isBreached: boolean;
  passwordLength: number;
}

export const BreachAlert: React.FC<BreachAlertProps> = ({ isBreached, passwordLength }) => {
  if (passwordLength === 0) return null;

  if (isBreached) {
    return (
      <div className="mt-6 bg-red-500/10 border border-red-500/50 p-4 rounded-lg flex items-start gap-4 animate-pulse">
        <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="text-red-400 font-bold">Data Breach Warning</h4>
          <p className="text-red-300/80 text-sm mt-1">
            This password appears in known data leaks. Hackers use automated tools to try these passwords first. Do not use this password.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-lg flex items-start gap-4">
      <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5" />
      <div>
        <h4 className="text-emerald-400 font-bold">No Leaks Detected</h4>
        <p className="text-emerald-300/80 text-sm mt-1">
          This exact password was not found in our sample breach database.
        </p>
      </div>
    </div>
  );
};

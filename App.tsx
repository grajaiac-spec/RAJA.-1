import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock, RefreshCw, Hash, Terminal, Code2, Shield } from 'lucide-react';
import { COMMON_PASSWORDS } from './data/commonPasswords';
import { calculateStrength, sha256 } from './utils/security';
import { PasswordAnalysis, StrengthLevel } from './types';
import { StrengthMeter } from './components/StrengthMeter';
import { BreachAlert } from './components/BreachAlert';
import { PythonCode } from './components/PythonCode';

export default function App() {
  const [activeTab, setActiveTab] = useState<'app' | 'code'>('app');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [analysis, setAnalysis] = useState<PasswordAnalysis>({
    score: 0,
    level: StrengthLevel.WEAK,
    hasLower: false,
    hasUpper: false,
    hasNumber: false,
    hasSymbol: false,
    hasLength: false,
    feedback: []
  });
  const [hash, setHash] = useState('');
  const [isBreached, setIsBreached] = useState(false);

  useEffect(() => {
    // Run analysis
    const result = calculateStrength(password);
    setAnalysis(result);

    // Check breach list
    setIsBreached(COMMON_PASSWORDS.has(password));

    // Generate SHA-256 hash
    if (password) {
      sha256(password).then(setHash);
    } else {
      setHash('');
    }
  }, [password]);

  const generateRandom = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let newPass = "";
    for (let i = 0; i < 16; i++) {
      newPass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(newPass);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12 font-sans selection:bg-cyan-500/30">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                <Lock className="w-6 h-6 text-cyan-400" />
              </div>
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                Sentinel
              </h1>
            </div>
            <p className="text-slate-400">Advanced Password Analyzer & Breach Checker</p>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="flex p-1 bg-slate-900 rounded-lg border border-slate-800">
                <button 
                  onClick={() => setActiveTab('app')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    activeTab === 'app' 
                      ? 'bg-slate-800 text-cyan-400 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Shield size={16} />
                    <span>App Mode</span>
                  </div>
                </button>
                <button 
                  onClick={() => setActiveTab('code')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    activeTab === 'code' 
                      ? 'bg-slate-800 text-cyan-400 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Code2 size={16} />
                    <span>Python Code</span>
                  </div>
                </button>
             </div>
          </div>
        </header>

        {activeTab === 'app' ? (
          <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column: Input & Hashing */}
            <div className="space-y-6">
              
              {/* Password Input Card */}
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-lg">
                <label className="block text-sm font-medium text-slate-400 mb-2">Target Password</label>
                <div className="relative group">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password to analyze..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-4 pr-24 text-lg font-mono placeholder:text-slate-700 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-white"
                    spellCheck="false"
                  />
                  <div className="absolute right-3 top-3.5 flex gap-2">
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="p-1.5 text-slate-500 hover:text-cyan-400 transition-colors"
                      title={showPassword ? "Hide" : "Show"}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                    <button
                      onClick={generateRandom}
                      className="p-1.5 text-slate-500 hover:text-cyan-400 transition-colors"
                      title="Generate Random"
                    >
                      <RefreshCw size={20} />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-3 flex items-center gap-1">
                  <Terminal size={12} /> Input is processed locally. No data leaves your device.
                </p>
              </div>

              {/* Hash Display Card */}
              {password && (
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2 text-slate-400 mb-3">
                    <Hash size={16} />
                    <h3 className="text-sm font-semibold uppercase tracking-wider">SHA-256 Fingerprint</h3>
                  </div>
                  <div className="bg-black/50 p-4 rounded-lg border border-slate-800 overflow-hidden relative group">
                    <code className="text-xs font-mono text-slate-400 break-all leading-relaxed">
                      {hash}
                    </code>
                  </div>
                </div>
              )}

              <BreachAlert isBreached={isBreached} passwordLength={password.length} />
            </div>

            {/* Right Column: Analysis */}
            <div className="space-y-6">
              <StrengthMeter analysis={analysis} />

              {/* Tips Card */}
              {analysis.feedback.length > 0 && (
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                  <h3 className="text-slate-200 font-semibold mb-4">Improvement Recommendations</h3>
                  <ul className="space-y-3">
                    {analysis.feedback.map((tip, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm text-slate-400">
                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {analysis.feedback.length === 0 && password.length > 0 && (
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col items-center justify-center text-center h-48">
                  <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4">
                    <Lock className="w-8 h-8 text-emerald-500" />
                  </div>
                  <h3 className="text-emerald-400 font-bold">Excellent Password</h3>
                  <p className="text-slate-500 text-sm mt-2">This password meets all entropy requirements.</p>
                </div>
              )}
            </div>
          </main>
        ) : (
          <PythonCode />
        )}
      </div>
    </div>
  );
}

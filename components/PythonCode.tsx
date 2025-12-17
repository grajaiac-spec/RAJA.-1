import React from 'react';
import { Copy, Terminal, Download } from 'lucide-react';

export const PythonCode: React.FC = () => {
  const pythonSource = `import hashlib
import re
import os
import sys

# ==========================================
# PASSWORD STRENGTH ANALYZER & BREACH CHECKER
# ==========================================

# Configuration
COMMON_PASSWORDS_FILE = "common_passwords.txt"

def load_common_passwords():
    """
    Loads common passwords from a file into a set for fast O(1) lookup.
    """
    if not os.path.exists(COMMON_PASSWORDS_FILE):
        print(f"[!] Warning: {COMMON_PASSWORDS_FILE} not found.")
        print("    Please create a file named 'common_passwords.txt' with one password per line.")
        return set()
        
    try:
        with open(COMMON_PASSWORDS_FILE, "r", encoding="utf-8") as f:
            return set(line.strip() for line in f)
    except Exception as e:
        print(f"[!] Error loading password file: {e}")
        return set()

def check_breach(password, common_passwords):
    """
    Checks if the password exists in the common passwords list.
    """
    return password in common_passwords

def analyze_strength(password):
    """
    Analyzes password strength based on entropy factors:
    - Length
    - Character sets (Lower, Upper, Digits, Symbols)
    """
    score = 0
    feedback = []
    
    # 1. Length Check
    if len(password) >= 12:
        score += 2
    elif len(password) >= 8:
        score += 1
    else:
        feedback.append("Increase length to at least 12 characters.")

    # 2. Character Diversity Checks
    if re.search(r"[a-z]", password):
        score += 1
    else:
        feedback.append("Add lowercase letters.")
        
    if re.search(r"[A-Z]", password):
        score += 1
    else:
        feedback.append("Add uppercase letters.")
        
    if re.search(r"[0-9]", password):
        score += 1
    else:
        feedback.append("Add numbers.")
        
    if re.search(r"[^a-zA-Z0-9]", password):
        score += 1
    else:
        feedback.append("Add special characters (@, #, $, etc).")

    # 3. Determine Level
    # Max score is usually 6 (2 for length + 4 for chars), but we cap at 5 for this scale
    if score < 3:
        level = "Weak"
    elif score < 5:
        level = "Medium"
    else:
        level = "Strong"
        
    return level, feedback

def hash_password(password):
    """
    Generates SHA-256 hash of the password.
    SHA-256 is a secure one-way hashing algorithm.
    """
    # Encode string to bytes, then hash
    return hashlib.sha256(password.encode('utf-8')).hexdigest()

def main():
    print("\\n" + "="*40)
    print(" SENTINEL - Password Security Tool")
    print("="*40)
    
    common_passwords = load_common_passwords()
    print(f"[*] Loaded {len(common_passwords)} common passwords from database.")
    
    while True:
        try:
            print("\\n" + "-"*30)
            password = input("Enter password to analyze (or 'q' to quit): ")
            
            if password.lower() == 'q':
                print("[*] Exiting secure session...")
                break
                
            if not password:
                continue

            # 1. Hashing
            p_hash = hash_password(password)
            print(f"\\n[+] SHA-256 Fingerprint: {p_hash}")
            
            # 2. Breach Check
            if check_breach(password, common_passwords):
                print("[!] CRITICAL: Password found in breach dataset! Do NOT use.")
            else:
                print("[+] Pass: Not found in local common password list.")
                
            # 3. Strength Analysis
            level, tips = analyze_strength(password)
            print(f"[+] Strength Estimate: {level.upper()}")
            
            if tips:
                print("\\n[i] Recommendations:")
                for tip in tips:
                    print(f"   - {tip}")
                    
        except KeyboardInterrupt:
            print("\\n[*] Exiting...")
            break

if __name__ == "__main__":
    main()`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pythonSource);
  };

  const downloadCode = () => {
    const blob = new Blob([pythonSource], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sentinel.py';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-200 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-cyan-400" />
              Python Source Code
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Complete implementation for local use. Save as <code className="text-cyan-400">sentinel.py</code>.
            </p>
          </div>
          <div className="flex gap-2">
            <button 
                onClick={downloadCode}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-lg border border-cyan-500/50 transition-colors text-sm font-medium"
            >
                <Download size={16} />
                Download .py
            </button>
            <button 
                onClick={copyToClipboard}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition-colors text-sm font-medium"
            >
                <Copy size={16} />
                Copy
            </button>
          </div>
        </div>

        <div className="bg-black/80 rounded-lg border border-slate-800 p-4 overflow-x-auto relative group">
          <pre className="text-sm font-mono text-emerald-400 leading-relaxed whitespace-pre">
            {pythonSource}
          </pre>
        </div>

        <div className="mt-6 bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
          <h3 className="text-slate-200 font-semibold text-sm mb-2">How to Run in VS Code:</h3>
          <ol className="list-decimal list-inside text-slate-400 text-sm space-y-2">
            <li>Install Python from <a href="https://python.org" className="text-cyan-400 hover:underline">python.org</a>.</li>
            <li>Click "Download .py" above or save the code as <code className="text-slate-300">sentinel.py</code>.</li>
            <li>Create a file named <code className="text-slate-300">common_passwords.txt</code> in the same folder and add some sample passwords.</li>
            <li>Open VS Code, open the terminal (<code className="text-slate-300">Ctrl+`</code>).</li>
            <li>Run the command: <code className="text-emerald-400">python sentinel.py</code></li>
          </ol>
        </div>
      </div>
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Users, Gift, FileSpreadsheet } from 'lucide-react';
import NameInput from './components/NameInput';
import LuckyDraw from './components/LuckyDraw';
import Grouping from './components/Grouping';

export default function App() {
  const [activeTab, setActiveTab] = useState<'input' | 'draw' | 'group'>('input');
  const [names, setNames] = useState<string[]>([]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg text-white">
                <Users size={20} />
              </div>
              <h1 className="text-xl font-semibold text-slate-900">HR Helper</h1>
            </div>
            <nav className="flex space-x-1">
              <button
                onClick={() => setActiveTab('input')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'input'
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <FileSpreadsheet size={16} />
                  名单来源
                </div>
              </button>
              <button
                onClick={() => setActiveTab('draw')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'draw'
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Gift size={16} />
                  奖品抽签
                </div>
              </button>
              <button
                onClick={() => setActiveTab('group')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'group'
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Users size={16} />
                  自动分组
                </div>
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'input' && <NameInput names={names} setNames={setNames} />}
        {activeTab === 'draw' && <LuckyDraw names={names} />}
        {activeTab === 'group' && <Grouping names={names} />}
      </main>
    </div>
  );
}

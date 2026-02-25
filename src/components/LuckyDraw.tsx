import React, { useState, useEffect } from 'react';
import { Gift, Play, RotateCcw, Settings2, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LuckyDrawProps {
  names: string[];
}

export default function LuckyDraw({ names }: LuckyDrawProps) {
  const [prizeName, setPrizeName] = useState('一等奖');
  const [drawCount, setDrawCount] = useState(1);
  const [allowDuplicate, setAllowDuplicate] = useState(false);
  
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentDisplay, setCurrentDisplay] = useState<string[]>([]);
  const [winners, setWinners] = useState<{ prize: string; names: string[] }[]>([]);
  
  // Pool of available names for drawing without replacement
  const [availableNames, setAvailableNames] = useState<string[]>(names);

  useEffect(() => {
    // Reset available names when the source list changes
    setAvailableNames(names);
  }, [names]);

  const handleDraw = () => {
    if (names.length === 0) {
      alert('请先在“名单来源”中输入名单！');
      return;
    }

    const pool = allowDuplicate ? names : availableNames;
    
    if (pool.length === 0) {
      alert('名单已抽完！请开启“允许重复抽取”或重置名单。');
      return;
    }

    const actualDrawCount = Math.min(drawCount, pool.length);
    setIsDrawing(true);
    setCurrentDisplay(Array(actualDrawCount).fill('???'));

    let iterations = 0;
    const maxIterations = 20;
    const interval = setInterval(() => {
      // Show random names during animation
      const randomDisplay = Array.from({ length: actualDrawCount }, () => {
        return names[Math.floor(Math.random() * names.length)];
      });
      setCurrentDisplay(randomDisplay);
      
      iterations++;
      if (iterations >= maxIterations) {
        clearInterval(interval);
        finalizeDraw(pool, actualDrawCount);
      }
    }, 100);
  };

  const finalizeDraw = (pool: string[], count: number) => {
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    const selectedWinners = shuffled.slice(0, count);
    
    setCurrentDisplay(selectedWinners);
    setIsDrawing(false);
    
    setWinners(prev => [{ prize: prizeName, names: selectedWinners }, ...prev]);
    
    if (!allowDuplicate) {
      setAvailableNames(prev => prev.filter(n => !selectedWinners.includes(n)));
    }

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const resetDraw = () => {
    if (confirm('确定要重置所有抽奖记录吗？')) {
      setWinners([]);
      setAvailableNames(names);
      setCurrentDisplay([]);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Settings Panel */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-1 h-fit">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Settings2 className="text-slate-500" size={20} />
            抽签设置
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">奖项名称</label>
              <input
                type="text"
                value={prizeName}
                onChange={(e) => setPrizeName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                placeholder="例如：一等奖"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">抽取人数</label>
              <input
                type="number"
                min="1"
                value={drawCount}
                onChange={(e) => setDrawCount(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="text-sm font-medium text-slate-700">允许重复抽取</label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={allowDuplicate}
                  onChange={(e) => setAllowDuplicate(e.target.checked)}
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>

            {!allowDuplicate && (
              <div className="text-xs text-slate-500 bg-slate-50 p-2 rounded">
                剩余可抽人数：{availableNames.length} / {names.length}
              </div>
            )}
          </div>
        </div>

        {/* Drawing Area */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-2 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
          {/* Decorative background */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-50/50 to-purple-50/50 pointer-events-none"></div>
          
          <div className="z-10 w-full flex flex-col items-center">
            <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">
              {prizeName}
            </h3>
            
            <div className="flex flex-wrap justify-center gap-4 mb-12 min-h-[120px] items-center">
              {currentDisplay.length > 0 ? (
                currentDisplay.map((name, idx) => (
                  <div 
                    key={idx}
                    className={`px-6 py-4 rounded-xl text-3xl font-bold shadow-md transition-all ${
                      isDrawing 
                        ? 'bg-white text-indigo-400 scale-95' 
                        : 'bg-indigo-600 text-white scale-100 animate-in zoom-in duration-300'
                    }`}
                  >
                    {name}
                  </div>
                ))
              ) : (
                <div className="text-slate-400 text-lg flex flex-col items-center gap-2">
                  <Gift size={48} className="opacity-20" />
                  <p>点击下方按钮开始抽奖</p>
                </div>
              )}
            </div>

            <button
              onClick={handleDraw}
              disabled={isDrawing || names.length === 0}
              className={`flex items-center gap-2 px-8 py-4 rounded-full text-lg font-bold text-white shadow-lg transition-all ${
                isDrawing || names.length === 0
                  ? 'bg-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 hover:scale-105 active:scale-95'
              }`}
            >
              <Play fill="currentColor" size={20} />
              {isDrawing ? '抽取中...' : '开始抽奖'}
            </button>
          </div>
        </div>
      </div>

      {/* Winners List */}
      {winners.length > 0 && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Trophy className="text-yellow-500" />
              中奖名单
            </h2>
            <button
              onClick={resetDraw}
              className="flex items-center gap-1 text-sm text-slate-500 hover:text-red-600 transition-colors"
            >
              <RotateCcw size={16} />
              重置记录
            </button>
          </div>
          
          <div className="space-y-4">
            {winners.map((record, idx) => (
              <div key={idx} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <div className="font-semibold text-slate-800 mb-2">{record.prize}</div>
                <div className="flex flex-wrap gap-2">
                  {record.names.map((name, nIdx) => (
                    <span key={nIdx} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-sm text-slate-700 shadow-sm">
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

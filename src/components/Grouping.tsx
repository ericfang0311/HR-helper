import React, { useState } from 'react';
import { Users, Shuffle, Download } from 'lucide-react';

interface GroupingProps {
  names: string[];
}

export default function Grouping({ names }: GroupingProps) {
  const [groupSize, setGroupSize] = useState(4);
  const [groupingMode, setGroupingMode] = useState<'bySize' | 'byCount'>('bySize');
  const [groups, setGroups] = useState<string[][]>([]);

  const handleGroup = () => {
    if (names.length === 0) {
      alert('请先在“名单来源”中输入名单！');
      return;
    }

    const shuffled = [...names].sort(() => 0.5 - Math.random());
    const newGroups: string[][] = [];

    if (groupingMode === 'bySize') {
      // Group by number of people per group
      const size = Math.max(1, groupSize);
      for (let i = 0; i < shuffled.length; i += size) {
        newGroups.push(shuffled.slice(i, i + size));
      }
    } else {
      // Group by number of groups
      const count = Math.max(1, groupSize);
      // Initialize empty groups
      for (let i = 0; i < count; i++) {
        newGroups.push([]);
      }
      // Distribute evenly
      shuffled.forEach((name, index) => {
        newGroups[index % count].push(name);
      });
    }

    setGroups(newGroups);
  };

  const exportToCSV = () => {
    if (groups.length === 0) return;
    
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF"; // Add BOM for Excel Chinese support
    csvContent += "组别,成员\n";
    
    groups.forEach((group, index) => {
      csvContent += `第 ${index + 1} 组,"${group.join(', ')}"\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "分组结果.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Users className="text-indigo-600" />
          自动分组设置
        </h2>
        
        <div className="flex flex-col md:flex-row gap-6 items-end">
          <div className="w-full md:w-48">
            <label className="block text-sm font-medium text-slate-700 mb-2">分组方式</label>
            <select
              value={groupingMode}
              onChange={(e) => setGroupingMode(e.target.value as 'bySize' | 'byCount')}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              <option value="bySize">按每组人数</option>
              <option value="byCount">按总组数</option>
            </select>
          </div>
          
          <div className="w-full md:w-48">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              {groupingMode === 'bySize' ? '每组人数' : '总组数'}
            </label>
            <input
              type="number"
              min="1"
              value={groupSize}
              onChange={(e) => setGroupSize(parseInt(e.target.value) || 1)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
          </div>
          
          <button
            onClick={handleGroup}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
          >
            <Shuffle size={18} />
            开始随机分组
          </button>
        </div>
        
        <div className="mt-4 text-sm text-slate-500">
          当前总人数：{names.length} 人
        </div>
      </div>

      {groups.length > 0 && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
            <h2 className="text-xl font-semibold">分组结果 ({groups.length} 组)</h2>
            <button
              onClick={exportToCSV}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <Download size={16} />
              导出 CSV
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {groups.map((group, index) => (
              <div key={index} className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 font-medium text-slate-700 flex justify-between items-center">
                  <span>第 {index + 1} 组</span>
                  <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
                    {group.length} 人
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex flex-wrap gap-2">
                    {group.map((name, nIdx) => (
                      <span key={nIdx} className="px-2 py-1 bg-white border border-slate-200 rounded text-sm text-slate-700 shadow-sm">
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

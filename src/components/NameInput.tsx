import React, { useState, useRef } from 'react';
import * as XLSX from 'xlsx';
import { Upload, FileText, Trash2 } from 'lucide-react';

interface NameInputProps {
  names: string[];
  setNames: (names: string[]) => void;
}

export default function NameInput({ names, setNames }: NameInputProps) {
  const [textInput, setTextInput] = useState(names.join('\n'));
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTextInput(e.target.value);
    const newNames = e.target.value
      .split('\n')
      .map((n) => n.trim())
      .filter((n) => n.length > 0);
    setNames(newNames);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target?.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws, { header: 1 }) as any[][];
      
      // Flatten the array and filter out empty values
      const extractedNames = data
        .flat()
        .map((item) => String(item).trim())
        .filter((item) => item.length > 0 && item !== 'undefined' && item !== 'null');
      
      const uniqueNames = Array.from(new Set([...names, ...extractedNames]));
      setNames(uniqueNames);
      setTextInput(uniqueNames.join('\n'));
    };
    reader.readAsBinaryString(file);
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const clearNames = () => {
    setNames([]);
    setTextInput('');
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <FileText className="text-indigo-600" />
          输入名单
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              贴上姓名（每行一个）
            </label>
            <textarea
              value={textInput}
              onChange={handleTextChange}
              className="w-full h-64 p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
              placeholder="张三&#10;李四&#10;王五..."
            />
          </div>
          
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              或上传 Excel 表格
            </label>
            <div 
              className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer flex flex-col items-center justify-center h-64"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-10 h-10 text-slate-400 mb-3" />
              <p className="text-sm text-slate-600 mb-1">点击上传 Excel 文件</p>
              <p className="text-xs text-slate-400">支持 .xlsx, .xls</p>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept=".xlsx, .xls"
                className="hidden"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="text-sm text-slate-600">
            当前共 <span className="font-bold text-indigo-600 text-lg">{names.length}</span> 人
          </div>
          <button
            onClick={clearNames}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
          >
            <Trash2 size={16} />
            清空名单
          </button>
        </div>
      </div>
    </div>
  );
}

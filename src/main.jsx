import React, { useState, useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const API_URL = 'https://google.com';

function RootWrapper() {
  const [sheetData, setSheetData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRows = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}?t=${Date.now()}`);
      const json = await res.json();
      setSheetData([{ index_: 0, data: json.rows || [] }]);
      setError(null);
    } catch (err) {
      setError('Не удалось загрузить данные из Google Таблицы. Проверьте интернет-соединение.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRows();
  }, [fetchRows]);

  const sendMutation = async (payload) => {
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
      await fetchRows();
    } catch (err) {
      console.error('Ошибка сохранения:', err);
    }
  };

  const updateItem = (sheetIdx, rowIndex, rowData) => {
    const normalized = Array.isArray(rowData) && rowData.length === 1 && typeof rowData[0] === 'string' && rowData[0].startsWith('__')
      ? ['', rowData[0]]
      : rowData;
    sendMutation({ action: 'update', rowIndex, rowData: normalized });
  };

  const insertItem = (sheetIdx, rowIndex, rowData) => {
    const normalized = Array.isArray(rowData) && rowData.length === 1
      ? ['', rowData[0]]
      : rowData;
    sendMutation({ action: 'insert', rowIndex, rowData: normalized });
  };

  const deleteItem = (sheetIdx, rowIndex) => {
    sendMutation({ action: 'delete', rowIndex });
  };

  const followLink = (url) => {
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#EFF7FC] text-slate-700 font-sans">
        <div className="text-center">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-[#2094C8] border-t-transparent" />
          <p className="text-sm font-semibold">Загрузка шаблонов ФИНТЕХПАРТНЕР…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#EFF7FC] p-4 text-slate-800 font-sans">
        <div className="max-w-md rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm">
          <p className="font-bold text-red-600">{error}</p>
          <button
            onClick={() => { setLoading(true); fetchRows(); }}
            className="mt-4 rounded-xl bg-[#2094C8] px-4 py-2 text-xs font-semibold text-white"
          >
            Повторить попытку
          </button>
        </div>
      </div>
    );
  }

  return (
    <App
      data={sheetData}
      updateItem={updateItem}
      insertItem={insertItem}
      deleteItem={deleteItem}
      followLink={followLink}
    />
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<RootWrapper />);

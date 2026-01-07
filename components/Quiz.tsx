'use client';
import { useState } from 'react';

export default function Quiz() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ skinType: '', concerns: [] as string[], age: '', goals: '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const skinTypes = ['Oily 💧', 'Dry ❄️', 'Combination ⚖️', 'Normal ✅'];
  const concernsList = ['Acne', 'Wrinkles', 'Dark Spots', 'Sensitivity', 'Dryness'];

  const submit = async () => {
    setLoading(true);
    const res = await fetch('/api/skincare', { method: 'POST', body: JSON.stringify(data) });
    setResult((await res.json()).routine);
    setLoading(false);
  };

  if (result) return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-violet-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-transparent bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text">Your Routine ✨</h1>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div><h3 className="text-xl font-bold mb-4 text-pink-600">🌅 Morning</h3>{result.morning?.map((s: any, i: number) => (
            <div key={i} className="bg-gray-50 p-4 rounded-xl mb-3"><div>Step {s.step}: {s.productType}</div><p>{s.productName}</p></div>))}
          </div>
          <div><h3 className="text-xl font-bold mb-4 text-violet-600">🌙 Evening</h3>{result.evening?.map((s: any, i: number) => (
            <div key={i} className="bg-gray-50 p-4 rounded-xl mb-3"><div>Step {s.step}: {s.productType}</div><p>{s.productName}</p></div>))}
          </div>
        </div>
        <button onClick={() => setResult(null)} className="w-full bg-gradient-to-r from-pink-500 to-violet-500 text-white py-3 rounded-xl">New Routine</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-violet-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-transparent bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text">
          {step === 1 ? 'Skin Type' : 'Concerns & Goal'}
        </h1>
        {step === 1 ? (
          <>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {skinTypes.map((type, i) => (
                <button key={i} onClick={() => setData({ ...data, skinType: type })}
                  className={`p-6 rounded-xl border-2 ${data.skinType === type ? 'bg-pink-500 text-white shadow-lg' : 'hover:border-pink-300 border-gray-200'}`}>
                  {type}
                </button>
              ))}
            </div>
            <button onClick={() => setStep(2)} disabled={!data.skinType} className="w-full bg-gradient-to-r from-pink-500 to-violet-500 text-white py-3 rounded-xl disabled:opacity-50">Next ➡️</button>
          </>
        ) : (
          <>
            <div className="space-y-4 mb-8">
              <div><h3 className="text-lg font-semibold mb-3">Concerns</h3><div className="grid grid-cols-2 gap-2">
                {concernsList.map(c => (<button key={c} onClick={() => setData({ ...data, concerns: data.concerns.includes(c) ? data.concerns.filter((x: string) => x !== c) : [...data.concerns, c] })} className={`p-3 rounded-lg border-2 ${data.concerns.includes(c) ? 'bg-pink-100 border-pink-400' : 'border-gray-200 hover:border-pink-300'}`}>{c}</button>))}
              </div></div>
              <select onChange={e => setData({ ...data, age: e.target.value })} className="w-full p-3 border rounded-xl"><option>Age?</option><option>18-25</option><option>26-35</option><option>36+</option></select>
              <input placeholder="Goal (Clear skin)" onChange={e => setData({ ...data, goals: e.target.value })} className="w-full p-3 border rounded-xl" />
            </div>
            <div className="flex gap-3"><button onClick={() => setStep(1)} className="flex-1 border py-3 rounded-xl">← Back</button><button onClick={submit} disabled={loading || !data.age} className="flex-1 bg-gradient-to-r from-pink-500 to-violet-500 text-white py-3 rounded-xl disabled:opacity-50">{loading ? 'AI...' : 'Get Routine!'}</button></div>
          </>
        )}
      </div>
    </div>
  );
}

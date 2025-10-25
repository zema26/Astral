
import React, { useState, useCallback, FormEvent, useEffect } from 'react';
import { ZODIAC_SIGNS, MONTHS } from './constants';
import type { ZodiacSign } from './types';

// --- Helper Functions ---
const calculateZodiacSign = (month: number, day: number): ZodiacSign | null => {
  const sign = ZODIAC_SIGNS.find(s => {
    if ((month === s.startMonth && day >= s.startDay) || (month === s.endMonth && day <= s.endDay)) {
      return true;
    }
    return false;
  });
  return sign || null;
};


// --- Child Components (defined outside App to prevent re-creation on re-renders) ---

interface DateInputProps {
  month: number | '';
  setMonth: React.Dispatch<React.SetStateAction<number | ''>>;
  day: number | '';
  setDay: React.Dispatch<React.SetStateAction<number | ''>>;
  onSubmit: (e: FormEvent) => void;
  error: string | null;
}

const DateInput: React.FC<DateInputProps> = ({ month, setMonth, day, setDay, onSubmit, error }) => {
  return (
    <form onSubmit={onSubmit} className="w-full max-w-sm mx-auto bg-slate-800/50 backdrop-blur-sm p-6 rounded-lg shadow-2xl border border-slate-700">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="month" className="block text-sm font-medium text-slate-300 mb-1">Month</label>
          <select
            id="month"
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2 focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
            required
          >
            <option value="" disabled>Select Month</option>
            {MONTHS.map(m => (
              <option key={m.value} value={m.value}>{m.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="day" className="block text-sm font-medium text-slate-300 mb-1">Day</label>
          <input
            id="day"
            type="number"
            value={day}
            onChange={(e) => setDay(Number(e.target.value))}
            min="1"
            max="31"
            className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2 focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
            placeholder="e.g., 15"
            required
          />
        </div>
      </div>
      {error && <p className="text-red-400 text-center text-sm mb-4">{error}</p>}
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-2 px-4 rounded-md hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 transform hover:scale-105 transition-all duration-300"
      >
        Reveal My Sign
      </button>
    </form>
  );
};

interface SignDisplayProps {
  sign: ZodiacSign | null;
}

const SignDisplay: React.FC<SignDisplayProps> = ({ sign }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sign) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [sign]);

  if (!sign) {
    return (
      <div className="text-center p-8 text-slate-400">
        <p>Enter your birth date to begin your cosmic journey.</p>
      </div>
    );
  }

  return (
    <div className={`mt-8 w-full max-w-sm mx-auto bg-slate-800/50 backdrop-blur-sm p-6 rounded-lg shadow-2xl border border-slate-700 transition-all duration-700 ease-in-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className="text-center">
        <p className="text-8xl text-purple-400">{sign.symbol}</p>
        <h2 className="text-4xl font-bold text-white mt-2">{sign.name}</h2>
        <p className="text-slate-400">{sign.dateRange}</p>
        <p className="text-slate-300 mt-4 text-left text-base leading-relaxed">{sign.description}</p>
      </div>
    </div>
  );
};

const StarryBackground: React.FC = () => {
    useEffect(() => {
        const starField = document.querySelector('.star-field');
        if (!starField) return;

        for (let i = 0; i < 100; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            const size = Math.random() * 3;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.left = `${Math.random() * 100}%`;
            const duration = Math.random() * 2 + 1;
            star.style.animationDuration = `${duration}s`;
            const delay = Math.random() * 2;
            star.style.animationDelay = `${delay}s`;
            starField.appendChild(star);
        }
    }, []);

    return <div className="star-field"></div>;
};


// --- Main App Component ---

function App() {
  const [month, setMonth] = useState<number | ''>('');
  const [day, setDay] = useState<number | ''>('');
  const [error, setError] = useState<string | null>(null);
  const [sign, setSign] = useState<ZodiacSign | null>(null);

  const handleCalculate = useCallback((e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSign(null);

    if (!month || !day) {
      setError("Please enter both month and day.");
      return;
    }

    const selectedMonth = MONTHS.find(m => m.value === month);
    if (!selectedMonth || day > selectedMonth.days || day < 1) {
      setError(`Invalid date. Please enter a valid day for ${selectedMonth?.name || 'the selected month'}.`);
      return;
    }

    const result = calculateZodiacSign(month, day);
    if (result) {
      setSign(result);
    } else {
      setError("Could not determine sign. Please check the date.");
    }
  }, [month, day]);

  return (
    <>
      <StarryBackground />
      <main className="min-h-screen w-full flex flex-col items-center justify-center p-4 text-white bg-transparent">
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
            Astral
          </h1>
          <p className="text-slate-300 mt-2 text-lg">Unveil Your Celestial Identity</p>
        </div>
        
        <DateInput 
          month={month}
          setMonth={setMonth}
          day={day}
          setDay={setDay}
          onSubmit={handleCalculate}
          error={error}
        />
        
        <SignDisplay sign={sign} />
      </main>
    </>
  );
}

export default App;

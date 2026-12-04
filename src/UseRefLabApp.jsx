import { useState } from 'react';

import RefCounter from './components/RefCounter';
import FocusInput from './components/FocusInput';
import ScrollExample from './components/ScrollExample';
import MeasureBox from './components/MeasureBox';
import ConfirmDialog from './components/ConfirmDialog';
import Stopwatch from './components/Stopwatch';
import RefPropDemo from './components/RefPropDemo';

function App() {
  const [showStopwatch, setShowStopwatch] = useState(true);

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-4xl">

        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-teal-700">
            React useRef Lab
          </h1>

          <p className="mt-2 text-slate-600">
            Practice Direct DOM Access with React Hooks
          </p>
        </header>

        <div className="space-y-6">
          <RefCounter />
          <FocusInput />
          <ScrollExample />
          <MeasureBox />
          <ConfirmDialog />
          <RefPropDemo />

          <section className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-teal-700">
              G. Unmount Testing
            </h2>

            <button
              onClick={() => setShowStopwatch(!showStopwatch)}
              className="mb-4 rounded-lg bg-slate-700 px-4 py-2 text-white"
            >
              {showStopwatch ? 'Unmount Stopwatch' : 'Mount Stopwatch'}
            </button>

            {showStopwatch && <Stopwatch />}
          </section>
        </div>
      </div>
    </main>
  );
}

export default App;

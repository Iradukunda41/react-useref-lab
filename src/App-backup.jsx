
import { useState } from 'react';

function StudentList() {
  console.log('StudentList rendered');

  return (
    <section className="mt-6 rounded-lg bg-slate-100 p-4">
      <h2 className="font-bold">Student List</h2>
      <p>Flora</p>
      <p>Alex</p>
      <p>Kevin</p>
    </section>
  );
}

export default function App() {
  const [count, setCount] = useState(0);

  console.log('App rendered');

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        State Too High
      </h1>

      <p className="mt-4">Count: {count}</p>

      <button
        onClick={() => setCount((c) => c + 1)}
        className="rounded bg-teal-600 px-4 py-2 text-white"
      >
        Add one
      </button>

      <StudentList />
    </main>
  );
}

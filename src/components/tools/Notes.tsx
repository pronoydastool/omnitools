import { useState, useEffect } from 'react';

export default function Notes() {
  const [notes, setNotes] = useState(() => localStorage.getItem('omnitools_notes') || '');

  useEffect(() => {
    localStorage.setItem('omnitools_notes', notes);
  }, [notes]);

  return (
    <div className="flex flex-col h-[60vh]">
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Type your notes here... They are saved automatically."
        className="flex-1 w-full p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl resize-none focus:ring-2 focus:ring-indigo-500 outline-none text-zinc-900 dark:text-zinc-100"
      />
    </div>
  );
}

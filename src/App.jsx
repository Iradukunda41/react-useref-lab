
import { useState, useMemo, useCallback } from 'react';

import initialContacts from './data/contacts';
import ContactList from './components/ContactList';

export default function App() {
  const [contacts, setContacts] = useState(initialContacts);
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  console.log('App rendered');

  const handleDelete = useCallback((id) => {
    setContacts((currentContacts) =>
      currentContacts.filter((contact) => contact.id !== id)
    );

    setFavorites((currentFavorites) =>
      currentFavorites.filter((favoriteId) => favoriteId !== id)
    );
  }, []);

  const handleToggleFavorite = useCallback((id) => {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(id)
        ? currentFavorites.filter((favoriteId) => favoriteId !== id)
        : [...currentFavorites, id]
    );
  }, []);

  const visibleContacts = useMemo(() => {
    console.log('Filtering contacts...');

    return contacts
      .filter((contact) => {
        const matchesSearch =
          `${contact.name} ${contact.email} ${contact.city}`
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesFavorite =
          !showFavoritesOnly || favorites.includes(contact.id);

        return matchesSearch && matchesFavorite;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [contacts, search, favorites, showFavoritesOnly]);

  return (
    <main
      className={`min-h-screen p-6 md:p-10 ${
        darkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-800'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Render Detective</h1>
            <p className="mt-2 text-sm opacity-70">
              Explore React rendering and performance.
            </p>
          </div>

          <button
            onClick={() => setDarkMode((mode) => !mode)}
            className="rounded-lg bg-teal-600 px-4 py-2 text-white"
          >
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        <section
          className={`my-6 rounded-xl p-5 shadow-sm ${
            darkMode ? 'bg-slate-800' : 'bg-white'
          }`}
        >
          <label htmlFor="search" className="mb-2 block font-semibold">
            Search contacts
          </label>

          <input
            id="search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or city..."
            className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
          />

          <label className="mt-4 flex items-center gap-2">
            <input
              type="checkbox"
              checked={showFavoritesOnly}
              onChange={(e) => setShowFavoritesOnly(e.target.checked)}
            />
            Show favorites only
          </label>

          <p className="mt-3 text-sm opacity-70">
            Showing {visibleContacts.length} of {contacts.length} contacts
          </p>
          <p className="mt-1 text-sm opacity-70">
            Favorites: {favorites.length}
          </p>
        </section>

        <ContactList
          contacts={visibleContacts}
          onDelete={handleDelete}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />
      </div>
    </main>
  );
}

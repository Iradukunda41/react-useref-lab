
import ContactCard from './ContactCard';

export default function ContactList({
  contacts,
  onDelete,
  favorites,
  onToggleFavorite,
}) {
  if (contacts.length === 0) {
    return (
      <p className="rounded-xl bg-white p-8 text-center text-slate-500 shadow-sm">
        No contacts found.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onDelete={onDelete}
          isFavorite={favorites.includes(contact.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}


import { memo } from 'react';

function ContactCard({
  contact,
  onDelete,
  isFavorite,
  onToggleFavorite,
}) {
  console.log('ContactCard rendered:', contact.name);

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            {contact.name}
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            {contact.email}
          </p>

          <p className="mt-1 text-sm text-slate-600">
            {contact.phone}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {contact.city}
          </p>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => onToggleFavorite(contact.id)}
          className="rounded-lg bg-amber-100 px-3 py-2 text-sm font-medium text-amber-800 hover:bg-amber-200"
        >
          {isFavorite ? '★ Unfavorite' : '☆ Favorite'}
        </button>

        <button
          onClick={() => onDelete(contact.id)}
          className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default memo(ContactCard);

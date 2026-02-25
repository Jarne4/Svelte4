import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';

const afspraken = [
  {
    id: 1,
    klant: 'Guido Gringer',
    datum: '2026-02-01',
    tijd: '10:00',
    dienst: 'haar knippen'
  },
  {
    id: 2,
    klant: 'bobharry',
    datum: '2026-02-02',
    tijd: '13:30',
    dienst: 'keuken tegelen'
  },
  {
    id: 3,
    klant: 'jan',
    datum: '2026-02-07',
    tijd: '15:00',
    dienst: 'olie pompen'
  }
];

export const GET: RequestHandler = ({ params }) => {
  const id = Number(params.id);
  const afspraak = afspraken.find(a => a.id === id);

  if (!afspraak) {
    return json({ error: 'Niet gevonden' }, { status: 404 });
  }

  return json(afspraak);
};
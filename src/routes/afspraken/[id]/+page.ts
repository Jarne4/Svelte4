import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, fetch }) => {
  const res = await fetch(`/api/afspraken/${params.id}`);

  if (!res.ok) {
    throw new Error('Afspraak niet gevonden');
  }

  const afspraak = await res.json();

  return {
    afspraak
  };
};

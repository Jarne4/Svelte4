<script lang="ts">
  export let data;
</script>

<div class="max-w-md mx-auto bg-white shadow rounded-xl p-6 space-y-3">
  <h1 class="text-2xl font-bold mb-4">Afspraak Details</h1>

  <div><strong>Klant:</strong> {data.afspraak.klant}</div>
  <div><strong>Datum:</strong> {data.afspraak.datum}</div>
  <div><strong>Tijd:</strong> {data.afspraak.tijd}</div>
  <div><strong>Dienst:</strong> {data.afspraak.dienst}</div>

  <a
    href="/afspraken"
    class="inline-block mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
  >
    - Terug naar overzicht
  </a>
</div>

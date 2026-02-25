<script lang="ts">
  export let data;
</script>

<h1 class="text-3xl font-bold mb-6">Afspraken Overzicht</h1>

<div class="grid gap-4">
  {#each data.afspraken as afspraak}
    <a
      href={`/afspraken/${afspraak.id}`}
      class="p-4 bg-white rounded-xl shadow hover:shadow-lg transition border"
    >
      <div class="text-xl font-semibold">{afspraak.klant}</div>
      <div class="text-gray-600">{afspraak.datum} — {afspraak.tijd}</div>
      <div class="text-blue-600">{afspraak.dienst}</div>
    </a>
  {/each}
</div>

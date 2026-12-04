<script lang="ts">
  import { createEventDispatcher, onMount } from 'svelte';
  import { STATIONS } from '$lib/stations.js';
  import type { Station } from '$lib/types.js';

  export let selected: string = '';

  const dispatch = createEventDispatcher<{ select: string }>();

  let query = '';
  let open = false;

  $: filtered = query.length === 0
    ? STATIONS.slice().sort((a, b) => a.name.localeCompare(b.name))
    : STATIONS.filter(s =>
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.code.toLowerCase().includes(query.toLowerCase())
      ).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 20);

  $: displayValue = selected
    ? (STATIONS.find(s => s.code === selected)?.name ?? selected)
    : query;

  onMount(() => {
    const saved = localStorage.getItem('wmata_station');
    if (saved) {
      selected = saved;
      dispatch('select', saved);
    }
  });

  function pickStation(s: Station) {
    selected = s.code;
    query = '';
    open = false;
    localStorage.setItem('wmata_station', s.code);
    dispatch('select', s.code);
  }

  function onInput(e: Event) {
    query = (e.target as HTMLInputElement).value;
    open = true;
    selected = '';
  }

  function onFocus() {
    open = true;
  }

  function onBlur() {
    setTimeout(() => { open = false; }, 150);
  }
</script>

<div class="picker">
  <input
    role="combobox"
    aria-expanded={open}
    aria-autocomplete="list"
    placeholder="Search station..."
    value={selected ? displayValue : query}
    on:input={onInput}
    on:focus={onFocus}
    on:blur={onBlur}
  />
  {#if open && filtered.length > 0}
    <ul role="listbox">
      {#each filtered as s (s.code)}
        <li role="option" aria-selected={s.code === selected} on:mousedown={() => pickStation(s)}>
          <span class="name">{s.name}</span>
          <span class="lines">
            {#each s.lines as l}
              <span class="line-badge line-{l.toLowerCase()}">{l}</span>
            {/each}
          </span>
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .picker { position: relative; width: 100%; }

  input {
    width: 100%;
    background: #111;
    border: 1px solid #333;
    color: var(--orange);
    font-family: inherit;
    font-size: 1rem;
    padding: 0.5rem 0.75rem;
    outline: none;
  }
  input:focus { border-color: var(--orange); }

  ul {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #111;
    border: 1px solid #333;
    border-top: none;
    list-style: none;
    max-height: 240px;
    overflow-y: auto;
    z-index: 10;
  }

  li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.4rem 0.75rem;
    cursor: pointer;
    font-size: 0.85rem;
  }
  li:hover, li[aria-selected="true"] { background: #222; }

  .name { color: var(--orange); }
  .lines { display: flex; gap: 4px; }

  .line-badge {
    font-size: 0.65rem;
    font-weight: bold;
    padding: 1px 4px;
    border-radius: 2px;
    color: #000;
  }
  .line-rd { background: var(--line-rd); color: #fff; }
  .line-bl { background: var(--line-bl); color: #fff; }
  .line-or { background: var(--line-or); }
  .line-sv { background: var(--line-sv); }
  .line-yl { background: var(--line-yl); }
  .line-gr { background: var(--line-gr); color: #fff; }
</style>

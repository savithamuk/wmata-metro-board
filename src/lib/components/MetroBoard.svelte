<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { fetchPredictions } from '$lib/wmata.js';
  import type { BoardGroup } from '$lib/types.js';

  export let stationCode: string;
  export let apiKey: string;

  let groups: BoardGroup[] = [];
  let error = '';
  let loading = true;
  let interval: ReturnType<typeof setInterval>;

  async function load() {
    error = '';
    try {
      groups = await fetchPredictions(stationCode, apiKey);
    } catch (e) {
      error = e instanceof Error ? e.message : 'Error loading predictions';
    } finally {
      loading = false;
    }
  }

  onMount(() => {
    load();
    interval = setInterval(load, 30000);
  });

  onDestroy(() => clearInterval(interval));

  $: if (stationCode && apiKey) {
    loading = true;
    load();
  }
</script>

<div class="board" aria-label="Metro departure board">
  <div class="board-header">
    <span>LINE</span>
    <span>DESTINATION</span>
    <span>MIN</span>
  </div>

  {#if loading && groups.length === 0}
    <p class="status">LOADING...</p>
  {:else if error}
    <p class="status error">{error}</p>
  {:else if groups.length === 0}
    <p class="status">NO TRAINS</p>
  {:else}
    {#each groups as group, gi}
      {#if gi > 0}
        <div class="divider"></div>
      {/if}
      {#each group.trains as train}
        <div class="train-row">
          <span class="line line-{train.line.toLowerCase()}">{train.line}</span>
          <span class="dest">{train.destinationName.toUpperCase()}</span>
          <span class="min">{train.min}</span>
        </div>
      {/each}
    {/each}
  {/if}
</div>

<style>
  .board {
    background: var(--bg);
    border: 1px solid #222;
    font-family: 'Courier New', Courier, monospace;
    text-transform: uppercase;
  }

  .board-header {
    display: grid;
    grid-template-columns: 3rem 1fr 4rem;
    gap: 0.5rem;
    padding: 0.4rem 0.75rem;
    font-size: 0.65rem;
    color: var(--dim);
    border-bottom: 1px solid #222;
  }

  .train-row {
    display: grid;
    grid-template-columns: 3rem 1fr 4rem;
    gap: 0.5rem;
    align-items: center;
    padding: 0.5rem 0.75rem;
    border-bottom: 1px solid #111;
  }

  .divider {
    height: 1px;
    background: #333;
    margin: 0.25rem 0;
  }

  .line {
    font-weight: bold;
    font-size: 0.85rem;
    padding: 1px 4px;
  }
  .line-rd { color: var(--line-rd); }
  .line-bl { color: var(--line-bl); }
  .line-or { color: var(--line-or); }
  .line-sv { color: var(--line-sv); }
  .line-yl { color: var(--line-yl); }
  .line-gr { color: var(--line-gr); }

  .dest {
    color: var(--orange);
    font-size: 0.95rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .min {
    text-align: right;
    color: var(--white);
    font-weight: bold;
    font-size: 0.95rem;
  }

  .status {
    padding: 1rem 0.75rem;
    color: var(--dim);
    font-size: 0.85rem;
  }
  .error { color: #cc0000; }
</style>

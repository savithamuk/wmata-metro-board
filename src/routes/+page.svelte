<script lang="ts">
  import { onMount } from 'svelte';
  import StationPicker from '$lib/components/StationPicker.svelte';
  import MetroBoard from '$lib/components/MetroBoard.svelte';

  let apiKey = '';
  let stationCode = '';
  let keyInput = '';
  let keySet = false;

  onMount(() => {
    const saved = localStorage.getItem('wmata_api_key');
    if (saved) {
      apiKey = saved;
      keySet = true;
    }
  });

  function saveKey() {
    if (!keyInput.trim()) return;
    apiKey = keyInput.trim();
    localStorage.setItem('wmata_api_key', apiKey);
    keySet = true;
  }

  function clearKey() {
    apiKey = '';
    keyInput = '';
    keySet = false;
    localStorage.removeItem('wmata_api_key');
  }
</script>

<svelte:head>
  <title>WMATA Metro Board</title>
</svelte:head>

{#if !keySet}
  <section class="key-gate">
    <h1>WMATA METRO BOARD</h1>
    <p class="instructions">
      Enter your WMATA API key to load live train predictions.<br />
      Get a free key at <strong>developer.wmata.com</strong>.
    </p>
    <label for="api-key" class="sr-only">API Key</label>
    <input
      id="api-key"
      aria-label="API Key"
      type="text"
      placeholder="Enter WMATA API key"
      bind:value={keyInput}
      on:keydown={e => e.key === 'Enter' && saveKey()}
    />
    <button on:click={saveKey}>SAVE KEY</button>
  </section>
{:else}
  <section>
    <div class="picker-row">
      <StationPicker {stationCode} on:select={e => { stationCode = e.detail; }} />
      <button class="key-btn" on:click={clearKey} title="Change API key">KEY</button>
    </div>

    {#if stationCode}
      <div class="board-wrap">
        <MetroBoard {stationCode} {apiKey} />
      </div>
    {:else}
      <p class="prompt">SELECT A STATION ABOVE</p>
    {/if}
  </section>
{/if}

<style>
  .key-gate {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 2rem 0;
    max-width: 400px;
  }
  h1 {
    font-size: 1.1rem;
    letter-spacing: 0.1em;
    color: var(--orange);
  }
  .instructions {
    font-size: 0.8rem;
    color: var(--dim);
    line-height: 1.6;
  }
  input {
    background: #111;
    border: 1px solid #333;
    color: var(--orange);
    font-family: inherit;
    font-size: 0.9rem;
    padding: 0.5rem 0.75rem;
    outline: none;
    width: 100%;
  }
  input:focus { border-color: var(--orange); }
  button {
    background: var(--orange);
    color: #000;
    border: none;
    font-family: inherit;
    font-weight: bold;
    font-size: 0.85rem;
    padding: 0.5rem 1rem;
    cursor: pointer;
    letter-spacing: 0.08em;
  }
  button:hover { opacity: 0.85; }
  .picker-row {
    display: flex;
    gap: 0.5rem;
    align-items: stretch;
    margin-bottom: 1rem;
  }
  .picker-row :global(.picker) { flex: 1; }
  .key-btn {
    background: #111;
    color: var(--dim);
    border: 1px solid #333;
    padding: 0 0.75rem;
    font-size: 0.7rem;
  }
  .key-btn:hover { color: var(--orange); border-color: var(--orange); }
  .board-wrap { margin-top: 0.5rem; }
  .prompt {
    color: var(--dim);
    font-size: 0.85rem;
    padding: 2rem 0;
    text-align: center;
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0,0,0,0);
  }
</style>

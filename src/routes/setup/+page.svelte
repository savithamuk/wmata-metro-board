<script>
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Widget Setup — WMATA Metro Board</title>
</svelte:head>

<article class="guide">
  <h1>SCRIPTABLE WIDGET SETUP</h1>
  <p class="sub">Add a live WMATA board to your iPhone home screen in 4 steps.</p>

  <section>
    <h2>STEP 1 — GET A WMATA API KEY</h2>
    <p>
      Register for a free key at <strong>developer.wmata.com</strong>.<br />
      After signing in, copy your <em>Primary Key</em> from the profile page.
    </p>
  </section>

  <section>
    <h2>STEP 2 — INSTALL SCRIPTABLE</h2>
    <p>
      Download <strong>Scriptable</strong> from the App Store (free).<br />
      It is a JavaScript automation app for iOS.
    </p>
  </section>

  <section>
    <h2>STEP 3 — ADD THE WIDGET SCRIPT</h2>
    <ol>
      <li>Open this repository on GitHub and navigate to <code>scriptable/metro-widget.js</code>.</li>
      <li>Copy the entire file contents.</li>
      <li>Open Scriptable → tap <strong>+</strong> → paste the script.</li>
      <li>At the top of the script, replace <code>YOUR_WMATA_API_KEY</code> with your key:<br />
        <code class="block">const API_KEY = "paste-your-key-here";</code>
      </li>
      <li>Tap the play button (<strong>▶</strong>) to verify — you should see a preview widget.</li>
      <li>Name the script <strong>WMATA Metro Board</strong> and save.</li>
    </ol>
  </section>

  <section>
    <h2>STEP 4 — ADD WIDGET TO HOME SCREEN</h2>
    <ol>
      <li>Long-press your iPhone home screen until icons jiggle.</li>
      <li>Tap <strong>+</strong> in the top-left corner.</li>
      <li>Search for <strong>Scriptable</strong> and choose the <em>Medium</em> widget size.</li>
      <li>Add it, then tap the widget to configure it:<br />
        — Script: <strong>WMATA Metro Board</strong><br />
        — When Interacting: <em>Run Script</em><br />
        — Parameter: your station code, e.g. <code>A01</code> for Metro Center (Red Line)
      </li>
      <li>Tap outside to save. Your live metro board is now on your home screen!</li>
    </ol>
  </section>

  <section>
    <h2>STATION CODES</h2>
    <p>Use the <a href="{base}/">main app</a> to find your station, then look up its code below.</p>
    <p class="hint">
      Transfer stations have two codes (one per platform).<br />
      Example: Metro Center Red Line = <code>A01</code>, Metro Center Orange/Blue/Silver = <code>C01</code>.
    </p>
  </section>

  <section>
    <h2>REFRESHING</h2>
    <p>
      Scriptable widgets refresh automatically on iOS (typically every 15–30 minutes, controlled by iOS).<br />
      Tap the widget to force an immediate refresh.
    </p>
  </section>
</article>

<style>
  .guide {
    max-width: 560px;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding-bottom: 3rem;
  }
  h1 {
    font-size: 1.1rem;
    letter-spacing: 0.1em;
    color: var(--orange);
  }
  .sub {
    color: var(--dim);
    font-size: 0.85rem;
    margin-top: -1rem;
  }
  section { display: flex; flex-direction: column; gap: 0.75rem; }
  h2 {
    font-size: 0.75rem;
    color: var(--dim);
    letter-spacing: 0.08em;
    border-bottom: 1px solid #222;
    padding-bottom: 0.25rem;
  }
  p, li {
    font-size: 0.85rem;
    color: var(--orange);
    line-height: 1.7;
  }
  ol { padding-left: 1.25rem; display: flex; flex-direction: column; gap: 0.4rem; }
  code {
    background: #111;
    border: 1px solid #333;
    padding: 1px 5px;
    font-family: 'Courier New', Courier, monospace;
    font-size: 0.8rem;
    color: var(--white);
  }
  code.block {
    display: block;
    margin-top: 0.4rem;
    padding: 0.5rem 0.75rem;
  }
  .hint {
    color: var(--dim);
    font-size: 0.8rem;
  }
  a { color: var(--orange); }
</style>

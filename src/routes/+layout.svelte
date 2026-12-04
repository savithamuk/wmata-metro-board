<script>
  import '../app.css';
  import { base } from '$app/paths';
</script>

<header>
  <a href="{base}/" class="wordmark">WMATA METRO BOARD</a>
  <nav>
    <a href="{base}/setup">SETUP WIDGET</a>
  </nav>
</header>

<main>
  <slot />
</main>

<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 1rem;
    border-bottom: 1px solid #222;
  }
  .wordmark {
    font-weight: bold;
    font-size: 1rem;
    letter-spacing: 0.1em;
    text-decoration: none;
  }
  nav a {
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-decoration: none;
    color: var(--dim);
  }
  nav a:hover { color: var(--orange); }
  main {
    padding: 1rem;
    max-width: 600px;
    margin: 0 auto;
  }
</style>

<a
  class="bmc-btn"
  href="https://www.buymeacoffee.com/jessehoekema"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Buy me a coffee"
>
  <img
    class="bmc-logo bmc-logo-dark"
    src="/assets/bmc-new-btn-logo-dark.svg"
    alt=""
  />
  <img
    class="bmc-logo bmc-logo-light"
    src="/assets/bmc-new-btn-logo-light.svg"
    alt=""
  />
  <span>Donate</span>
</a>

<style>
  @import url("https://fonts.googleapis.com/css2?family=Nunito:wght@700&display=swap");

  /* In the page flow by default so it never covers content. */
  .bmc-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 28px;
    padding: 10px 16px;
    background-color: var(--kofi-bg);
    color: var(--kofi-text);
    border: none;
    border-radius: 100px;
    font-size: 18px;
    text-decoration: none;
    box-shadow:
      rgba(255, 255, 255, 0.1) 0px 1px 1px 0px inset,
      rgba(0, 0, 0, 0.3) 0px 6px 12px -6px;
    transition:
      transform 0.2s,
      box-shadow 0.2s;
    font-weight: bold;
    font-family: "Nunito", "Quicksand", sans-serif;
  }

  /* Only float in the corner when the side gutter is wide enough to hold it. */
  @media (min-width: 1200px) {
    .bmc-btn {
      position: fixed;
      left: 18px;
      bottom: 18px;
      z-index: 100;
      margin-top: 0;
    }
  }

  .bmc-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
  }

  .bmc-btn:focus-visible {
    outline: 2px solid var(--title-color);
    outline-offset: 3px;
  }

  .bmc-logo {
    width: 24px;
    height: 24px;
  }

  :global(:root[data-theme="dark"]) .bmc-logo-light {
    display: none;
  }

  :global(:root[data-theme="light"]) .bmc-logo-dark {
    display: none;
  }
</style>

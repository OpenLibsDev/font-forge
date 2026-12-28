<script>
  import FontForge from "@openlibsdev/font-forge";

  let { family = "Lobster", bold = false, text = "The quick brown fox" } = $props();
  let name = $state(null);

  // load the font, then use the name it is registered under
  $effect(() => {
    let live = true;
    FontForge.defineGoogleFamily(family, [400, 700]);
    FontForge.useFamily(family, { bold }).then(n => { if (live) name = n; });
    return () => { live = false; };
  });
</script>

{#if !name}
  <p>Loading {family}…</p>
{:else}
  <p style:font-family={`"${name}"`} style="font-size: 48px; margin: 0">{text}</p>
{/if}

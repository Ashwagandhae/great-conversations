<script lang="ts">
  let { data } = $props();
</script>

<h1>{data.title}</h1>
<article>
  {@html data.html}
</article>

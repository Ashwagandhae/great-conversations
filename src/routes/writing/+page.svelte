<script lang="ts">
  import { resolve } from "$app/paths";

  let { data } = $props();
</script>

<ul>
  {#each data.posts as post}
    <li>
      <a href={resolve("/writing/[slug]", { slug: post.slug })}>{post.title}</a>
    </li>
  {/each}
</ul>

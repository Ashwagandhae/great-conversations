<script lang="ts">
  let { data } = $props();
</script>

<ul>
  {#each data.posts as post}
    <li><a href="./writing/{post.slug}">{post.title}</a></li>
  {/each}
</ul>

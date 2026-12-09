<script lang="ts">
  import logoBack from "#lib/assets/logo-back.png?enhanced&w=200;100";
  import logoWheel from "#lib/assets/logo-wheel.png?enhanced&w=200;100";
  import logoText from "#lib/assets/logo-text.png?enhanced&w=200;100";
</script>

<div class="logo" role="img" aria-label="Your company name">
  <enhanced:img class="logo-part" src={logoBack} sizes="100px" alt="" />
  <enhanced:img
    class="logo-part logo-wheel"
    src={logoWheel}
    sizes="100px"
    alt=""
  />
  <enhanced:img class="logo-part" src={logoText} sizes="100px" alt="" />
</div>

<style>
  .logo {
    width: 100px;
    height: 100px;
    position: relative;
  }
  .logo-part {
    width: 100px;
    height: 100px;
    position: absolute;
    top: 0;
    left: 0;
  }
  .logo-wheel {
    transition: rotate 1s ease;
  }
  .logo:hover .logo-wheel {
    rotate: 180deg;
  }
</style>

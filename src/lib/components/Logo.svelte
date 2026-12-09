<script lang="ts">
  import logoBack from "#lib/assets/logo-back.png";
  import logoWheel from "#lib/assets/logo-wheel.png";
  import logoText from "#lib/assets/logo-text.png";
</script>

<div class="logo">
  <enhanced:img class="logo-part logo-back" src={logoBack} alt="An alt text" />
  <enhanced:img
    class="logo-part logo-wheel"
    src={logoWheel}
    alt="An alt text"
  />
  <enhanced:img class="logo-part logo-text" src={logoText} alt="An alt text" />
</div>

<style>
  .logo-part {
    width: 100px;
    height: 100px;
    position: absolute;
    top: 0;
    left: 0;
  }
  .logo {
    width: 100px;
    height: 100px;
    position: relative;
  }
  .logo-wheel {
    transition: rotate 1s ease;
  }
  .logo:hover .logo-wheel {
    rotate: 180deg;
  }
</style>

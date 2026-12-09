<div class="logo">
  <enhanced:img
    class="logo-part logo-back"
    src="../../assets/logo-back.png"
    alt="An alt text"
  />
  <enhanced:img
    class="logo-part logo-wheel"
    src="../../assets/logo-wheel.png"
    alt="An alt text"
  />
  <enhanced:img
    class="logo-part logo-text"
    src="../../assets/logo-text.png"
    alt="An alt text"
  />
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

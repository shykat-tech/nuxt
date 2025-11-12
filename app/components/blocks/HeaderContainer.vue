<template>
  <header id="header">
    <img src="/assets/images/logo.svg" alt="greenherald-logo" class="logo" />

    <h1 class="heading font-heading">
      Together, we carry the
      <br />
      legacy forward
    </h1>

    <div class="subheading">
      <span>Reconnect</span>
      <span class="ellipse"></span>
      <span>Celebrate</span>
      <span class="ellipse"></span>
      <span>Grow Together</span>
    </div>

    <div class="btn-group">
      <button class="join-btn">
        <span>Join Now</span>
        <div class="btn-icon-container">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.3281 8H3.32812"
              stroke="#142819"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M8.67188 4C8.67188 4 12.6719 6.94593 12.6719 8C12.6719 9.05413 8.67188 12 8.67188 12"
              stroke="#142819"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </button>
      <button class="explore-btn">
        <span>Explore Events</span>

        <div class="btn-icon-container">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 12.334L8 3.33398"
              stroke="#FCFCFC"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M4 8.66602C4 8.66602 6.94593 12.666 8 12.666C9.05413 12.666 12 8.66602 12 8.66602"
              stroke="#FCFCFC"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </button>
    </div>

    <!-- images -->
    <div class="images">
      <img src="/assets/images/left-2.jpg" />
      <img src="/assets/images/left-1.jpg" />
      <img src="/assets/images/middle.jpg" />
      <img src="/assets/images/right-1.jpg" />
      <img src="/assets/images/right-2.jpg" />
    </div>
  </header>
</template>

<script setup>
import { onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);

  //   const tl = gsap.timeline({
  //     scrollTrigger: {
  //       trigger: "#header",
  //       start: "top top",
  //       markers: true,
  //     },
  //   });

  //   gsap.to(".images img", {
  //     ease: "none",
  //     rotate: 0,
  //     y: 0,
  //     delay: 1,
  //     // position: "relative",
  //     // delay: 1,
  //   });
});
</script>

<style scoped lang="scss">
header {
  min-height: 100vh;
  background: linear-gradient(to bottom, #e7dfcf, #ffffff);
  display: flex;
  flex-direction: column;
  align-items: center;

  .logo {
    width: 180px;
    height: 180px;
    margin-top: 96px;
    margin-bottom: 48px;
  }

  .heading {
    font-size: 88px;
    font-weight: 400;
    text-align: center;
    line-height: 110%;
    letter-spacing: -2%;
    color: #11361a;
  }

  .subheading {
    display: flex;
    align-items: center;
    gap: 24px;
    font-size: 18px;
    margin-top: 35px;
    margin-bottom: 48px;
    text-transform: uppercase;
    color: $green-900;

    .ellipse {
      width: 8px;
      height: 8px;
      background-color: #435347;
      border-radius: 50%;
    }
  }

  .btn-group {
    @include flex-center;
    gap: 4px;
    button {
      padding: 8px 8px 8px 24px;
      font-size: 18px;
      border-radius: 80px;
      border: none;
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 550;

      .btn-icon-container {
        @include flex-center;
        flex-shrink: none;
        padding: 10px;
        border-radius: 50%;
      }
    }

    .join-btn {
      background: #a2895b;
      color: #ffffff;
      .btn-icon-container {
        background: #ffffff;
      }
    }

    .explore-btn {
      background: none;
      .btn-icon-container {
        background: #a2895b;
      }
    }
  }

  .images {
    width: 100%;
    position: relative;
    margin-top: 124px;
    display: grid;

    img {
      object-fit: cover;
      border-radius: 28px;
      aspect-ratio: 4/5;
      width: 100%;
      position: absolute;
      width: 18.5%;
      left: 50%;
      transform: translateX(-50%);
    }

    img:nth-child(1) {
      transform: translate(0%, -60%);
      left: 0;
    }
    img:nth-child(2) {
      transform: translate(0%, -30%);
      left: 20.5%;
    }

    img:nth-child(5) {
      transform: translate(0%, -60%);
      left: unset;
      right: 0;
    }
    img:nth-child(4) {
      transform: translate(0%, -30%);
      left: 61%;
    }
  }
}
</style>

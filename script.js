// tl.from(".nav .left", {
//   opacity: 0,
//   scale: 0,
//   y: -40,
//   delay: 1,
//   duration: 0.33,
// });

// tl.from(".nav .right h4", {
//   opacity: 0,
//   scale: 0,
//   y: -40,
//   duration: 0.33,
//   stagger: 1,
// });

// const scroll = new LocomotiveScroll({
//   el: document.querySelector(".main"),
//   smooth: true,
// });

// If using CDN, Lenis is available globally
gsap.registerPlugin(ScrollTrigger);
const lenis = new Lenis({
  smooth: true,
  lerp: 0.2, // adjust for more/less smoothing
});

// Animation frame loop for Lenis
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

lenis.on("scroll", ScrollTrigger.update);

const hamburgerButton = document.querySelector(".hamburger-button");
const hamburgerMenu = document.querySelector(".hamburger-menu");
const svgIcon = hamburgerButton.querySelector("svg");

hamburgerButton.addEventListener("click", () => {
  hamburgerMenu.style.color = "black";
  hamburgerMenu.classList.toggle("hidden");
  hamburgerButton.classList.toggle("active");

  const current = svgIcon.getAttribute("stroke");
  svgIcon.setAttribute("stroke", current === "white" ? "black" : "white");
});

const animations = () => {
  const heading = document.querySelector(".heading");
  const arrowSvg = document.querySelector(".arrowSvg");
  const eggImg = document.querySelector(".eggImg");
  const text1 = document.querySelector(".text1");
  const cupImg = document.querySelector(".cupImg");
  const text2 = document.querySelector(".text2");
  const text3 = document.querySelector(".text3");
  const text4 = document.querySelector(".text4");
  const section3 = document.querySelector(".section3");
  const galleryImg = document.querySelectorAll(".galleryImg");
  const section2 = document.querySelector(".section2");
  const section2Divs = document.querySelectorAll(".Divs");

  gsap.from([heading, arrowSvg], {
    opacity: 0,
    y: -70,
    duration: 1,
    delay: 0.5,
    ease: "power1.inOut",
  });

  gsap.from(eggImg, {
    y: -50,

    ease: "power1.inOut",
    scrollTrigger: {
      trigger: eggImg,
      start: "top 70%",
      end: "bottom 50%",
      scrub: true,
    },
  });

  gsap.from(text1, {
    opacity: 0,
    x: -50,
    duration: 2,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: text1,
      start: "top 90%",
      end: "bottom 30%",

      scrub: true,
    },
  });

  gsap.from(cupImg, {
    y: -120,

    ease: "power1.out",

    scrollTrigger: {
      trigger: cupImg,
      start: "top 70%",
      end: "bottom 50%",

      scrub: true,
    },
  });

  gsap.from(text2, {
    opacity: 0,
    x: 50,
    duration: 2,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: text2,
      start: "top 90%",
      end: "bottom 30%",

      scrub: true,
    },
  });

  gsap.from(text3, {
    opacity: 0,
    x: -100,
    duration: 2,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: text3,
      start: "top 90%",
      end: "bottom 30%",

      scrub: true,
    },
  });

  gsap.from(text4, {
    opacity: 0,
    x: 100,
    duration: 2,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: text4,
      start: "top 90%",
      end: "bottom 30%",

      scrub: true,
    },
  });

  gsap.from(galleryImg, {
    opacity: 0,
    y: -50,

    ease: "power3.inOut",
    stagger: 0.2,
    scrollTrigger: {
      trigger: section3,
      start: "top 100%",
      end: "bottom 60%",

      scrub: true,
    },
  });

  gsap.from(section2Divs, {
    opacity: 0,
    y: -80,
    ease: "power3.inOut",
    stagger: 0.2,
    scrollTrigger: {
      trigger: section2,
      start: "top 100%",
      end: "bottom 60%",

      scrub: true,
    },
  });
};

animations();

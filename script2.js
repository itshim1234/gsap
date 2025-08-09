gsap.from(".page1 .box", {
  delay: 1,
  duration: 2,
  scale: 0,
  rotate: 360,
});

gsap.from(".page2 .box", {
  delay: 1,
  duration: 2,
  scale: 0,
  rotate: 360,
  scrollTrigger: {
    trigger: ".page2 .box",
    scroller: "body",
    markers: true,
    start: "top 60%",
  },
});

// gsap.from(".page3 .box", {
//   delay: 1,
//   duration: 2,
//   scale: 0,
//   rotate: 360,
//   scrollTrigger: {
//     trigger: ".page3 .box",
//     scroller: "body",
//     markers: true,
//   },
// });

gsap.from(".page2 h1", {
  x: 500,

  duration: 2,
  opacity: 0,

  scrollTrigger: {
    trigger: ".page2 h1",
    scroller: "body",
    markers: true,
    start: "top 50%",
  },
});

gsap.from(".page2 h2", {
  x: -500,
  opacity: 0,

  duration: 2,
  scrollTrigger: {
    trigger: ".page2 h1",
    scroller: "body",
    markers: true,
    start: "top 50%",
  },
});

gsap.from(".page3 .box", {
  scale: 0,
  opacity: 0,
  rotate: 720,

  duration: 2,
  scrollTrigger: {
    trigger: ".page3 .box",
    scroller: "body",
    markers: true,
    start: "top 60%",
    end: "top 30%",
    scrub: true, //we can give number also 1-5 depicting smoothness
    // pin: true,
  },
});

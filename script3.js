gsap.to("#page2 h1", {
  transform: "translateX(-150%)",
  scrollTrigger: {
    trigger: "#page2",
    scroller: "body",
    markers: true,

    start: "top 0%",
    end: "top -100%", //scroll start jaha se hua use ke -100% piche
    scrub: true, //we can give number also 1-5 depicting smoothness
    pin: true,
  },
});

gsap.to("#box1", {
  x: 1000, //x axis pe 1000 move
  duration: 10,
  delay: 2,
}); //jisko animation lagana hai

gsap.from("#box2", {
  x: 1000, //x axis pe 1000 move
  duration: 3,
  delay: 1,
  rotate: 360,
  backgroundColor: "purple",
  repeat: -1,
  yoyo: true,
});

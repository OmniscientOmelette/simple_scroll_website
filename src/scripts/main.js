gsap.registerPlugin(ScrollTrigger);

// Main banner animation
document.addEventListener("DOMContentLoaded", (event) =>
    gsap.from("#banner_icon", {y: -300, ease: "power1.out", duration: 1, opacity: 0})
)

// Denji div animation
let tl = gsap.timeline({
    scrollTrigger: {
    trigger: "#Denji",
    start: "top 40%",
    toggleActions: "play none none none"
  }
});
tl.from("#rip", {
  y: -500,
  ease: "elastic.out(0.55,0.3)",
  duration: 3,
})
.from("#chainsaw", {
    y:400, x:200, ease: "power2.out",duration: 1
},"-=1")
.from("#Denji pre", {
    y:150, ease: "elastic", duration: 4, opacity: 0
}, "-=1")
.from("#Denji h1", {
    x: 100, ease: "elastic", duration: 4, opacity: 0
}, "-=5");


// Makima div animation
let tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: "#Makima",
        start: "top 40%",
        toggleActions: "play none none none"
    }
});

tl2.from("#makima_eye", {
z: 5,
scale: 100,
duration: 3,
ease: "power1.out"})
.from("#Makima h1", {
    x: 100, ease: "power1.out", duration: 1, opacity: 0
})
.from("#Makima pre", {
    y:50, ease: "power1.out", duration: 1, opacity: 0
}, "-=0.5");

// Reze div animation
let tl3 = gsap.timeline({
    scrollTrigger: {
        trigger: "#Reze",
        start: "top 40%",
        toggleActions: "play none none none"
    }
})

tl3.fromTo("#collar", {
x: -2000,
y: 800,
scale: 0.5
},
{
y:-420,
x: 520,
scale: 0.5
})
.to("#collar", {
    y:-100,
    x:0,
    scale: 1,
    ease: "elastic",
    duration: 3
})
.from("#Reze h1", {
    y:-300,
    x:-300,
    ease: "elastic.out(0.8,0.3)",
    duration: 2,
}, "-=3")
.from("#Reze pre", {
    scale: 0,
    ease: "elastic",
    duration: 2
}, "-=3")



var tl= gsap.timeline({scrollTrigger: {
    trigger: ".two",
    start: "0% 95%",
    end: "70% 50%",
    scrub:true,
    // markers: true,

}})



tl.to("#fanta", {
    top:"120%",
    left: "0%",
},"orange")

tl.to("#orange-cut", {
    top:"160%",
    left: "23%",
},"orange")


tl.to("#orange", {
    width:"15%",
    top:"160%",
    right: "10%",
},"orange")


tl.to("#leaf", {
    // width:"15%";
    rotate:"130deg",
    top:"110%",
    left: "70%",
},"orange")


tl.to("#leaf2", {
    // width:"15%";
    rotate:"130deg",
    top:"110%",
    left: "0%",
},"orange")








var tl2= gsap.timeline({scrollTrigger: {
    trigger: ".three",
    start: "0% 95%",
    end: "40% 50%",
    scrub:true,
    // markers: true,

}})

tl2.from(".lemon1", {
    rotate:"-90deg",
    left:"-100%",
    top:"110%"
},"ca")

tl2.from("#cocacola", {
    rotate:"-90deg",
    left:"-100%",
    top:"110%"
},"ca")


tl2.from(".lemon2", {
    rotate:"90deg",
    left:"100%",
    top:"110%"
},"ca")
tl2.from("#pepsi", {
    rotate:"90deg",
    left:"100%",
    top:"110%"
},"ca")

tl2.to("#orange-cut", {
    // rotate:"90deg",
    width:"18%",
    left:"42%",
    top:"204%"
},"ca")
tl2.to("#fanta", {
    
    width:"35%",
    left:"33%",
    top:"210%"
},"ca")


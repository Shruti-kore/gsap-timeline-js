const tl = gsap.timeline({
    repeat:2,
    yoyo:true
})

tl.from('.header',{
    opacity:0,
    y:'-100px',
    duration:1
})
.from('.header h2',{
    opacity:0,
    x:'-200px',
    duration:1
})
.from('.header .links a',{
    opacity:0,
    y:'50px',
    stagger:0.7
})
.from('.header .links button',{
    opacity:0,
    y:'50px'
})
.from('.hero-section h2',{
    opacity:0,
    scale:0,
    duration:1

})
.from('.card  img',{
    opacity:'0',
    y:'100px'

})
.from('.card img',{
    opacity:'0',
    y:'100px'

})

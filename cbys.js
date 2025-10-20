function locomotiveAnimation(){
    gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});

// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();

}
function loadAnime(){
    var t1=gsap.timeline()
t1.from("#loader h1",{
    y:150,
    duration:0.6,
    delay:0.5,
    stagger:0.5
})
t1.from("#line1",{
    opacity:0,
    onStart:function(){
        var ti=document.querySelector("#line1 h5")
var grow=0
setInterval(function(){
    if(grow<100){
        ti.innerHTML=grow++
    }else{
        ti.innerHTML=grow
    }
},35)
}
})
t1.to(".line h2",{
    opacity:1,
    animationName:"anime"
})

t1.to("#loader",{
    opacity:0,
    duration:0.2,
    delay:4
})
t1.from("#page1",{
    y:1200,
    delay:0.2,
    opacity:0,
    duration:0.5,
    ease:Power4
})
t1.to("#loader",{
    display:"none"
})
t1.from("#nav",{
    opacity:0
})
t1.from(".hero h1 ,#hero1 h2 ,#hero1 h3",{
    y:120,
    stagger:0.2
})
// t1.from("#page2",{
//     opacity:0,
// })
}
loadAnime()
// function cursor(){
//     document.addEventListener("mousemove",function(dets){
//     gsap.to("#cursar",{
//         left:dets.x,
//         top:dets.y
//     })

// })
// Shery.makeMagnet("#nav-part2 h4");
// }
// cursor()
locomotiveAnimation()
function cursorAnimation(){
    Shery.mouseFollower({
        skew:true,
        ease:"cubic-bezier(0.23, 1, 0.320, 1)",
        duration:1,
    })
    Shery.makeMagnet("#nav-part2 h4");
    var vid = document.querySelector("#video-container video");
    var video = document.querySelector("#video-container");
    video.addEventListener("mouseenter",function(){
        video.addEventListener("mousemove",function(dets){
            gsap.to(".mousefollower",{
                opacity:0
            })
            gsap.to("#video-cursor",{
                left:dets.x -570,
                y:dets.y -280
            })
        })
    })
    video.addEventListener("mouseleave",function(){
        gsap.to(".mousefollower",{
            opacity:1
        })
        gsap.to("#video-cursor",{
            left:"70%",
            top:"-10%"
        })
    })
    var flag=0
    video.addEventListener("click",function(){
        if(flag==0){
            vid.play()
        vid.style.opacity=1
        document.querySelector("#video-cursor").innerHTML=`<i class="ri-pause-line"></i>`
        gsap.to("#video-cursor",{
            scale:0.5
        })
        flag=1
        }else{
            vid.pause()
        vid.style.opacity=0
        document.querySelector("#video-cursor").innerHTML=`<i class="ri-play-line"></i>`
        gsap.to("#video-cursor",{
            scale:1
        })
        flag=0
        }
    })
}
cursorAnimation()
function sheryAnimation(){
    Shery.imageEffect(".img-div",{
        style:4,
        config:{"a":{"value":2,"range":[0,30]},"b":{"value":0.75,"range":[-1,1]},"zindex":{"value":-9996999,"range":[-9999999,9999999]},"aspect":{"value":0.7272749932567818},"ignoreShapeAspect":{"value":true},"shapePosition":{"value":{"x":0,"y":0}},"shapeScale":{"value":{"x":0.5,"y":0.5}},"shapeEdgeSoftness":{"value":0,"range":[0,0.5]},"shapeRadius":{"value":0,"range":[0,2]},"currentScroll":{"value":0},"scrollLerp":{"value":0.07},"gooey":{"value":true},"infiniteGooey":{"value":false},"growSize":{"value":4,"range":[1,15]},"durationOut":{"value":1,"range":[0.1,5]},"durationIn":{"value":1.5,"range":[0.1,5]},"displaceAmount":{"value":0.5},"masker":{"value":false},"maskVal":{"value":1.55,"range":[1,5]},"scrollType":{"value":0},"geoVertex":{"range":[1,64],"value":1},"noEffectGooey":{"value":true},"onMouse":{"value":0},"noise_speed":{"value":0.2,"range":[0,10]},"metaball":{"value":0.47,"range":[0,2]},"discard_threshold":{"value":0.5,"range":[0,1]},"antialias_threshold":{"value":0,"range":[0,0.1]},"noise_height":{"value":0.35,"range":[0,2]},"noise_scale":{"value":3.05,"range":[0,100]}},
        gooey:true
    })
}
sheryAnimation()
document.addEventListener("mousemove",function(dets){
    gsap.to("#flag",{
        x:dets.x,
        y:dets.y
})
})
var hero1=document.querySelector("#hero1")
hero1.addEventListener("mouseenter",function(){
    gsap.to("#flag",{
        opacity:1
    })
})
hero1.addEventListener("mouseleave",function(){
    gsap.to("#flag",{
        opacity:0
    })
})
var foot=document.querySelector("#foot")
foot.addEventListener("mouseenter",function(){
    gsap.from("#foot h1",{
    delay:0.5,
    duration:1,
     onStart:function(){
        $('#foot h1').textillate({ in: { effect: 'fadeIn' } });
    },

})
})
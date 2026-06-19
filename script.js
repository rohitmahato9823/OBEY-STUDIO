// ==========================================================================
// 1. KINETIC PRELOADER ENGINE
// ==========================================================================
function locomotiveAnimation(){
  gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector(".smooth-scroll"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the ".smooth-scroll" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy(".smooth-scroll", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector(".smooth-scroll").style.transform ? "transform" : "fixed"
});


// --- RED PANEL ---
gsap.from(".line-1", {
  scrollTrigger: {
    trigger: ".line-1",
    scroller: ".smooth-scroll",
    scrub: true,
    start: "top bottom",
    end: "top top",
    onUpdate: self => console.log(self.direction)
  },
  scaleX: 0,
  transformOrigin: "left center", 
  ease: "none"
});


// --- ORANGE PANEL ---
gsap.from(".line-2", {
  scrollTrigger: {
    trigger: ".orange",
    scroller: ".smooth-scroll",
    scrub: true,
    pin: true,
    start: "top top",
    end: "+=100%"
  },
  scaleX: 0, 
  transformOrigin: "left center", 
  ease: "none"
});


// --- PURPLE/GREEN PANEL ---
var tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".plain",
      scroller: ".smooth-scroll",
      scrub: true,
      pin: true,
      start: "top top",
      end: "+=100%"
    }
  });

tl.from(".plain p", {scale: 0.3, rotation:45, autoAlpha: 0, ease: "power2"})
  .from(".line-3", {scaleX: 0, transformOrigin: "left center", ease: "none"}, 0)
  .to(".plain", {backgroundColor: "#201F1F"}, 0)



// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();

}

function loaderAnimation() {
  const counter = document.querySelector("#counter");
  let count = 0;

  if (!counter) return;

  const timer = setInterval(function () {
    if (count < 100) {
      count += Math.floor(Math.random() * 3) + 1; 
      if (count > 100) count = 100;
      counter.textContent = count < 10 ? "0" + count : count;
    } else {
      clearInterval(timer);

      gsap.to(".loader", {
        y: "-100%",
        duration: 1,
        ease: "power4.inOut",
        onComplete: function () {
          const loaderElem = document.querySelector(".loader");
          if (loaderElem) loaderElem.style.display = "none";
        }
      });
    }
  }, 40);
}

window.addEventListener("DOMContentLoaded", loaderAnimation);


// ==========================================================================
// 2. HIGH-PERFORMANCE MOUSE SYSTEM & INTERACTION LISTENERS
// ==========================================================================
const customCursor = document.querySelector("#custom-crsr");

if (customCursor) {
  let mousePos = { x: 0, y: 0 };
  
  window.addEventListener("mousemove", function (details) {
    mousePos.x = details.clientX;
    mousePos.y = details.clientY;
  }, { passive: true });

  gsap.ticker.add(() => {
    gsap.to(customCursor, {
      x: mousePos.x,
      y: mousePos.y,
      duration: 0.08,
      ease: "power2.out",
      overwrite: "auto"
    });
  });
}


// ==========================================================================
// 3. REFINED MAGNETIC COMPONENT STRUCTURE (AWARDS TREND)
// ==========================================================================
const magneticElements = document.querySelectorAll('.magnetic');

magneticElements.forEach((el) => {
  el.addEventListener('mousemove', function (e) {
    const rect = el.getBoundingClientRect();
    const strength = el.getAttribute('data-strength') || 30;
    
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(el, {
      x: x * (strength / 100),
      y: y * (strength / 100),
      duration: 0.3,
      ease: "power2.out"
    });
    
    if (customCursor) customCursor.classList.add("magnetic-hover");
  }, { passive: true });

  el.addEventListener('mouseleave', function () {
    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
    if (customCursor) customCursor.classList.remove("magnetic-hover");
  });
});


// ==========================================================================
// 4. TEXT INVERSE HOVER TRIGGERS
// ==========================================================================
const yellowSpan = document.querySelector(".cursor-yellow-trigger");
const blueSpan = document.querySelector(".cursor-blue-trigger");

if (yellowSpan && customCursor) {
  yellowSpan.addEventListener("mouseenter", () => customCursor.classList.add("force-yellow"));
  yellowSpan.addEventListener("mouseleave", () => customCursor.classList.remove("force-yellow"));
}

if (blueSpan && customCursor) {
  blueSpan.addEventListener("mouseenter", () => customCursor.classList.add("force-blue"));
  blueSpan.addEventListener("mouseleave", () => customCursor.classList.remove("force-blue"));
}


// ==========================================================================
// 5. BLACK & WHITE TEXT TOGGLE CLICKS
// ==========================================================================
const webGraphicText = document.querySelector(".clickable-text");

if (webGraphicText) {
  webGraphicText.addEventListener("click", function() {
    // 💡 Active state switch handling
    this.classList.toggle("bw-active");
    
    // Smooth responsive pulse feedback animation
    gsap.fromTo(this, 
      { scale: 0.97 }, 
      { scale: 1, duration: 0.4, ease: "power3.out" }
    );
  });
}


// ==========================================================================
// 6. PROFESSIONAL THREE.JS BACKDROP ENGINE
// ==========================================================================
function init3DEngine() {
  const container = document.querySelector("#threejs-container");
  const canvas = document.querySelector("#webgl-canvas");

  if (!container || !canvas) return;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 5.2; 

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const geometry = new THREE.TorusKnotGeometry(1.2, 0.32, 180, 16);
  
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, 
    wireframe: true,
    roughness: 0.1,
    metalness: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1
  });
  
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  const pointLight1 = new THREE.PointLight(0x3498db, 3); 
  pointLight1.position.set(5, 4, 3);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0xf39c12, 2.5); 
  pointLight2.position.set(-5, -4, 3);
  scene.add(pointLight2);

  const ambientLight = new THREE.AmbientLight(0x111111);
  scene.add(ambientLight);

  let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;

  window.addEventListener("mousemove", (event) => {
    mouseX = (event.clientX - window.innerWidth / 2);
    mouseY = (event.clientY - window.innerHeight / 2);
  }, { passive: true });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    mesh.rotation.y = elapsedTime * 0.12;
    mesh.rotation.x = elapsedTime * 0.08;

    targetX = mouseX * 0.0024;
    targetY = mouseY * 0.0012;

    mesh.rotation.y += 0.04 * (targetX - mesh.rotation.y);
    mesh.rotation.x += 0.04 * (targetY - mesh.rotation.x);

    renderer.render(scene, camera);
  }

  animate();
}

window.addEventListener("DOMContentLoaded", init3DEngine);
/**
 * ==========================================================================
 * HASHAM ASIM — 3D GLASS HERO (THREE.JS), SCROLL TRANSITION (GSAP) & BUTTONS
 * 5. Three.js 3D glass-card hero responding to cursor movement
 * 6. GSAP ScrollTrigger night-to-day scroll transition
 * 7. Button micro-interactions: hover, press & success states
 * ==========================================================================
 */

(function () {
  "use strict";

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- 5. Three.js 3D Glass-Card Hero ---
  function initThreeHero() {
    const hero = document.getElementById("home");
    if (!hero || typeof window.THREE === "undefined" || prefersReduced) return;

    const layer = document.createElement("div");
    layer.className = "ha-three-layer";
    layer.setAttribute("aria-hidden", "true");
    hero.insertBefore(layer, hero.firstChild);

    const THREE = window.THREE;
    const width = hero.clientWidth || window.innerWidth;
    const height = hero.clientHeight || 680;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 7.2;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch (err) {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    layer.appendChild(renderer.domElement);

    // Dusk sky, deep violet & warm orange lighting (60-30-10)
    scene.add(new THREE.AmbientLight(0xd8dcff, 0.65));

    const orangeLight = new THREE.PointLight(0xff6b2b, 2.8, 18);
    orangeLight.position.set(4.5, 2.6, 4);
    scene.add(orangeLight);

    const violetLight = new THREE.PointLight(0x6d5bd0, 2.4, 18);
    violetLight.position.set(-4.5, -2.2, 3.2);
    scene.add(violetLight);

    // Primary 3D frosted glass card
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xe6e8ff,
      transparent: true,
      opacity: 0.22,
      roughness: 0.12,
      metalness: 0.08,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08
    });

    const mainCard = new THREE.Mesh(new THREE.BoxGeometry(3.3, 4.1, 0.18), glassMaterial);
    mainCard.position.set(2.35, 0.05, 0);
    scene.add(mainCard);

    // Thin edge wireframe for crisp glass rim
    const edgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.32, 4.12, 0.2));
    const edgeMat = new THREE.LineBasicMaterial({ color: 0xffb38a, transparent: true, opacity: 0.55 });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    mainCard.add(edgeLines);

    // Secondary floating accent glass shard (depth parallax)
    const accentShard = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 1.45, 0.12),
      new THREE.MeshPhysicalMaterial({
        color: 0xff6b2b,
        transparent: true,
        opacity: 0.18,
        roughness: 0.18,
        metalness: 0.15
      })
    );
    accentShard.position.set(-2.9, -1.35, -1.6);
    scene.add(accentShard);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    hero.addEventListener("pointermove", (e) => {
      const rect = hero.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    hero.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
    });

    const clock = new THREE.Clock();
    function animate() {
      const t = clock.getElapsedTime();
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      mainCard.rotation.y = -0.28 + currentX * 0.42 + Math.sin(t * 0.55) * 0.06;
      mainCard.rotation.x = currentY * 0.28 + Math.cos(t * 0.45) * 0.04;
      mainCard.position.y = 0.05 + Math.sin(t * 0.8) * 0.12;

      accentShard.rotation.x = t * 0.22 + currentY * 0.35;
      accentShard.rotation.y = t * 0.18 + currentX * 0.35;
      accentShard.position.x = -2.9 + currentX * 0.35;

      renderer.render(scene, camera);
      window.requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener("resize", () => {
      const w = hero.clientWidth || window.innerWidth;
      const h = hero.clientHeight || 680;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
  }

  // --- 6. GSAP ScrollTrigger Night-to-Day Transition ---
  function initNightToDayScroll() {
    if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined" || prefersReduced) {
      return;
    }

    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    const rootStyle = document.documentElement.style;
    const state = { progress: 0 };

    // Interpolate RGB between night dusk sky -> warm daylight sky
    const lerp = (a, b, t) => Math.round(a + (b - a) * t);
    const mixHex = (c1, c2, t) =>
      `rgb(${lerp(c1[0], c2[0], t)}, ${lerp(c1[1], c2[1], t)}, ${lerp(c1[2], c2[2], t)})`;

    const nightTop = [18, 16, 43];      // #12102b
    const nightMid = [47, 53, 95];      // #2f355f (dusk sky)
    const nightBot = [75, 63, 114];     // #4b3f72 (deep violet)

    const dayTop = [148, 179, 219];     // soft daylight sky
    const dayMid = [228, 235, 246];     // airy morning mist
    const dayBot = [247, 239, 231];     // warm dawn white

    gsap.to(state, {
      progress: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "#main-content",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6
      },
      onUpdate: () => {
        const p = state.progress;
        rootStyle.setProperty("--ha-sky-top", mixHex(nightTop, dayTop, p));
        rootStyle.setProperty("--ha-sky-mid", mixHex(nightMid, dayMid, p));
        rootStyle.setProperty("--ha-sky-bottom", mixHex(nightBot, dayBot, p));
        rootStyle.setProperty("--ha-day-progress", p.toFixed(3));
      }
    });
  }

  // --- 7. Button Micro-Interactions (Success State on Action Buttons) ---
  function initButtonMicroInteractions() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn, .ha-filter-btn");
      if (!btn || btn.classList.contains("ha-filter-btn")) return;

      btn.classList.add("is-success");
      window.setTimeout(() => {
        btn.classList.remove("is-success");
      }, 1100);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThreeHero();
    initNightToDayScroll();
    initButtonMicroInteractions();
  });
})();

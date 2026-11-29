import { useEffect, useRef, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { createFileRoute } from "@tanstack/react-router";
import glassCSS from "../styles/glass.css?raw";
import capturedCSS from "../styles/pages/index.css?raw";
import { Button } from "@/components/ui/button";
import { Pause, Play, RotateCcw } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Circuit Survivors | NRL Team 157" }, { name: "description", content: "Circuit Survivors, NRL Team 157: seven students building, testing and competing in robotics." }, { property: "og:title", content: "Circuit Survivors | NRL Team 157" }, { property: "og:description", content: "Circuit Survivors, NRL Team 157: seven students building, testing and competing in robotics." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "data-site-import-popup-incomplete": "document-menu-ownership" } } },
  component: Index,
});

function Index() {
  const [image, setImage] = useState<{ src: string; alt: string } | null>(null);
  return (
    <>
      <style>{capturedCSS}</style>
      <style>{glassCSS}</style>
      <ImportedHeader />
      <main onClick={(event) => {
 const target = event.target; if (!(target instanceof Element)) return;
 const button = target.closest('button[aria-label^="Enlarge:"]');
 const photo = button?.querySelector('img'); if (photo) setImage({ src: photo.getAttribute('src') ?? '', alt: photo.alt });
 }} className="page min-h-[70vh]" style={{ opacity: "1" }}>
        <ImportedSectionCircuitSurvivors />
        <section className="logo3d-sec">
          <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2">
            <div>
              <p className="hero-x-tag">// core.identity</p>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">The Circuit Survivors core</h2>
              <p className="mt-4 max-w-md leading-7 text-slate-300">Our emblem, rebuilt in 3D. Drag to spin it, move your mouse to tilt it, and point at it to power it up.</p>
            </div>
            <InteractiveCore />
          </div>
        </section>
        <ImportedSectionWhoWeAre />
        <ImportedSectionWhereWeAreGoing />
        <ImportedSectionFivePrototypesOneSurvivor />
        <section className="bg-ice py-16 sm:py-20">
          <div className="wrap">
            <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
              <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">How we work</h2>
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="reveal in" style={{ transitionDelay: "0ms" }}>
                <p className="my-3 leading-7 text-slate-600">Every change to a subsystem is checked against wiring, code and driving before the next test. After a failed test, we change one variable, repeat the trial and record the result. Between us, we have built five prototypes since 12/10/26, and each stage was tested before the next capability was added. Two stages, P3 and P4, were built on the same day (22/10/26) because the mechanical integration and the electronics mounting were planned together.</p>
              </div>
              <div className="reveal in card p-6" style={{ transitionDelay: "100ms" }}>
                <h3 className="font-bold">At a glance</h3>
                <ul className={"my-4 \x73pace-y-2"}>
                  <li className="flex gap-3 leading-7 text-slate-600">
                    <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                    <span>7 minds, 1 mission. Seven members with seven distinct roles, all pointed at one objective: pick up, line up, place.</span>
                  </li>
                  <li className="flex gap-3 leading-7 text-slate-600">
                    <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                    <span>5 prototypes, 1 survivor. Five dated builds, from Prototype 1 (P1) on 12/10/26 to Prototype 5 (P5) on 09/11/26. Each version was tested before the next capability was added.</span>
                  </li>
                  <li className="flex gap-3 leading-7 text-slate-600">
                    <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                    <span>157. The number we are taking to nationals.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <ImportedSectionExploreTheBuild />
        <ImportedSectionOnInstagram />
      </main>
      <ImportedPhotoDialog image={image} close={() => setImage(null)} />
      <ImportedFooterExplore />
      <div className="fx-ring" style={{ transform: "translate(768px, 432px)" }} aria-hidden="true">
        <span />
      </div>
      <ImportedAsideEditWithLovable />
    </>
  );
}

function ImportedHeader() {
 const [open, setOpen] = useState(false);
 const trigger = useRef<HTMLButtonElement>(null);
 const [progress, setProgress] = useState(0);
 useEffect(() => {
  const scroll = () => setProgress(100 * window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight));
  window.addEventListener('scroll', scroll, { passive: true }); return () => window.removeEventListener('scroll', scroll);
 }, []);
 useEffect(() => { const escape = (event: KeyboardEvent) => { if (event.key === 'Escape' && open) { setOpen(false); trigger.current?.focus(); } }; window.addEventListener('keydown', escape); return () => window.removeEventListener('keydown', escape); }, [open]);
  return (
    <header className={"sticky top-0 z-40 \x62g-navy/\x395 \x62ackdrop-blur \x62order-b \x62order-white/\x310"}>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a className="flex shrink-0 items-center gap-3 text-white" aria-current="page" href="/">
          <img className={"block h-10 w-10 shrink-0 rounded-full object-cover \x6fbject-center \x72ing-2 \x72ing-sky2/\x360 \x73hadow-[\x30_0_16px_rgb(\x356_189_248/.\x35)]"} src="/site-assets/a6134a1affc6d492.jpg" alt="Circuit Survivors logo" />
          <span className="leading-tight">
            <span className="block font-extrabold tracking-tight">Circuit Survivors</span>
            <span className="block text-[11px] font-semibold tracking-[.18em] text-sky2">NRL TEAM 157</span>
          </span>
        </a>
        <nav className={"hidden \x6cg:\x66lex items-center gap-1"} aria-label="Main">
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-white \x62g-white/\x310"} aria-current="page" href="/">Home<span className={"absolute \x69nset-x-3 -bottom-px h-0.5 bg-sky2"} /></a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/team">Team</a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/robot">Robot</a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/drive-lab">Drive Lab</a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/strategy">Strategy</a>
        </nav>
        <button className={"\x6cg:\x68idden text-white p-2 cursor-pointer"} ref={trigger} onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label="Toggle menu">
          <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="24" width="24" xmlns="http://www.w3.org/2000/svg">
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>
      </div>
      {open && (<nav aria-label="Mobile" className="mobile-glass-nav wrap pb-4"><a className="mobile-glass-link" href="/" onClick={() => setOpen(false)}>Home</a><a className="mobile-glass-link" href="/team" onClick={() => setOpen(false)}>Team</a><a className="mobile-glass-link" href="/robot" onClick={() => setOpen(false)}>Robot</a><a className="mobile-glass-link" href="/drive-lab" onClick={() => setOpen(false)}>Drive Lab</a><a className="mobile-glass-link" href="/strategy" onClick={() => setOpen(false)}>Strategy</a></nav>)}
      <div className={"absolute bottom-0 left-0 h-0.5 \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} style={{ width: `${progress}%` }} />
    </header>
  );
}

function InteractiveCore() {
  const mount = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const reset = useRef<(() => void) | null>(null);
  const [isPaused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};
    async function start() {
      const THREE = await import('three');
      const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');
      if (disposed || !host) return;
      const styles = getComputedStyle(document.documentElement);
      const token = (name: string) => new THREE.Color(styles.getPropertyValue(name).trim());
      // CSS OKLCH is converted by the browser before reaching Three's color parser.
      const resolved = (name: string) => {
        const probe = document.createElement('span');
        probe.style.color = `var(${name})`; host.append(probe);
        const value = getComputedStyle(probe).color;
        const ctx = document.createElement('canvas').getContext('2d');
        if (!ctx) { probe.remove(); return token(name); }
        ctx.fillStyle = value; ctx.fillRect(0, 0, 1, 1);
        const pixels = ctx.getImageData(0, 0, 1, 1).data;
        probe.remove();
        return new THREE.Color((pixels[0] ?? 0) / 255, (pixels[1] ?? 0) / 255, (pixels[2] ?? 0) / 255).convertSRGBToLinear();
      };
      const blue = resolved('--glass-blue');
      const frost = resolved('--glass-frost');
      const deep = resolved('--glass-deep');
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.domElement.setAttribute('aria-label', 'Interactive Circuit Survivors 3D core');
      host.append(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
      camera.position.set(.5, .3, 7.2);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enablePan = false; controls.enableZoom = false; controls.enableDamping = true;
      controls.saveState();
      const core = new THREE.Group(); scene.add(core);
      scene.add(new THREE.HemisphereLight(frost, deep, 2.2));
      const light = new THREE.DirectionalLight(frost, 5); light.position.set(3, 4, 5); scene.add(light);
      const fill = new THREE.PointLight(blue, 18); fill.position.set(-3, -1, 3); scene.add(fill);
      const metal = new THREE.MeshStandardMaterial({ color: deep, metalness: .7, roughness: .28 });
      const glow = new THREE.MeshStandardMaterial({ color: blue, emissive: blue, emissiveIntensity: 1.1, metalness: .25, roughness: .3 });
      const wire = new THREE.MeshBasicMaterial({ color: frost, wireframe: true, transparent: true, opacity: .65 });
      const sphere = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 1), wire); core.add(sphere);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(.83, .83, .38, 64), metal);
      body.rotation.x = Math.PI / 2; core.add(body);
      const texture = await new THREE.TextureLoader().loadAsync('/site-assets/a6134a1affc6d492.jpg');
      if (disposed) { texture.dispose(); renderer.dispose(); controls.dispose(); return; }
      texture.colorSpace = THREE.SRGBColorSpace;
      for (const direction of [1, -1]) {
        const face = new THREE.Mesh(new THREE.CircleGeometry(.82, 64), new THREE.MeshStandardMaterial({ map: texture, roughness: .4, emissive: frost, emissiveMap: texture, emissiveIntensity: .3 }));
        face.position.z = .2 * direction; if (direction < 0) face.rotation.y = Math.PI; core.add(face);
      }
      const rings: import('three').Mesh[] = [];
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.48 + i * .18, i === 2 ? .018 : .035, 8, 100), glow);
        ring.rotation.set(i * .55, i * .3, 0); rings.push(ring); core.add(ring);
      }
      for (let i = 0; i < 20; i++) {
        const node = new THREE.Mesh(new THREE.BoxGeometry(.055, .16, .08), metal);
        const angle = i * Math.PI / 10; node.position.set(Math.cos(angle) * 1.7, Math.sin(angle) * 1.7, 0); node.rotation.z = angle; core.add(node);
      }
      let powered = false, dragging = false, tiltX = 0, tiltY = 0;
      const enter = () => { powered = true; };
      const leave = () => { powered = false; tiltX = 0; tiltY = 0; };
      const move = (event: PointerEvent) => { if (dragging || event.pointerType === 'touch') return; const bounds = host.getBoundingClientRect(); tiltX = ((event.clientY - bounds.top) / bounds.height - .5) * .25; tiltY = ((event.clientX - bounds.left) / bounds.width - .5) * .25; };
      const down = () => { dragging = true; };
      const up = () => { dragging = false; };
      host.addEventListener('pointerenter', enter); host.addEventListener('pointerleave', leave);
      host.addEventListener('pointermove', move);
      controls.addEventListener('start', down); controls.addEventListener('end', up);
      const resize = new ResizeObserver(() => { const { width, height } = host.getBoundingClientRect(); if (!width || !height) return; renderer.setSize(width, height); camera.aspect = width / height; camera.updateProjectionMatrix(); }); resize.observe(host);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const timer = new THREE.Timer();
      reset.current = () => { controls.reset(); core.rotation.set(0, 0, 0); };
      renderer.setAnimationLoop(() => {
        timer.update();
        const dt = Math.min(timer.getDelta(), .05);
        if (!paused.current && !reduced && !dragging) { core.rotation.y += dt * .18; sphere.rotation.z += dt * .1; rings.forEach((ring, i) => { ring.rotation.x += dt * .12 * (i + 1); }); }
        glow.emissiveIntensity += ((powered ? 2.4 : 1.1) - glow.emissiveIntensity) * Math.min(1, dt * 5);
        core.rotation.x += (tiltX - core.rotation.x) * Math.min(1, dt * 4);
        core.rotation.z += (tiltY - core.rotation.z) * Math.min(1, dt * 4);
        controls.update(); renderer.render(scene, camera); host.dataset['sceneReady'] = 'true';
      });
      cleanup = () => { resize.disconnect(); renderer.setAnimationLoop(null); timer.dispose(); controls.dispose(); host.removeEventListener('pointerenter', enter); host.removeEventListener('pointerleave', leave); host.removeEventListener('pointermove', move); scene.traverse(object => { if (object instanceof THREE.Mesh) { object.geometry.dispose(); const materials = Array.isArray(object.material) ? object.material : [object.material]; materials.forEach(material => material.dispose()); } }); texture.dispose(); renderer.dispose(); renderer.domElement.remove(); reset.current = null; };
    }
    void start().catch(() => { if (!disposed) setFailed(true); });
    return () => { disposed = true; cleanup(); };
  }, []);
  return <div className="core-experience">
    <div className="core-canvas" ref={mount} role="img" aria-label="Circuit Survivors core, draggable 3D emblem">{failed && <img src="/site-assets/54c3391a9f5aa3f1.webp" alt="Circuit Survivors core" />}</div>
    <div className="core-controls">
      <Button variant="ghost" size="icon" title={isPaused ? 'Resume rotation' : 'Pause rotation'} aria-label={isPaused ? 'Resume rotation' : 'Pause rotation'} aria-pressed={isPaused} onClick={() => { paused.current = !paused.current; setPaused(paused.current); }}>{isPaused ? <Play /> : <Pause />}</Button>
      <Button variant="ghost" size="icon" title="Reset core view" aria-label="Reset core view" onClick={() => reset.current?.()}><RotateCcw /></Button>
    </div>
  </div>;
}

function ImportedSectionCircuitSurvivors() {
  return (
    <section className="hero-x">
      <img className="hero-x-photo [mask-image:linear-gradient(90deg,rgba(0,0,0,0),rgb(0,0,0)_30%)]" style={{ transform: "scale(1)" }} src="/site-assets/448db75ed78794d8.jpg" alt="Circuit Survivors on stage with the HYPERDRIVE 2026 Runner-Up trophy" />
      <div className="hero-x-shade mix-blend-normal" />
      <div className="hero-x-wave mix-blend-screen" aria-hidden="true" />
      <div className="wrap relative z-10 flex min-h-[calc(100vh-4rem)] flex-col justify-end pb-14 pt-24">
        <div className="hero-x-big" aria-hidden="true">157</div>
        <p className="hero-x-tag"><svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" /></svg> Runner-Up · NRL HYPERDRIVE 2026</p>
        <h1 className="hero-x-title t3d mt-5" aria-label="Circuit Survivors"><span className="t3d-stage" aria-hidden="true"><span className="t3d-line" data-text="Circuit"><span className="t3d-face">Circuit</span></span><span className="t3d-line" data-text="Survivors"><span className="t3d-face">Survivors</span></span><span className="t3d-rule" /></span></h1>
        <span className="hero-x-pill mt-4">Team 157 · SJPUC Bangalore</span>
        <p className="mt-5 max-w-lg leading-7 text-slate-300">Seven students, one robot and a shared goal: build something dependable enough to complete a match and capable enough to score.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-primary" href="/robot">Meet our robot <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          <a className="btn btn-ghost" href="/team"><svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg> Meet the team</a>
        </div>
      </div>
      <div className="hero-x-dots" aria-hidden="true">
        <i className="on" />
        <i />
        <i />
        <i />
        <i />
      </div>
    </section>
  );
}

function ImportedSectionWhoWeAre() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Who we are</h2>
        </div>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div className="reveal in" style={{ transitionDelay: "0ms" }}>
            <p className="my-3 leading-7 text-slate-600">We are Circuit Survivors, NRL Team 157, a team of seven students from St. Joseph’s Pre-University College, Bangalore. Each member owns a defined part of the journey, from mechanical construction and electrical wiring to firmware, match strategy, driving, media and design. We work as one build team, test as one drive team and learn from every iteration.</p>
            <p className="my-3 leading-7 text-slate-600">The team is deliberately cross-disciplinary. The robot must be strong enough to survive repeated testing, wired cleanly enough to be diagnosed quickly, programmed precisely enough to be driven with confidence, and explained clearly enough that a reviewer can follow every decision. No single person can do all of that well, so every lane has an owner and every owner knows which other lanes depend on their work.</p>
            <a className="btn btn-light mt-4" href="/team">Meet the people <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
          </div>
          <div className={"reveal in \x73pace-y-4"} style={{ transitionDelay: "120ms" }}>
            <figure className="">
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: Selected for the nationals at VJTI, conducted by The Innovation Story.">
                <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/576cf46cf09ececf.jpg" alt="Selected for the nationals at VJTI, conducted by The Innovation Story." loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">Selected for the nationals at VJTI, conducted by The Innovation Story.</figcaption>
            </figure>
            <figure className="">
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: Team 157 gathered around the robot at the workbench.">
                <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/2089b1c32c58d253.jpg" alt="Team 157 gathered around the robot at the workbench." loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">Team 157 gathered around the robot at the workbench.</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWhereWeAreGoing() {
  return (
    <section className="bg-deep text-white py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Where we are going</h2>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.3fr_.7fr]">
          <div className={"reveal in text-slate-200 [&\x5fp]:\x74ext-slate-300"} style={{ transitionDelay: "0ms" }}>
            <p className="my-3 leading-7 text-slate-600">Circuit Survivors has been selected for the NRL national round at VJTI (Veermata Jijabai Technological Institute, Mumbai), conducted by The Innovation Story. We are going there to win, and we want to say that plainly. It is not a slogan; it is the standard we have used to judge every decision since the first prototype.</p>
            <p className="my-3 leading-7 text-slate-600">For us, winning is not a single lucky run. It is a robot that behaves the same way on its fortieth attempt as on its first; a driver who knows every control by instinct; a strategy rehearsed until it is almost boring; and a portfolio that explains each choice honestly, including what is still unmeasured. Teams that reach nationals are all capable. The ones that finish on top are usually the ones that make the fewest mistakes, and that is the team we are working to be.</p>
          </div>
          <div className="reveal in mx-auto w-full max-w-xs" style={{ transitionDelay: "120ms" }}>
            <figure className={"[&\x5ffigcaption]:\x74ext-center [&\x5ffigcaption]:\x74ext-sky-200"}>
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: HYPERDRIVE 2026 Runner-Up trophy">
                <img className={"aspect-[4/5] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/ec2c48b4bf0b04d1.jpg" alt="HYPERDRIVE 2026 Runner-Up trophy" loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">HYPERDRIVE 2026 Runner-Up trophy</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionFivePrototypesOneSurvivor() {
  const [stage, setStage] = useState(4);
  const panels = [<div role={"tabpanel"} className={"page card mt-6 p-6 sm:p-8"}><h3 className={"text-lg font-bold"}>{"Prototype 1 (P1), 12/10/26: the base and arm"}</h3><p className={"my-3 leading-7 text-slate-600"}><strong className={"font-semibold text-ink"}>{"Build result:"}</strong>{" building the base and arm."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Why it comes first. Everything else mounts onto the base, so it has to exist before anything can be attached, and its size and layout set the limits for the rest of the design. The arm is built alongside it because the arm’s mounting position affects how the base must be laid out."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Key ideas. A base must be stiff, so that it does not twist under load, and wide enough to be stable when the arm is extended. An arm is a lever: a rigid link that pivots at one end. The longer it is, the further it reaches and the more it loads its pivot."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Questions this stage answers. Is the base square and rigid? Do the wheel positions leave room for the arm to move? Does the arm pivot freely?"}</p></div>,<div role={"tabpanel"} className={"page card mt-6 p-6 sm:p-8"}><h3 className={"text-lg font-bold"}>{"Prototype 2 (P2), 16/10/26: the gripper and the four motors"}</h3><p className={"my-3 leading-7 text-slate-600"}><strong className={"font-semibold text-ink"}>{"Build result:"}</strong>{" building the gripper and testing the four DC motors."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Why it comes here. The gripper is the part that actually touches the roll, so it is built early to check that it can hold one. Motors are tested before they are buried inside the structure, because a faulty or reversed motor is much harder to fix once everything is assembled."}</p><p className={"my-3 leading-7 text-slate-600"}>{"What a motor test involves. At low power, each motor is checked for correct direction, smooth running, abnormal noise and consistency with the other three. Matching behaviour across all four motors matters, because mismatched motors make a robot drift to one side."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Questions this stage answers. Do all four motors turn the right way? Does the gripper hold a roll without crushing or dropping it?"}</p></div>,<div role={"tabpanel"} className={"page card mt-6 p-6 sm:p-8"}><h3 className={"text-lg font-bold"}>{"Prototype 3 (P3), 22/10/26: attaching the arm and gripper"}</h3><p className={"my-3 leading-7 text-slate-600"}><strong className={"font-semibold text-ink"}>{"Build result:"}</strong>{" attaching the arm and gripper to the base."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Why it matters. This is the first full mechanical integration: parts that were built separately now have to work together. Adding an arm raises the weight high on the robot, which moves the centre of mass (the balance point) upward and can make the robot easier to tip. The arm must also swing without hitting the wheels, wires or the base."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Questions this stage answers. Does the mounting hold when the arm moves? Is the robot still stable with the arm raised and lowered? Is the arm’s sweep clear of everything?"}</p></div>,<div role={"tabpanel"} className={"page card mt-6 p-6 sm:p-8"}><h3 className={"text-lg font-bold"}>{"Prototype 4 (P4), 22/10/26: motor driver and Hexa Command Hub"}</h3><p className={"my-3 leading-7 text-slate-600"}><strong className={"font-semibold text-ink"}>{"Build result:"}</strong>{" fixing the motor driver and Hexa Command Hub to the base."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Why it matters. This stage puts the electronics on the robot. It happened on the same day as P3, which shows that the mechanical integration and the electronics mounting were planned together. Electronics must be fixed securely so that vibration does not loosen connectors, kept reachable so that ports and buttons can be used, and kept clear of moving parts."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Questions this stage answers. Are the boards firmly mounted? Can every connector be reached? Is there a clear path for wires to travel without touching the arm or wheels?"}</p></div>,<div role={"tabpanel"} className={"page card mt-6 p-6 sm:p-8"}><h3 className={"text-lg font-bold"}>{"Prototype 5 (P5), 09/11/26: cargo bay and optimised code"}</h3><p className={"my-3 leading-7 text-slate-600"}><strong className={"font-semibold text-ink"}>{"Build result:"}</strong>{" added the cargo bay mechanism and optimised the code."}</p><p className={"my-3 leading-7 text-slate-600"}>{"What changed. The cargo bay is a payload mechanism, a way to carry the roll on board. It is operated by a servo, so it needed both a mechanical structure and an electrical connection. Optimising code generally means making the program cleaner, safer or more responsive, for example by tuning constants or simplifying logic."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Questions this stage answers. Does the cargo bay work reliably with the arm and gripper? Did the code change improve driving and arm motion?"}</p></div>];
  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Five prototypes, one survivor</h2>
          <p className="mt-3 leading-7 text-muted">Select a stage to see what was built and what it had to prove.</p>
        </div>
        <div className="reveal in" style={{ transitionDelay: "0ms" }}>
          <div>
            <div className="grid gap-2 sm:grid-cols-5" role="tablist" aria-label="Prototype stages">
              <button className={"rounded-xl \x62order p-4 text-left transition cursor-pointer \x62order-blue-100 bg-white \x68over:\x62order-electric"} onClick={() => setStage(0)} role="tab" aria-selected={stage === 0}>
                <span className="flex items-baseline justify-between">
                  <span className="text-2xl font-extrabold">P1</span>
                  <span className="text-[11px] opacity-70">start</span>
                </span>
                <span className="mt-1 block text-sm font-semibold">12/10/26</span>
                <span className="mt-1 block text-xs leading-5 opacity-80">Base and arm</span>
              </button>
              <button className={"rounded-xl \x62order p-4 text-left transition cursor-pointer \x62order-blue-100 bg-white \x68over:\x62order-electric"} onClick={() => setStage(1)} role="tab" aria-selected={stage === 1}>
                <span className="flex items-baseline justify-between">
                  <span className="text-2xl font-extrabold">P2</span>
                  <span className="text-[11px] opacity-70">+4 days</span>
                </span>
                <span className="mt-1 block text-sm font-semibold">16/10/26</span>
                <span className="mt-1 block text-xs leading-5 opacity-80">Gripper built, four motors tested</span>
              </button>
              <button className={"rounded-xl \x62order p-4 text-left transition cursor-pointer \x62order-blue-100 bg-white \x68over:\x62order-electric"} onClick={() => setStage(2)} role="tab" aria-selected={stage === 2}>
                <span className="flex items-baseline justify-between">
                  <span className="text-2xl font-extrabold">P3</span>
                  <span className="text-[11px] opacity-70">+6 days</span>
                </span>
                <span className="mt-1 block text-sm font-semibold">22/10/26</span>
                <span className="mt-1 block text-xs leading-5 opacity-80">Arm and gripper attached</span>
              </button>
              <button className={"rounded-xl \x62order p-4 text-left transition cursor-pointer \x62order-blue-100 bg-white \x68over:\x62order-electric"} onClick={() => setStage(3)} role="tab" aria-selected={stage === 3}>
                <span className="flex items-baseline justify-between">
                  <span className="text-2xl font-extrabold">P4</span>
                  <span className="text-[11px] opacity-70">same day</span>
                </span>
                <span className="mt-1 block text-sm font-semibold">22/10/26</span>
                <span className="mt-1 block text-xs leading-5 opacity-80">Motor driver and Hexa Command Hub fixed</span>
              </button>
              <button className={"rounded-xl \x62order p-4 text-left transition cursor-pointer \x62order-electric bg-electric text-white \x73hadow-lg"} onClick={() => setStage(4)} role="tab" aria-selected={stage === 4}>
                <span className="flex items-baseline justify-between">
                  <span className="text-2xl font-extrabold">P5</span>
                  <span className="text-[11px] opacity-70">+18 days</span>
                </span>
                <span className="mt-1 block text-sm font-semibold">09/11/26</span>
                <span className="mt-1 block text-xs leading-5 opacity-80">Cargo bay added, code optimised</span>
              </button>
            </div>
            <div className={"mt-3 h-1.5 \x72ounded bg-blue-100"}>
              <div className={"h-full \x72ounded \x62g-gradient-to-r \x66rom-royal \x74o-sky2 transition-all duration-500"} style={{ width: "100%" }} />
            </div>
            {panels[stage]}
            <p className="mt-4 text-sm text-muted">P1 to P5 spans 28 days, and P5 is the current build. Dates are in DD/MM/YY format.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionExploreTheBuild() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Explore the build</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="reveal in h-full" style={{ transitionDelay: "0ms" }}>
            <a className="card lift group flex h-full flex-col p-5" href="/team">
              <svg className="text-electric" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="26" width="26" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <h3 className="mt-4 font-bold">Meet the team</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">Seven members with seven distinct roles, guided by three mentors.</p>
              <svg className={"mt-4 text-electric transition \x67roup-hover:\x74ranslate-x-1"} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
          <div className="reveal in h-full" style={{ transitionDelay: "70ms" }}>
            <a className="card lift group flex h-full flex-col p-5" href="/robot">
              <svg className="text-electric" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="26" width="26" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 8V4H8" />
                <rect width="16" height="12" x="4" y="8" rx="2" />
                <path d="M2 14h2" />
                <path d="M20 14h2" />
                <path d="M15 13v2" />
                <path d="M9 13v2" />
              </svg>
              <h3 className="mt-4 font-bold">Explore the robot</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">Tap through every major part, from chassis to cargo bay.</p>
              <svg className={"mt-4 text-electric transition \x67roup-hover:\x74ranslate-x-1"} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
          <div className="reveal in h-full" style={{ transitionDelay: "140ms" }}>
            <a className="card lift group flex h-full flex-col p-5" href="/drive-lab">
              <svg className="text-electric" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="26" width="26" xmlns="http://www.w3.org/2000/svg">
                <line x1="6" x2="10" y1="11" y2="11" />
                <line x1="8" x2="8" y1="9" y2="13" />
                <line x1="15" x2="15.01" y1="12" y2="12" />
                <line x1="18" x2="18.01" y1="10" y2="10" />
                <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
              </svg>
              <h3 className="mt-4 font-bold">Try the Drive Lab</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">Operate the controls: drive, turn, arm and gripper presets.</p>
              <svg className={"mt-4 text-electric transition \x67roup-hover:\x74ranslate-x-1"} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
          <div className="reveal in h-full" style={{ transitionDelay: "210ms" }}>
            <a className="card lift group flex h-full flex-col p-5" href="/strategy">
              <svg className="text-electric" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="26" width="26" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
              </svg>
              <h3 className="mt-4 font-bold">See the match plan</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">Five-step cycle, three phases, checklists and metrics.</p>
              <svg className={"mt-4 text-electric transition \x67roup-hover:\x74ranslate-x-1"} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

function ImportedSectionOnInstagram() {
  return (
    <section className="bg-ice py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">On Instagram</h2>
          <p className="mt-3 leading-7 text-muted">At the time of writing, the profile has 6 posts, 3 reels and 38 followers. Our posts and reels have reached an audience of over 28k views overall.</p>
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <ul className={"my-4 \x73pace-y-2"}>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Build updates:</strong>{" "}Prototype milestones, chassis changes, mechanism assembly and the progress from one version to the next.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Testing in motion:</strong>{" "}Short clips of driving practice, intake trials, arm movement and repeatable pickup-and-placement attempts.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Team and competition:</strong>{" "}Team moments, preparation, learning from tests and updates as Circuit Survivors represents Team 157.</span>
              </li>
            </ul>
          </div>
          <a className="btn btn-primary" href="https://www.instagram.com/circuitsurvivors_nrl157/" rel="noreferrer" target="_blank"><svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>{" "}@circuitsurvivors_nrl157</a>
        </div>
      </div>
    </section>
  );
}

function ImportedFooterExplore() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img className="h-12 w-12 rounded-full object-cover" src="/site-assets/a6134a1affc6d492.jpg" alt="" />
            <p className="text-lg font-extrabold text-white">Circuit Survivors · Team 157</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6">St. Joseph’s Pre-University College, Bangalore. National Robotics League, NRL 2026. Pick up. Line up. Place.</p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-bold text-white">Explore</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            <li>
              <a className="hover:text-sky2" aria-current="page" href="/">Home</a>
            </li>
            <li>
              <a className="hover:text-sky2" href="/team">Team</a>
            </li>
            <li>
              <a className="hover:text-sky2" href="/robot">Robot</a>
            </li>
            <li>
              <a className="hover:text-sky2" href="/drive-lab">Drive Lab</a>
            </li>
            <li>
              <a className="hover:text-sky2" href="/strategy">Strategy</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-bold text-white">Follow the build</h2>
          <a className="inline-flex items-center gap-2 text-sm break-all hover:text-sky2" href="https://www.instagram.com/circuitsurvivors_nrl157/" rel="noreferrer" target="_blank"><svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>{" "}@circuitsurvivors_nrl157</a>
          <button onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })} className="btn btn-ghost mt-6"><svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg> Back to top</button>
        </div>
      </div>
      <div className={"\x62order-t \x62order-white/\x310"}>
        <p className="wrap py-5 text-xs text-slate-400">© 2026 Circuit Survivors, NRL Team 157.</p>
      </div>
    </footer>
  );
}

function ImportedAsideEditWithLovable() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <aside id="lovable-badge" role="complementary" dir="ltr" lang="en" aria-label="Edit with Lovable"><a aria-label="Edit with Lovable" href="https://lovable.dev/projects/lovp_072mre51nn8ntbjpag79n6t80z?utm_source=lovable-badge" id="lovable-badge-cta" rel="noopener nofollow" target="_blank">{"\n\t\t"}<span id="lovable-badge-text">Edit with</span>{"\n\t\t"}<span id="lovable-badge-logo"><svg xmlns="http://www.w3.org/2000/svg" width="52" height="16" fill="none" viewBox="0 0 52 16">{"\n  "}<path fill="#FCFBF8" fillRule="evenodd" d="M20.318 5.25c.643 0 1.206.14 1.69.418a2.81 2.81 0 0 1 1.118 1.191c.266.513.4 1.115.4 1.807s-.134 1.296-.4 1.812a2.81 2.81 0 0 1-1.118 1.193c-.484.278-1.047.418-1.69.418s-1.208-.14-1.695-.418a2.85 2.85 0 0 1-1.125-1.193c-.262-.516-.393-1.12-.393-1.812s.131-1.294.393-1.807a2.848 2.848 0 0 1 1.125-1.191c.487-.279 1.052-.418 1.695-.418Zm0 1.425c-.27 0-.504.076-.7.228-.193.147-.34.37-.443.67-.102.295-.153.66-.153 1.093 0 .435.05.801.153 1.1.102.3.25.524.443.676.196.147.43.22.7.22.27 0 .502-.073.694-.22.193-.152.341-.375.443-.67.103-.299.153-.667.153-1.106 0-.65-.112-1.145-.337-1.481a1.08 1.08 0 0 0-.953-.51ZM32.7 5.25c.61 0 1.127.1 1.549.3.422.197.74.48.953.849.217.368.325.809.325 1.32v2.704c0 .29.02.562.062.812.044.245.108.4.19.466V12h-1.935a5.895 5.895 0 0 1-.105-.684 7.745 7.745 0 0 1-.02-.228 2.293 2.293 0 0 1-.151.203c-.205.242-.47.437-.793.584-.32.143-.685.215-1.094.215-.406 0-.77-.08-1.094-.24a1.845 1.845 0 0 1-.756-.682 1.984 1.984 0 0 1-.27-1.045c0-.606.178-1.069.535-1.388.356-.324.87-.534 1.542-.633l1.125-.16c.225-.032.403-.074.534-.123a.622.622 0 0 0 .288-.196.549.549 0 0 0 .093-.327.65.65 0 0 0-.11-.367.702.702 0 0 0-.32-.27c-.14-.07-.31-.105-.51-.105-.32 0-.576.083-.768.251-.193.164-.298.39-.314.676h-1.923c.016-.434.147-.82.393-1.155.25-.34.596-.604 1.039-.792.442-.189.954-.283 1.535-.283Zm.99 3.498a.98.98 0 0 1-.215.14 2.49 2.49 0 0 1-.584.178l-.473.092c-.315.061-.553.156-.713.283-.155.127-.233.305-.233.534 0 .23.084.412.252.547.168.135.383.203.645.203s.494-.058.694-.173c.201-.118.355-.282.461-.49.11-.21.166-.448.166-.714v-.6Zm4.526-2.375c.065-.125.138-.243.221-.349.197-.25.437-.44.719-.571.282-.135.6-.203.952-.203.528 0 .988.138 1.377.412.389.275.688.67.896 1.186.21.512.314 1.12.314 1.824 0 .7-.107 1.309-.32 1.825-.213.512-.518.906-.915 1.18-.393.275-.854.412-1.383.412-.352 0-.667-.062-.946-.184a1.832 1.832 0 0 1-.7-.554 2.2 2.2 0 0 1-.234-.383V12h-1.843V3h1.862v3.373Zm1.284.296c-.274 0-.51.085-.707.253-.192.163-.338.397-.436.7a3.376 3.376 0 0 0-.148 1.05c0 .406.05.759.148 1.058.098.299.243.53.436.694.197.164.433.246.707.246.279 0 .512-.082.7-.246.193-.164.336-.395.43-.694.099-.3.148-.652.148-1.058 0-.405-.05-.757-.147-1.056-.095-.299-.238-.53-.43-.694a1.015 1.015 0 0 0-.7-.253Zm9.416-1.419c.602 0 1.136.131 1.604.393.466.262.829.643 1.086 1.143.263.5.394 1.097.394 1.794 0 .25-.002.449-.006.596H47.51c.018.288.071.538.164.75a1.3 1.3 0 0 0 .491.596c.214.13.465.196.757.196.319 0 .583-.082.792-.246.209-.167.34-.403.393-.706h1.862a2.48 2.48 0 0 1-.485 1.235 2.54 2.54 0 0 1-1.051.805c-.439.188-.949.283-1.53.283-.655 0-1.225-.125-1.708-.375a2.672 2.672 0 0 1-1.13-1.143c-.267-.508-.4-1.137-.4-1.887 0-.712.14-1.327.418-1.843a2.86 2.86 0 0 1 1.155-1.186c.491-.27 1.051-.405 1.678-.405Zm-.044 1.345c-.274 0-.516.068-.725.203a1.29 1.29 0 0 0-.479.59 2.045 2.045 0 0 0-.132.498h2.562a1.873 1.873 0 0 0-.138-.602 1.061 1.061 0 0 0-.418-.516 1.243 1.243 0 0 0-.67-.173Z" clipRule="evenodd" />{"\n  "}<path fill="#FCFBF8" d="m26.605 9.995 1.342-4.566h1.924L27.628 12h-2.07l-2.33-6.57h1.98l1.397 4.565Zm-13.013.143h2.256c1.632 0 1.421 1.837 1.418 1.861h-5.603V3h1.93v7.138Zm31.516 1.861h-1.862V3h1.862v8.999Z" />{"\n  "}<path fill="url(#a)" fillRule="evenodd" d="M2.7 3c1.492 0 2.7 1.192 2.7 2.663v1.012h.9c1.49 0 2.7 1.192 2.7 2.662S7.791 12 6.3 12H0V5.663C0 4.193 1.209 3 2.7 3Z" clipRule="evenodd" />{"\n  "}<defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="matrix(-1.54236 7.07838 -10.231 -2.15602 4.627 5.022)" gradientUnits="userSpaceOnUse"><stop offset=".106" stopColor="#FE7B02" /><stop offset=".394" stopColor="#FE3F21" /><stop offset=".608" stopColor="#F858BC" /><stop offset=".929" stopColor="#575ECF" /></radialGradient></defs>{"\n"}</svg>{"\n\n"}</span>{"\n\t"}</a><span id="lovable-badge-divider" aria-hidden="true" /><button onClick={() => setDismissed(true)} id="lovable-badge-close" aria-label="Dismiss" title="Dismiss" type="button">{"\n\t\t"}<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16" aria-hidden="true">{"\n\t\t\t"}<path d="M10.646 4.646a.5.5 0 1 1 .707.708L8.707 8l2.646 2.646a.5.5 0 1 1-.707.707L8 8.707l-2.646 2.646a.5.5 0 1 1-.708-.707L7.293 8 4.646 5.354a.5.5 0 1 1 .708-.708L8 7.293l2.646-2.647Z" />{"\n\t\t"}</svg>{"\n\t"}</button></aside>
  );
}

function ImportedPhotoDialog({ image, close }: { image: { src: string; alt: string } | null; close: () => void }) {
 return <Dialog.Root open={Boolean(image)} onOpenChange={(open) => { if (!open) close(); }}><Dialog.Portal><Dialog.Overlay className="import-overlay" /><Dialog.Content className="import-dialog" aria-describedby={undefined}><Dialog.Title className="sr-only">{image?.alt}</Dialog.Title><Dialog.Close className="import-close" aria-label="Close">×</Dialog.Close>{image && <><img className="import-full-photo" src={image.src} alt={image.alt} /><p className="p-4 text-sm text-muted">{image.alt}</p></>}</Dialog.Content></Dialog.Portal></Dialog.Root>;
}

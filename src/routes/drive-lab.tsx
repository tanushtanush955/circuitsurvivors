import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { createFileRoute } from "@tanstack/react-router";
import glassCSS from "../styles/glass.css?raw";
import capturedCSS from "../styles/pages/drive-lab.css?raw";
import { Button } from '@/components/ui/button';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Hand, Unplug } from 'lucide-react';
import { createArena, stepArena, pickUpPeg, releasePeg } from '@/lib/robot-arena';

export const Route = createFileRoute("/drive-lab")({
  head: () => ({ meta: [{ title: "Drive Lab | Circuit Survivors | NRL Team 157" }, { name: "description", content: "Try Team 157’s robot control map with the interactive Drive Lab simulator." }, { property: "og:title", content: "Drive Lab | Circuit Survivors | NRL Team 157" }, { property: "og:description", content: "Try Team 157’s robot control map with the interactive Drive Lab simulator." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
        <section className={"\x67rid-bg hud-hero text-white"}>
          <div className={"wrap relative z-10 py-14 sm:py-20 pointer-events-none [&\x5fa]:\x70ointer-events-auto [&\x5fbutton]:\x70ointer-events-auto [&\x5finput]:\x70ointer-events-auto"}>
            <p className="mb-3 text-xs font-bold tracking-[.2em] text-sky2 uppercase"><span className="hud-blink">▮</span> Interactive</p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl" style={{ clipPath: "inset(0px 0% 0px 0px)", opacity: "1" } as CSSProperties}>Drive Lab</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">Try the real control map: left stick Y for drive speed, right stick X for turning, and D-pad presets for the arm and gripper.</p>
          </div>
        </section>
        <ImportedSectionDriveSimulator />
        <ImportedSectionWhyTheControlsAre />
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
        <a className="flex shrink-0 items-center gap-3 text-white" href="/">
          <img className={"block h-10 w-10 shrink-0 rounded-full object-cover \x6fbject-center \x72ing-2 \x72ing-sky2/\x360 \x73hadow-[\x30_0_16px_rgb(\x356_189_248/.\x35)]"} src="/site-assets/a6134a1affc6d492.jpg" alt="Circuit Survivors logo" />
          <span className="leading-tight">
            <span className="block font-extrabold tracking-tight">Circuit Survivors</span>
            <span className="block text-[11px] font-semibold tracking-[.18em] text-sky2">NRL TEAM 157</span>
          </span>
        </a>
        <nav className={"hidden \x6cg:\x66lex items-center gap-1"} aria-label="Main">
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/">Home</a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/team">Team</a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/robot">Robot</a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-white \x62g-white/\x310"} aria-current="page" href="/drive-lab">Drive Lab<span className={"absolute \x69nset-x-3 -bottom-px h-0.5 bg-sky2"} /></a>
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

function ImportedSectionDriveSimulator() {
 const [speed, setSpeed] = useState(0);
 const [turn, setTurn] = useState(0);
 const [arm, setArm] = useState(65);
 const [gripper, setGripper] = useState(45);
 const [position, setPosition] = useState(createArena);
 const arena = useRef(position);
 const apply = (next: ReturnType<typeof createArena>) => { arena.current = next; setPosition(next); };
 const pick = () => { setGripper(45); apply(pickUpPeg(arena.current, arm)); };
 const release = () => { setGripper(25); apply(releasePeg(arena.current)); };
 const left = Math.max(-1, Math.min(1, speed + turn));
 const right = Math.max(-1, Math.min(1, speed - turn));
 const stop = () => { setSpeed(0); setTurn(0); };
 const reset = () => { stop(); setArm(65); setGripper(45); apply(createArena()); };
 useEffect(() => {
  let frame = 0; let previous = performance.now();
  const animate = (now: number) => { const dt = Math.min((now - previous) / 1000, 0.05); previous = now;
   if (speed || turn) { const next = stepArena(arena.current, speed, turn, dt); arena.current = next; setPosition(next); }
   frame = requestAnimationFrame(animate);
  }; frame = requestAnimationFrame(animate); return () => cancelAnimationFrame(frame);
 }, [speed, turn]);
  return (
    <section className="bg-deep py-10 text-white" tabIndex={0} aria-label="Drive simulator" onKeyDown={(event) => {
 if (event.target instanceof HTMLInputElement) return;
 const key = event.key.toLowerCase(); if (!['w','s','a','d','e','arrowup','arrowdown','arrowleft','arrowright',' '].includes(key)) return;
 event.preventDefault(); if (key === 'w') setSpeed(1); if (key === 's') setSpeed(-1); if (key === 'a') setTurn(-1); if (key === 'd') setTurn(1);
 if (key === 'e' && !event.repeat) { if (arena.current.carrying) release(); else pick(); }
 if (key === 'arrowup') setArm(0); if (key === 'arrowdown') setArm(65); if (key === 'arrowleft') release(); if (key === 'arrowright') pick(); if (key === ' ') stop();
 }} onKeyUp={(event) => { if (['w','s'].includes(event.key.toLowerCase())) setSpeed(0); if (['a','d'].includes(event.key.toLowerCase())) setTurn(0); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) stop(); }}>
      <div className="wrap grid gap-5 lg:grid-cols-3">
        <div className={"rounded-2xl \x62order \x62order-white/\x310 bg-navy p-5 lg:col-span-2"}>
          <div className="arena-heading"><h2 className="font-bold">Peg Run</h2><span className="arena-score">{position.delivered ? '1 / 1 delivered' : '0 / 1 delivered'}</span></div>
          <svg className="robot-arena mt-3 w-full" viewBox="0 0 400 300" role="img" aria-label={`Robot arena: ${position.status}`}>
            <defs><pattern id="arena-grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" className="arena-grid" fill="none" /></pattern></defs>
            <rect width="400" height="300" fill="url(#arena-grid)" />
            <rect x="7" y="7" width="386" height="286" rx="6" className="arena-wall" />
            <rect x="20" y="220" width="85" height="60" rx="6" className="arena-start" /><text x="62" y="255" className="arena-label" textAnchor="middle">PIT</text>
            <circle cx="330" cy="60" r="32" className={`arena-target ${position.delivered ? 'is-delivered' : ''}`} />
            <text x="330" y="107" className="arena-label" textAnchor="middle">DROP ZONE</text>
            <line x1="0" x2="0" y1="0" y2="300" stroke="#1e3a66" />
            <line x1="50" x2="50" y1="0" y2="300" stroke="#1e3a66" />
            <line x1="100" x2="100" y1="0" y2="300" stroke="#1e3a66" />
            <line x1="150" x2="150" y1="0" y2="300" stroke="#1e3a66" />
            <line x1="200" x2="200" y1="0" y2="300" stroke="#1e3a66" />
            <line x1="250" x2="250" y1="0" y2="300" stroke="#1e3a66" />
            <line x1="300" x2="300" y1="0" y2="300" stroke="#1e3a66" />
            <line x1="350" x2="350" y1="0" y2="300" stroke="#1e3a66" />
            <line x1="400" x2="400" y1="0" y2="300" stroke="#1e3a66" />
            <line y1="0" y2="0" x1="0" x2="400" stroke="#1e3a66" />
            <line y1="50" y2="50" x1="0" x2="400" stroke="#1e3a66" />
            <line y1="100" y2="100" x1="0" x2="400" stroke="#1e3a66" />
            <line y1="150" y2="150" x1="0" x2="400" stroke="#1e3a66" />
            <line y1="200" y2="200" x1="0" x2="400" stroke="#1e3a66" />
            <line y1="250" y2="250" x1="0" x2="400" stroke="#1e3a66" />
            <line y1="300" y2="300" x1="0" x2="400" stroke="#1e3a66" />
            <g className="arena-peg" transform={`translate(${position.pegX} ${position.pegY})`}><ellipse cy="5" rx="10" ry="5" className="peg-shadow"/><rect x="-6" y="-9" width="12" height="16" rx="3"/><ellipse cy="-9" rx="6" ry="3" className="peg-top"/></g>
            <g transform={`translate(${position.x} ${position.y}) rotate(${position.angle})`}>
              <rect x="-16" y="-18" width="32" height="38" rx="4" fill="#2563EB" stroke="#bfdbfe" />
              <rect x="-23" y="-17" width="7" height="15" rx="2" fill="#e2e8f0" />
              <rect x="16" y="-17" width="7" height="15" rx="2" fill="#e2e8f0" />
              <rect x="-23" y="5" width="7" height="15" rx="2" fill="#e2e8f0" />
              <rect x="16" y="5" width="7" height="15" rx="2" fill="#e2e8f0" />
              <path d="M-12 -18 L-8 -30 M12 -18 L8 -30" stroke="#38BDF8" strokeWidth="3" />
            </g>
          </svg>
          <div className="arena-status" role="status">{position.status}</div>
          <div className="arena-actions"><Button onClick={pick} disabled={position.carrying || position.delivered}><Hand /> Pick up peg</Button><Button onClick={release} disabled={!position.carrying} variant="outline"><Unplug /> Release peg</Button></div>
        </div>
        <div className={"\x73pace-y-5 rounded-2xl \x62order \x62order-white/\x310 bg-navy p-5"}>
          <h2 className="font-bold">Gamepad</h2>
          <div className="arena-drive-pad">{([{ name: 'Drive forward', Icon: ArrowUp, speed: 1, turn: 0 }, { name: 'Turn left', Icon: ArrowLeft, speed: 0, turn: -1 }, { name: 'Reverse', Icon: ArrowDown, speed: -1, turn: 0 }, { name: 'Turn right', Icon: ArrowRight, speed: 0, turn: 1 }]).map(control => <Button key={control.name} variant="outline" size="icon" title={control.name} aria-label={control.name} onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); setSpeed(control.speed); setTurn(control.turn); }} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop}><control.Icon /></Button>)}</div>
          <label className="block text-sm">
            <span className="flex justify-between">
              <span>Left stick Y (speed)</span>
              <span className="font-mono text-sky2">{speed.toFixed(2)}</span>
            </span>
            <input className="w-full [accent-color:var(--color-electric)]" type="range" min="-1" max="1" step="0.05" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
          </label>
          <label className="block text-sm">
            <span className="flex justify-between">
              <span>Right stick X (turn)</span>
              <span className="font-mono text-sky2">{turn.toFixed(2)}</span>
            </span>
            <input className="w-full [accent-color:var(--color-electric)]" type="range" min="-1" max="1" step="0.05" value={turn} onChange={(event) => setTurn(Number(event.target.value))} />
          </label>
          <div className="flex items-center justify-between gap-4">
            <div className="grid grid-cols-3 gap-1">
              <button className={"grid h-12 w-12 place-items-center rounded-lg \x62order cursor-pointer transition \x61ctive:\x73cale-95 \x62order-white/\x320 \x62g-white/\x35 \x68over:\x62g-white/\x315 \x63ol-start-2"} onClick={() => setArm(0)} aria-label="D-pad up: arm raised" aria-pressed={arm === 0}>
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <path d="m18 15-6-6-6 6" />
                </svg>
              </button>
              <button className={"grid h-12 w-12 place-items-center rounded-lg \x62order cursor-pointer transition \x61ctive:\x73cale-95 \x62order-white/\x320 \x62g-white/\x35 \x68over:\x62g-white/\x315 \x63ol-start-1"} onClick={release} aria-label="D-pad left: gripper open" aria-pressed={gripper === 25}>
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button className={"grid h-12 w-12 place-items-center rounded-lg \x62order cursor-pointer transition \x61ctive:\x73cale-95 \x62order-sky2 bg-electric \x63ol-start-3"} onClick={pick} aria-label="D-pad right: gripper closed" aria-pressed={gripper === 45}>
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <button className={"grid h-12 w-12 place-items-center rounded-lg \x62order cursor-pointer transition \x61ctive:\x73cale-95 \x62order-sky2 bg-electric \x63ol-start-2"} onClick={() => setArm(65)} aria-label="D-pad down: arm lowered" aria-pressed={arm === 65}>
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
            <div className={"\x73pace-y-2"}>
              <button onClick={stop} className="btn btn-ghost w-full"><svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><rect width="18" height="18" x="3" y="3" rx="2" /></svg> Stop</button>
              <button onClick={reset} className="btn btn-ghost w-full"><svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg> Reset</button>
            </div>
          </div>
          <p className="text-xs leading-5 text-slate-400">Keyboard (after clicking in this area): W/S drive, A/D turn, arrow keys work the D-pad, Space stops.</p>
        </div>
        <div className={"rounded-2xl \x62order \x62order-white/\x310 bg-navy p-5"}>
          <h2 className="font-bold">Arm, servo S1</h2>
          <svg className="w-full" viewBox="0 0 220 150" role="img" aria-label={`Arm at ${arm} degrees`}>
            <rect x="20" y="115" width="110" height="18" rx="4" fill="#1d4ed8" />
            <g style={{ transform: `rotate(${arm === 0 ? -55 : 12}deg)`, transformOrigin: "70px 75px", transition: "transform 0.5s" } as CSSProperties}>
              <path d="M70 70 H170 M70 84 H170" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
              <path d="M170 62 V94 L190 88 M170 62 L190 68" stroke="#38BDF8" strokeWidth="6" fill="none" strokeLinecap="round" />
            </g>
            <path d="M70 76 V115" stroke="#94a3b8" strokeWidth="10" />
            <circle cx="70" cy="77" r="9" fill="#0A192F" stroke="#38BDF8" strokeWidth="3" />
          </svg>
          <p className="text-sm"><span className="font-mono text-sky2">{arm}°</span> {arm === 0 ? "raised" : "lowered"}</p>
        </div>
        <div className={"rounded-2xl \x62order \x62order-white/\x310 bg-navy p-5"}>
          <h2 className="font-bold">Gripper, servo S2</h2>
          <svg className="w-full" viewBox="0 0 220 150" role="img" aria-label={`Gripper at ${gripper} degrees`}>
            <circle cx="110" cy="55" r="22" fill="#bae6fd" />
            <text x="110" y="59" textAnchor="middle" fontSize="12" fill="#0A192F">roll</text>
            <path style={{ transform: `translateX(${gripper === 25 ? -15 : 0}px)`, transition: "transform 0.5s" }} d="M98 135 Q58 95 86 40" fill="none" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
            <path style={{ transform: `translateX(${gripper === 25 ? 15 : 0}px)`, transition: "transform 0.5s" }} d="M122 135 Q162 95 134 40" fill="none" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
            <rect x="88" y="128" width="44" height="18" rx="4" fill="#1d4ed8" />
          </svg>
          <p className="text-sm"><span className="font-mono text-sky2">{gripper}°</span> {gripper === 25 ? "open" : "closed"}</p>
        </div>
        <div className={"rounded-2xl \x62order \x62order-white/\x310 bg-navy p-5"}>
          <h2 className="font-bold">Live output</h2>
          <div className="mt-4 text-sm">
            <div className="flex justify-between">
              <span>Left side</span>
              <span className="font-mono text-sky2">{left.toFixed(2)}</span>
            </div>
            <div className={"relative mt-1 h-2 \x72ounded \x62g-white/\x310"}>
              <div className={"absolute h-full \x72ounded bg-sky2"} style={{ left: `${50 + Math.min(0, left) * 50}%`, width: `${Math.abs(left) * 50}%` }} />
            </div>
          </div>
          <div className="mt-4 text-sm">
            <div className="flex justify-between">
              <span>Right side</span>
              <span className="font-mono text-sky2">{right.toFixed(2)}</span>
            </div>
            <div className={"relative mt-1 h-2 \x72ounded \x62g-white/\x310"}>
              <div className={"absolute h-full \x72ounded bg-sky2"} style={{ left: `${50 + Math.min(0, right) * 50}%`, width: `${Math.abs(right) * 50}%` }} />
            </div>
          </div>
          <pre className={"mt-4 overflow-x-auto rounded-lg \x62g-black/\x330 p-3 text-[11px] leading-5 text-sky-100"}>{`drive.drive(${speed.toFixed(2)}, ${turn.toFixed(2)});
    arm target     = ${arm} deg
    gripper target = ${gripper} deg`}</pre>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWhyTheControlsAre() {
  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Why the controls are laid out this way</h2>
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <ul className={"my-4 \x73pace-y-2"}>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Left stick Y:</strong>{" "}Drive speed, forward and reverse.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Right stick X:</strong>{" "}Turning.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">D-pad Up and Down:</strong>{" "}Arm servo (S1), 0 deg raised and 65 deg lowered.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">D-pad Left and Right:</strong>{" "}Gripper servo (S2), 25 deg open and 45 deg closed.</span>
              </li>
            </ul>
            <p className="my-3 leading-7 text-slate-600">The two sticks handle continuous motion, which suits driving and turning. The D-pad handles discrete positions, which suits an arm and gripper that each move between two set angles. Splitting the functions this way keeps the driver’s thumbs on the controls they need most.</p>
            <h3 className="mt-9 mb-3 text-xl font-bold tracking-tight">Practice progression</h3>
            <p className="my-3 leading-7 text-slate-600">Start with isolated drive and turn checks, then practise arm and gripper movement without a game element. Add a test roll only after the mechanism moves safely. Finish with repeatable pickup, alignment and placement cycles, recording control changes and any missed attempts.</p>
          </div>
          <figure className="">
            <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: The Team 157 gamepad: two joysticks, button clusters and a colour display.">
              <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/8523811306072dac.jpg" alt="The Team 157 gamepad: two joysticks, button clusters and a colour display." loading="lazy" />
            </button>
            <figcaption className="mt-2 text-xs leading-5 text-muted">The Team 157 gamepad: two joysticks, button clusters and a colour display.</figcaption>
          </figure>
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
              <a className="hover:text-sky2" href="/">Home</a>
            </li>
            <li>
              <a className="hover:text-sky2" href="/team">Team</a>
            </li>
            <li>
              <a className="hover:text-sky2" href="/robot">Robot</a>
            </li>
            <li>
              <a className="hover:text-sky2" aria-current="page" href="/drive-lab">Drive Lab</a>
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

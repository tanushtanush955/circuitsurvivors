import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/strategy.css?raw";

export const Route = createFileRoute("/strategy")({
  head: () => ({ meta: [{ title: "Strategy | Circuit Survivors | NRL Team 157" }, { name: "description", content: "Explore the Circuit Survivors match plan, practice cycle, metrics and safety checklist." }, { property: "og:title", content: "Strategy | Circuit Survivors | NRL Team 157" }, { property: "og:description", content: "Explore the Circuit Survivors match plan, practice cycle, metrics and safety checklist." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "data-site-import-popup-incomplete": "document-menu-ownership" } } },
  component: Index,
});

function Index() {
  const [image, setImage] = useState<{ src: string; alt: string } | null>(null);
  return (
    <>
      <style>{capturedCSS}</style>
      <ImportedHeader />
      <main onClick={(event) => {
 const target = event.target; if (!(target instanceof Element)) return;
 const button = target.closest('button[aria-label^="Enlarge:"]');
 const photo = button?.querySelector('img'); if (photo) setImage({ src: photo.getAttribute('src') ?? '', alt: photo.alt });
 }} className="page min-h-[70vh]" style={{ opacity: "1" }} data-site-import-carousel-root="0">
        <section className={"\x67rid-bg hud-hero text-white"}>
          <div className={"wrap relative z-10 py-14 sm:py-20 pointer-events-none [&\x5fa]:\x70ointer-events-auto [&\x5fbutton]:\x70ointer-events-auto [&\x5finput]:\x70ointer-events-auto"}>
            <p className="mb-3 text-xs font-bold tracking-[.2em] text-sky2 uppercase"><span className="hud-blink">▮</span> Match playbook</p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl" style={{ clipPath: "inset(0px 0% 0px 0px)", opacity: "1" } as CSSProperties}>A match is won by the team that repeats a simple plan without error.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">This section sets out our match playbook. Strategy is led by Tanush S (Strategy Lead and Co-Driver), executed on the field by Pruthvik M Rao (Primary Match Driver) and supported by Khush Somani (Head of Operations) and Melron Pinto (Human Player).</p>
          </div>
        </section>
        <ImportedSectionTheFiveStepCycle />
        <section className="bg-deep text-white py-16 sm:py-20">
          <div className="wrap">
            <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
              <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">The three-phase match plan</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className={"rounded-2xl \x62order \x62order-white/\x310 bg-navy p-6"}>
                <p className="text-4xl font-extrabold text-sky2">1</p>
                <h3 className="mt-2 font-bold">Phase 1, Open</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">Take the opening position, make the first pickup and place it safely. The first placement is a confidence builder, and it gives the team early information about how the robot is behaving on the day.</p>
              </div>
              <div className={"rounded-2xl \x62order \x62order-white/\x310 bg-navy p-6"}>
                <p className="text-4xl font-extrabold text-sky2">2</p>
                <h3 className="mt-2 font-bold">Phase 2, Cycle</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">Repeat the reliable pickup-to-place route. This is where most of the match is spent. The goal is a steady rhythm, not a heroic single attempt, and the driver and co-driver should settle into fixed call-outs.</p>
              </div>
              <div className={"rounded-2xl \x62order \x62order-white/\x310 bg-navy p-6"}>
                <p className="text-4xl font-extrabold text-sky2">3</p>
                <h3 className="mt-2 font-bold">Phase 3, Close</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">Make a controlled final placement and finish safely. A cycle that cannot be completed safely should not be started, and a clean finish is better than a rushed one.</p>
              </div>
            </div>
          </div>
        </section>
        <ImportedSectionThePlaybook />
        <ImportedSectionMatchMetricsCalculator />
        <ImportedSectionServiceabilityChecklist />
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
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/drive-lab">Drive Lab</a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-white \x62g-white/\x310"} aria-current="page" href="/strategy">Strategy<span className={"absolute \x69nset-x-3 -bottom-px h-0.5 bg-sky2"} /></a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/portfolio">Portfolio</a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/glossary">Glossary</a>
        </nav>
        <button className={"\x6cg:\x68idden text-white p-2 cursor-pointer"} ref={trigger} onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label="Toggle menu">
          <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="24" width="24" xmlns="http://www.w3.org/2000/svg">
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>
      </div>
      {open && (<nav aria-label={"Mobile"} className={"lg:hidden wrap pb-4"}><a aria-current={"page"} className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-white bg-white/10 block py-3 active"} href={"/"} onClick={() => setOpen(false)}>{"Home"}</a><a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white hover:bg-white/5 block py-3"} href={"/team"} onClick={() => setOpen(false)}>{"Team"}</a><a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white hover:bg-white/5 block py-3"} href={"/robot"} onClick={() => setOpen(false)}>{"Robot"}</a><a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white hover:bg-white/5 block py-3"} href={"/drive-lab"} onClick={() => setOpen(false)}>{"Drive Lab"}</a><a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white hover:bg-white/5 block py-3"} href={"/strategy"} onClick={() => setOpen(false)}>{"Strategy"}</a><a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white hover:bg-white/5 block py-3"} href={"/portfolio"} onClick={() => setOpen(false)}>{"Portfolio"}</a><a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white hover:bg-white/5 block py-3"} href={"/glossary"} onClick={() => setOpen(false)}>{"Glossary"}</a></nav>)}
      <div className={"absolute bottom-0 left-0 h-0.5 \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} style={{ width: `${progress}%` }} />
    </header>
  );
}

function ImportedSectionTheFiveStepCycle() {
  const [step, setStep] = useState(0);
 const [playing, setPlaying] = useState(false);
 useEffect(() => { if (!playing) return; const timer = window.setInterval(() => setStep(value => (value + 1) % 5), 2200); return () => window.clearInterval(timer); }, [playing]);
 const steps = [<div className={"page"}><p className={"text-xs font-bold uppercase tracking-widest text-royal"}>{"Pick up"}</p><h3 className={"mt-1 text-2xl font-extrabold"}>{"Approach"}</h3><p className={"mt-2 text-slate-600"}>{"Bring the intake and manipulator into the pickup zone."}</p><p className={"mt-4 flex gap-2 rounded-lg bg-ice p-3 text-sm"}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"mt-0.5 shrink-0 text-electric"} height={"1em"} width={"1em"}><path d={"M20 6 9 17l-5-5"}></path></svg><span ><strong >{"Checkpoint:"}</strong>{" "}{"Entry guides are lined up with the roll, with no skew."}</span></p><p className={"mt-3 flex items-center gap-2 text-sm text-muted"}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"text-electric"} height={"1em"} width={"1em"}><path d={"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"}></path></svg>{"No fixed call-out for this step."}</p></div>,<div className={"page"}><p className={"text-xs font-bold uppercase tracking-widest text-royal"}>{"Pick up"}</p><h3 className={"mt-1 text-2xl font-extrabold"}>{"Acquire"}</h3><p className={"mt-2 text-slate-600"}>{"Use the intake and/or gripper to take the roll."}</p><p className={"mt-4 flex gap-2 rounded-lg bg-ice p-3 text-sm"}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"mt-0.5 shrink-0 text-electric"} height={"1em"} width={"1em"}><path d={"M20 6 9 17l-5-5"}></path></svg><span ><strong >{"Checkpoint:"}</strong>{" The roll is retained and not slipping."}</span></p><p className={"mt-3 flex items-center gap-2 text-sm text-muted"}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"text-electric"} height={"1em"} width={"1em"}><path d={"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"}></path></svg>{"Call-out: "}<strong className={"text-lg text-ink"}>{"“roll in”"}</strong></p></div>,<div className={"page"}><p className={"text-xs font-bold uppercase tracking-widest text-royal"}>{"Line up"}</p><h3 className={"mt-1 text-2xl font-extrabold"}>{"Align"}</h3><p className={"mt-2 text-slate-600"}>{"Stabilise the robot and line the roll up with the peg."}</p><p className={"mt-4 flex gap-2 rounded-lg bg-ice p-3 text-sm"}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"mt-0.5 shrink-0 text-electric"} height={"1em"} width={"1em"}><path d={"M20 6 9 17l-5-5"}></path></svg><span ><strong >{"Checkpoint:"}</strong>{" The robot is steady and the roll is square to the target."}</span></p><p className={"mt-3 flex items-center gap-2 text-sm text-muted"}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"text-electric"} height={"1em"} width={"1em"}><path d={"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"}></path></svg>{"Call-out: "}<strong className={"text-lg text-ink"}>{"“aligned”"}</strong></p></div>,<div className={"page"}><p className={"text-xs font-bold uppercase tracking-widest text-royal"}>{"Place"}</p><h3 className={"mt-1 text-2xl font-extrabold"}>{"Place"}</h3><p className={"mt-2 text-slate-600"}>{"Move the arm and gripper to transfer the roll."}</p><p className={"mt-4 flex gap-2 rounded-lg bg-ice p-3 text-sm"}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"mt-0.5 shrink-0 text-electric"} height={"1em"} width={"1em"}><path d={"M20 6 9 17l-5-5"}></path></svg><span ><strong >{"Checkpoint:"}</strong>{" The roll is released onto the peg in a controlled movement."}</span></p><p className={"mt-3 flex items-center gap-2 text-sm text-muted"}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"text-electric"} height={"1em"} width={"1em"}><path d={"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"}></path></svg>{"Call-out: "}<strong className={"text-lg text-ink"}>{"“placing”"}</strong></p></div>,<div className={"page"}><p className={"text-xs font-bold uppercase tracking-widest text-royal"}>{"Place"}</p><h3 className={"mt-1 text-2xl font-extrabold"}>{"Reset"}</h3><p className={"mt-2 text-slate-600"}>{"Clear the target and prepare for the next safe cycle."}</p><p className={"mt-4 flex gap-2 rounded-lg bg-ice p-3 text-sm"}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"mt-0.5 shrink-0 text-electric"} height={"1em"} width={"1em"}><path d={"M20 6 9 17l-5-5"}></path></svg><span ><strong >{"Checkpoint:"}</strong>{" Arm and gripper are in known positions, and the path is clear."}</span></p><p className={"mt-3 flex items-center gap-2 text-sm text-muted"}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"text-electric"} height={"1em"} width={"1em"}><path d={"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"}></path></svg>{"Call-out: "}<strong className={"text-lg text-ink"}>{"“clear”"}</strong></p></div>];
  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">The five-step cycle</h2>
          <p className="mt-3 leading-7 text-muted">Step through the cycle, or play it to rehearse the checkpoints and call-outs.</p>
        </div>
        <div className="grid gap-2 grid-cols-2 sm:grid-cols-5">
          <button onClick={() => { setStep(0); setPlaying(false); }} className={"rounded-xl \x62order p-4 text-left cursor-pointer transition \x62order-electric bg-electric text-white"} aria-pressed={step === 0}>
            <span className="text-xs opacity-70">Step 1</span>
            <span className="block font-bold">Approach</span>
          </button>
          <button onClick={() => { setStep(1); setPlaying(false); }} className={"rounded-xl \x62order p-4 text-left cursor-pointer transition \x62order-blue-100 bg-white \x68over:\x62order-electric"} aria-pressed={step === 1}>
            <span className="text-xs opacity-70">Step 2</span>
            <span className="block font-bold">Acquire</span>
          </button>
          <button onClick={() => { setStep(2); setPlaying(false); }} className={"rounded-xl \x62order p-4 text-left cursor-pointer transition \x62order-blue-100 bg-white \x68over:\x62order-electric"} aria-pressed={step === 2}>
            <span className="text-xs opacity-70">Step 3</span>
            <span className="block font-bold">Align</span>
          </button>
          <button onClick={() => { setStep(3); setPlaying(false); }} className={"rounded-xl \x62order p-4 text-left cursor-pointer transition \x62order-blue-100 bg-white \x68over:\x62order-electric"} aria-pressed={step === 3}>
            <span className="text-xs opacity-70">Step 4</span>
            <span className="block font-bold">Place</span>
          </button>
          <button onClick={() => { setStep(4); setPlaying(false); }} className={"rounded-xl \x62order p-4 text-left cursor-pointer transition \x62order-blue-100 bg-white \x68over:\x62order-electric"} aria-pressed={step === 4}>
            <span className="text-xs opacity-70">Step 5</span>
            <span className="block font-bold">Reset</span>
          </button>
        </div>
        <div className="card mt-5 grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto]">
          {steps[step]}
          <button onClick={() => setPlaying(value => !value)} className="btn btn-primary self-start"><svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><polygon points="6 3 20 12 6 21 6 3" /></svg> {playing ? "Pause cycle" : "Play cycle"}</button>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionThePlaybook() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">The playbook</h2>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_.6fr]">
          <div>
            <div>
              <h3 className="mt-8 first:mt-0 text-lg font-bold">Consistency beats speed</h3>
              <p className="my-3 leading-7 text-slate-600"><strong className="font-semibold text-ink">The robot’s task is a single repeated cycle:</strong> collect a cylindrical roll and place it on a peg. Our guidance for the middle of the match is to repeat a reliable pickup-to-place route and avoid shortcuts. A route that succeeds nearly every time at a steady pace will out-score a faster route that fails often, because a dropped or misaligned roll costs the entire cycle and the time to recover.</p>
            </div>
            <div>
              <h3 className="mt-8 first:mt-0 text-lg font-bold">Confirm before you move on</h3>
              <p className="my-3 leading-7 text-slate-600">Every step of the cycle has a checkpoint. The robot does not leave the pickup zone until the roll is confirmed as retained, and it does not place until the roll is aligned with the peg. Most lost points in a cycle-based task come from moving on before a step is finished, so the co-driver’s main job is to confirm each checkpoint out loud.</p>
            </div>
            <div>
              <h3 className="mt-8 first:mt-0 text-lg font-bold">The drive team</h3>
              <p className="my-3 leading-7 text-slate-600">Pruthvik drives and Tanush co-drives. Because Pruthvik also wrote the firmware, he knows how each input maps to robot motion. Tanush watches the whole picture and calls the plan. Melron, as human player, handles the payload at the source zone and loads it onto the robot, within the match rules. Short, fixed call-outs reduce confusion under pressure. Our call-outs are: ‘roll in’ when the roll is retained, ‘aligned’ when the robot is square to the peg, ‘placing’ when the transfer begins and ‘clear’ when the reset is complete.</p>
            </div>
            <div>
              <h3 className="mt-8 first:mt-0 text-lg font-bold">Using the control map as a strategic advantage</h3>
              <p className="my-3 leading-7 text-slate-600">The controller is deliberately simple. The left stick Y and right stick X handle drive and turn. D-pad (directional pad: the four-way cross-shaped button on a gamepad) Up and Down move the arm to 0 degrees (raised) or 65 degrees (lowered), and D-pad Left and Right set the gripper to 25 degrees (open) or 45 degrees (closed). These fixed presets mean the driver never has to judge an angle, only decide when to press. The safe startup positions of 65 degrees for the arm and 45 degrees for the gripper prevent a servo snap at power-on.</p>
            </div>
            <div>
              <h3 className="mt-8 first:mt-0 text-lg font-bold">Preparation is the strategy</h3>
              <p className="my-3 leading-7 text-slate-600">Most of the winning is done before the match. The test plan builds from single components to subsystems, then to the integrated robot and finally to full match simulations under time pressure. Four simple metrics, calculated only from real trials, tell us where we stand: pickup success rate, placement success rate, average cycle time and drop rate. We change one variable at a time, and we record every failed attempt, because a failure that is written down becomes a fix.</p>
            </div>
            <div>
              <h3 className="mt-8 first:mt-0 text-lg font-bold">Pit and operations plan</h3>
              <ul className={"my-4 \x73pace-y-2"}>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Khush Somani (Operations):</strong>{" "}Runs pit readiness, confirms spares, tools, charger and labelled cables, and keeps the team on schedule.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Melron Pinto (Electrical and Human Player):</strong>{" "}Checks the battery, connectors, polarity and wiring for heat or damage, and has the payload ready for loading.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Adrian Neil Serrao (Mechanical):</strong>{" "}Inspects fasteners, wheels, intake guides, arm, gripper and the cargo bay.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Pruthvik M Rao (Software):</strong>{" "}Confirms the correct program is loaded, safe start and stop work, and a backup exists.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Cruz Aaron Martis (Media and documents):</strong>{" "}Records the day and keeps the evidence up to date.</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mt-8 first:mt-0 text-lg font-bold">Contingency planning</h3>
              <ul className={"my-4 \x73pace-y-2"}>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Roll dropped:</strong>{" "}Return the arm to its documented safe position, re-approach and treat the next attempt as a fresh cycle.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Roll jammed at the intake:</strong>{" "}Stop, keep hands clear while powered, and follow organiser and safety-marshal instructions.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Loose connector or reset:</strong>{" "}Report it immediately; do not continue on a suspected electrical fault.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Controller not responding:</strong>{" "}Check pairing first, then power, before changing any code.</span>
                </li>
              </ul>
            </div>
          </div>
          <aside className={"card self-start p-6 \x6cg:\x73ticky lg:top-24"}>
            <h3 className="font-bold">How we intend to win</h3>
            <ol className={"my-4 \x73pace-y-2"}>
              <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                <span className="w-6 shrink-0 font-bold text-electric">1</span>
                <span>Build a robot that behaves the same way every time.</span>
              </li>
              <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                <span className="w-6 shrink-0 font-bold text-electric">2</span>
                <span>Rehearse one simple cycle until it is routine.</span>
              </li>
              <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                <span className="w-6 shrink-0 font-bold text-electric">3</span>
                <span>Confirm every checkpoint before moving on.</span>
              </li>
              <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                <span className="w-6 shrink-0 font-bold text-electric">4</span>
                <span>Let data, not hope, decide each change.</span>
              </li>
              <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                <span className="w-6 shrink-0 font-bold text-electric">5</span>
                <span>Arrive with documented evidence for every claim we make.</span>
              </li>
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMatchMetricsCalculator() {
  const [values, setValues] = useState<string[]>(Array(8).fill(""));
 const result = (index: number, time = false) => { const a = values[index]; const b = values[index + 1]; if (!a || !b || Number(b) <= 0 || Number(a) < 0) return "—"; return (Number(a) / Number(b) * (time ? 1 : 100)).toFixed(1) + (time ? " s" : "%"); };
  return (
    <section className="bg-ice py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Match metrics calculator</h2>
          <p className="mt-3 leading-7 text-muted">Calculate from real trials only. Enter your own trial counts; nothing is pre-filled or saved.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card flex flex-col p-5">
            <h3 className="font-bold">Pickup success rate</h3>
            <label className="mt-3 block text-xs text-muted">Successful pickups<input className={"mt-1 w-full rounded-lg \x62order \x62order-blue-200 px-3 py-2 text-base text-ink"} type="number" min="0" inputMode="decimal" value={values[0] ?? ""} onChange={(event) => setValues(current => current.map((value, index) => index === 0 ? event.target.value : value))} /></label>
            <label className="mt-3 block text-xs text-muted">Total pickup attempts<input className={"mt-1 w-full rounded-lg \x62order \x62order-blue-200 px-3 py-2 text-base text-ink"} type="number" min="0" inputMode="decimal" value={values[1] ?? ""} onChange={(event) => setValues(current => current.map((value, index) => index === 1 ? event.target.value : value))} /></label>
            <p className="mt-auto pt-4 text-3xl font-extrabold text-royal" aria-live="polite">{result(0)}</p>
          </div>
          <div className="card flex flex-col p-5">
            <h3 className="font-bold">Placement success rate</h3>
            <label className="mt-3 block text-xs text-muted">Successful placements<input className={"mt-1 w-full rounded-lg \x62order \x62order-blue-200 px-3 py-2 text-base text-ink"} type="number" min="0" inputMode="decimal" value={values[2] ?? ""} onChange={(event) => setValues(current => current.map((value, index) => index === 2 ? event.target.value : value))} /></label>
            <label className="mt-3 block text-xs text-muted">Placement attempts<input className={"mt-1 w-full rounded-lg \x62order \x62order-blue-200 px-3 py-2 text-base text-ink"} type="number" min="0" inputMode="decimal" value={values[3] ?? ""} onChange={(event) => setValues(current => current.map((value, index) => index === 3 ? event.target.value : value))} /></label>
            <p className="mt-auto pt-4 text-3xl font-extrabold text-royal" aria-live="polite">{result(2)}</p>
          </div>
          <div className="card flex flex-col p-5">
            <h3 className="font-bold">Average cycle time</h3>
            <label className="mt-3 block text-xs text-muted">Total measured cycle time (s)<input className={"mt-1 w-full rounded-lg \x62order \x62order-blue-200 px-3 py-2 text-base text-ink"} type="number" min="0" inputMode="decimal" value={values[4] ?? ""} onChange={(event) => setValues(current => current.map((value, index) => index === 4 ? event.target.value : value))} /></label>
            <label className="mt-3 block text-xs text-muted">Number of valid cycles<input className={"mt-1 w-full rounded-lg \x62order \x62order-blue-200 px-3 py-2 text-base text-ink"} type="number" min="0" inputMode="decimal" value={values[5] ?? ""} onChange={(event) => setValues(current => current.map((value, index) => index === 5 ? event.target.value : value))} /></label>
            <p className="mt-auto pt-4 text-3xl font-extrabold text-royal" aria-live="polite">{result(4, true)}</p>
          </div>
          <div className="card flex flex-col p-5">
            <h3 className="font-bold">Drop rate</h3>
            <label className="mt-3 block text-xs text-muted">Dropped rolls<input className={"mt-1 w-full rounded-lg \x62order \x62order-blue-200 px-3 py-2 text-base text-ink"} type="number" min="0" inputMode="decimal" value={values[6] ?? ""} onChange={(event) => setValues(current => current.map((value, index) => index === 6 ? event.target.value : value))} /></label>
            <label className="mt-3 block text-xs text-muted">Attempts in which a roll was carried<input className={"mt-1 w-full rounded-lg \x62order \x62order-blue-200 px-3 py-2 text-base text-ink"} type="number" min="0" inputMode="decimal" value={values[7] ?? ""} onChange={(event) => setValues(current => current.map((value, index) => index === 7 ? event.target.value : value))} /></label>
            <p className="mt-auto pt-4 text-3xl font-extrabold text-royal" aria-live="polite">{result(6)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionServiceabilityChecklist() {
  const [checks, setChecks] = useState<boolean[]>(Array(8).fill(false));
 const count = checks.filter(Boolean).length;
  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Serviceability checklist</h2>
          <p className="mt-3 leading-7 text-muted">Tick off the eight checks between test runs. Ticks reset when you leave the page.</p>
        </div>
        <div className="card p-5 sm:p-7">
          <div className="flex items-center gap-4">
            <div className={"h-2 flex-1 \x72ounded bg-blue-100"}>
              <div className={"h-full \x72ounded bg-electric transition-all"} style={{ width: `${count / 8 * 100}%` }} />
            </div>
            <span className="text-sm font-semibold">{count}/8</span>
            <button onClick={() => setChecks(Array(8).fill(false))} className="btn btn-light !py-1.5">Clear</button>
          </div>
          <ul className="mt-4 grid gap-2 md:grid-cols-2">
            <li>
              <label className={"flex h-full cursor-pointer gap-3 rounded-lg \x62order p-3 text-sm leading-6 \x62order-blue-100"}>
                <input className={"mt-1.5 \x61ccent-blue-600"} checked={checks[0] ?? false} onChange={(event) => setChecks(current => current.map((value, index) => index === 0 ? event.target.checked : value))} type="checkbox" />
                <span><strong>Power isolation:</strong>{" "}Confirm the main disconnect is accessible and clearly identified.</span>
              </label>
            </li>
            <li>
              <label className={"flex h-full cursor-pointer gap-3 rounded-lg \x62order p-3 text-sm leading-6 \x62order-blue-100"}>
                <input className={"mt-1.5 \x61ccent-blue-600"} checked={checks[1] ?? false} onChange={(event) => setChecks(current => current.map((value, index) => index === 1 ? event.target.checked : value))} type="checkbox" />
                <span><strong>Insulation:</strong>{" "}Check exposed conductors cannot contact the chassis or adjacent terminals.</span>
              </label>
            </li>
            <li>
              <label className={"flex h-full cursor-pointer gap-3 rounded-lg \x62order p-3 text-sm leading-6 \x62order-blue-100"}>
                <input className={"mt-1.5 \x61ccent-blue-600"} checked={checks[2] ?? false} onChange={(event) => setChecks(current => current.map((value, index) => index === 2 ? event.target.checked : value))} type="checkbox" />
                <span><strong>Strain relief:</strong>{" "}Secure cables so pulls and vibration do not load a connector or solder joint.</span>
              </label>
            </li>
            <li>
              <label className={"flex h-full cursor-pointer gap-3 rounded-lg \x62order p-3 text-sm leading-6 \x62order-blue-100"}>
                <input className={"mt-1.5 \x61ccent-blue-600"} checked={checks[3] ?? false} onChange={(event) => setChecks(current => current.map((value, index) => index === 3 ? event.target.checked : value))} type="checkbox" />
                <span><strong>Routing:</strong>{" "}Keep wires away from wheels, gripper gears, hinges and the arm sweep.</span>
              </label>
            </li>
            <li>
              <label className={"flex h-full cursor-pointer gap-3 rounded-lg \x62order p-3 text-sm leading-6 \x62order-blue-100"}>
                <input className={"mt-1.5 \x61ccent-blue-600"} checked={checks[4] ?? false} onChange={(event) => setChecks(current => current.map((value, index) => index === 4 ? event.target.checked : value))} type="checkbox" />
                <span><strong>Polarity:</strong>{" "}Label positive and return paths; verify polarity before reconnecting power.</span>
              </label>
            </li>
            <li>
              <label className={"flex h-full cursor-pointer gap-3 rounded-lg \x62order p-3 text-sm leading-6 \x62order-blue-100"}>
                <input className={"mt-1.5 \x61ccent-blue-600"} checked={checks[5] ?? false} onChange={(event) => setChecks(current => current.map((value, index) => index === 5 ? event.target.checked : value))} type="checkbox" />
                <span><strong>Connectors:</strong>{" "}Check seating, damaged housings and signs of heat.</span>
              </label>
            </li>
            <li>
              <label className={"flex h-full cursor-pointer gap-3 rounded-lg \x62order p-3 text-sm leading-6 \x62order-blue-100"}>
                <input className={"mt-1.5 \x61ccent-blue-600"} checked={checks[6] ?? false} onChange={(event) => setChecks(current => current.map((value, index) => index === 6 ? event.target.checked : value))} type="checkbox" />
                <span><strong>Branch labels:</strong>{" "}Identify battery, power board, controller, motors and servos at both ends.</span>
              </label>
            </li>
            <li>
              <label className={"flex h-full cursor-pointer gap-3 rounded-lg \x62order p-3 text-sm leading-6 \x62order-blue-100"}>
                <input className={"mt-1.5 \x61ccent-blue-600"} checked={checks[7] ?? false} onChange={(event) => setChecks(current => current.map((value, index) => index === 7 ? event.target.checked : value))} type="checkbox" />
                <span><strong>Retest:</strong>{" "}After a wiring change, test one subsystem at a time and record the change.</span>
              </label>
            </li>
          </ul>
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
              <a className="hover:text-sky2" href="/drive-lab">Drive Lab</a>
            </li>
            <li>
              <a className="hover:text-sky2" aria-current="page" href="/strategy">Strategy</a>
            </li>
            <li>
              <a className="hover:text-sky2" href="/portfolio">Portfolio</a>
            </li>
            <li>
              <a className="hover:text-sky2" href="/glossary">Glossary</a>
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

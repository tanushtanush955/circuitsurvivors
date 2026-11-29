import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/robot.css?raw";

export const Route = createFileRoute("/robot")({
  head: () => ({ meta: [{ title: "Robot | Circuit Survivors | NRL Team 157" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "data-site-import-popup-incomplete": "document-menu-ownership" } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <ImportedHeader />
      <main className="page min-h-[70vh]" style={{ opacity: "1" }}>
        <section className={"\x67rid-bg hud-hero text-white"}>
          <div className={"wrap relative z-10 py-14 sm:py-20 pointer-events-none [&\x5fa]:\x70ointer-events-auto [&\x5fbutton]:\x70ointer-events-auto [&\x5finput]:\x70ointer-events-auto"}>
            <p className="mb-3 text-xs font-bold tracking-[.2em] text-sky2 uppercase"><span className="hud-blink">▮</span> The robot</p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl" style={{ clipPath: "inset(0px 0% 0px 0px)", opacity: "1" } as CSSProperties}>One clear job: pick up a cylindrical roll and place it on a peg.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">A four-wheel drive base carries the robot around the field. An arm and gripper handle the roll. Every part of the robot exists to serve one of three actions: pick up the roll, line it up with the peg, and place it. These three actions are expanded into the five-step cycle used in Sections 04 and 14: Approach and Acquire make up ‘pick up’, Align is ‘line up’, and Place and Reset complete ‘place’.</p>
          </div>
        </section>
        <ImportedSectionFeaturesOfTheRobot />
        <ImportedSectionSpecifications />
        <ImportedSectionPrototypeStages />
        <ImportedSectionInsideTheSubsystems />
        <ImportedSectionGallery />
      </main>
      <ImportedFooterExplore />
      <div className="fx-ring" style={{ transform: "translate(768px, 432px)" }} aria-hidden="true">
        <span />
      </div>
      <ImportedAsideEditWithLovable />
    </>
  );
}

function ImportedHeader() {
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
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-white \x62g-white/\x310"} aria-current="page" href="#">Robot<span className={"absolute \x69nset-x-3 -bottom-px h-0.5 bg-sky2"} /></a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/drive-lab">Drive Lab</a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/strategy">Strategy</a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/portfolio">Portfolio</a>
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white \x68over:\x62g-white/\x35"} href="/glossary">Glossary</a>
        </nav>
        <button className={"\x6cg:\x68idden text-white p-2 cursor-pointer"} aria-expanded="false" aria-label="Toggle menu">
          <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="24" width="24" xmlns="http://www.w3.org/2000/svg">
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>
      </div>
      <div className={"absolute bottom-0 left-0 h-0.5 \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} style={{ width: "0%" }} />
    </header>
  );
}

function ImportedSectionFeaturesOfTheRobot() {
  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Features of the robot</h2>
          <p className="mt-3 leading-7 text-muted">Pick a part, or tap a glowing marker on the photo. Each entry says what it is, what it does on our robot and where the idea is used elsewhere.</p>
        </div>
        <div className="mb-6 flex flex-wrap gap-2">
          <button className="btn !py-2 btn-light" aria-pressed="false">Roll and peg</button>
          <button className="btn !py-2 btn-primary" aria-pressed="true">Four-wheel drive</button>
          <button className="btn !py-2 btn-light" aria-pressed="false">DC motors</button>
          <button className="btn !py-2 btn-light" aria-pressed="false">Motor driver</button>
          <button className="btn !py-2 btn-light" aria-pressed="false">Command Hub</button>
          <button className="btn !py-2 btn-light" aria-pressed="false">Arm and gripper</button>
          <button className="btn !py-2 btn-light" aria-pressed="false">Cargo bay</button>
          <button className="btn !py-2 btn-light" aria-pressed="false">Li-ion battery</button>
          <button className="btn !py-2 btn-light" aria-pressed="false">Power harness</button>
          <button className="btn !py-2 btn-light" aria-pressed="false">Gamepad</button>
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className={"\x6cg:\x73ticky lg:top-24"}>
            <div className={"relative overflow-hidden rounded-2xl \x62order \x62order-blue-100"}>
              <img className="w-full" src="/site-assets/ea1132340cb7f94e.jpg" alt="Top view of the Team 157 robot" />
              <button className={"absolute h-7 w-7 \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32 rounded-full \x62order-2 \x62order-white \x73hadow-lg cursor-pointer pulse-dot bg-sky2"} style={{ left: "19%", top: "35%" }} aria-label="Four-wheel drive" title="Four-wheel drive" />
              <button className={"absolute h-7 w-7 \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32 rounded-full \x62order-2 \x62order-white \x73hadow-lg cursor-pointer bg-electric"} style={{ left: "55%", top: "37%" }} aria-label="Command Hub" title="Command Hub" />
              <button className={"absolute h-7 w-7 \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32 rounded-full \x62order-2 \x62order-white \x73hadow-lg cursor-pointer bg-electric"} style={{ left: "57%", top: "87%" }} aria-label="Arm and gripper" title="Arm and gripper" />
            </div>
            <p className="mt-2 text-xs text-muted">Top view. The front of the robot is at the bottom of the photo.</p>
          </div>
          <div className="page card p-6 sm:p-8" style={{ opacity: "1" }}>
            <h3 className="text-xl font-bold">2. The four-wheel drive base</h3>
            <p className="my-3 leading-7 text-slate-600">On our robot, four wheels sit on a custom-built chassis (the frame that carries everything), assembled by Adrian. The wheels have treaded rubber tyres on white hubs and metal axles, and are approximately 100 to 120 mm in diameter. The complete robot weighs 2.5 kg. Grip on the competition surface is good, except when parking, where more grip is needed. In general, a 4WD (Four-Wheel Drive) base powers every wheel, which gives more grip, more pushing power and better stability than a two-wheel-drive base. The same idea is used in remote-controlled cars, exploration rovers, delivery robots and off-road vehicles. Our robot steers by driving the left and right sides at different speeds, a method explained in Section 10.</p>
            <figure className="">
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: The four-wheel drive base">
                <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/72dab996af0c0ebb.jpg" alt="The four-wheel drive base" loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">The four-wheel drive base</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionSpecifications() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Specifications</h2>
        </div>
        <div className={"overflow-hidden rounded-xl \x62order \x62order-blue-100"}>
          <table className="w-full text-left text-sm">
            <tbody>
              <tr className={"\x62order-b \x62order-blue-100 \x6cast:\x62order-0 \x65ven:\x62g-ice/\x360"}>
                <th className="w-2/5 p-3 align-top font-semibold sm:w-1/4 sm:px-5">Weight</th>
                <td className="p-3 leading-6 text-slate-600">2.5 kg</td>
              </tr>
              <tr className={"\x62order-b \x62order-blue-100 \x6cast:\x62order-0 \x65ven:\x62g-ice/\x360"}>
                <th className="w-2/5 p-3 align-top font-semibold sm:w-1/4 sm:px-5">Drive</th>
                <td className="p-3 leading-6 text-slate-600">Four-wheel drive, skid steering</td>
              </tr>
              <tr className={"\x62order-b \x62order-blue-100 \x6cast:\x62order-0 \x65ven:\x62g-ice/\x360"}>
                <th className="w-2/5 p-3 align-top font-semibold sm:w-1/4 sm:px-5">Wheels</th>
                <td className="p-3 leading-6 text-slate-600">Approximately 100 to 120 mm diameter, treaded rubber tyres</td>
              </tr>
              <tr className={"\x62order-b \x62order-blue-100 \x6cast:\x62order-0 \x65ven:\x62g-ice/\x360"}>
                <th className="w-2/5 p-3 align-top font-semibold sm:w-1/4 sm:px-5">Motors</th>
                <td className="p-3 leading-6 text-slate-600">Four geared Robokits India DC motors, about 36 mm</td>
              </tr>
              <tr className={"\x62order-b \x62order-blue-100 \x6cast:\x62order-0 \x65ven:\x62g-ice/\x360"}>
                <th className="w-2/5 p-3 align-top font-semibold sm:w-1/4 sm:px-5">Controller</th>
                <td className="p-3 leading-6 text-slate-600">ESP32-S3 Hexa Command Hub (HEXA_COMMAND_HUB V1)</td>
              </tr>
              <tr className={"\x62order-b \x62order-blue-100 \x6cast:\x62order-0 \x65ven:\x62g-ice/\x360"}>
                <th className="w-2/5 p-3 align-top font-semibold sm:w-1/4 sm:px-5">Battery</th>
                <td className="p-3 leading-6 text-slate-600">Elbotics Li-ion 18650, SKU ELB-108/2200, 12 V, 2200 mAh (11.1 V nominal)</td>
              </tr>
              <tr className={"\x62order-b \x62order-blue-100 \x6cast:\x62order-0 \x65ven:\x62g-ice/\x360"}>
                <th className="w-2/5 p-3 align-top font-semibold sm:w-1/4 sm:px-5">Power wiring</th>
                <td className="p-3 leading-6 text-slate-600">16 AWG harness, 200°C-rated silicone; XT30 input</td>
              </tr>
              <tr className={"\x62order-b \x62order-blue-100 \x6cast:\x62order-0 \x65ven:\x62g-ice/\x360"}>
                <th className="w-2/5 p-3 align-top font-semibold sm:w-1/4 sm:px-5">Arm servo (S1)</th>
                <td className="p-3 leading-6 text-slate-600">Black metal-gear servo: 0° raised, 65° lowered</td>
              </tr>
              <tr className={"\x62order-b \x62order-blue-100 \x6cast:\x62order-0 \x65ven:\x62g-ice/\x360"}>
                <th className="w-2/5 p-3 align-top font-semibold sm:w-1/4 sm:px-5">Gripper servo (S2)</th>
                <td className="p-3 leading-6 text-slate-600">Robokits India RKI-1248: 25° open, 45° closed</td>
              </tr>
              <tr className={"\x62order-b \x62order-blue-100 \x6cast:\x62order-0 \x65ven:\x62g-ice/\x360"}>
                <th className="w-2/5 p-3 align-top font-semibold sm:w-1/4 sm:px-5">Intake</th>
                <td className="p-3 leading-6 text-slate-600">Passive, with 45-degree entry guides</td>
              </tr>
              <tr className={"\x62order-b \x62order-blue-100 \x6cast:\x62order-0 \x65ven:\x62g-ice/\x360"}>
                <th className="w-2/5 p-3 align-top font-semibold sm:w-1/4 sm:px-5">Cargo bay</th>
                <td className="p-3 leading-6 text-slate-600">Team-designed, added at P5</td>
              </tr>
              <tr className={"\x62order-b \x62order-blue-100 \x6cast:\x62order-0 \x65ven:\x62g-ice/\x360"}>
                <th className="w-2/5 p-3 align-top font-semibold sm:w-1/4 sm:px-5">Program</th>
                <td className="p-3 leading-6 text-slate-600">RUNBOT, driver-controlled TELEOP</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="font-bold">How the features work together</h3>
            <ol className={"my-4 \x73pace-y-2"}>
              <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                <span className="w-6 shrink-0 font-bold text-electric">1</span>
                <span>The driver pushes the left stick forward. The gamepad sends the command to the Hexa Command Hub.</span>
              </li>
              <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                <span className="w-6 shrink-0 font-bold text-electric">2</span>
                <span>The program mixes the stick inputs into left and right wheel commands.</span>
              </li>
              <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                <span className="w-6 shrink-0 font-bold text-electric">3</span>
                <span>The motor driver switches battery power to the DC motors, and the wheels carry the robot to the roll.</span>
              </li>
              <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                <span className="w-6 shrink-0 font-bold text-electric">4</span>
                <span>The arm lowers and the gripper opens; the guides funnel the roll in and the gripper closes on it.</span>
              </li>
              <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                <span className="w-6 shrink-0 font-bold text-electric">5</span>
                <span>The robot lines up with the peg, the arm moves and the gripper opens to place the roll.</span>
              </li>
              <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                <span className="w-6 shrink-0 font-bold text-electric">6</span>
                <span>The arm returns to a known position and the robot is ready for the next cycle.</span>
              </li>
            </ol>
          </div>
          <div>
            <h3 className="font-bold">Other parts on the robot</h3>
            <ul className={"my-4 \x73pace-y-2"}>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Buzzer:</strong>{" "}a PUI Audio AT1224TW-5V-2-R, a 12 mm, 5 V magnetic buzzer.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">OLED display:</strong>{" "}a 0.96-inch I2C screen on the controller board.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Capacitors:</strong>{" "}red Würth WCAP-ATG aluminium electrolytic capacitors rated 85°C.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Antenna:</strong>{" "}a green PCB antenna on a thin coaxial lead for the 2.4 GHz wireless link.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Team tag:</strong>{" "}National Robotics League, HYPERDRIVE season, Bangalore division, with the Qualifications and Playoffs boxes ticked OK. The team number is 157.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionPrototypeStages() {
  return (
    <section className="bg-ice py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Prototype stages</h2>
          <p className="mt-3 leading-7 text-muted">Five build milestones show how the robot developed from a base and arm into the current integrated machine. Dates are shown in DD/MM/YY format.</p>
        </div>
        <div>
          <div className="grid gap-2 sm:grid-cols-5" role="tablist" aria-label="Prototype stages">
            <button className={"rounded-xl \x62order p-4 text-left transition cursor-pointer \x62order-blue-100 bg-white \x68over:\x62order-electric"} role="tab" aria-selected="false">
              <span className="flex items-baseline justify-between">
                <span className="text-2xl font-extrabold">P1</span>
                <span className="text-[11px] opacity-70">start</span>
              </span>
              <span className="mt-1 block text-sm font-semibold">12/10/26</span>
              <span className="mt-1 block text-xs leading-5 opacity-80">Base and arm</span>
            </button>
            <button className={"rounded-xl \x62order p-4 text-left transition cursor-pointer \x62order-blue-100 bg-white \x68over:\x62order-electric"} role="tab" aria-selected="false">
              <span className="flex items-baseline justify-between">
                <span className="text-2xl font-extrabold">P2</span>
                <span className="text-[11px] opacity-70">+4 days</span>
              </span>
              <span className="mt-1 block text-sm font-semibold">16/10/26</span>
              <span className="mt-1 block text-xs leading-5 opacity-80">Gripper built, four motors tested</span>
            </button>
            <button className={"rounded-xl \x62order p-4 text-left transition cursor-pointer \x62order-blue-100 bg-white \x68over:\x62order-electric"} role="tab" aria-selected="false">
              <span className="flex items-baseline justify-between">
                <span className="text-2xl font-extrabold">P3</span>
                <span className="text-[11px] opacity-70">+6 days</span>
              </span>
              <span className="mt-1 block text-sm font-semibold">22/10/26</span>
              <span className="mt-1 block text-xs leading-5 opacity-80">Arm and gripper attached</span>
            </button>
            <button className={"rounded-xl \x62order p-4 text-left transition cursor-pointer \x62order-blue-100 bg-white \x68over:\x62order-electric"} role="tab" aria-selected="false">
              <span className="flex items-baseline justify-between">
                <span className="text-2xl font-extrabold">P4</span>
                <span className="text-[11px] opacity-70">same day</span>
              </span>
              <span className="mt-1 block text-sm font-semibold">22/10/26</span>
              <span className="mt-1 block text-xs leading-5 opacity-80">Motor driver and Hexa Command Hub fixed</span>
            </button>
            <button className={"rounded-xl \x62order p-4 text-left transition cursor-pointer \x62order-electric bg-electric text-white \x73hadow-lg"} role="tab" aria-selected="true">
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
          <div className="page card mt-6 p-6 sm:p-8" style={{ opacity: "1" }} role="tabpanel">
            <h3 className="text-lg font-bold">Prototype 5 (P5), 09/11/26: cargo bay and optimised code</h3>
            <p className="my-3 leading-7 text-slate-600"><strong className="font-semibold text-ink">Build result:</strong> added the cargo bay mechanism and optimised the code.</p>
            <p className="my-3 leading-7 text-slate-600">What changed. The cargo bay is a payload mechanism, a way to carry the roll on board. It is operated by a servo, so it needed both a mechanical structure and an electrical connection. Optimising code generally means making the program cleaner, safer or more responsive, for example by tuning constants or simplifying logic.</p>
            <p className="my-3 leading-7 text-slate-600">Questions this stage answers. Does the cargo bay work reliably with the arm and gripper? Did the code change improve driving and arm motion?</p>
          </div>
          <p className="mt-4 text-sm text-muted">P1 to P5 spans 28 days, and P5 is the current build. Dates are in DD/MM/YY format.</p>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionInsideTheSubsystems() {
  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Inside the subsystems</h2>
          <p className="mt-3 leading-7 text-muted">Expand any topic.</p>
        </div>
        <div className="mb-6 flex flex-wrap gap-2" role="tablist">
          <button className="btn btn-primary" role="tab" aria-selected="true">Mechanical</button>
          <button className="btn btn-light" role="tab" aria-selected="false">Electrical</button>
          <button className="btn btn-light" role="tab" aria-selected="false">Programming</button>
          <button className="btn btn-light" role="tab" aria-selected="false">Controller</button>
        </div>
        <div className={"page \x73pace-y-3"} style={{ opacity: "1" }}>
          <details className="card group px-5" open>
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">Overview<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="mb-5 text-lg leading-8 text-muted">The mechanical build combines a four-wheel base with an arm and gripper to collect cylindrical rolls and place them on a peg. This section explains each mechanical part from the basics.</p>
              <p className="my-3 leading-7 text-slate-600">Led by Adrian Neil Serrao.</p>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">Start here: what is mechanical design?<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="my-3 leading-7 text-slate-600">Mechanical design is the part of engineering that decides what a machine is made of, how its parts are shaped, how they are held together and how they move. For a robot, it answers practical questions. What carries everything? What touches the ground? What grabs the object? What stops parts from shaking loose? Everything electrical and software-related sits on top of the mechanical structure, so if the structure is weak, loose or badly aligned, the whole robot suffers.</p>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">The mechanical system at a glance<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <ul className={"my-4 \x73pace-y-2"}>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Chassis:</strong>{" "}the frame that carries every other part.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Drivetrain:</strong>{" "}the motors and wheels that move the robot.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Intake:</strong>{" "}passive guides that funnel the roll inward.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Arm and gripper:</strong>{" "}the lever and fingers that lift, hold and place the roll.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Cargo bay:</strong>{" "}the payload mechanism added at Prototype 5.</span>
                </li>
              </ul>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">Words you will meet in this section<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <ul className={"my-4 \x73pace-y-2"}>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Chassis:</strong>{" "}the frame that everything is mounted on.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Bracket:</strong>{" "}a shaped piece of metal or plastic that joins two parts, often at an angle.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Fastener:</strong>{" "}a screw, bolt or nut that holds parts together.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Spacer (standoff):</strong>{" "}a post that holds two plates apart at a fixed distance.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Shaft:</strong>{" "}a rod that rotates, such as a wheel axle.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Tolerance:</strong>{" "}how much a measurement can vary and still let the parts work.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Compliance:</strong>{" "}how much something gives or flexes when a force is applied.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Centre of mass:</strong>{" "}the balance point of the whole robot.</span>
                </li>
              </ul>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">The chassis<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="my-3 leading-7 text-slate-600">The chassis is the skeleton of the robot. Every motor, board, battery and mechanism is attached to it, and every force the robot experiences passes through it. A good chassis is stiff, so that it does not bend or twist; light enough that the motors can move it quickly; protected, so that knocks do not damage the electronics; and open enough that the inside can be inspected and repaired.</p>
              <p className="my-3 leading-7 text-slate-600">Adrian assembled the four-wheel-drive chassis. It is built from clear acrylic plates with a drilled hole grid, held apart by red anodised and black threaded standoffs and by 3D-printed purple and black spacers, with a galvanised steel tube as the main cross-shaft. The electronics and wiring sit inside, where they can be seen and reached. In general, a plate-and-spacer design lets builders mount different parts on different levels and makes the inside easy to see and reach, which helps with troubleshooting.</p>
              <div className="my-6 grid gap-4 max-w-xl">
                <figure className="">
                  <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: FIG 09. Top view of the chassis: acrylic plates, standoffs, wiring and the arm and gripper at the front.">
                    <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/ea4b894d0346bc4e.jpg" alt="FIG 09. Top view of the chassis: acrylic plates, standoffs, wiring and the arm and gripper at the front." loading="lazy" />
                  </button>
                  <figcaption className="mt-2 text-xs leading-5 text-muted">FIG 09. Top view of the chassis: acrylic plates, standoffs, wiring and the arm and gripper at the front.</figcaption>
                </figure>
              </div>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">Brackets and custom parts<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="my-3 leading-7 text-slate-600">A bracket joins two parts that need to meet at a particular angle or position. Standard brackets do not always fit a custom design, so Adrian modelled custom brackets, meaning he designed them on a computer before they were made. A good bracket is stiff in the direction the load pushes, has holes in exactly the right places and does not add unnecessary weight. Getting hole positions right matters, because a bracket that is only slightly out of place can pull parts out of alignment when it is tightened.</p>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">Fasteners and vibration-proofing<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="my-3 leading-7 text-slate-600">A fastener holds two parts together by clamping them. A robot constantly shakes: its motors vibrate, its wheels bump over the ground and its arm swings. Over time, that shaking can slowly unscrew a bolt, and a loose bolt lets a joint wobble, which ruins alignment and can lead to a part falling off.</p>
              <p className="my-3 leading-7 text-slate-600">The team worked to vibration-proof the mechanical joints. In general, common methods include locknuts that grip the thread, washers that keep tension on a bolt, thread-locking compound, tight-fitting parts and a check-and- retighten routine.</p>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">Wheels and four-wheel drive<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="my-3 leading-7 text-slate-600">A wheel converts the spin of a motor into movement along the ground. Our robot has four wheels, and all four are driven, which is what 4WD means. In general, driving every wheel gives more grip and more pushing power, because no wheel is simply rolling along for the ride. Our wheels have treaded rubber tyres on white hubs and metal axles, which improve grip on the field surface. They are approximately 100 to 120 mm in diameter.</p>
              <p className="my-3 leading-7 text-slate-600">Each drive motor is a metal-can DC motor about 36 mm across with vent slots, joined to a gearbox that carries a Robokits India label, so the drive motors are geared motors. The long-wire motors are mounted at the front and the short-wire motors at the rear, as in the NRL BaseBot guide.</p>
              <p className="my-3 leading-7 text-slate-600">A robot with fixed wheels and no steering turns by making the left and right sides move at different speeds. When one side goes faster than the other, the robot curves; when the sides turn in opposite directions, it spins on the spot. This approach is called skid steering, because the wheels slide sideways slightly during a turn. It is simple and strong, but turning behaviour depends on the surface. On the actual competition surface the robot grips well, except when parking, where it needs more grip.</p>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">The intake: how it works<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="my-3 leading-7 text-slate-600">An intake is the part of a robot that brings an object under its control. Our intake is passive: two blue 3D-printed wedges with black ribbed edges sit at the front corners of the robot, on either side of the gripper. There are no powered rollers. The wedges funnel a cylindrical roll inward toward the gripper.</p>
              <div className="my-6 grid gap-4 max-w-xl">
                <figure className="">
                  <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: FIG 10. Front view: the blue wedges and the gripper fingers at the front of the robot.">
                    <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/cfad428b00303b7c.jpg" alt="FIG 10. Front view: the blue wedges and the gripper fingers at the front of the robot." loading="lazy" />
                  </button>
                  <figcaption className="mt-2 text-xs leading-5 text-muted">FIG 10. Front view: the blue wedges and the gripper fingers at the front of the robot.</figcaption>
                </figure>
              </div>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">The entry guides<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="my-3 leading-7 text-slate-600">The 45-degree entry guides act like a funnel. They are angled surfaces at the mouth of the intake that nudge the roll inward toward the centre and gripper. A roll arriving slightly off-centre is steered toward the gripper instead of missing the intake. This reduces the precision the driver needs when lining up.</p>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">The arm and gripper<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="my-3 leading-7 text-slate-600">The arm is a lever. A rigid link pivots at one end and, when driven by a servo, swings between two positions: 0 degrees (raised) and 65 degrees (lowered). The gripper is the end tool. It has fingers that open and close around the roll, driven by a second servo between 25 degrees (open) and 45 degrees (closed). The closed position has the larger angle, so the gripper closes as the angle increases.</p>
              <p className="my-3 leading-7 text-slate-600">Servos are used here because, as long as the controller keeps sending the position signal, they hold their angle on their own, which is exactly what is needed to keep a roll gripped while the robot drives. The code stops the servos at fixed angles. The mechanical design should not allow the arm or gripper to hit a hard stop before those angles, because pushing a servo against a stop can strain it.</p>
              <p className="my-3 leading-7 text-slate-600">The arm is a pair of parallel links driven by a black metal-gear servo on S1. The gripper servo on S2 is a blue Robokits India RKI-1248 (printed as 20 kg.cm, high torque, 180 degrees, waterproof and digital). It drives a pair of meshing driving and follower gears, which open and close two curved jaws, each made of two clear acrylic plates joined by metal standoffs.</p>
              <div className="my-6 grid gap-4 sm:grid-cols-2">
                <figure className="">
                  <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: FIG 11. The gripper jaws and the blue gripper servo.">
                    <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/20c9856af318efb7.jpg" alt="FIG 11. The gripper jaws and the blue gripper servo." loading="lazy" />
                  </button>
                  <figcaption className="mt-2 text-xs leading-5 text-muted">FIG 11. The gripper jaws and the blue gripper servo.</figcaption>
                </figure>
                <figure className="">
                  <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: FIG 12. The gripper from the front.">
                    <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/7e0914b23533a8d5.jpg" alt="FIG 12. The gripper from the front." loading="lazy" />
                  </button>
                  <figcaption className="mt-2 text-xs leading-5 text-muted">FIG 12. The gripper from the front.</figcaption>
                </figure>
              </div>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">Grip testing<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="my-3 leading-7 text-slate-600">The team tested roll grip compliance, meaning how much the grip gives when it holds the roll. A grip that is too stiff may squeeze the roll or push it out of position. A grip that is too soft may let it slip. Testing means holding the roll with the gripper, moving the robot and recording slips, rotations and drops.</p>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">The cargo bay (payload mechanism)<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="my-3 leading-7 text-slate-600">The cargo bay mechanism was added at Prototype 5. A payload is whatever the robot carries, and the cargo bay is where it is kept. Our team designed and built it, as the BaseBot kit does not include one. Its structure is part of the mechanical build, and its servo is part of the electrical work led by Melron. It needs the same checks as the arm: clear travel, solid mounting and a centre-of-mass check.</p>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">Weight and centre of mass<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="my-3 leading-7 text-slate-600">The complete robot weighs 2.5 kg. Raising the arm lifts the centre of mass (the balance point of the whole robot), so the estimates below are for the arm raised, the least stable pose. They are estimates, not measurements.</p>
              <ul className={"my-4 \x73pace-y-2"}>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Longitudinal position (x):</strong>{" "}Roughly 52% to 60% of the wheelbase forward from the rear axle, just ahead of the geometric centre.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Lateral position (y):</strong>{" "}Very close to the centreline, within about 1 to 2 cm either side, because the chassis, drive wheels, central lift arms and front gripper are fairly symmetric. Only the wiring, the electronics mounting and the top servo add small asymmetry.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Vertical height (z):</strong>{" "}Roughly 45% to 58% of the robot’s height with the arm raised, or about 9 to 14 cm above the ground for a robot 20 to 25 cm tall. This is noticeably higher than with the arm lowered.</span>
                </li>
              </ul>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">The NRL BaseBot kit<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <p className="my-3 leading-7 text-slate-600">The base of our robot follows the NRL BaseBot Construction Guide, the HYPERDRIVE kit manual. Each step is numbered and colour-coded by section, and the guide has three sections.</p>
              <ul className={"my-4 \x73pace-y-2"}>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Gripper Construction:</strong>{" "}12 steps. The driving and follower gears, middle plate and servo holder are assembled into the gripper.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Arm Link Construction:</strong>{" "}12 steps. The arm links, base block, triangular plate and arm servo are assembled into the arm.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Chassis Construction:</strong>{" "}25 steps. Motors, motor driver, Hexa Command Hub, side plates, wheels and squad markers are assembled, and the arm and gripper are mounted.</span>
                </li>
              </ul>
              <p className="my-3 leading-7 text-slate-600">Four details from the guide matter for our robot.</p>
              <ul className={"my-4 \x73pace-y-2"}>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Motors:</strong>{" "}Long-wire motors go at the front of the chassis and short-wire motors at the rear.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Top plate:</strong>{" "}The ON/OFF switch is mounted on the chassis top plate, and a PCB protection plate covers the Hexa Command Hub to protect it from dust and damage.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Back plate:</strong>{" "}The team number plate is fixed to the chassis back plate.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Servo bolts:</strong>{" "}Tighten the bolt that locks a servo horn very slowly and stop the moment you feel it stop rotating, because over-tightening makes the servo malfunction.</span>
                </li>
              </ul>
              <p className="my-3 leading-7 text-slate-600">The guide ends with the base robot complete. The cargo bay is not part of the kit: it is designed and built entirely by our team.</p>
              <div className="my-6 grid gap-4 max-w-xl">
                <figure className="">
                  <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: FIG 13. The team number plate on the chassis back plate.">
                    <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/804a7b167e1ad7ed.jpg" alt="FIG 13. The team number plate on the chassis back plate." loading="lazy" />
                  </button>
                  <figcaption className="mt-2 text-xs leading-5 text-muted">FIG 13. The team number plate on the chassis back plate.</figcaption>
                </figure>
              </div>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">How the mechanical parts work together<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <ul className={"my-4 \x73pace-y-2"}>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Load path:</strong>{" "}The weight of a carried roll travels through the gripper, arm, arm mount and chassis into the wheels. Every link in that chain must be solid.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Centre of mass:</strong>{" "}Raising the arm or carrying a roll shifts the robot's balance point. The chassis must stay stable in every position.</span>
                </li>
                <li className="flex gap-3 leading-7 text-slate-600">
                  <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                  <span><strong className="font-semibold text-ink">Clearance:</strong>{" "}The arm, intake and cargo bay all move. Wires, brackets and wheels must stay out of their way.</span>
                </li>
              </ul>
            </div>
          </details>
          <details className="card group px-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 py-4 font-semibold">Mechanical inspection routine<span className={"text-electric transition \x67roup-open:\x72otate-45"}>＋</span></summary>
            <div className={"\x62order-t \x62order-blue-100 pb-5 pt-2"}>
              <ol className={"my-4 \x73pace-y-2"}>
                <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                  <span className="w-6 shrink-0 font-bold text-electric">1</span>
                  <span>Check every bracket and fastener for movement.</span>
                </li>
                <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                  <span className="w-6 shrink-0 font-bold text-electric">2</span>
                  <span>Look for cracks or deformation in plates and printed parts.</span>
                </li>
                <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                  <span className="w-6 shrink-0 font-bold text-electric">3</span>
                  <span>Spin each wheel by hand and check for wobble or rubbing.</span>
                </li>
                <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                  <span className="w-6 shrink-0 font-bold text-electric">4</span>
                  <span>Check the passive intake guides for alignment and inspect them for damage.</span>
                </li>
                <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                  <span className="w-6 shrink-0 font-bold text-electric">5</span>
                  <span>Move the arm through its full range and check for binding.</span>
                </li>
                <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                  <span className="w-6 shrink-0 font-bold text-electric">6</span>
                  <span>Open and close the gripper and check for smooth travel.</span>
                </li>
                <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                  <span className="w-6 shrink-0 font-bold text-electric">7</span>
                  <span>Operate the cargo bay and check its travel.</span>
                </li>
                <li className={"flex gap-3 \x62order-b \x62order-blue-100 pb-2 leading-7 text-slate-600"}>
                  <span className="w-6 shrink-0 font-bold text-electric">8</span>
                  <span>Check that no wire can reach a moving part.</span>
                </li>
              </ol>
              <p className="my-3 leading-7 text-slate-600">The four-wheel base supports the arm; the intake and gripper handle the roll.</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionGallery() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Gallery</h2>
          <p className="mt-3 leading-7 text-muted">Select a photo to enlarge it.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="reveal in" style={{ transitionDelay: "0ms" }}>
            <figure className="">
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: Four-wheel-drive base with the arm and gripper at the front.">
                <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/3ee85dfee9e23be0.jpg" alt="Four-wheel-drive base with the arm and gripper at the front." loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">Four-wheel-drive base with the arm and gripper at the front.</figcaption>
            </figure>
          </div>
          <div className="reveal in" style={{ transitionDelay: "80ms" }}>
            <figure className="">
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: Front view: the blue wedges and the gripper fingers.">
                <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/cfad428b00303b7c.jpg" alt="Front view: the blue wedges and the gripper fingers." loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">Front view: the blue wedges and the gripper fingers.</figcaption>
            </figure>
          </div>
          <div className="reveal in" style={{ transitionDelay: "160ms" }}>
            <figure className="">
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: The opposite side, with the gripper forward.">
                <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/0b33a5873d8ad9cc.jpg" alt="The opposite side, with the gripper forward." loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">The opposite side, with the gripper forward.</figcaption>
            </figure>
          </div>
          <div className="reveal in" style={{ transitionDelay: "0ms" }}>
            <figure className="">
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: The robot with its gripper lowered at the front.">
                <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/68a8cb973a84dadf.jpg" alt="The robot with its gripper lowered at the front." loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">The robot with its gripper lowered at the front.</figcaption>
            </figure>
          </div>
          <div className="reveal in" style={{ transitionDelay: "80ms" }}>
            <figure className="">
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: Top view of the chassis, wiring, arm and gripper.">
                <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/ea4b894d0346bc4e.jpg" alt="Top view of the chassis, wiring, arm and gripper." loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">Top view of the chassis, wiring, arm and gripper.</figcaption>
            </figure>
          </div>
          <div className="reveal in" style={{ transitionDelay: "160ms" }}>
            <figure className="">
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: The gripper from the front.">
                <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/7e0914b23533a8d5.jpg" alt="The gripper from the front." loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">The gripper from the front.</figcaption>
            </figure>
          </div>
          <div className="reveal in" style={{ transitionDelay: "0ms" }}>
            <figure className="">
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: The team number plate on the chassis back plate.">
                <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/804a7b167e1ad7ed.jpg" alt="The team number plate on the chassis back plate." loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">The team number plate on the chassis back plate.</figcaption>
            </figure>
          </div>
          <div className="reveal in" style={{ transitionDelay: "80ms" }}>
            <figure className="">
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: The team tag: HYPERDRIVE, team number 157.">
                <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/0da501bf4bb71498.jpg" alt="The team tag: HYPERDRIVE, team number 157." loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">The team tag: HYPERDRIVE, team number 157.</figcaption>
            </figure>
          </div>
          <div className="reveal in" style={{ transitionDelay: "160ms" }}>
            <figure className="">
              <button className={"group block w-full overflow-hidden rounded-xl \x62order \x62order-blue-100 \x63ursor-zoom-in"} type="button" aria-label="Enlarge: Top view of the control electronics and NRL team tag.">
                <img className={"aspect-[4/3] w-full object-cover transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/d683661722f48ff8.jpg" alt="Top view of the control electronics and NRL team tag." loading="lazy" />
              </button>
              <figcaption className="mt-2 text-xs leading-5 text-muted">Top view of the control electronics and NRL team tag.</figcaption>
            </figure>
          </div>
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
              <a className="hover:text-sky2" aria-current="page" href="#">Robot</a>
            </li>
            <li>
              <a className="hover:text-sky2" href="/drive-lab">Drive Lab</a>
            </li>
            <li>
              <a className="hover:text-sky2" href="/strategy">Strategy</a>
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
          <button className="btn btn-ghost mt-6"><svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg> Back to top</button>
        </div>
      </div>
      <div className={"\x62order-t \x62order-white/\x310"}>
        <p className="wrap py-5 text-xs text-slate-400">© 2026 Circuit Survivors, NRL Team 157.</p>
      </div>
    </footer>
  );
}

function ImportedAsideEditWithLovable() {
  return (
    <aside id="lovable-badge" role="complementary" dir="ltr" lang="en" aria-label="Edit with Lovable"><a aria-label="Edit with Lovable" href="https://lovable.dev/projects/lovp_072mre51nn8ntbjpag79n6t80z?utm_source=lovable-badge" id="lovable-badge-cta" rel="noopener nofollow" target="_blank">{"\n\t\t"}<span id="lovable-badge-text">Edit with</span>{"\n\t\t"}<span id="lovable-badge-logo"><svg xmlns="http://www.w3.org/2000/svg" width="52" height="16" fill="none" viewBox="0 0 52 16">{"\n  "}<path fill="#FCFBF8" fillRule="evenodd" d="M20.318 5.25c.643 0 1.206.14 1.69.418a2.81 2.81 0 0 1 1.118 1.191c.266.513.4 1.115.4 1.807s-.134 1.296-.4 1.812a2.81 2.81 0 0 1-1.118 1.193c-.484.278-1.047.418-1.69.418s-1.208-.14-1.695-.418a2.85 2.85 0 0 1-1.125-1.193c-.262-.516-.393-1.12-.393-1.812s.131-1.294.393-1.807a2.848 2.848 0 0 1 1.125-1.191c.487-.279 1.052-.418 1.695-.418Zm0 1.425c-.27 0-.504.076-.7.228-.193.147-.34.37-.443.67-.102.295-.153.66-.153 1.093 0 .435.05.801.153 1.1.102.3.25.524.443.676.196.147.43.22.7.22.27 0 .502-.073.694-.22.193-.152.341-.375.443-.67.103-.299.153-.667.153-1.106 0-.65-.112-1.145-.337-1.481a1.08 1.08 0 0 0-.953-.51ZM32.7 5.25c.61 0 1.127.1 1.549.3.422.197.74.48.953.849.217.368.325.809.325 1.32v2.704c0 .29.02.562.062.812.044.245.108.4.19.466V12h-1.935a5.895 5.895 0 0 1-.105-.684 7.745 7.745 0 0 1-.02-.228 2.293 2.293 0 0 1-.151.203c-.205.242-.47.437-.793.584-.32.143-.685.215-1.094.215-.406 0-.77-.08-1.094-.24a1.845 1.845 0 0 1-.756-.682 1.984 1.984 0 0 1-.27-1.045c0-.606.178-1.069.535-1.388.356-.324.87-.534 1.542-.633l1.125-.16c.225-.032.403-.074.534-.123a.622.622 0 0 0 .288-.196.549.549 0 0 0 .093-.327.65.65 0 0 0-.11-.367.702.702 0 0 0-.32-.27c-.14-.07-.31-.105-.51-.105-.32 0-.576.083-.768.251-.193.164-.298.39-.314.676h-1.923c.016-.434.147-.82.393-1.155.25-.34.596-.604 1.039-.792.442-.189.954-.283 1.535-.283Zm.99 3.498a.98.98 0 0 1-.215.14 2.49 2.49 0 0 1-.584.178l-.473.092c-.315.061-.553.156-.713.283-.155.127-.233.305-.233.534 0 .23.084.412.252.547.168.135.383.203.645.203s.494-.058.694-.173c.201-.118.355-.282.461-.49.11-.21.166-.448.166-.714v-.6Zm4.526-2.375c.065-.125.138-.243.221-.349.197-.25.437-.44.719-.571.282-.135.6-.203.952-.203.528 0 .988.138 1.377.412.389.275.688.67.896 1.186.21.512.314 1.12.314 1.824 0 .7-.107 1.309-.32 1.825-.213.512-.518.906-.915 1.18-.393.275-.854.412-1.383.412-.352 0-.667-.062-.946-.184a1.832 1.832 0 0 1-.7-.554 2.2 2.2 0 0 1-.234-.383V12h-1.843V3h1.862v3.373Zm1.284.296c-.274 0-.51.085-.707.253-.192.163-.338.397-.436.7a3.376 3.376 0 0 0-.148 1.05c0 .406.05.759.148 1.058.098.299.243.53.436.694.197.164.433.246.707.246.279 0 .512-.082.7-.246.193-.164.336-.395.43-.694.099-.3.148-.652.148-1.058 0-.405-.05-.757-.147-1.056-.095-.299-.238-.53-.43-.694a1.015 1.015 0 0 0-.7-.253Zm9.416-1.419c.602 0 1.136.131 1.604.393.466.262.829.643 1.086 1.143.263.5.394 1.097.394 1.794 0 .25-.002.449-.006.596H47.51c.018.288.071.538.164.75a1.3 1.3 0 0 0 .491.596c.214.13.465.196.757.196.319 0 .583-.082.792-.246.209-.167.34-.403.393-.706h1.862a2.48 2.48 0 0 1-.485 1.235 2.54 2.54 0 0 1-1.051.805c-.439.188-.949.283-1.53.283-.655 0-1.225-.125-1.708-.375a2.672 2.672 0 0 1-1.13-1.143c-.267-.508-.4-1.137-.4-1.887 0-.712.14-1.327.418-1.843a2.86 2.86 0 0 1 1.155-1.186c.491-.27 1.051-.405 1.678-.405Zm-.044 1.345c-.274 0-.516.068-.725.203a1.29 1.29 0 0 0-.479.59 2.045 2.045 0 0 0-.132.498h2.562a1.873 1.873 0 0 0-.138-.602 1.061 1.061 0 0 0-.418-.516 1.243 1.243 0 0 0-.67-.173Z" clipRule="evenodd" />{"\n  "}<path fill="#FCFBF8" d="m26.605 9.995 1.342-4.566h1.924L27.628 12h-2.07l-2.33-6.57h1.98l1.397 4.565Zm-13.013.143h2.256c1.632 0 1.421 1.837 1.418 1.861h-5.603V3h1.93v7.138Zm31.516 1.861h-1.862V3h1.862v8.999Z" />{"\n  "}<path fill="url(#a)" fillRule="evenodd" d="M2.7 3c1.492 0 2.7 1.192 2.7 2.663v1.012h.9c1.49 0 2.7 1.192 2.7 2.662S7.791 12 6.3 12H0V5.663C0 4.193 1.209 3 2.7 3Z" clipRule="evenodd" />{"\n  "}<defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="matrix(-1.54236 7.07838 -10.231 -2.15602 4.627 5.022)" gradientUnits="userSpaceOnUse"><stop offset=".106" stopColor="#FE7B02" /><stop offset=".394" stopColor="#FE3F21" /><stop offset=".608" stopColor="#F858BC" /><stop offset=".929" stopColor="#575ECF" /></radialGradient></defs>{"\n"}</svg>{"\n\n"}</span>{"\n\t"}</a><span id="lovable-badge-divider" aria-hidden="true" /><button id="lovable-badge-close" aria-label="Dismiss" title="Dismiss" type="button">{"\n\t\t"}<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16" aria-hidden="true">{"\n\t\t\t"}<path d="M10.646 4.646a.5.5 0 1 1 .707.708L8.707 8l2.646 2.646a.5.5 0 1 1-.707.707L8 8.707l-2.646 2.646a.5.5 0 1 1-.708-.707L7.293 8 4.646 5.354a.5.5 0 1 1 .708-.708L8 7.293l2.646-2.647Z" />{"\n\t\t"}</svg>{"\n\t"}</button></aside>
  );
}

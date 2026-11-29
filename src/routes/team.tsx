import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { createFileRoute } from "@tanstack/react-router";
import glassCSS from "../styles/glass.css?raw";
import capturedCSS from "../styles/pages/team.css?raw";

export const Route = createFileRoute("/team")({
  head: () => ({ meta: [{ title: "Team | Circuit Survivors | NRL Team 157" }, { name: "description", content: "Meet the seven Circuit Survivors members and their robotics mentors." }, { property: "og:title", content: "Team | Circuit Survivors | NRL Team 157" }, { property: "og:description", content: "Meet the seven Circuit Survivors members and their robotics mentors." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "data-site-import-popup-incomplete": "document-menu-ownership" } } },
  component: Index,
});

function Index() {
  const [profile, setProfile] = useState<number | null>(null);
  const profiles = [<><div className={"flex flex-col items-start gap-5 bg-deep p-6 text-white sm:flex-row sm:items-end"}><img alt={""} className={"h-36 w-28 rounded-lg object-cover object-top"} src={"/site-assets/61b8016637a67a72.jpg"} /><div ><h2 className={"text-2xl font-extrabold"}>{"Khush Somani"}</h2><p className={"text-sky2"}>{"Design Head, Team Leader and Head of Operations"}</p></div></div><div className={"p-6"}><p className={"my-3 leading-7 text-slate-600"}>{"Khush oversees the whole team. As Team Leader and Head of Operations, he coordinates the work of every lane, keeps schedules and priorities clear, and makes sure that mechanical, electrical, software, strategy and media work arrive at the same point at the same time. He leads pit readiness on competition days."}</p><p className={"my-3 leading-7 text-slate-600"}>{"As Design Head, he creates the team’s visual designs for media content and for booklets such as this portfolio. He sets the look and structure that the rest of the media team works within, so that everything the team publishes carries a consistent, polished identity."}</p><p className={"my-3 leading-7 text-slate-600"}>{"A team of seven needs one person who sees all the moving parts together. Khush fills that role, and the team’s pace and coherence reflect it."}</p><h4 className={"mt-6 mb-2 text-sm font-bold uppercase tracking-wider text-royal"}>{"Key contributions"}</h4><ul className={"my-4 space-y-2"}><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Overall coordination of the team’s lanes and priorities."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Pit readiness and match-day operations."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Design of media creatives and booklets."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Visual identity and layout consistency."}</span></li></ul><div className={"mt-6 flex flex-wrap gap-2"}><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(1)}>{"Melron"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(2)}>{"Sudharshan"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(3)}>{"Tanush"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(4)}>{"Pruthvik"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(5)}>{"Cruz"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(6)}>{"Adrian"}</button></div></div></>,<><div className={"flex flex-col items-start gap-5 bg-deep p-6 text-white sm:flex-row sm:items-end"}><img alt={""} className={"h-36 w-28 rounded-lg object-cover object-top"} src={"/site-assets/4113c1a560d1ba75.jpg"} /><div ><h2 className={"text-2xl font-extrabold"}>{"Melron Pinto"}</h2><p className={"text-sky2"}>{"Electronics Head and Human Player"}</p></div></div><div className={"p-6"}><p className={"my-3 leading-7 text-slate-600"}>{"Melron leads the electrical system. He is responsible for every wire connection on the robot, the integration of the ESP32-S3 Hexa Command Hub (described in Section 06), and the 16 AWG (a wire thickness rating, explained in Section 09) power harness that carries battery power to the rest of the build. He also oversees Li-ion (Lithium-ion: a rechargeable battery that stores a lot of energy) battery safety."}</p><p className={"my-3 leading-7 text-slate-600"}>{"He designed and carried out the payload modification, the cargo bay mechanism added at Prototype 5 (P5), together with the servo that operates it. This work required planning where the servo would connect to the control hub, how its cable would be routed clear of moving parts, and how it would be powered without disturbing the other servos and motors."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Electrical faults are often intermittent and hard to reproduce, so Melron treats clean, labelled and strain-relieved wiring as a safety requirement rather than a cosmetic one. His work is what allows the team to isolate a problem to one branch quickly."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Melron is also the team’s human player. During matches he stages the payload at the source zone and loads it onto the robot, within the match rules."}</p><h4 className={"mt-6 mb-2 text-sm font-bold uppercase tracking-wider text-royal"}>{"Key contributions"}</h4><ul className={"my-4 space-y-2"}><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"16 AWG power harness and all wire connections."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"ESP32-S3 Hexa Command Hub wiring and integration."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Li-ion battery safety."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Payload (cargo bay) modification and its servo."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Labelling, strain relief and polarity checks."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span ><strong className={"font-semibold text-ink"}>{"Human player duties:"}</strong>{" staging and loading the payload."}</span></li></ul><div className={"mt-6 flex flex-wrap gap-2"}><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(0)}>{"Khush"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(2)}>{"Sudharshan"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(3)}>{"Tanush"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(4)}>{"Pruthvik"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(5)}>{"Cruz"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(6)}>{"Adrian"}</button></div></div></>,<><div className={"flex flex-col items-start gap-5 bg-deep p-6 text-white sm:flex-row sm:items-end"}><img alt={""} className={"h-36 w-28 rounded-lg object-cover object-top"} src={"/site-assets/9d97ac1d5c67b9c2.jpg"} /><div ><h2 className={"text-2xl font-extrabold"}>{"Sudharshan A"}</h2><p className={"text-sky2"}>{"Post-Production and Hype Lead"}</p></div></div><div className={"p-6"}><p className={"my-3 leading-7 text-slate-600"}>{"Sudharshan is the team’s quality gate for everything that is published or submitted. He edits and proofreads PDFs and portfolios, checking that facts, figures, names and formatting are accurate and consistent from the first page to the last. Documents leave the team only after he has reviewed them."}</p><p className={"my-3 leading-7 text-slate-600"}>{"He is also the team’s reel producer. He edits the reels that show the robot in motion, builds the hype around Circuit Survivors and keeps spirits high before and during competition."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Beyond these two roles, he is the team’s most dependable all-rounder, supporting every lane of the project whenever an extra pair of hands or a second opinion is needed. Because he can step into any lane, no task has been left blocked."}</p><h4 className={"mt-6 mb-2 text-sm font-bold uppercase tracking-wider text-royal"}>{"Key contributions"}</h4><ul className={"my-4 space-y-2"}><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Editing, proofreading and quality-checking of PDFs and portfolios."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Reel editing and post-production."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Team hype and morale."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"All-round support across all of the team’s lanes."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Final review of team documents before release."}</span></li></ul><div className={"mt-6 flex flex-wrap gap-2"}><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(0)}>{"Khush"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(1)}>{"Melron"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(3)}>{"Tanush"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(4)}>{"Pruthvik"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(5)}>{"Cruz"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(6)}>{"Adrian"}</button></div></div></>,<><div className={"flex flex-col items-start gap-5 bg-deep p-6 text-white sm:flex-row sm:items-end"}><img alt={""} className={"h-36 w-28 rounded-lg object-cover object-top"} src={"/site-assets/c969ec8753109e77.jpg"} /><div ><h2 className={"text-2xl font-extrabold"}>{"Tanush S"}</h2><p className={"text-sky2"}>{"Strategy Lead and Co-Driver"}</p></div></div><div className={"p-6"}><p className={"my-3 leading-7 text-slate-600"}>{"Tanush owns the match plan. He turns the task, which is to collect a cylindrical roll and place it on a peg, into a repeatable sequence the team can rehearse: approach, acquire, align, place and reset. He builds the three-phase strategy of open, cycle and close, and decides how the team balances speed against reliability."}</p><p className={"my-3 leading-7 text-slate-600"}>{"During matches he serves as co-driver. He works beside the primary driver, calls positioning and timing, confirms that the roll is retained before the robot moves on, and keeps the run on plan. Between matches he reviews what happened, uses the test data to adjust the plan, and makes sure no shortcut is taken without evidence."}</p><p className={"my-3 leading-7 text-slate-600"}>{"The full playbook he works from is presented in Section 04."}</p><h4 className={"mt-6 mb-2 text-sm font-bold uppercase tracking-wider text-royal"}>{"Key contributions"}</h4><ul className={"my-4 space-y-2"}><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Three-phase match strategy and mission-flow planning."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Co-driving and live match call-outs."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Use of test results to refine the plan."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Pre-match strategy briefings."}</span></li></ul><div className={"mt-6 flex flex-wrap gap-2"}><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(0)}>{"Khush"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(1)}>{"Melron"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(2)}>{"Sudharshan"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(4)}>{"Pruthvik"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(5)}>{"Cruz"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(6)}>{"Adrian"}</button></div></div></>,<><div className={"flex flex-col items-start gap-5 bg-deep p-6 text-white sm:flex-row sm:items-end"}><img alt={""} className={"h-36 w-28 rounded-lg object-cover object-top"} src={"/site-assets/2beb307339dee813.jpg"} /><div ><h2 className={"text-2xl font-extrabold"}>{"Pruthvik M Rao"}</h2><p className={"text-sky2"}>{"Lead Programmer and Primary Match Driver"}</p></div></div><div className={"p-6"}><p className={"my-3 leading-7 text-slate-600"}>{"Pruthvik is the team’s main coder and its primary match driver. He writes the C++ firmware that runs on the ESP32-S3 Hexa Command Hub, using the NRL library. The program is registered as RUNBOT, a TELEOP (tele-operated: a human driver controls the robot with a gamepad) program, and follows a clear init, loop and stop structure: init() starts the motors and servos, loop() reads the gamepad and issues commands repeatedly, and stop() halts the motors and detaches the servos."}</p><p className={"my-3 leading-7 text-slate-600"}>{"His code joins two HexaDCMotor objects in a TankDrive, flips the left motor so that both sides drive forward together, and mixes the left stick Y and right stick X inputs into wheel speeds. He assigned the arm to SERVO_1 (hardware port S1) and the gripper to SERVO_2 (port S2) and defined their target angles. He also optimised the code at Prototype 5 (P5)."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Because he both writes the program and drives with it, Pruthvik understands exactly how each input becomes robot motion. That closeness between programmer and driver shortens the loop between noticing a handling problem and fixing it."}</p><h4 className={"mt-6 mb-2 text-sm font-bold uppercase tracking-wider text-royal"}>{"Key contributions"}</h4><ul className={"my-4 space-y-2"}><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"C++ firmware (RUNBOT TELEOP) on the ESP32-S3 Hexa Command Hub."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"TankDrive configuration and drive mixing."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Arm and gripper servo control with safe start positions."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Code optimisation at P5."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Primary match driver."}</span></li></ul><div className={"mt-6 flex flex-wrap gap-2"}><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(0)}>{"Khush"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(1)}>{"Melron"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(2)}>{"Sudharshan"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(3)}>{"Tanush"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(5)}>{"Cruz"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(6)}>{"Adrian"}</button></div></div></>,<><div className={"flex flex-col items-start gap-5 bg-deep p-6 text-white sm:flex-row sm:items-end"}><img alt={""} className={"h-36 w-28 rounded-lg object-cover object-top"} src={"/site-assets/34b30c0eee5609cf.jpg"} /><div ><h2 className={"text-2xl font-extrabold"}>{"Cruz Aaron Martis"}</h2><p className={"text-sky2"}>{"Media Head"}</p></div></div><div className={"p-6"}><p className={"my-3 leading-7 text-slate-600"}>{"Cruz is in charge of the team’s media platforms and of the preparation of its formal documentation. He runs the team’s Instagram presence, plans and publishes reels and posts, and coordinates the production of documents such as this engineering portfolio. His responsibility is to make sure the work of the team is visible, accurate and professionally presented."}</p><p className={"my-3 leading-7 text-slate-600"}><strong className={"font-semibold text-ink"}>{"He also leads STEM (Science, Technology, Engineering and Mathematics:"}</strong>{" the subjects behind robotics and engineering) demonstrations and sponsor pitches, and maintains the iterative build and test records that the portfolio depends on. Good documentation is only possible if somebody is collecting evidence while the work happens, and that is Cruz’s role."}</p><h4 className={"mt-6 mb-2 text-sm font-bold uppercase tracking-wider text-royal"}>{"Key contributions"}</h4><ul className={"my-4 space-y-2"}><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Management of the team’s media platforms, reels and posts."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Preparation of portfolios and other formal PDF documents."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"STEM demonstrations and sponsor pitches."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Iterative build and test records."}</span></li></ul><div className={"mt-6 flex flex-wrap gap-2"}><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(0)}>{"Khush"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(1)}>{"Melron"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(2)}>{"Sudharshan"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(3)}>{"Tanush"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(4)}>{"Pruthvik"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(6)}>{"Adrian"}</button></div></div></>,<><div className={"flex flex-col items-start gap-5 bg-deep p-6 text-white sm:flex-row sm:items-end"}><img alt={""} className={"h-36 w-28 rounded-lg object-cover object-top"} src={"/site-assets/be9f5a5dcdc9ad52.jpg"} /><div ><h2 className={"text-2xl font-extrabold"}>{"Adrian Neil Serrao"}</h2><p className={"text-sky2"}>{"Mechanical Lead and Robot Construction Lead"}</p></div></div><div className={"p-6"}><p className={"my-3 leading-7 text-slate-600"}>{"Adrian is the person the robot’s physical structure runs through. He contributed heavily to the construction of the robot, and the mechanical side of the build, from the base plate to the final fasteners, is owned by him. When a bracket needs to be modelled, a joint needs to be stiffened or a mechanism needs to be mounted, the work goes through Adrian."}</p><p className={"my-3 leading-7 text-slate-600"}>{"His responsibilities cover the four-wheel-drive chassis and its custom brackets, the vibration-proofing of mechanical joints, the mounting of the arm and gripper, the passive intake with its 45-degree entry guides, and the mechanical side of the cargo bay mechanism added at Prototype P5. He also fixed the motor driver and the Hexa Command Hub to the base at Prototype P4, and he rechecks brackets, joints, guide alignment and arm mounts after each rebuild."}</p><p className={"my-3 leading-7 text-slate-600"}>{"Mechanical work is where small tolerances decide whether a robot is reliable. Adrian’s discipline in inspecting fasteners, shaft supports and wheel alignment after repeated driving is a large part of why the robot holds together between test sessions."}</p><h4 className={"mt-6 mb-2 text-sm font-bold uppercase tracking-wider text-royal"}>{"Key contributions"}</h4><ul className={"my-4 space-y-2"}><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Four-wheel-drive chassis, custom brackets and vibration-proofed joints."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Arm and gripper mounting, and grip-compliance testing."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Passive intake and 45-degree entry guides."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Physical mounting of the motor driver and Hexa Command Hub; cargo bay structure at P5."}</span></li><li className={"flex gap-3 leading-7 text-slate-600"}><span className={"mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric"}></span><span >{"Post-rebuild mechanical inspection routine."}</span></li></ul><div className={"mt-6 flex flex-wrap gap-2"}><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(0)}>{"Khush"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(1)}>{"Melron"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(2)}>{"Sudharshan"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(3)}>{"Tanush"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(4)}>{"Pruthvik"}</button><button className={"btn btn-light !px-3 !py-1.5"} onClick={() => setProfile(5)}>{"Cruz"}</button></div></div></>];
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
 }} className="page min-h-[70vh]" style={{ opacity: "1" }} data-site-import-carousel-root="0">
        <section className={"\x67rid-bg hud-hero text-white"}>
          <div className={"wrap relative z-10 py-14 sm:py-20 pointer-events-none [&\x5fa]:\x70ointer-events-auto [&\x5fbutton]:\x70ointer-events-auto [&\x5finput]:\x70ointer-events-auto"}>
            <p className="mb-3 text-xs font-bold tracking-[.2em] text-sky2 uppercase"><span className="hud-blink">▮</span> The team</p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl" style={{ clipPath: "inset(0px 0% 0px 0px)", opacity: "1" } as CSSProperties}>Different strengths, connected responsibilities.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">Every role helps build, test and improve the robot. All seven members study at St. Joseph’s Pre-University College, Bangalore (Pre-University: the two-year course taken after Class 10 in Karnataka).</p>
          </div>
        </section>
        <ImportedSectionKhushSomani setProfile={setProfile} />
        <ImportedSectionMeetTheTeam setProfile={setProfile} />
        <ImportedSectionOurMentors />
        <ImportedSection />
        <ImportedSectionRolesAndResponsibilities />
      </main>
      <Dialog.Root open={profile !== null} onOpenChange={(open) => { if (!open) setProfile(null); }}><Dialog.Portal><Dialog.Overlay className="import-overlay" /><Dialog.Content className="import-dialog" aria-describedby={undefined}><Dialog.Title className="sr-only">Team profile</Dialog.Title><Dialog.Close className="import-close" aria-label="Close">×</Dialog.Close>{profile !== null && profiles[profile]}</Dialog.Content></Dialog.Portal></Dialog.Root>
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
          <a className={"relative rounded-md px-3 py-2 text-sm font-medium transition-colors text-white \x62g-white/\x310"} aria-current="page" href="/team">Team<span className={"absolute \x69nset-x-3 -bottom-px h-0.5 bg-sky2"} /></a>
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
      {open && (<nav aria-label={"Mobile"} className={"lg:hidden wrap pb-4"}></nav>)}
      <div className={"absolute bottom-0 left-0 h-0.5 \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} style={{ width: `${progress}%` }} />
    </header>
  );
}

function ImportedSectionKhushSomani({ setProfile }: { setProfile: (index: number) => void }) {
 const [member, setMember] = useState(0);
 const spots = [<div className={"spot"}><div className={"spot-name"} aria-hidden={"true"} style={{"--len": "5"} as CSSProperties}>{"Khush"}</div><div className={"spot-haze"}></div><img src={"/site-assets/61b8016637a67a72.jpg"} alt={"Khush Somani"} className={"spot-photo"} /><div className={"spot-copy"}><p className={"text-xs font-semibold uppercase tracking-[.18em] text-sky2"}>{"Mission Operations"}{" · Team 157"}</p><h2 className={"spot-title mt-3"}>{"Khush Somani"}</h2><p className={"mt-2 text-sm font-semibold text-sky2"}>{"Design Head, Team Leader and Head of Operations"}</p><p className={"mt-4 text-sm leading-6 text-slate-300 line-clamp-3"}>{"Khush oversees the whole team. As Team Leader and Head of Operations, he coordinates the work of every lane, keeps schedules and priorities clear, and makes sure that mechanical, electrical, software, strategy and media work arrive at the same point at the same time. He leads pit readiness on competition days."}</p><div className={"mt-6 flex flex-wrap items-center gap-3"}><button className={"btn btn-primary"} onClick={() => setProfile(member)}>{"View profile "}<svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M7 7h10v10"}></path><path d={"M7 17 17 7"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Previous member"} onClick={() => setMember(value => (value + 6) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"m12 19-7-7 7-7"}></path><path d={"M19 12H5"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Next member"} onClick={() => setMember(value => (value + 1) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M5 12h14"}></path><path d={"m12 5 7 7-7 7"}></path></svg></button></div></div><div className={"spot-count"}><span >{"01"}</span><i ></i><span >{"07"}</span></div></div>,<div className={"spot"}><div className={"spot-name"} aria-hidden={"true"} style={{"--len": "6"} as CSSProperties}>{"Melron"}</div><div className={"spot-haze"}></div><img alt={"Melron Pinto"} className={"spot-photo"} src={"/site-assets/4113c1a560d1ba75.jpg"} /><div className={"spot-copy"}><p className={"text-xs font-semibold uppercase tracking-[.18em] text-sky2"}>{"Electrical · Team 157"}</p><h2 className={"spot-title mt-3"}>{"Melron Pinto"}</h2><p className={"mt-2 text-sm font-semibold text-sky2"}>{"Electronics Head and Human Player"}</p><p className={"mt-4 text-sm leading-6 text-slate-300 line-clamp-3"}>{"Melron leads the electrical system. He is responsible for every wire connection on the robot, the integration of the ESP32-S3 Hexa Command Hub (described in Section 06), and the 16 AWG (a wire thickness rating, explained in Section 09) power harness that carries battery power to the rest of the build. He also oversees Li-ion (Lithium-ion: a rechargeable battery that stores a lot of energy) battery safety."}</p><div className={"mt-6 flex flex-wrap items-center gap-3"}><button className={"btn btn-primary"} onClick={() => setProfile(member)}>{"View profile "}<svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M7 7h10v10"}></path><path d={"M7 17 17 7"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Previous member"} onClick={() => setMember(value => (value + 6) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"m12 19-7-7 7-7"}></path><path d={"M19 12H5"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Next member"} onClick={() => setMember(value => (value + 1) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M5 12h14"}></path><path d={"m12 5 7 7-7 7"}></path></svg></button></div></div><div className={"spot-count"}><span >{"02"}</span><i ></i><span >{"07"}</span></div></div>,<div className={"spot"}><div className={"spot-name"} aria-hidden={"true"} style={{"--len": "10"} as CSSProperties}>{"Sudharshan"}</div><div className={"spot-haze"}></div><img alt={"Sudharshan A"} className={"spot-photo"} src={"/site-assets/9d97ac1d5c67b9c2.jpg"} /><div className={"spot-copy"}><p className={"text-xs font-semibold uppercase tracking-[.18em] text-sky2"}>{"Media · Team 157"}</p><h2 className={"spot-title mt-3"}>{"Sudharshan A"}</h2><p className={"mt-2 text-sm font-semibold text-sky2"}>{"Post-Production and Hype Lead"}</p><p className={"mt-4 text-sm leading-6 text-slate-300 line-clamp-3"}>{"Sudharshan is the team’s quality gate for everything that is published or submitted. He edits and proofreads PDFs and portfolios, checking that facts, figures, names and formatting are accurate and consistent from the first page to the last. Documents leave the team only after he has reviewed them."}</p><div className={"mt-6 flex flex-wrap items-center gap-3"}><button className={"btn btn-primary"} onClick={() => setProfile(member)}>{"View profile "}<svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M7 7h10v10"}></path><path d={"M7 17 17 7"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Previous member"} onClick={() => setMember(value => (value + 6) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"m12 19-7-7 7-7"}></path><path d={"M19 12H5"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Next member"} onClick={() => setMember(value => (value + 1) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M5 12h14"}></path><path d={"m12 5 7 7-7 7"}></path></svg></button></div></div><div className={"spot-count"}><span >{"03"}</span><i ></i><span >{"07"}</span></div></div>,<div className={"spot"}><div className={"spot-name"} aria-hidden={"true"} style={{"--len": "6"} as CSSProperties}>{"Tanush"}</div><div className={"spot-haze"}></div><img alt={"Tanush S"} className={"spot-photo"} src={"/site-assets/c969ec8753109e77.jpg"} /><div className={"spot-copy"}><p className={"text-xs font-semibold uppercase tracking-[.18em] text-sky2"}>{"Drive & Software · Team 157"}</p><h2 className={"spot-title mt-3"}>{"Tanush S"}</h2><p className={"mt-2 text-sm font-semibold text-sky2"}>{"Strategy Lead and Co-Driver"}</p><p className={"mt-4 text-sm leading-6 text-slate-300 line-clamp-3"}>{"Tanush owns the match plan. He turns the task, which is to collect a cylindrical roll and place it on a peg, into a repeatable sequence the team can rehearse: approach, acquire, align, place and reset. He builds the three-phase strategy of open, cycle and close, and decides how the team balances speed against reliability."}</p><div className={"mt-6 flex flex-wrap items-center gap-3"}><button className={"btn btn-primary"} onClick={() => setProfile(member)}>{"View profile "}<svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M7 7h10v10"}></path><path d={"M7 17 17 7"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Previous member"} onClick={() => setMember(value => (value + 6) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"m12 19-7-7 7-7"}></path><path d={"M19 12H5"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Next member"} onClick={() => setMember(value => (value + 1) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M5 12h14"}></path><path d={"m12 5 7 7-7 7"}></path></svg></button></div></div><div className={"spot-count"}><span >{"04"}</span><i ></i><span >{"07"}</span></div></div>,<div className={"spot"}><div className={"spot-name"} aria-hidden={"true"} style={{"--len": "8"} as CSSProperties}>{"Pruthvik"}</div><div className={"spot-haze"}></div><img alt={"Pruthvik M Rao"} className={"spot-photo"} src={"/site-assets/2beb307339dee813.jpg"} /><div className={"spot-copy"}><p className={"text-xs font-semibold uppercase tracking-[.18em] text-sky2"}>{"Drive & Software · Team 157"}</p><h2 className={"spot-title mt-3"}>{"Pruthvik M Rao"}</h2><p className={"mt-2 text-sm font-semibold text-sky2"}>{"Lead Programmer and Primary Match Driver"}</p><p className={"mt-4 text-sm leading-6 text-slate-300 line-clamp-3"}>{"Pruthvik is the team’s main coder and its primary match driver. He writes the C++ firmware that runs on the ESP32-S3 Hexa Command Hub, using the NRL library. The program is registered as RUNBOT, a TELEOP (tele-operated: a human driver controls the robot with a gamepad) program, and follows a clear init, loop and stop structure: init() starts the motors and servos, loop() reads the gamepad and issues commands repeatedly, and stop() halts the motors and detaches the servos."}</p><div className={"mt-6 flex flex-wrap items-center gap-3"}><button className={"btn btn-primary"} onClick={() => setProfile(member)}>{"View profile "}<svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M7 7h10v10"}></path><path d={"M7 17 17 7"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Previous member"} onClick={() => setMember(value => (value + 6) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"m12 19-7-7 7-7"}></path><path d={"M19 12H5"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Next member"} onClick={() => setMember(value => (value + 1) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M5 12h14"}></path><path d={"m12 5 7 7-7 7"}></path></svg></button></div></div><div className={"spot-count"}><span >{"05"}</span><i ></i><span >{"07"}</span></div></div>,<div className={"spot"}><div className={"spot-name"} aria-hidden={"true"} style={{"--len": "4"} as CSSProperties}>{"Cruz"}</div><div className={"spot-haze"}></div><img alt={"Cruz Aaron Martis"} className={"spot-photo"} src={"/site-assets/34b30c0eee5609cf.jpg"} /><div className={"spot-copy"}><p className={"text-xs font-semibold uppercase tracking-[.18em] text-sky2"}>{"Media · Team 157"}</p><h2 className={"spot-title mt-3"}>{"Cruz Aaron Martis"}</h2><p className={"mt-2 text-sm font-semibold text-sky2"}>{"Media Head"}</p><p className={"mt-4 text-sm leading-6 text-slate-300 line-clamp-3"}>{"Cruz is in charge of the team’s media platforms and of the preparation of its formal documentation. He runs the team’s Instagram presence, plans and publishes reels and posts, and coordinates the production of documents such as this engineering portfolio. His responsibility is to make sure the work of the team is visible, accurate and professionally presented."}</p><div className={"mt-6 flex flex-wrap items-center gap-3"}><button className={"btn btn-primary"} onClick={() => setProfile(member)}>{"View profile "}<svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M7 7h10v10"}></path><path d={"M7 17 17 7"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Previous member"} onClick={() => setMember(value => (value + 6) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"m12 19-7-7 7-7"}></path><path d={"M19 12H5"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Next member"} onClick={() => setMember(value => (value + 1) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M5 12h14"}></path><path d={"m12 5 7 7-7 7"}></path></svg></button></div></div><div className={"spot-count"}><span >{"06"}</span><i ></i><span >{"07"}</span></div></div>,<div className={"spot"}><div className={"spot-name"} aria-hidden={"true"} style={{"--len": "6"} as CSSProperties}>{"Adrian"}</div><div className={"spot-haze"}></div><img alt={"Adrian Neil Serrao"} className={"spot-photo"} src={"/site-assets/be9f5a5dcdc9ad52.jpg"} /><div className={"spot-copy"}><p className={"text-xs font-semibold uppercase tracking-[.18em] text-sky2"}>{"Mechanical · Team 157"}</p><h2 className={"spot-title mt-3"}>{"Adrian Neil Serrao"}</h2><p className={"mt-2 text-sm font-semibold text-sky2"}>{"Mechanical Lead and Robot Construction Lead"}</p><p className={"mt-4 text-sm leading-6 text-slate-300 line-clamp-3"}>{"Adrian is the person the robot’s physical structure runs through. He contributed heavily to the construction of the robot, and the mechanical side of the build, from the base plate to the final fasteners, is owned by him. When a bracket needs to be modelled, a joint needs to be stiffened or a mechanism needs to be mounted, the work goes through Adrian."}</p><div className={"mt-6 flex flex-wrap items-center gap-3"}><button className={"btn btn-primary"} onClick={() => setProfile(member)}>{"View profile "}<svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M7 7h10v10"}></path><path d={"M7 17 17 7"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Previous member"} onClick={() => setMember(value => (value + 6) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"m12 19-7-7 7-7"}></path><path d={"M19 12H5"}></path></svg></button><button className={"btn btn-ghost !px-3"} aria-label={"Next member"} onClick={() => setMember(value => (value + 1) % 7)}><svg stroke={"currentColor"} fill={"none"} strokeWidth={"2"} viewBox={"0 0 24 24"} strokeLinecap={"round"} strokeLinejoin={"round"} height={"1em"} width={"1em"}><path d={"M5 12h14"}></path><path d={"m12 5 7 7-7 7"}></path></svg></button></div></div><div className={"spot-count"}><span >{"07"}</span><i ></i><span >{"07"}</span></div></div>];
 return <section className="wrap py-12">{spots[member]}<div className="mt-4 flex flex-wrap justify-center gap-2"><button className="import-member-dot" aria-label="Khush Somani" aria-pressed={member === 0} onClick={() => setMember(0)} /><button className="import-member-dot" aria-label="Melron Pinto" aria-pressed={member === 1} onClick={() => setMember(1)} /><button className="import-member-dot" aria-label="Sudharshan A" aria-pressed={member === 2} onClick={() => setMember(2)} /><button className="import-member-dot" aria-label="Tanush S" aria-pressed={member === 3} onClick={() => setMember(3)} /><button className="import-member-dot" aria-label="Pruthvik M Rao" aria-pressed={member === 4} onClick={() => setMember(4)} /><button className="import-member-dot" aria-label="Cruz Aaron Martis" aria-pressed={member === 5} onClick={() => setMember(5)} /><button className="import-member-dot" aria-label="Adrian Neil Serrao" aria-pressed={member === 6} onClick={() => setMember(6)} /></div></section>;
}

function ImportedSectionMeetTheTeam({ setProfile }: { setProfile: (index: number) => void }) {
 const [lane, setLane] = useState("All");
  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Meet the team</h2>
          <p className="mt-3 leading-7 text-muted">Filter by lane, then open a profile.</p>
        </div>
        <div className="mb-8 flex flex-wrap gap-2">
          <button className="btn btn-primary" aria-pressed={lane === "All"} onClick={() => setLane("All")}> All</button>
          <button className="btn btn-light" aria-pressed={lane === "Mission Operations"} onClick={() => setLane("Mission Operations")}> Mission Operations</button>
          <button className="btn btn-light" aria-pressed={lane === "Electrical"} onClick={() => setLane("Electrical")}> Electrical</button>
          <button className="btn btn-light" aria-pressed={lane === "Media"} onClick={() => setLane("Media")}> Media</button>
          <button className="btn btn-light" aria-pressed={lane === "Drive & Software"} onClick={() => setLane("Drive & Software")}> Drive &amp; Software</button>
          <button className="btn btn-light" aria-pressed={lane === "Mechanical"} onClick={() => setLane("Mechanical")}> Mechanical</button>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <button hidden={lane !== "All" && lane !== "Mission Operations"} onClick={() => setProfile(0)} className="page card lift group overflow-hidden text-left cursor-pointer" style={{ opacity: "1" }}>
            <div className="overflow-hidden">
              <img className={"aspect-[4/5] w-full object-cover \x6fbject-top transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/61b8016637a67a72.jpg" alt="Khush Somani" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold">Khush Somani</h3>
              <p className="mt-1 text-sm leading-5 text-muted">Design Head, Team Leader and Head of Operations</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric">View profile <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
            </div>
          </button>
          <button hidden={lane !== "All" && lane !== "Electrical"} onClick={() => setProfile(1)} className="page card lift group overflow-hidden text-left cursor-pointer" style={{ opacity: "1" }}>
            <div className="overflow-hidden">
              <img className={"aspect-[4/5] w-full object-cover \x6fbject-top transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/4113c1a560d1ba75.jpg" alt="Melron Pinto" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold">Melron Pinto</h3>
              <p className="mt-1 text-sm leading-5 text-muted">Electronics Head and Human Player</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric">View profile <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
            </div>
          </button>
          <button hidden={lane !== "All" && lane !== "Media"} onClick={() => setProfile(2)} className="page card lift group overflow-hidden text-left cursor-pointer" style={{ opacity: "1" }}>
            <div className="overflow-hidden">
              <img className={"aspect-[4/5] w-full object-cover \x6fbject-top transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/9d97ac1d5c67b9c2.jpg" alt="Sudharshan A" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold">Sudharshan A</h3>
              <p className="mt-1 text-sm leading-5 text-muted">Post-Production and Hype Lead</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric">View profile <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
            </div>
          </button>
          <button hidden={lane !== "All" && lane !== "Drive & Software"} onClick={() => setProfile(3)} className="page card lift group overflow-hidden text-left cursor-pointer" style={{ opacity: "1" }}>
            <div className="overflow-hidden">
              <img className={"aspect-[4/5] w-full object-cover \x6fbject-top transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/c969ec8753109e77.jpg" alt="Tanush S" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold">Tanush S</h3>
              <p className="mt-1 text-sm leading-5 text-muted">Strategy Lead and Co-Driver</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric">View profile <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
            </div>
          </button>
          <button hidden={lane !== "All" && lane !== "Drive & Software"} onClick={() => setProfile(4)} className="page card lift group overflow-hidden text-left cursor-pointer" style={{ opacity: "1" }}>
            <div className="overflow-hidden">
              <img className={"aspect-[4/5] w-full object-cover \x6fbject-top transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/2beb307339dee813.jpg" alt="Pruthvik M Rao" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold">Pruthvik M Rao</h3>
              <p className="mt-1 text-sm leading-5 text-muted">Lead Programmer and Primary Match Driver</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric">View profile <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
            </div>
          </button>
          <button hidden={lane !== "All" && lane !== "Media"} onClick={() => setProfile(5)} className="page card lift group overflow-hidden text-left cursor-pointer" style={{ opacity: "1" }}>
            <div className="overflow-hidden">
              <img className={"aspect-[4/5] w-full object-cover \x6fbject-top transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/34b30c0eee5609cf.jpg" alt="Cruz Aaron Martis" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold">Cruz Aaron Martis</h3>
              <p className="mt-1 text-sm leading-5 text-muted">Media Head</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric">View profile <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
            </div>
          </button>
          <button hidden={lane !== "All" && lane !== "Mechanical"} onClick={() => setProfile(6)} className="page card lift group overflow-hidden text-left cursor-pointer" style={{ opacity: "1" }}>
            <div className="overflow-hidden">
              <img className={"aspect-[4/5] w-full object-cover \x6fbject-top transition duration-500 \x67roup-hover:\x73cale-105"} src="/site-assets/be9f5a5dcdc9ad52.jpg" alt="Adrian Neil Serrao" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold">Adrian Neil Serrao</h3>
              <p className="mt-1 text-sm leading-5 text-muted">Mechanical Lead and Robot Construction Lead</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-electric">View profile <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></span>
            </div>
          </button>
        </div>
        <p className="card mt-8 p-5 text-sm leading-7"><strong>Team 157: One team, many disciplines.</strong> Mechanical construction, electrical systems, firmware, driving, strategy, media and design meet in one shared build, guided by our three mentors.</p>
      </div>
    </section>
  );
}

function ImportedSectionOurMentors() {
  return (
    <section className="bg-deep text-white py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Our mentors</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="reveal in" style={{ transitionDelay: "0ms" }}>
            <div className={"rounded-2xl \x62order \x62order-white/\x310 bg-navy p-6 text-center"}>
              <img className={"mx-auto h-32 w-32 rounded-full object-cover \x6fbject-top \x72ing-4 \x72ing-sky2/\x340"} src="/site-assets/77db60e633aceb40.jpg" alt="Mr. Mohiddin Saheb" />
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-sky2">Team Mentor</p>
              <h3 className="mt-1 text-lg font-bold">Mr. Mohiddin Saheb</h3>
              <p className="text-sm text-slate-400">Department of Computer Science</p>
            </div>
          </div>
          <div className="reveal in" style={{ transitionDelay: "90ms" }}>
            <div className={"rounded-2xl \x62order \x62order-white/\x310 bg-navy p-6 text-center"}>
              <img className={"mx-auto h-32 w-32 rounded-full object-cover \x6fbject-top \x72ing-4 \x72ing-sky2/\x340"} src="/site-assets/9feca00304122a96.jpg" alt="Ms. Savitha M" />
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-sky2">Supporting Mentor</p>
              <h3 className="mt-1 text-lg font-bold">Ms. Savitha M</h3>
              <p className="text-sm text-slate-400">Department of Electronics</p>
            </div>
          </div>
          <div className="reveal in" style={{ transitionDelay: "180ms" }}>
            <div className={"rounded-2xl \x62order \x62order-white/\x310 bg-navy p-6 text-center"}>
              <img className={"mx-auto h-32 w-32 rounded-full object-cover \x6fbject-top \x72ing-4 \x72ing-sky2/\x340"} src="/site-assets/8c8c7c7ff07d1883.jpg" alt="Ms. Rashmi S" />
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-sky2">Supporting Mentor</p>
              <h3 className="mt-1 text-lg font-bold">Ms. Rashmi S</h3>
              <p className="text-sm text-slate-400">Department of Computer Science</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="wrap">
        <div className="mx-auto max-w-3xl">
          <h3 className="mt-9 mb-3 text-xl font-bold tracking-tight">Role in the team</h3>
          <p className="my-3 leading-7 text-slate-600">Mr. Mohiddin Saheb is the team mentor who supports design reviews, testing, and competition preparation. He challenges our engineering choices and pushes us to trace every fault back to its root cause—ensuring no major decision goes on the robot without being questioned, and no issue is left unresolved.</p>
          <p className="my-3 leading-7 text-slate-600">Ms. Savitha M handles logistics and helps secure sponsorships for the extra equipment we need.</p>
          <p className="my-3 leading-7 text-slate-600">Ms. Rashmi S supports the team with institutional permissions and audits, making sure all clearances and competition requirements are settled on time.</p>
          <h3 className="mt-9 mb-3 text-xl font-bold tracking-tight">Teamwork</h3>
          <p className="my-3 leading-7 text-slate-600">The result of this approach is cohesion. Members from different grades and different specialisations work together without friction. Information moves freely between the mechanical, electrical, software, strategy and media lanes, and problems are raised early instead of being discovered late. The team operates with a fluidity that is rare in a group of seven students, and a large share of the credit belongs to the atmosphere our mentors have built around us.</p>
          <h3 className="mt-9 mb-3 text-xl font-bold tracking-tight">Humour and morale</h3>
          <p className="my-3 leading-7 text-slate-600">Mr. Mohiddin Saheb, Ms. Savitha M and Ms. Rashmi S are genuinely kind people with a great sense of humour. Long build sessions, stubborn faults and approaching deadlines are much easier to handle when they keep the room light. Their humour keeps morale steady, and steady morale keeps the team productive even on days when the robot refuses to cooperate.</p>
          <h3 className="mt-9 mb-3 text-xl font-bold tracking-tight">Friendly, but never lenient</h3>
          <p className="my-3 leading-7 text-slate-600">Approachable mentors are not the same as easy ones. They ask the same question again until the real cause is found, and that habit is visible throughout our records: the troubleshooting log in Section 23 follows the same loop they encourage. Observe what happened without guessing, isolate one subsystem, change one variable and verify with a repeat test.</p>
          <h3 className="mt-9 mb-3 text-xl font-bold tracking-tight">Why this kind of environment matters</h3>
          <p className="my-3 leading-7 text-slate-600">In engineering teams, the speed at which problems are found is closely related to how comfortable people feel reporting them. A team that is afraid of being wrong hides small faults until they become large ones. A team that feels supported brings them forward while they are still cheap to fix. Our mentors’ style has given us the second kind of environment, and it shows in the way we test, document and improve.</p>
          <blockquote className={"mt-10 \x62order-l-4 \x62order-electric bg-ice p-6 text-lg font-medium leading-8"}>Circuit Survivors would not be where it is today without Mr. Mohiddin Saheb, Ms. Savitha M, and Ms. Rashmi S. We consider ourselves truly fortunate to have them guiding our team—their wisdom, patience, and constant encouragement have shaped every milestone we have reached.</blockquote>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionRolesAndResponsibilities() {
  return (
    <section className="bg-ice py-16 sm:py-20">
      <div className="wrap">
        <div className="reveal in mb-9 max-w-2xl" style={{ transitionDelay: "0ms" }}>
          <div className={"mb-3 h-1 w-12 \x72ounded \x62g-gradient-to-r \x66rom-electric \x74o-sky2"} />
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Roles and responsibilities</h2>
          <p className="mt-3 leading-7 text-muted">Every member has a lane, and every lane connects to another. The build side creates a working robot, the match side turns that robot into points, and the media side tells the story and documents the work.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card p-6">
            <h3 className="font-bold">Team groups</h3>
            <ul className={"my-4 \x73pace-y-2"}>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Mission Operations, design and operations:</strong>{" "}Khush. Overall coordination, pit readiness and match-day operations, and the design of media creatives and booklets.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Electronics and human player:</strong>{" "}Melron. Power harness, ESP32-S3 Hexa Command Hub wiring, Li-ion safety, the payload servo, and handling the payload during matches.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Software and drive:</strong>{" "}Pruthvik and Tanush. Firmware and driving (Pruthvik); strategy and co-driving (Tanush).</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Media and documentation:</strong>{" "}Cruz and Sudharshan. Platforms, reels, posts and portfolios (Cruz); editing, proofreading, reel post-production, team hype and all-round support (Sudharshan).</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Mechanical:</strong>{" "}Adrian. Structure, chassis, intake, arm and gripper mounting, and the cargo bay structure.</span>
              </li>
            </ul>
          </div>
          <div className="card p-6">
            <h3 className="font-bold">How the work connects</h3>
            <p className="my-3 leading-7 text-slate-600">Every subsystem change is checked against wiring, code and driving before the next test.</p>
            <ul className={"my-4 \x73pace-y-2"}>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Mechanical and electrical:</strong>{" "}Mounting positions and cable routing must not collide with the arm sweep.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Electrical and software:</strong>{" "}Every motor and servo port in the wiring must match the port used in the firmware.</span>
              </li>
              <li className="flex gap-3 leading-7 text-slate-600">
                <span className="mt-[.7rem] h-1.5 w-1.5 shrink-0 bg-electric" />
                <span><strong className="font-semibold text-ink">Software and strategy:</strong>{" "}The controls the driver uses must support the plan the co-driver calls.</span>
              </li>
            </ul>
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
              <a className="hover:text-sky2" aria-current="page" href="/team">Team</a>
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

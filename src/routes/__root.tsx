import { useMatches as useImportedMatches } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useLocation,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { startDepth } from "../lib/depth-engine";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Circuit Survivors | NRL Team 157" },
      { name: "description", content: "Circuit Survivors, National Robotics League Team 157." },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Circuit Survivors | NRL Team 157" },
      { property: "og:description", content: "Circuit Survivors, National Robotics League Team 157." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Anton&family=Roboto:wght@400;500;600;700;900&family=Roboto+Condensed:wght@500;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

declare module "@tanstack/react-router" {
  interface StaticDataRouteOption {
    importedDocument?: {
      html?: import("react").HTMLAttributes<HTMLHtmlElement> & Record<`data-${string}`, string>;
      body?: import("react").HTMLAttributes<HTMLBodyElement> & Record<`data-${string}`, string>;
    };
  }
}

function RootShell({ children }: { children: ReactNode }) {
  const importedDocument = useImportedMatches({ select: matches => matches.at(-1)?.staticData.importedDocument });
  return (
    <html lang="en" {...importedDocument?.html}>
      <head>
        <style href="site-import-inline" precedence="imported-inline">{"@layer imported-inline;"}</style>
        <HeadContent />
      </head>
      <body {...importedDocument?.body}>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useWebsiteMotion();
  useDepth();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <NodeBackground />
      <RoboticsCursor />
    </QueryClientProvider>
  );
}

function useDepth() {
  const pathname = useLocation({ select: location => location.pathname });
  useEffect(() => startDepth(), [pathname]);
}

function RoboticsCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const move = (event: PointerEvent) => {
      const element = cursor.current; if (!element) return;
      element.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
      element.dataset['visible'] = 'true';
      element.dataset['active'] = String(event.target instanceof Element && Boolean(event.target.closest('a,button,input,canvas,summary')));
    };
    const leave = () => { if (cursor.current) cursor.current.dataset['visible'] = 'false'; };
    document.addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerleave', leave);
    return () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
  }, []);
  return <div ref={cursor} className="robotics-cursor" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M16 2v4M5 11H2v12h3M27 11h3v12h-3"/><rect x="6" y="8" width="20" height="18" rx="4"/><path d="M11 21h10M11 14v3M21 14v3"/><circle cx="16" cy="2" r="1"/></svg></div>;
}

function NodeBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current; if (!element) return;
    const ctx = element.getContext('2d'); if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, width = 0, height = 0, previous = 0;
    const pointer = { x: -1000, y: -1000 };
    let nodes: { x: number; y: number; vx: number; vy: number; z: number }[] = [];
    const eye = { x: 0, y: 0 };
    const color = () => getComputedStyle(document.documentElement).getPropertyValue('--glass-blue').trim();
    const draw = (now: number) => {
      const dt = previous ? Math.min((now - previous) / 1000, .05) : 0; previous = now;
      ctx.clearRect(0, 0, width, height); ctx.fillStyle = color(); ctx.strokeStyle = color();
      const aimX = reduced.matches || pointer.x < 0 ? 0 : pointer.x / width - .5;
      const aimY = reduced.matches || pointer.y < 0 ? 0 : pointer.y / height - .5;
      eye.x += (aimX - eye.x) * .04; eye.y += (aimY - eye.y) * .04;
      const scrolled = reduced.matches ? 0 : window.scrollY;
      // z runs from 0 (far) to 1 (near): near nodes are larger and shift more with the pointer and scroll.
      const seen = nodes.map(node => {
        if (!reduced.matches) { node.x += node.vx * dt; node.y += node.vy * dt; if (node.x < 0 || node.x > width) node.vx *= -1; if (node.y < 0 || node.y > height) node.vy *= -1; }
        const span = height + 200;
        const y = ((((node.y - scrolled * node.z * .22 + 100) % span) + span) % span) - 100;
        return { x: node.x - eye.x * node.z * 90, y: y - eye.y * node.z * 60, z: node.z };
      });
      seen.forEach((node, index) => {
        ctx.globalAlpha = .2 + node.z * .55; ctx.beginPath(); ctx.arc(node.x, node.y, .7 + node.z * 2.1, 0, Math.PI * 2); ctx.fill();
        seen.slice(index + 1).forEach(other => {
          const distance = Math.hypot(node.x - other.x, node.y - other.y);
          if (distance > 160 || Math.abs(node.z - other.z) > .35) return;
          ctx.globalAlpha = (1 - distance / 160) * (.08 + node.z * .26); ctx.beginPath(); ctx.moveTo(node.x, node.y); ctx.lineTo(other.x, other.y); ctx.stroke();
        });
        const distance = Math.hypot(node.x - pointer.x, node.y - pointer.y);
        if (distance < 180) { ctx.globalAlpha = (1 - distance / 180) * .6 * node.z; ctx.beginPath(); ctx.moveTo(node.x, node.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke(); }
      });
      ctx.globalAlpha = 1;
      if (!reduced.matches) frame = requestAnimationFrame(draw);
    };
    const resize = () => { cancelAnimationFrame(frame); width = window.innerWidth; height = window.innerHeight; const dpr = Math.min(devicePixelRatio, 1.5); element.width = width * dpr; element.height = height * dpr; ctx.setTransform(dpr,0,0,dpr,0,0); nodes = Array.from({ length: Math.min(65, Math.floor(width * height / 14000)) }, () => ({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - .5) * 16, vy: (Math.random() - .5) * 16, z: Math.random() })); previous = 0; draw(performance.now()); };
    const move = (event: PointerEvent) => { pointer.x = event.clientX; pointer.y = event.clientY; };
    const leave = () => { pointer.x = -1000; pointer.y = -1000; };
    resize(); window.addEventListener('resize', resize); reduced.addEventListener('change', resize); document.addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); reduced.removeEventListener('change', resize); document.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
  }, []);
  return <canvas ref={canvas} className="node-background" aria-hidden="true" />;
}

function useWebsiteMotion() {
  const pathname = useLocation({ select: location => location.pathname });
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(pointer: fine)');
    let current: HTMLElement | null = null;
    let frame = 0;
    const clear = () => { if (current) { current.style.removeProperty('--tilt-x'); current.style.removeProperty('--tilt-y'); current.removeAttribute('data-tilted'); current = null; } };
    const move = (event: PointerEvent) => {
      if (reduced.matches || !fine.matches || event.pointerType === 'touch') return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('main .card, main .spot, main figure') : null;
      if (target !== current) { clear(); current = target; }
      if (!target) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = target.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
        const y = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height));
        target.style.setProperty('--tilt-x', `${(0.5 - y) * 7}deg`);
        target.style.setProperty('--tilt-y', `${(x - 0.5) * 7}deg`);
        target.style.setProperty('--shine-x', `${x * 100}%`);
        target.style.setProperty('--shine-y', `${y * 100}%`);
        target.dataset['tilted'] = 'true';
      });
    };
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('motion-entered'); observer.unobserve(entry.target); } }); }, { threshold: .08 });
    const elements = new Set<Element>();
    const discover = () => { document.querySelectorAll('main .card, main .spot, main figure').forEach(element => { if (elements.has(element)) return; elements.add(element); element.classList.add('motion-ready'); observer.observe(element); }); };
    discover();
    const mutations = new MutationObserver(discover);
    const main = document.querySelector('main'); if (main) mutations.observe(main, { childList: true, subtree: true });
    document.addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerleave', clear);
    const aim = (event: PointerEvent) => {
      if (reduced.matches || !fine.matches) return;
      const title = document.querySelector<HTMLElement>('.hero-x-title.t3d');
      title?.style.setProperty('--px', ((event.clientX / window.innerWidth - .5) * 2).toFixed(3));
      title?.style.setProperty('--py', ((event.clientY / window.innerHeight - .5) * 2).toFixed(3));
    };
    window.addEventListener('pointermove', aim, { passive: true });
    const change = () => { if (reduced.matches) clear(); };
    reduced.addEventListener('change', change);
    return () => { window.removeEventListener('pointermove', aim); cancelAnimationFrame(frame); clear(); observer.disconnect(); mutations.disconnect(); document.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', clear); reduced.removeEventListener('change', change); elements.forEach(element => element.classList.remove('motion-ready', 'motion-entered')); };
  }, [pathname]);
}

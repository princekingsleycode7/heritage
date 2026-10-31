"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SHELF_BOOKS, SHEET_CELLS, SHEET_URLS } from "@/lib/shelf-books";

/* ══════════════════════════════════════════════════════════════════
   THE CLIENT ARCHIVE — a rising shelf of 3D hardcover books, each
   bound in one piece of Imperial Treasures photography. Books near
   the cursor rise in a springy wave and pass in front of the
   wordmark. Three.js scene, per the Folio spec:
   shared BoxGeometry, per-book sub-stepped springs, projected
   pointer wave, back-to-front intro rise, idle virtual sweep.
   ══════════════════════════════════════════════════════════════════ */

const N = SHELF_BOOKS.length; // 40 volumes

const LINKS = [
  { label: "New arrivals", href: "/shop" },
  { label: "The Bolar", href: "/shop/imperial-bolar" },
  { label: "Crown rack", href: "#rack" },
  { label: "Heritage", href: "#heritage" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Studs & Cuffs", href: "/shop#studs-and-cuffs" },
];

/* Spring constants — one spring per book, sub-stepped 4× per frame. */
const K = 70;
const C = 12.5;

export function ArchiveShelf() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ── DOM-level intro: wordmark + link row, independent of WebGL ── */
    let startedOnce = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !startedOnce) {
            startedOnce = true;
            setStarted(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.2 },
    );
    io.observe(section);

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import(
        "three/addons/environments/RoomEnvironment.js"
      );
      if (disposed) return;

      /* ── renderer ── */
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      /* ── scene, environment, lights ── */
      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      scene.environmentIntensity = 0.55;

      const key = new THREE.DirectionalLight(0xfff3e4, 2.4);
      key.position.set(-4, 6, 6);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xbfd2ff, 1.1);
      rim.position.set(6, 3, -4);
      scene.add(rim);
      scene.add(new THREE.AmbientLight(0xffffff, 0.12));

      /* ── camera ── */
      let W = section.clientWidth;
      let H = section.clientHeight;
      const camera = new THREE.PerspectiveCamera(19.5, W / H, 0.1, 60);
      camera.position.set(3.6, 2.15, 7.4);
      camera.lookAt(-1.4, 0.05, -0.6);

      const onResize = () => {
        W = section.clientWidth;
        H = section.clientHeight;
        renderer.setSize(W, H, false);
        camera.aspect = W / H;
        camera.fov = W < H ? 40 : 19.5;
        camera.updateProjectionMatrix();
      };
      onResize();
      window.addEventListener("resize", onResize);

      /* ── page-edge textures (cream, 1px lines every 2px) ── */
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const makePageTexture = (vertical: boolean) => {
        const c = document.createElement("canvas");
        c.width = c.height = 256;
        const ctx = c.getContext("2d")!;
        ctx.fillStyle = "#efe7d6";
        ctx.fillRect(0, 0, 256, 256);
        for (let p = 0; p < 256; p += 2) {
          ctx.strokeStyle = `rgba(92, 62, 30, ${(0.05 + Math.random() * 0.12).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          if (vertical) {
            ctx.moveTo(p + 0.5, 0);
            ctx.lineTo(p + 0.5, 256);
          } else {
            ctx.moveTo(0, p + 0.5);
            ctx.lineTo(256, p + 0.5);
          }
          ctx.stroke();
        }
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        return tex;
      };
      const pageH = makePageTexture(false); // fore-edge — horizontal lines
      const pageV = makePageTexture(true); // top & bottom — vertical lines

      /* ── cover textures ── */
      const FACE_ASPECT = 1 / 1.5;
      const loader = new THREE.TextureLoader();
      const bindImageCover = (mat: THREE.MeshPhysicalMaterial, src: string) => {
        loader.load(
          src,
          (tex) => {
            if (disposed) {
              tex.dispose();
              return;
            }
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = maxAniso;
            /* object-fit: cover — crop, never squash */
            const img = tex.image as { width: number; height: number };
            const imgAspect = img.width / img.height;
            if (imgAspect > FACE_ASPECT) {
              tex.repeat.set(FACE_ASPECT / imgAspect, 1);
              tex.offset.set((1 - FACE_ASPECT / imgAspect) / 2, 0);
            } else {
              tex.repeat.set(1, imgAspect / FACE_ASPECT);
              tex.offset.set(0, (1 - imgAspect / FACE_ASPECT) / 2);
            }
            mat.map = tex;
            mat.color.set(0xffffff);
            mat.needsUpdate = true;
          },
          undefined,
          () => undefined,
        );
      };
      const bindSheetCover = (
        mat: THREE.MeshPhysicalMaterial,
        sheet: "a" | "b",
        cellIndex: number,
      ) => {
        loader.load(SHEET_URLS[sheet], (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = maxAniso;
          /* trim 3px off every side to drop the gutter, then slice the cell */
          const { x, y, w, h } = SHEET_CELLS[sheet][cellIndex];
          tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
          tex.repeat.set((w - 6) / 2336, (h - 6) / 1744);
          tex.offset.set((x + 3) / 2336, 1 - (y + h - 3) / 1744);
          mat.map = tex;
          mat.color.set(0xffffff);
          mat.needsUpdate = true;
        });
      };

      /* ── the books ── */
      const geo = new THREE.BoxGeometry(1, 1.5, 0.2);
      const books = SHELF_BOOKS.map((book, i) => {
        const spineColor = new THREE.Color(book.spine).multiplyScalar(0.62);
        const foreEdge = new THREE.MeshStandardMaterial({ map: pageH, roughness: 0.9 });
        const spine = new THREE.MeshPhysicalMaterial({
          color: spineColor,
          roughness: 0.55,
          clearcoat: 0.3,
        });
        const top = new THREE.MeshStandardMaterial({ map: pageV, roughness: 0.9 });
        const bottom = new THREE.MeshStandardMaterial({ map: pageV, roughness: 0.9 });
        /* cover waits in its spine colour until its texture arrives */
        const cover = new THREE.MeshPhysicalMaterial({
          color: spineColor,
          roughness: 0.42,
          clearcoat: 0.55,
          clearcoatRoughness: 0.35,
        });
        const back = new THREE.MeshStandardMaterial({ color: spineColor, roughness: 0.6 });
        if (book.kind === "image") bindImageCover(cover, book.src);
        else bindSheetCover(cover, book.sheet, book.cell);

        const mesh = new THREE.Mesh(geo, [foreEdge, spine, top, bottom, cover, back]);
        const group = new THREE.Group();
        group.position.set(1.55 + i * -0.5, -1.12, 0.9 + i * -0.2);
        group.rotation.y = 0.32;
        group.add(mesh);
        scene.add(group);

        return {
          mesh,
          materials: [foreEdge, spine, top, bottom, cover, back],
          own: [] as THREE.Texture[],
          springY: { y: -3, v: 0 },
          springZ: { y: 0, v: 0 },
          /* back volumes rise first, front volumes last */
          release: 0.25 + (N - i) * 0.035,
          sx: 0,
          syPx: 0,
        };
      });

      /* ── pointer state ── */
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      let px = -1e4;
      let py = -1e4;
      let hasPointer = false;
      let blurred = false;
      let lastMove = -1e4;
      const onMove = (e: PointerEvent) => {
        px = e.clientX;
        py = e.clientY;
        hasPointer = true;
        lastMove = performance.now() / 1000;
      };
      const onLeave = () => {
        hasPointer = false;
      };
      const onBlur = () => {
        blurred = true;
      };
      const onFocus = () => {
        blurred = false;
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
      window.addEventListener("blur", onBlur);
      window.addEventListener("focus", onFocus);

      /* ── timeline + loop ── */
      let shelfStarted = false;
      let t = 0;
      let introDone = false;
      let rendering = false;
      let raf = 0;
      const clock = new THREE.Clock();
      const v = new THREE.Vector3();

      const stopRendering = () => {
        rendering = false;
        cancelAnimationFrame(raf);
      };
      const startRendering = () => {
        if (rendering || disposed) return;
        rendering = true;
        clock.getDelta();
        raf = requestAnimationFrame(loop);
      };

      const loop = () => {
        if (!rendering) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        if (shelfStarted) t += dt;
        const now = performance.now() / 1000;

        /* project every book's (0, .1, 0) to screen pixels */
        scene.updateMatrixWorld();
        for (const b of books) {
          v.set(0, 0.1, 0);
          b.mesh.localToWorld(v);
          v.project(camera);
          b.sx = (v.x * 0.5 + 0.5) * W;
          b.syPx = (-v.y * 0.5 + 0.5) * H;
        }

        /* wave origin: real cursor, or the idle/coarse virtual sweep */
        let ax: number | null = null;
        let ay = 0;
        if (shelfStarted && !blurred && !reduced) {
          if (coarse || now - lastMove > 4) {
            const back = books[N - 3];
            const front = books[1];
            const u = (Math.sin(now * 0.45) + 1) / 2;
            ax = back.sx + (front.sx - back.sx) * u;
            ay = back.syPx + (front.syPx - back.syPx) * u;
          } else if (hasPointer) {
            ax = px;
            ay = py;
          }
        }

        const s = Math.max(W, H) * 0.085;
        for (let i = 0; i < N; i++) {
          const b = books[i];
          let lift = 0;
          if (ax !== null) {
            const dx = b.sx - ax;
            const dy = (b.syPx - ay) * 0.55;
            lift = 0.78 * Math.exp(-(dx * dx + dy * dy) / (s * s));
          }
          const holding = !shelfStarted || t < b.release;
          const targetY = holding ? -3 : lift;
          const targetZ = holding ? 0 : lift * 0.35;
          const h = dt / 4;
          for (let k = 0; k < 4; k++) {
            b.springY.v += ((targetY - b.springY.y) * K - b.springY.v * C) * h;
            b.springY.y += b.springY.v * h;
            b.springZ.v += ((targetZ - b.springZ.y) * K - b.springZ.v * C) * h;
            b.springZ.y += b.springZ.v * h;
          }
          b.mesh.position.y = b.springY.y;
          b.mesh.position.z = b.springZ.y;
          b.mesh.rotation.x = -b.springY.v * 0.012;
        }

        if (!introDone && t > N * 0.035 + 1.8) introDone = true;

        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };

      /* start/stop with visibility; the intro runs once */
      const vio = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              if (!shelfStarted) {
                shelfStarted = true;
                if (reduced) {
                  t = 1e3;
                  for (const b of books) {
                    b.release = -1;
                    b.springY.y = 0;
                  }
                }
              }
              startRendering();
            } else if (introDone) {
              stopRendering();
            }
          }
        },
        { threshold: 0.15 },
      );
      vio.observe(section);

      cleanup = () => {
        stopRendering();
        io.disconnect();
        vio.disconnect();
        window.removeEventListener("resize", onResize);
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("mouseleave", onLeave);
        window.removeEventListener("blur", onBlur);
        window.removeEventListener("focus", onFocus);
        for (const b of books) {
          for (const m of b.materials) {
            m.map?.dispose();
            m.dispose();
          }
        }
        pageH.dispose();
        pageV.dispose();
        geo.dispose();
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
      };
    })().catch((err) => {
      console.warn("[archive-shelf] 3D shelf unavailable:", err);
    });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  const wordFs = "min(30vh, 19vw)";

  return (
    <section
      ref={sectionRef}
      aria-label="The Client Archive — the house in bound volumes, each cover a piece of Imperial Treasures photography"
      className="relative h-svh overflow-hidden border-y border-cosmic-line bg-black"
    >
      <h2 className="sr-only">The Client Archive</h2>

      {/* wordmark — z1: raised books pass in front of it */}
      <div
        aria-hidden
        className={`shelf-intro pointer-events-none absolute inset-x-0 z-[1] select-none text-center ${
          started ? "is-in" : ""
        }`}
        style={{ top: `calc(46.5vh - ${wordFs} * 0.8 - 4.5vh)` }}
      >
        <p className="mb-[1.6vh] text-[max(9px,0.62vw)] font-medium uppercase tracking-[0.5em] text-gold/80">
          Imperial Treasures — The Client Archive
        </p>
        <p
          className="font-serif leading-none text-cream"
          style={{ fontSize: wordFs, letterSpacing: "-0.02em" }}
        >
          Treasures
        </p>
      </div>

      {/* WebGL shelf — z2, above the wordmark, pointer-transparent */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
      />

      {/* link row — z3, clickable above the canvas */}
      <nav
        aria-label="Archive quick links"
        className={`shelf-intro-links absolute inset-x-0 z-[3] flex flex-wrap items-center justify-center gap-x-[2.1vw] gap-y-2 px-[8vw] text-center ${
          started ? "is-in" : ""
        }`}
        style={{ top: "51.1vh" }}
      >
        {LINKS.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="font-medium text-cream/70 transition-colors duration-300 [text-shadow:0_1px_3px_rgba(0,0,0,0.9),0_0_12px_rgba(0,0,0,0.75)] hover:text-gold"
            style={{ fontSize: "max(10px, 0.74vw)" }}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </section>
  );
}

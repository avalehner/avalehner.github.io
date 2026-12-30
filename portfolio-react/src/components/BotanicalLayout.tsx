import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cell, packPlants, type Mask } from "../utils/plantPacking";
import styles from "./css/BotanicalLayout.module.css";

function measure(plant: HTMLElement, columns: number): Mask {
  const box = plant.getBoundingClientRect();
  const width = Math.ceil(box.width / cell) + 2;
  const height = Math.ceil(box.height / cell) + 2;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(1, 1);
  ctx.scale(1 / cell, 1 / cell);
  const image = plant.querySelector("img")!;
  const rect = image.getBoundingClientRect();
  if (image.naturalWidth) {
    ctx.drawImage(image, rect.x - box.x, rect.y - box.y, rect.width, rect.height);
  }

  for (const text of plant.querySelectorAll("span[data-reserve]")) {
    const r = text.getBoundingClientRect();
    ctx.fillRect(r.x - box.x, r.y - box.y, r.width, r.height);
  }

  // Expand opaque cells by one in every direction to leave a paper margin.
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const expanded = new Uint8Array(width * height);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const index = y * width + x;
      if (pixels[index * 4 + 3] < 4) continue;
      for (let dy = -1; dy <= 1; dy++) {
        const start = index + dy * width - 1;
        expanded.fill(1, start, start + 3);
      }
    }
  }

  // Only the silhouette and label should intercept clicks in overlapping boxes.
  const cells: number[] = [];
  const path: string[] = [];
  for (let y = 0; y < height; y++) {
    let x = 0;
    while (x < width) {
      if (!expanded[y * width + x]) {
        x++;
        continue;
      }
      const start = x;
      while (x < width && expanded[y * width + x]) {
        cells.push(y * columns + x++);
      }
      const left = (start - 1) * cell + box.x - rect.x;
      const top = (y - 1) * cell + box.y - rect.y;
      path.push(`M${left} ${top}h${(x - start) * cell}v${cell}H${left}Z`);
    }
  }
  image.style.clipPath = `path("${path.join("")}")`;
  return { width, height, cells };
}

export default function BotanicalLayout({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current!;
    let plants: HTMLElement[];
    let frame = 0;
    let generation = 0;
    let lastWidth = 0;
    const observer = new ResizeObserver((entries) => {
      // Setting the poster height also fires the observer.
      if (root.clientWidth === lastWidth && entries.every((e) => e.target === root)) return;
      lastWidth = root.clientWidth;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const columns = Math.floor(root.clientWidth / cell);
        if (!columns || !plants.length) return;
        const masks = plants.map((plant) => measure(plant, columns));
        if (masks.some((mask) => mask.width > columns)) {
          root.removeAttribute("data-packed");
          root.style.height = "";
          return;
        }
        const points = packPlants(masks, columns);
        let bottom = 0;
        points.forEach(({ x, y }, i) => {
          plants[i].style.left = `${(x + 1) * cell}px`;
          plants[i].style.top = `${(y + 1) * cell}px`;
          bottom = Math.max(bottom, y + masks[i].height);
        });
        root.style.height = `${bottom * cell}px`;
        root.dataset.packed = "";
      });
    });

    // Fast Refresh can remount the plants without rerendering this poster.
    // Fall back to wrapping until every current child has a position.
    async function observePlants() {
      const current = ++generation;
      observer.disconnect();
      cancelAnimationFrame(frame);
      root.removeAttribute("data-packed");
      root.style.height = "";
      plants = Array.from(root.children) as HTMLElement[];
      const images = Array.from(root.querySelectorAll("img"));
      await Promise.allSettled([...images.map((img) => img.decode()), document.fonts.ready]);
      if (current !== generation) return;
      observer.observe(root);
      plants.forEach((plant) => observer.observe(plant));
    }

    const mutations = new MutationObserver(observePlants);
    mutations.observe(root, { childList: true });
    void observePlants();
    return () => {
      generation++;
      mutations.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [children]);

  return <div className={styles.poster} ref={ref}>{children}</div>;
}

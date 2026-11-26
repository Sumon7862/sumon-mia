import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { projects } from "../data/constants";

const GAP = 24;

function readLayout(scroller) {
  const card = scroller.querySelector("article");
  if (!card) return { stride: 1, perView: 1, max: 0 };
  const stride = card.getBoundingClientRect().width + GAP;
  const perView = Math.max(1, Math.round(scroller.clientWidth / stride));
  const max = Math.max(0, projects.length - perView);
  return { stride, perView, max };
}

const Projects = () => {
  const scrollerRef = useRef(null);
  const drag = useRef(null);
  const justDragged = useRef(false);
  const [index, setIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  const syncIndex = () => {
    const scroller = scrollerRef.current;
    if (!scroller || drag.current) return;
    const { stride, max } = readLayout(scroller);
    setMaxIndex(max);
    setIndex(Math.max(0, Math.min(max, Math.round(scroller.scrollLeft / stride))));
  };

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    syncIndex();
    const observer = new ResizeObserver(syncIndex);
    observer.observe(scroller);
    return () => observer.disconnect();
  }, []);

  const goTo = (next) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const { stride, max } = readLayout(scroller);
    const clamped = Math.max(0, Math.min(max, next));
    scroller.scrollTo({ left: clamped * stride, behavior: "smooth" });
    setIndex(clamped);
    setMaxIndex(max);
  };

  const onPointerDown = (event) => {
    if (event.button !== 0) return;
    const scroller = scrollerRef.current;
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      scroll: scroller.scrollLeft,
      moved: false,
    };
    scroller.setPointerCapture(event.pointerId);
    scroller.style.scrollSnapType = "none";
    scroller.style.scrollBehavior = "auto";
  };

  const onPointerMove = (event) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    const delta = event.clientX - state.startX;
    if (Math.abs(delta) > 6) state.moved = true;
    scrollerRef.current.scrollLeft = state.scroll - delta;
  };

  const endDrag = (event) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    justDragged.current = state.moved;
    drag.current = null;
    const scroller = scrollerRef.current;
    scroller.style.scrollSnapType = "";
    scroller.style.scrollBehavior = "";
    if (state.moved) {
      window.setTimeout(() => {
        justDragged.current = false;
      }, 0);
      const { stride, max } = readLayout(scroller);
      const next = Math.max(0, Math.min(max, Math.round(scroller.scrollLeft / stride)));
      scroller.scrollTo({ left: next * stride, behavior: "smooth" });
      setIndex(next);
      setMaxIndex(max);
    }
  };

  return (
    <section id="projects" className="section-bg py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A selection of projects I&apos;ve built and deployed
          </p>
        </motion.div>

        <div
          ref={scrollerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onScroll={syncIndex}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth
                     cursor-grab active:cursor-grabbing touch-pan-y select-none
                     py-4 -my-4 [scrollbar-width:none] [-ms-overflow-style:none]
                     [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project) => (
            <article
              key={project.title}
              className="premium-card rounded-2xl p-4 flex flex-col shrink-0 snap-start
                         w-[85%] md:w-[calc(33.333%-16px)]"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-500 dark:text-indigo-400 mb-1.5">
                {project.category}
              </span>

              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1.5">
                {project.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-300 text-sm leading-snug mb-3 flex-grow text-justify line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium rounded-lg
                               bg-indigo-50 dark:bg-indigo-500/10
                               text-indigo-600 dark:text-indigo-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                draggable="false"
                onClick={(event) => {
                  if (justDragged.current) {
                    event.preventDefault();
                    event.stopPropagation();
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2
                           rounded-xl btn-primary text-sm font-semibold"
              >
                View Live
                <ExternalLink className="w-4 h-4" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous projects"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            className="p-2.5 rounded-full border-2 border-slate-200 dark:border-slate-700
                       text-slate-700 dark:text-slate-200
                       hover:border-indigo-300 dark:hover:border-indigo-500
                       hover:text-indigo-600 dark:hover:text-indigo-400
                       disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Project slides">
            {Array.from({ length: maxIndex + 1 }, (_, dot) => (
              <button
                key={dot}
                type="button"
                role="tab"
                aria-label={`Show projects starting at ${dot + 1}`}
                aria-selected={dot === index}
                onClick={() => goTo(dot)}
                className={`h-2 rounded-full transition-all ${
                  dot === index
                    ? "w-6 bg-indigo-500"
                    : "w-2 bg-slate-300 dark:bg-slate-600 hover:bg-indigo-300"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next projects"
            onClick={() => goTo(index + 1)}
            disabled={index === maxIndex}
            className="p-2.5 rounded-full border-2 border-slate-200 dark:border-slate-700
                       text-slate-700 dark:text-slate-200
                       hover:border-indigo-300 dark:hover:border-indigo-500
                       hover:text-indigo-600 dark:hover:text-indigo-400
                       disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;

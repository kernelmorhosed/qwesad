"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Lenis from "lenis";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  GitBranch,
  Music2,
  Pause,
  Play,
  Radio,
  Send,
  SkipForward,
  Sparkles,
} from "lucide-react";
import type { IconType } from "react-icons";
import { FaGolang } from "react-icons/fa6";
import {
  SiApachekafka,
  SiDocker,
  SiElasticstack,
  SiGin,
  SiGit,
  SiGitlab,
  SiGraphql,
  SiOpenapiinitiative,
  SiPostgresql,
  SiPrometheus,
  SiRabbitmq,
  SiRedis,
  SiSocketdotio,
  SiSwagger,
} from "react-icons/si";

const stack = [
  "Go",
  "Gin",
  "Echo",
  "Gorm",
  "Sqlx",
  "PostgreSQL",
  "Docker",
  "Swagger",
  "Unit Tests",
  "REST",
  "WebSockets",
  "RabbitMQ",
  "Apache Kafka",
  "Git",
  "CI/CD",
  "ELK",
  "Prometheus",
];

const navItems = ["Home", "Experience", "About", "Contact"];
const smoothEase = [0.22, 1, 0.36, 1] as const;

const tracks = [
  {
    title: "NewL",
    artist: "code80",
    album: "NewL",
    src: "/music/code80-newl.mp3",
    duration: 196,
    url: "https://open.spotify.com/search/code80%20NewL",
  },
];

const techIcons: Partial<Record<string, IconType>> = {
  Go: FaGolang,
  Golang: FaGolang,
  Gin: SiGin,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  Docker: SiDocker,
  Swagger: SiSwagger,
  REST: SiOpenapiinitiative,
  "REST API": SiOpenapiinitiative,
  WebSockets: SiSocketdotio,
  RabbitMQ: SiRabbitmq,
  "Apache Kafka": SiApachekafka,
  Git: SiGit,
  "GitLab CI/CD": SiGitlab,
  "CI/CD": SiGitlab,
  ELK: SiElasticstack,
  Prometheus: SiPrometheus,
  GraphQL: SiGraphql,
};

const experience = [
  {
    title: "K-telecom.org",
    role: "Golang-разработчик",
    period: "Dec 2024 / Mar 2026",
    description:
      "Развивал внутренние сервисы, автоматизировал процессы и поддерживал высоконагруженные API для личного кабинета и внутренних систем.",
    impact: "Снизил нагрузку на backend и базу данных примерно на 30% за счет оптимизации GraphQL-запросов.",
    stack: ["Go", "Gin", "REST", "GraphQL", "PostgreSQL", "Redis", "Docker", "gRPC", "GitLab CI/CD"],
  },
  {
    title: "SpectrumData",
    role: "Golang-разработчик",
    period: "Feb 2023 / Oct 2024",
    description:
      "Создавал backend для мобильных приложений и веб-сервисов с нуля, поддерживал существующие проекты и выносил тяжелые задачи в worker-сервисы.",
    impact: "Разработал микросервисы с откликом API под нагрузкой 580+ RPS и ускорил генерацию отчетов в 3 раза.",
    stack: ["Go", "Gin", "Echo", "Gorm", "Sqlx", "Swagger", "WebSockets", "RabbitMQ", "Apache Kafka"],
  },
  {
    title: "Backend Profile",
    role: "Go / API / Infrastructure",
    period: "3 years 1 month",
    description:
      "Пишу backend-код, тесты и документацию, спокойно отношусь к правкам и изменениям требований.",
    impact: "Фокус: REST API, realtime WebSockets, PostgreSQL, Docker, CI/CD, observability и production bugs.",
    stack: ["REST", "Unit Tests", "PostgreSQL", "Docker", "Git", "CI/CD", "ELK", "Prometheus"],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.08,
    },
  },
};

const badgeReveal = {
  initial: { opacity: 0, y: 16, scale: 0.94, filter: "blur(8px)" },
  animate: (index = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.55,
      delay: index * 0.025,
      ease: smoothEase,
    },
  }),
};

function formatTime(seconds: number) {
  if (!seconds) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${rest}`;
}

function TechBadge({ name, compact = false, index = 0 }: { name: string; compact?: boolean; index?: number }) {
  const Icon = techIcons[name];
  const fallback = name
    .split(/[\s/.+-]+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return (
    <motion.span
      custom={index}
      variants={badgeReveal}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-30px" }}
      whileHover={{ y: compact ? -2 : -4, scale: compact ? 1.03 : 1.045 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.7 }}
      className={`group/tech inline-flex items-center gap-2 rounded-full border border-white/[.08] bg-white/[.025] text-white/58 shadow-[inset_0_1px_0_rgba(255,255,255,.04)] transition duration-[250ms] hover:border-white/[.18] hover:bg-white/[.08] hover:text-white ${
        compact ? "px-2.5 py-1 text-[11px]" : "px-3.5 py-2 text-sm sm:text-[15px]"
      }`}
    >
      <span
        className={`grid shrink-0 place-items-center rounded-full border border-white/[.08] bg-black/70 text-white/60 transition duration-[250ms] group-hover/tech:border-white/[.16] group-hover/tech:text-white ${
          compact ? "size-5" : "size-7"
        }`}
      >
        {Icon ? (
          <Icon className={compact ? "size-3.5" : "size-4"} />
        ) : (
          <span className={compact ? "text-[8px] font-black" : "text-[10px] font-black"}>{fallback}</span>
        )}
      </span>
      {name}
    </motion.span>
  );
}

function GoGopherMark() {
  return (
    <motion.div
      className="gopher-card relative aspect-[3/4] overflow-hidden rounded-[8px] border border-white/[.08] bg-black shadow-[0_0_40px_rgba(255,255,255,.08)]"
      initial={{ opacity: 0, y: 24, scale: 0.96, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      whileHover={{ y: -5, scale: 1.018 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 190, damping: 24 }}
      aria-label="Go gopher mascot"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(255,255,255,.16),transparent_32%),linear-gradient(180deg,rgba(255,255,255,.06),rgba(0,0,0,.4)_68%)]" />
      <Image
        className="gopher-photo relative z-10 h-full w-full object-cover object-center"
        src="/flat,750x,075,f-pad,750x1000,f8f8f8.jpg"
        alt="Go gopher mascot"
        width={750}
        height={1000}
        sizes="(max-width: 1024px) 70vw, 260px"
        priority={false}
      />
      <div className="noise pointer-events-none absolute inset-0 z-20 opacity-[.1]" />
      <div className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_50%_35%,transparent_0%,rgba(0,0,0,.12)_42%,rgba(0,0,0,.72)_100%)]" />
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between border-t border-white/[.08] pt-3">
        <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/35">Go Mascot</span>
        <span className="text-xs font-semibold text-white/55">gopher</span>
      </div>
    </motion.div>
  );
}

function MusicWidget() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const track = tracks[0];
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(track.duration);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const progressPercent = duration ? (currentTime / duration) * 100 : 0;
  const active = isPlaying && !audioError;

  const playTrack = async () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    setAudioError(false);

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setAudioError(true);
    }
  };

  const togglePlayback = () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    void playTrack();
  };

  const restartTrack = () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.currentTime = 0;
    setCurrentTime(0);
    void playTrack();
  };

  return (
    <motion.aside
      className="music-card fixed right-5 top-24 z-30 w-[min(355px,calc(100vw-40px))] rounded-[20px] border border-white/[.08] bg-white/[.03] p-4 shadow-[0_0_40px_rgba(255,255,255,.08)] backdrop-blur-2xl lg:right-8"
      initial={{ opacity: 0, y: -20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -3, scale: 1.012 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
    >
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onLoadedMetadata={(event) => {
          const loadedDuration = event.currentTarget.duration;
          setDuration(Number.isFinite(loadedDuration) ? loadedDuration : track.duration);
        }}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={() => {
          setAudioError(false);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setAudioError(true);
          setIsPlaying(false);
        }}
      />

      <div className="flex items-start gap-3">
        <div
          className="record-cover relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg border border-white/[.08]"
          data-active={active}
          style={{
            background:
              "radial-gradient(circle at 35% 25%, rgba(255,255,255,.42), transparent 28%), linear-gradient(135deg, #f7f7f7 0%, #777 42%, #050505 100%)",
          }}
          aria-hidden="true"
        >
          <Music2 className="size-4 text-black/70 mix-blend-difference" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/45">
              Now Playing
            </p>
            <div className="equalizer" aria-hidden="true" data-active={active}>
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="mt-2 min-w-0">
            <p className="truncate text-sm font-semibold text-white">{track.title}</p>
            <p className="truncate text-xs text-white/50">
              {track.artist} / {track.album}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="h-1.5 overflow-hidden rounded-full bg-white/[.08]">
          <motion.div
            className="h-full rounded-full bg-white"
            animate={{ width: `${Math.min(progressPercent, 100)}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[11px] tabular-nums text-white/45">
          <span>{audioError ? "No MP3" : formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <motion.button
            className="grid size-9 place-items-center rounded-full border border-white/[.08] bg-black transition duration-[250ms] hover:bg-white hover:text-black"
            type="button"
            aria-label={isPlaying ? "Pause track" : "Play track"}
            onClick={togglePlayback}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
          >
            {isPlaying ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
          </motion.button>
          <motion.button
            className="grid size-9 place-items-center rounded-full border border-white/[.08] bg-black transition duration-[250ms] hover:bg-white hover:text-black"
            type="button"
            aria-label="Restart track"
            onClick={restartTrack}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
          >
            <SkipForward className="size-4" />
          </motion.button>
        </div>

        <motion.a
          className="inline-flex items-center gap-1.5 rounded-full border border-white/[.08] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55 transition duration-[250ms] hover:bg-white hover:text-black"
          href={track.url}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
        >
          Spotify
          <ArrowUpRight className="size-3.5" />
        </motion.a>
      </div>
    </motion.aside>
  );
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const heroY = useTransform(scrollYProgress, [0, 0.32], [0, -72]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.26], [1, 0.58]);
  const heroScale = useTransform(scrollYProgress, [0, 0.28], [1, 0.985]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <motion.div
        className="fixed left-0 top-0 z-50 h-px w-full origin-left bg-white/80 shadow-[0_0_24px_rgba(255,255,255,.5)]"
        style={{ scaleX: smoothProgress }}
      />

      <motion.div className="pointer-events-none fixed inset-0 z-0" style={{ y: backgroundY }}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,.07),transparent_30%),radial-gradient(circle_at_0%_20%,rgba(255,255,255,.08),transparent_24%),radial-gradient(circle_at_100%_15%,rgba(255,255,255,.07),transparent_24%),#000]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,.2)_42%,rgba(0,0,0,.82)_100%)]" />
        <div className="ambient-lines absolute inset-0 opacity-[.28]" />
        <div className="noise absolute inset-0 opacity-[.16]" />
      </motion.div>

      <nav
        className={`fixed left-1/2 top-5 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border px-2 py-2 transition duration-300 ${
          scrolled
            ? "border-white/[.08] bg-white/[.04] shadow-[0_0_40px_rgba(255,255,255,.08)] backdrop-blur-2xl"
            : "border-transparent bg-transparent"
        }`}
        aria-label="Primary navigation"
      >
        {navItems.map((item) => (
          <a
            className="rounded-full px-3 py-2 text-xs font-medium text-white/55 transition duration-[250ms] hover:bg-white/[.12] hover:text-white sm:px-4 sm:text-sm"
            href={`#${item.toLowerCase()}`}
            key={item}
          >
            {item}
          </a>
        ))}
      </nav>

      <MusicWidget />

      <section
        id="home"
        className="relative z-10 flex min-h-screen items-end px-5 pb-16 pt-36 sm:px-8 lg:px-14 lg:pb-20"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1fr_380px] lg:items-end">
          <motion.div
            initial="initial"
            animate="animate"
            variants={stagger}
            style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
            className="max-w-5xl"
          >
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[.08] bg-white/[.03] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/45 backdrop-blur-xl"
            >
              <Radio className="size-3.5" />
              3 года 1 месяц backend experience
            </motion.p>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-[3.35rem] font-black leading-[0.84] tracking-normal text-white sm:text-8xl md:text-9xl xl:text-[8.75rem]"
            >
              gofuckbiz
            </motion.h1>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-2xl space-y-4"
            >
              <p className="text-xl font-semibold text-white sm:text-2xl">Golang-разработчик</p>
              <p className="max-w-xl text-lg leading-8 text-white/55 sm:text-2xl sm:leading-9">
                Разрабатываю backend-сервисы на Go: REST API, WebSockets, микросервисы, очереди и
                production-инфраструктуру.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex max-w-4xl flex-wrap items-center gap-2"
            >
              {stack.map((item, index) => (
                <TechBadge name={item} index={index} key={item} />
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <a
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/[.16] bg-black px-5 text-sm font-semibold text-white transition duration-[250ms] hover:bg-white hover:text-black"
                href="https://t.me/asdgofuckbiz"
                target="_blank"
                rel="noreferrer"
              >
                <Send className="size-4" />
                Telegram
              </a>
              <a
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/[.16] bg-black px-5 text-sm font-semibold text-white transition duration-[250ms] hover:bg-white hover:text-black"
                href="https://github.com/gofuckbiz"
                target="_blank"
                rel="noreferrer"
              >
                <GitBranch className="size-4" />
                GitHub
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hidden min-h-[240px] items-end justify-end lg:flex"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          >
            <div className="orbital relative aspect-square w-full max-w-[340px] rounded-full border border-white/[.08] bg-white/[.02] shadow-[0_0_80px_rgba(255,255,255,.08)] backdrop-blur-xl">
              <div className="absolute inset-[18%] rounded-full border border-white/[.08]" />
              <div className="absolute inset-[35%] rounded-full bg-white blur-3xl opacity-[.11]" />
              <Sparkles className="absolute left-1/2 top-1/2 size-9 -translate-x-1/2 -translate-y-1/2 text-white/70" />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="experience" className="relative z-10 px-5 py-24 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12 flex flex-col justify-between gap-5 border-t border-white/[.08] pt-8 sm:flex-row sm:items-end"
          >
            <h2 className="text-6xl font-black leading-none tracking-normal sm:text-8xl lg:text-[7rem]">
              Experience
            </h2>
            <p className="max-w-md text-sm leading-6 text-white/45">
              Коммерческий backend-опыт из резюме: telecom, заказная разработка, API под нагрузкой,
              интеграции, тесты и production-поддержка.
            </p>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-3">
            {experience.map((item, index) => (
              <motion.article
                className="group rounded-[8px] border border-white/[.08] bg-[#0A0A0A]/80 p-6 transition duration-300 hover:border-white/[.16] hover:shadow-[0_0_40px_rgba(255,255,255,.08)]"
                initial={{ opacity: 0, y: 34, scale: 0.96, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                whileHover={{ y: -6, scale: 1.014 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 190, damping: 24, delay: index * 0.045 }}
                key={item.title}
              >
                <div className="mb-12 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/35">
                    {item.period}
                  </span>
                  <ExternalLink className="size-4 text-white/35 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </div>

                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35">{item.role}</p>
                <h3 className="mt-3 text-2xl font-bold text-white">{item.title}</h3>
                <p className="mt-4 min-h-[120px] text-sm leading-6 text-white/48">{item.description}</p>
                <p className="mt-4 rounded-[8px] border border-white/[.08] bg-white/[.03] p-3 text-sm leading-6 text-white/60">
                  {item.impact}
                </p>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {item.stack.map((tech, techIndex) => (
                    <TechBadge name={tech} compact index={techIndex} key={tech} />
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="relative z-10 px-5 py-24 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-7xl gap-12 border-t border-white/[.08] pt-8 lg:grid-cols-[.9fr_1fr] lg:items-center">
          <motion.h2
            className="text-6xl font-black leading-none tracking-normal sm:text-8xl lg:text-[7rem]"
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            About
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="grid gap-8 lg:grid-cols-[1fr_260px]"
          >
            <div className="space-y-6 text-lg leading-8 text-white/55">
              <p>
                Golang-разработчик из Екатеринбурга. Работаю с backend-сервисами,
                внутренними системами, личными кабинетами, интеграциями платежей и микросервисной
                архитектурой.
              </p>
              <p>
                Ответственный разработчик: пишу код, тесты, читаю документацию, спокойно отношусь к
                правкам и изменениям требований. Ищу команду, где ценят профессионализм и личностные
                качества.
              </p>
            </div>

            <GoGopherMark />
          </motion.div>
        </div>
      </section>

      <section id="contact" className="relative z-10 px-5 py-24 sm:px-8 lg:px-14">
        <motion.div
          className="mx-auto flex max-w-7xl flex-col justify-between gap-10 border-t border-white/[.08] py-10 sm:flex-row sm:items-end"
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-white/35">Contact</p>
            <h2 className="max-w-3xl text-5xl font-black leading-none tracking-normal sm:text-7xl lg:text-[6.5rem]">
              Готов обсудить backend-задачи на Go.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/[.16] bg-black px-5 text-sm font-semibold text-white transition duration-[250ms] hover:bg-white hover:text-black"
              href="mailto:poxvache@outlook.com"
            >
              poxvache@outlook.com
              <ArrowUpRight className="size-4" />
            </a>
            <a
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/[.16] bg-black px-5 text-sm font-semibold text-white transition duration-[250ms] hover:bg-white hover:text-black"
              href="https://t.me/asdgofuckbiz"
              target="_blank"
              rel="noreferrer"
            >
              @asdgofuckbiz
              <Send className="size-4" />
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}

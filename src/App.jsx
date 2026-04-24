import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const DISPLAY_NAME = "Moka";
const SITE_PASSWORD = "412003";
const ACQUAINTANCE_DATE = "2025-12-23T15:45:00";
const SPECIAL_DATE = "2026-01-01T00:00:00";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

function formatTime(value) {
  if (!Number.isFinite(value)) return "00:00";
  const total = Math.floor(value);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function App() {
  const musicRef = useRef(null);
  const voiceRef = useRef(null);

  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [error, setError] = useState("");
  const [showLoader, setShowLoader] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showLastWords, setShowLastWords] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);

  const [musicProgress, setMusicProgress] = useState({ current: 0, duration: 0 });
  const [voiceProgress, setVoiceProgress] = useState({ current: 0, duration: 0 });

  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const content = useMemo(
    () => ({
      heroName: DISPLAY_NAME,
      heroSub:
        "حبيتك صدفة... محدش فينا كان متخيل إننا نبقى لبعض بالشكل الجميل ده ♥️",
      heroText:
        "يا Moka، عيشت معاكي أجمل أيام حياتي، وحسيت إن قلبي اتولد من جديد. وجودك في حياتي مش حاجة عادية، وجودك أمان وونس وفرحة وراحة مالهاش وصف.",
      meetTitle: "مرتبطين من يوم ❤️",
      meetDate: "23 / 12 / 2025 - الساعة 3:45 العصر",
      specialDate: "1 / 1 / 2026",
      timerTitle: "من يوم ما بقينا مع بعض ❤️",
      timerText:
        "من اللحظة دي، كل حاجة بقت مختلفة. بقيتي أقرب حد لقلبي، وبقيت بحس إن وجودك هو أجمل حاجة حصلتلي.",
      longMessage:
        "حبيتك صدفة، ومحدش فينا كان متخيل إننا نبقى مع بعض. عيشت معاكي أجمل أيام حياتي، وحسيت إني اتولدت من جديد. مقدرش أبعد عنك، وحبك في قلبي كل يوم بيزيد. بحب ضحكتك، وبعشق عيونك، وبحبك إنتي عشان إنتي، مش عشان أي حاجة تانية.",
      cuteText:
        "ربنا يديمك في حياتي يا بنتي وأمي، يا أجمل بنوتة في الدنيا ♥️🫂✨",
      finalText:
        "بدعي ربنا أفضل معاكي باقي العمر، ومستعد أعمل أي حاجة عشانك، لأنك تستاهلي كل حاجة حلوة وكل خير. إنتي مش مجرد حبيبتي، إنتي روحي وقلبي وأماني.",
      lastWords:
        "آخر كلام عايز أقولهولك يا Moka: إنتي أجمل صدفة حصلت في حياتي، وأحلى حاجة قلبي اختارها. بحبك حب صادق، ووجودك عندي بالدنيا كلها.",
      prayerText:
        "ربنا يخليكي ليا، ويديم وجودك في حياتي، ويكتب لنا الخير والسعادة والراحة، ويجمعنا دايمًا على حب وصدق وحنية.",
    }),
    []
  );

  const memoryCards = useMemo(
    () => [
      {
        id: 1,
        title: "أجمل صدفة",
        image: "/1.jpg",
        date: "بداية الحكاية",
        text: "حبيتك صدفة، بس الصدفة دي كانت أجمل حاجة حصلت في حياتي.",
      },
      {
        id: 2,
        title: "ضحكتك",
        image: "/2.jpg",
        date: "أحلى تفصيلة",
        text: "بحب ضحكتك جدًا، لأنها بتطمن قلبي وبتخلي الدنيا أهدى وأجمل.",
      },
      {
        id: 3,
        title: "عيونك",
        image: "/3.jpg",
        date: "سحر خاص",
        text: "بعشق عيونك، فيها حاجة بتخلي قلبي يسرح ويحبك أكتر كل مرة.",
      },
      {
        id: 4,
        title: "وجودك",
        image: "/4.jpg",
        date: "راحة القلب",
        text: "وجودك في حياتي أمان، وونس، وفرحة مش شبه أي حاجة.",
      },
      {
        id: 5,
        title: "قلبك",
        image: "/5.jpg",
        date: "أحن قلب",
        text: "بحبك إنتي عشان إنتي، عشان قلبك وروحك وكل تفصيلة فيكي.",
      },
      {
        id: 6,
        title: "أيامنا",
        image: "/6.jpg",
        date: "أجمل أيام",
        text: "عيشت معاكي أجمل أيام حياتي، وكل يوم معاكي بيبقى ذكرى حلوة.",
      },
      {
        id: 7,
        title: "حبك",
        image: "/7.jpg",
        date: "بيزيد كل يوم",
        text: "حبك في قلبي كل يوم بيزيد، ومهما عدى وقت مكانك بيكبر أكتر.",
      },
      {
        id: 8,
        title: "أماني",
        image: "/8.jpg",
        date: "باقي العمر",
        text: "بدعي ربنا أفضل معاكي باقي العمر، وأفضل شايفك أسعد واحدة في الدنيا.",
      },
      {
        id: 9,
        title: "Moka",
        image: "/9.jpg",
        date: "أجمل بنوتة",
        text: "ربنا يديمك في حياتي يا بنتي وأمي، يا أجمل بنوتة في الدنيا ♥️🫂✨",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "أجمل صدفة",
        date: "البداية",
        text: "حبيتك صدفة، ومكنتش متخيل إن الصدفة دي هتبقى كل حياتي.",
      },
      {
        title: "ارتبطنا",
        date: "23 / 12 / 2025",
        text: "من الساعة 3:45 العصر، بدأت حكاية جميلة بينا.",
      },
      {
        title: "يوم مميز",
        date: "1 / 1 / 2026",
        text: "تاريخ مميز محفور في القلب، لأنه مرتبط بيكي يا Moka.",
      },
      {
        title: "دلوقتي",
        date: "كل يوم",
        text: "حبك في قلبي بيزيد، ومكانك ثابت ومفيش حد يقدر ياخده.",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "اسم اللي في قلبي", value: DISPLAY_NAME },
      { title: "الباسورد", value: "412003" },
      { title: "تاريخ ارتباطنا", value: "23/12/2025" },
      { title: "الساعة", value: "3:45 العصر" },
    ],
    []
  );

  const reasons = useMemo(
    () => [
      "ضحكتك",
      "عيونك",
      "قلبك",
      "حنانك",
      "وجودك",
      "طريقتك",
      "كلامك",
      "كل حاجة فيكي",
    ],
    []
  );

  const differentReasons = useMemo(
    () => [
      {
        title: "إنتي أماني",
        text: "وجودك بيخليني أحس إن الدنيا بخير وإن قلبي في مكانه الصح.",
      },
      {
        title: "إنتي فرحتي",
        text: "ضحكتك كفاية تغير يومي كله وتخليني أنسى أي تعب.",
      },
      {
        title: "إنتي بنتي وأمي",
        text: "فيكي الحنية، وفيكي الدلع، وفيكي الأمان اللي قلبي محتاجه.",
      },
      {
        title: "إنتي اختياري",
        text: "بحبك عشان إنتي، مش عشان أي حاجة تانية.",
      },
      {
        title: "إنتي حياتي",
        text: "من يوم ما دخلتي حياتي وأنا حاسس إن قلبي اتولد من جديد.",
      },
      {
        title: "إنتي تستاهلي",
        text: "تستاهلي كل حاجة حلوة وكل خير وكل حب في الدنيا.",
      },
    ],
    []
  );

  const loveParagraphs = useMemo(
    () => [
      "يا Moka، إنتي أجمل صدفة حصلتلي، وأحلى حاجة دخلت حياتي من غير ترتيب. وجودك خلاني أفهم يعني إيه قلب يحب بجد.",
      "أنا مقدرش أبعد عنك، لأنك بقيتي جزء مني. بقيتي الضحكة اللي بستناها، والكلام اللي بيريحني، والوجود اللي بطمن بيه.",
      "بحب ضحكتك، وبعشق عيونك، وبحب كل تفصيلة فيكي. بحبك إنتي عشان إنتي، مش عشان أي حاجة تانية.",
      "بدعي ربنا يديمك في حياتي، ويفضل حبنا موجود، ويكتب لنا أيام كلها فرحة وراحة وحب صادق.",
    ],
    []
  );

  const scatteredMessages = useMemo(
    () => [
      "حبيتك صدفة... وبقيتي أجمل قدر.",
      "إنتي في قلبي مش مجرد حب... إنتي حياة.",
      "ضحكتك عندي بالدنيا كلها.",
      "ربنا يديمك في حياتي يا أجمل Moka.",
    ],
    []
  );

  const dreamMoments = useMemo(
    () => [
      "نفضل مع بعض باقي العمر",
      "نعيش أيام كلها حب وراحة",
      "أفضل أشوف ضحكتك كل يوم",
      "أعمل أي حاجة تخليكي مبسوطة",
      "نفضل سند لبعض في كل وقت",
      "ربنا يجمعنا دايمًا على خير",
    ],
    []
  );

  const selectedCard =
    selectedIndex !== null ? memoryCards[selectedIndex] : null;

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2400);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date(ACQUAINTANCE_DATE);

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    const music = musicRef.current;
    if (!music) return;

    const playMusic = async () => {
      try {
        await music.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playMusic();
  }, [hasStarted]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
        setShowLastWords(false);
      }

      if (selectedIndex !== null) {
        if (e.key === "ArrowRight") {
          setSelectedIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + memoryCards.length) % memoryCards.length
          );
        }
        if (e.key === "ArrowLeft") {
          setSelectedIndex((prev) =>
            prev === null ? 0 : (prev + 1) % memoryCards.length
          );
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, memoryCards.length]);

  const handleUnlock = (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");
    } else {
      setError(`الباسورد غلط يا ${DISPLAY_NAME} 🤍`);
    }
  };

  const startExperience = () => {
    setHasStarted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleMusic = async () => {
    const audio = musicRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const toggleVoice = async () => {
    const audio = voiceRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsVoicePlaying(true);
      } catch {
        setIsVoicePlaying(false);
      }
    } else {
      audio.pause();
      setIsVoicePlaying(false);
    }
  };

  const openCard = (index) => setSelectedIndex(index);
  const closeCard = () => setSelectedIndex(null);

  const nextCard = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % memoryCards.length
    );
  };

  const prevCard = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + memoryCards.length) % memoryCards.length
    );
  };

  const musicPercent = musicProgress.duration
    ? (musicProgress.current / musicProgress.duration) * 100
    : 0;

  const voicePercent = voiceProgress.duration
    ? (voiceProgress.current / voiceProgress.duration) * 100
    : 0;

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-stars" aria-hidden="true">
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
        </div>
        <div className="loader-circle"></div>
        <h1>جارِ تجهيز أجمل مفاجأة لـ {DISPLAY_NAME} 👑</h1>
        <p className="loader-subtitle">
          لحظات حب... وذكريات جميلة... وكلام معمول مخصوص من القلب
        </p>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>✦</span>
          <span>❀</span>
          <span>✿</span>
          <span>✨</span>
          <span>❀</span>
          <span>✦</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">👑 رسالة مخصوصة لـ Moka</div>

          <h1>اكتبي كلمة السر يا {DISPLAY_NAME}</h1>

          <p className="password-subtext">
            دي مش مجرد صفحة... دي حتة من قلبي، فيها كلام معمول ليكي إنتي بس،
            وذكريات وإحساس وحب كبير.
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتبي كلمة السر هنا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">افتحي الرسالة 👑</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  if (!hasStarted) {
    return (
      <div className="cinematic-screen" dir="rtl">
        <div className="cinematic-bg"></div>
        <div className="cinematic-overlay"></div>

        <div className="cinematic-card glass">
          <span className="small-badge">✨ بداية حكايتنا</span>
          <h1>{DISPLAY_NAME}</h1>
          <TypingText
            text="حبيتك صدفة... وبقيتي أجمل حاجة حصلت في حياتي."
            className="cinematic-typing"
            speed={28}
          />
          <p>
            قبل ما تبدأي، اعرفي إن كل كلمة هنا طالعة من القلب،
            وكل تفصيلة معمولة مخصوص عشانك إنتي يا Moka.
          </p>
          <button className="cinematic-btn" onClick={startExperience}>
            ابدئي الحكاية
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio
        ref={musicRef}
        loop
        preload="auto"
        onTimeUpdate={() =>
          setMusicProgress({
            current: musicRef.current?.currentTime || 0,
            duration: musicRef.current?.duration || 0,
          })
        }
        onLoadedMetadata={() =>
          setMusicProgress({
            current: musicRef.current?.currentTime || 0,
            duration: musicRef.current?.duration || 0,
          })
        }
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <audio
        ref={voiceRef}
        preload="auto"
        onTimeUpdate={() =>
          setVoiceProgress({
            current: voiceRef.current?.currentTime || 0,
            duration: voiceRef.current?.duration || 0,
          })
        }
        onLoadedMetadata={() =>
          setVoiceProgress({
            current: voiceRef.current?.currentTime || 0,
            duration: voiceRef.current?.duration || 0,
          })
        }
        onPlay={() => setIsVoicePlaying(true)}
        onPause={() => setIsVoicePlaying(false)}
      >
        <source src="/voice-message.mp3" type="audio/mpeg" />
      </audio>

      <div className="progress-line">
        <span style={{ width: `${scrollProgress}%` }}></span>
      </div>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>✦</span>
        <span>❀</span>
        <span>✿</span>
        <span>✨</span>
        <span>❀</span>
        <span>✦</span>
        <span>✿</span>
        <span>✨</span>
      </div>

      <div className="particles" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      <main className="container">
        <section className="opening-note glass fade-up">
          <span className="opening-note-badge">✨ أول ما تفتحي</span>
          <h2>أهلًا بيكي يا {DISPLAY_NAME}...</h2>
          <p>
            الصفحة دي معمولة مخصوص عشانك، عشان تعرفي إنك غالية جدًا،
            وإن وجودك في حياتي مش عادي، وإن قلبي اختارك من غير تفكير.
          </p>
        </section>

        <section className="hero-banner glass fade-up">
          <div className="hero-banner-text">
            <span className="small-badge">👑 رسالة متكتبة بكل الحب ليكي</span>

            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>

            <TypingText text={content.cuteText} className="typing-line" />
            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الأغنية" : "تشغيل الأغنية"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("gallerySection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                شوفي الصور
              </button>

              <button
                className="btn btn-outline"
                onClick={() => setShowLastWords(true)}
              >
                آخر كلام
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <div className="section-divider fade-up">
          <span>{scatteredMessages[0]}</span>
        </div>

        <section className="stats-grid fade-up">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم من حكايتنا</span>
          </div>

          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة حب</span>
          </div>

          <div className="stat-card glass">
            <strong>{memoryCards.length}</strong>
            <span>صورة</span>
          </div>

          <div className="stat-card glass">
            <strong>∞</strong>
            <span>حب ليكي</span>
          </div>
        </section>

        <section className="cute-facts-grid fade-up">
          {cuteFacts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass fade-up">
          <div className="full-cover-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">{content.meetTitle}</div>
            <div className="scene-date">{content.meetDate}</div>
            <div className="scene-date">تاريخ مميز: {content.specialDate}</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="huge-counter-section glass fade-up" id="counterSection">
          <span className="small-badge">⏳ عداد حكايتنا</span>
          <h2>{content.timerTitle}</h2>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-player-card">
            <div className="music-head">
              <div className="music-title-wrap">
                <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
                <div>
                  <strong>أغنيتنا</strong>
                  <small>مشغل موسيقى صغير مخصوص لـ Moka</small>
                </div>
              </div>

              <button className="mini-play-btn" onClick={toggleMusic}>
                {isPlaying ? "Pause" : "Play"}
              </button>
            </div>

            <div className="player-bar">
              <span style={{ width: `${musicPercent}%` }}></span>
            </div>

            <div className="player-time">
              <small>{formatTime(musicProgress.current)}</small>
              <small>{formatTime(musicProgress.duration)}</small>
            </div>
          </div>
        </section>

        <div className="section-divider fade-up">
          <span>{scatteredMessages[1]}</span>
        </div>

        <section className="voice-section glass fade-up">
          <div className="voice-left">
            <span className="small-badge">🎙️ رسالة صوتية</span>
            <h2>اسمعي رسالتي يا Moka</h2>
            <p>
              لو عايز تضيف رسالة صوتية حقيقية، حط الملف باسم{" "}
              <strong>/voice-message.mp3</strong> وهيشتغل هنا.
            </p>
          </div>

          <div className="voice-player">
            <div className="voice-top">
              <div className="voice-wave">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <button className="voice-btn" onClick={toggleVoice}>
                {isVoicePlaying ? "إيقاف" : "تشغيل"}
              </button>
            </div>

            <div className="player-bar voice-bar">
              <span style={{ width: `${voicePercent}%` }}></span>
            </div>

            <div className="player-time">
              <small>{formatTime(voiceProgress.current)}</small>
              <small>{formatTime(voiceProgress.duration)}</small>
            </div>
          </div>
        </section>

        <section className="different-section fade-up">
          <div className="section-head centered-head">
            <div>
              <h3>ليه Moka مختلفة؟</h3>
              <p>لأنها مش مجرد حب... دي أمان وونس وحياة</p>
            </div>
          </div>

          <div className="different-grid">
            {differentReasons.map((item, index) => (
              <div className="different-card glass" key={index}>
                <span className="different-number">0{index + 1}</span>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="wide-message glass fade-up">
          <span className="small-badge">💌 كلام من قلبي</span>
          <h2>الكلام اللي كان لازم يوصلك يا Moka</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="extra-love-section fade-up">
          {loveParagraphs.map((paragraph, index) => (
            <div className="extra-love-card glass" key={index}>
              <h3>رسالة {index + 1}</h3>
              <p>{paragraph}</p>
            </div>
          ))}
        </section>

        <div className="section-divider fade-up">
          <span>{scatteredMessages[2]}</span>
        </div>

        <section className="love-columns fade-up">
          <div className="love-column-card glass">
            <h3>حاجات بحبها في Moka</h3>
            <ul>
              {reasons.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>أنا لما بفتكرك</h3>
            <ul>
              <li>ببتسم لوحدي</li>
              <li>بفتكر أجمل أيام حياتي</li>
              <li>بحس إنك قريبة حتى لو بعيدة</li>
              <li>بشتاق لضحكتك وعيونك</li>
              <li>بدعي ربنا يديمك ليا</li>
              <li>وبتأكد إنك أجمل حاجة في حياتي</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass fade-up">
          <div className="section-head">
            <div>
              <h3>Timeline حكايتنا</h3>
              <p>مشوار صغير في الزمن... كبير جدًا في القلب</p>
            </div>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section glass fade-up" id="gallerySection">
          <div className="section-head slider-head">
            <div>
              <h3>9 صور... وورا كل واحدة إحساس</h3>
              <p>كل صورة شايلة معنى وحب وذكرى لـ Moka</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {memoryCards.map((card, index) => (
              <button
                key={card.id}
                className="animated-text-card"
                onClick={() => openCard(index)}
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="animated-card-image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="animated-card-body">
                  <small>{card.date}</small>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="gallery-grid-section glass fade-up">
          <div className="section-head">
            <div>
              <h3>جاليري Moka</h3>
              <p>الصور بشكل أكبر وأوضح وأفخم</p>
            </div>
          </div>

          <div className="big-gallery-grid">
            {memoryCards.map((item, index) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => openCard(index)}
              >
                <img src={item.image} alt={item.title} />
                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <div className="section-divider fade-up">
          <span>{scatteredMessages[3]}</span>
        </div>

        <section className="wish-section fade-up">
          <div className="section-head centered-head">
            <div>
              <h3>حاجات نفسي أعيشها معاكي</h3>
              <p>أمنيات بسيطة... بس معناها كبير جدًا</p>
            </div>
          </div>

          <div className="wish-grid">
            {dreamMoments.map((item, index) => (
              <div className="wish-card glass" key={index}>
                <span>✦</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="big-quotes-section fade-up">
          <div className="quote-box glass">
            <span className="quote-badge">❝</span>
            <p>حبيتك صدفة... بس بقيتي أجمل اختيار في حياتي.</p>
          </div>
          <div className="quote-box glass">
            <span className="quote-badge">❝</span>
            <p>ضحكتك عندي بالدنيا، وعيونك حكاية قلبي بيحبها كل يوم.</p>
          </div>
          <div className="quote-box glass">
            <span className="quote-badge">❝</span>
            <p>
              بحبك إنتي عشان إنتي، مش عشان أي حاجة تانية ♥️
            </p>
          </div>
          <div className="quote-box glass">
            <span className="quote-badge">❝</span>
            <p>ربنا يديمك في حياتي يا بنتي وأمي يا أجمل بنوتة في الدنيا.</p>
          </div>
        </section>

        <section className="prayer-section glass fade-up">
          <span className="small-badge">🤲 دعوة من قلبي</span>
          <h2>ربنا يخليكي ليا</h2>
          <p>{content.prayerText}</p>
        </section>

        <section className="extra-love-section fade-up">
          <div className="extra-love-card glass">
            <h3>بحبك</h3>
            <p>
              بحبك حب كبير، حب بيزيد كل يوم، ومش قادر أتخيل حياتي من غيرك.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>مقدرش أبعد عنك</h3>
            <p>
              لأنك بقيتي جزء من قلبي، ووجودك هو الحاجة اللي بتطمنني.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>إنتي تستاهلي</h3>
            <p>
              تستاهلي كل حاجة حلوة، وكل خير، وكل حب واهتمام في الدنيا.
            </p>
          </div>
        </section>

        <section className="final-cute-section glass fade-up">
          <span className="small-badge">🤍 كلمة أخيرة</span>
          <h2>وفي الآخر يا Moka…</h2>
          <p>{content.finalText}</p>

          <div className="final-promise">
            <p>
              أنا مستعد أعمل أي حاجة عشانك، عشان أشوفك مبسوطة،
              وعشان أفضل معاكي باقي العمر، لأنك إنتي اللي قلبي اختارها.
            </p>
          </div>

          <div className="final-actions">
            <button
              className="btn btn-primary"
              onClick={() => setShowLastWords(true)}
            >
              افتحي آخر كلام
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              ارجعي للبداية
            </button>
          </div>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedCard && (
        <div className="modal" onClick={closeCard}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeCard}>
              ×
            </button>

            <button className="modal-nav modal-prev" onClick={prevCard}>
              ‹
            </button>
            <button className="modal-nav modal-next" onClick={nextCard}>
              ›
            </button>

            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>

            <div className="modal-content">
              <span className="modal-chip">💌 ذكرى مختارة</span>
              <small>
                {selectedIndex + 1} / {memoryCards.length}
              </small>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.text}</p>
            </div>
          </div>
        </div>
      )}

      {showLastWords && (
        <div
          className="last-words-overlay"
          onClick={() => setShowLastWords(false)}
        >
          <div
            className="last-words-card glass"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setShowLastWords(false)}
            >
              ×
            </button>
            <span className="small-badge">💌 آخر كلام</span>
            <h2>الكلام اللي كنت عايز أوصله في النهاية</h2>
            <p>{content.lastWords}</p>
          </div>
        </div>
      )}
    </div>
  );
}
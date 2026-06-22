import React, { useState, useEffect, useRef } from "react";
import { TarotCard, createUniqueTarotTrack, drawRandomCard } from "./tarotData";
import { DAYS, MONTHS, REPEATED_DAYS, REPEATED_MONTHS, drawBirthdaySignal } from "./birthdaySignal";
import { installEveOracleAudit } from "./oracleAudit";
import { audioController } from "./audio";
import { TarotCardArt } from "./components/TarotCardArt";
import { 
  Volume2, VolumeX, Sparkles, Calendar, RotateCcw, 
  ChevronLeft, ChevronRight, Eye, Moon, Star, Compass
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Particle structure for the card-reveal explosion
interface Particle {
  id: number;
  tx: number; // translation X destination
  ty: number; // translation Y destination
  size: number;
}

const TAROT_CARD_WIDTH = 142;
const TAROT_CARD_GAP = 14;

export default function App() {
  const [activeTab, setActiveTab] = useState<"tarot" | "birthday">("tarot");
  const [isMuted, setIsMuted] = useState(true);
  
  // New High-Performance Tarot Reel States
  const [tarotTrackCards, setTarotTrackCards] = useState<TarotCard[]>([]);
  const [selectedTarotIndex, setSelectedTarotIndex] = useState(2);
  const [tarotTranslateX, setTarotTranslateX] = useState(0);
  const [tarotTransition, setTarotTransition] = useState("none");
  const [isTarotSpinning, setIsTarotSpinning] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(340);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isFlipped, setIsFlipped] = useState(false);
  const [drawnCard, setDrawnCard] = useState<TarotCard | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);

  // Birthday Slot States
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(7); // August default
  const [selectedDayIndex, setSelectedDayIndex] = useState(6); // 7th default
  const [showBirthdayResult, setShowBirthdayResult] = useState(false);

  // High-performance hardware-accelerated transform states for reels
  const [monthTranslateY, setMonthTranslateY] = useState(-7 * 46 + 72); // Starts at initially selected index 7
  const [dayTranslateY, setDayTranslateY] = useState(-6 * 46 + 72);     // Starts at initially selected index 6
  const [monthTransition, setMonthTransition] = useState("none");
  const [dayTransition, setDayTransition] = useState("none");
  const [monthDisplayIndex, setMonthDisplayIndex] = useState(7);
  const [dayDisplayIndex, setDayDisplayIndex] = useState(6);
  const [monthIsSpinning, setMonthIsSpinning] = useState(false);
  const [dayIsSpinning, setDayIsSpinning] = useState(false);

  // Keep track of the last drawn card ID to prevent immediate repetition
  const [lastDrawnCardId, setLastDrawnCardId] = useState<string | null>(null);

  // Helper calculation for centering cards
  const calculateTarotTranslateX = (index: number, width: number) => {
    return (width - TAROT_CARD_WIDTH) / 2 - index * (TAROT_CARD_WIDTH + TAROT_CARD_GAP);
  };

  // Re-synchronize translation when viewport width or selected index changes
  useEffect(() => {
    setTarotTranslateX(calculateTarotTranslateX(selectedTarotIndex, viewportWidth));
  }, [viewportWidth, selectedTarotIndex]);

  // Clean slot-machine card-reel reset: populates track with 45 cards and zeroes positions
  const loadNewTarotSpread = () => {
    setIsFlipped(false);
    setDrawnCard(null);
    setParticles([]);
    setIsTarotSpinning(false);
    
    // Seed 45 unique randomized cards from the complete deck to support a long cinematic reel
    const initialTrack = createUniqueTarotTrack(45);
    
    setTarotTrackCards(initialTrack);
    setTarotTransition("none");
    setSelectedTarotIndex(2);
    
    if (containerRef.current) {
      const w = containerRef.current.clientWidth;
      setViewportWidth(w);
      setTarotTranslateX((w - TAROT_CARD_WIDTH) / 2 - 2 * (TAROT_CARD_WIDTH + TAROT_CARD_GAP));
    } else {
      setTarotTranslateX((340 - TAROT_CARD_WIDTH) / 2 - 2 * (TAROT_CARD_WIDTH + TAROT_CARD_GAP));
    }
    
    audioController.playSwipe();
  };

  useEffect(() => {
    const removeAudit = installEveOracleAudit();

    if (containerRef.current) {
      setViewportWidth(containerRef.current.clientWidth);
    }
    const handleResize = () => {
      if (containerRef.current) {
        setViewportWidth(containerRef.current.clientWidth);
      }
    };
    window.addEventListener("resize", handleResize);
    
    loadNewTarotSpread();
    audioController.setMuted(true);

    return () => {
      removeAudit();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Audio Toggle
  const toggleMute = () => {
    const nextMutedState = audioController.toggleMute();
    setIsMuted(nextMutedState);
    if (!nextMutedState) {
      audioController.playReveal();
    }
  };

  // Kinetic horizontal card draw: slides track to target landing index (38)
  const drawTarotCard = () => {
    if (isTarotSpinning || isFlipped) return;
    
    setIsTarotSpinning(true);
    setIsFlipped(false);
    setDrawnCard(null);
    setParticles([]);
    
    // Draw random target card safely excluding last draw
    const targetCard = drawRandomCard(lastDrawnCardId);
    
    const landingIndex = 38;
    const newTrack = createUniqueTarotTrack(45, { card: targetCard, index: landingIndex });
    
    setTarotTrackCards(newTrack);
    setLastDrawnCardId(targetCard.id);
    
    // Trigger extremely smooth 8.5s deceleration transition across the track
    setTarotTransition("transform 8.5s cubic-bezier(0.12, 0.75, 0.22, 1)");
    setSelectedTarotIndex(landingIndex);
    
    // Generate exquisite mechanical card-tick sounds synchronized with the kinetic curve
    const totalDelta = landingIndex - 2; // 36
    for (let k = 1; k <= totalDelta; k++) {
      const progress = k / totalDelta;
      // Map time following the 8.5s transition curve
      const t = 8500 * (1 - Math.pow(1 - progress, 1 / 3.4));
      setTimeout(() => {
        audioController.playSpinTick(Math.random() * 80 - 40);
      }, t);
    }
    
    // Final reveal landing exactly at 8500ms
    setTimeout(() => {
      setDrawnCard(targetCard);
      setIsFlipped(true);
      setIsTarotSpinning(false);
      audioController.playReveal();
      
      const newParticles: Particle[] = Array.from({ length: 22 }, (_, i) => {
        const angle = (i * 2 * Math.PI) / 22 + (Math.random() * 0.2 - 0.1);
        const radius = 100 + Math.random() * 120;
        return {
          id: i,
          tx: Math.cos(angle) * radius,
          ty: Math.sin(angle) * radius,
          size: 3 + Math.random() * 5
        };
      });
      setParticles(newParticles);
    }, 8500);
  };

  // Kinetic spinner scroll timer using high-performance CSS GPU transitions
  const spinBirthdaySignal = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setMonthIsSpinning(true);
    setDayIsSpinning(true);
    setShowBirthdayResult(false);
    audioController.playSwipe();

    // 1. Compute target month and valid day indices (0-based)
    const birthdaySignal = drawBirthdaySignal();
    const targetMonth = birthdaySignal.monthIndex;
    const targetDay = birthdaySignal.dayIndex;

    // 2. Select target Global Indices within our repeated pools (Loop 10 for both for super high-speed travel)
    const targetMonthGlobal = targetMonth + 120; // Loop 10 (indices 120-131)
    const targetDayGlobal = targetDay + 310;    // Loop 10 (indices 310-340)

    // 3. Set highlight targets instantly so highlighted color and typography matches the spin target
    setMonthDisplayIndex(targetMonthGlobal);
    setDayDisplayIndex(targetDayGlobal);

    // 4. Trigger premium long-form slot-machine transitions on the GPU
    // Month spin: 5.3s deceleration
    setMonthTransition("transform 5.3s cubic-bezier(0.12, 0.75, 0.22, 1)");
    setMonthTranslateY(-targetMonthGlobal * 46 + 72);

    // Day spin: 5.7s (finishes slightly after Month for that premium staggered mechanical reveal)
    setDayTransition("transform 5.7s cubic-bezier(0.12, 0.75, 0.22, 1)");
    setDayTranslateY(-targetDayGlobal * 46 + 72);

    // 5. Play acoustic slot-machine tick schedules synchronized with the mechanical slowdown
    // Month ticks - decelerating frequency
    const monthTicks = 32;
    for (let k = 1; k <= monthTicks; k++) {
      const progress = k / monthTicks;
      const t = 5300 * (1 - Math.pow(1 - progress, 1 / 3.4));
      setTimeout(() => {
        audioController.playSpinTick(Math.random() * 80 - 40);
      }, t);
    }

    // Day ticks - decelerating frequency
    const dayTicks = 36;
    for (let k = 1; k <= dayTicks; k++) {
      const progress = k / dayTicks;
      const t = 5700 * (1 - Math.pow(1 - progress, 1 / 3.4));
      setTimeout(() => {
        audioController.playSpinTick(Math.random() * 120 - 60);
      }, t);
    }

    // 6. Set up seamless visual jump backs when animations finish
    // Month finish (5.3s)
    setTimeout(() => {
      setMonthTransition("none");
      setMonthTranslateY(-targetMonth * 46 + 72);
      setMonthDisplayIndex(targetMonth);
      setMonthIsSpinning(false);
    }, 5300);

    // Day finish (5.7s)
    setTimeout(() => {
      setDayTransition("none");
      setDayTranslateY(-targetDay * 46 + 72);
      setDayDisplayIndex(targetDay);
      setDayIsSpinning(false);
      
      // Update official state of month and day
      setSelectedMonthIndex(targetMonth);
      setSelectedDayIndex(targetDay);
      
      // Reveal the result and unlock interactions
      setIsSpinning(false);
      setShowBirthdayResult(true);
      audioController.playResultHit();
    }, 5700);
  };

  return (
    <div id="eve-oracle-stage" className="min-h-screen text-amber-250 font-sans flex flex-col justify-center items-center py-4 px-2 relative overflow-hidden" style={{ background: "radial-gradient(circle at 50% 50%, #1a0b2e 0%, #050208 80%)" }}>
      
      {/* Immersive UI stars */}
      <div className="absolute top-[10%] left-[15%] w-0.5 h-0.5 bg-white rounded-full opacity-40 pointer-events-none" />
      <div className="absolute top-[25%] left-[80%] w-[1px] h-[1px] bg-white rounded-full opacity-30 pointer-events-none" />
      <div className="absolute top-[70%] left-[20%] w-0.5 h-0.5 bg-white rounded-full opacity-40 pointer-events-none" />
      <div className="absolute top-[85%] left-[85%] w-[3px] h-[3px] bg-white rounded-full opacity-20 pointer-events-none" />

      {/* Mystical soft color fog backdrops */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-purple-900/10 filter blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[450px] h-96 rounded-full bg-violet-950/10 filter blur-[120px] pointer-events-none" />
      
      {/* Subtle Star twinkle layout background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.045)_1.5px,transparent_1.5px)] bg-[size:32px_32px] pointer-events-none" />
      
      {/* 9:16 Vertical Screen Frame */}
      <main id="reel-container" className="w-full max-w-[420px] h-[820px] rounded-[40px] relative flex flex-col justify-between p-6 overflow-hidden z-10 select-none border border-[#d4af37]/20" style={{ backgroundColor: "rgba(10, 5, 15, 0.95)", boxShadow: "0 0 50px rgba(0, 0, 0, 1), 0 0 25px rgba(138, 43, 226, 0.4)" }}>
        
        {/* Ambient top glowing bar */}
        <div className="absolute top-0 left-1/6 right-1/6 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent" />
        
        {/* HEADER SECTION */}
        <div id="oracle-header" className="flex justify-between items-center z-20">
          <div className="flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-amber-500/80 animate-[spin_45s_linear_infinite]" />
            <span className="text-[10px] tracking-[0.45em] text-amber-200/50 font-serif">☾ REEL CAPTURE ☽</span>
          </div>
          
          <button 
            id="mute-toggle"
            onClick={toggleMute}
            className="p-2.5 rounded-full bg-zinc-950/80 border border-amber-500/35 hover:border-amber-400 text-amber-300 transition-all duration-300 shadow-[0_0_15px_rgba(245,158,11,0.05)] cursor-pointer"
            title={isMuted ? "Unmute Ritual Sounds" : "Mute Sounds"}
          >
            {isMuted ? (
              <div className="flex items-center gap-1">
                <VolumeX className="w-3.5 h-3.5 opacity-60" />
                <span className="text-[8px] tracking-wider font-mono opacity-50 pr-0.5">MUTED</span>
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span className="text-[8px] tracking-wider font-mono text-amber-400 font-bold pr-0.5">AUDIO</span>
              </div>
            )}
          </button>
        </div>

        {/* MIDDLE BRAND & TAB TRANSITION */}
        <div className="flex flex-col items-center mt-2 z-20">
          <h1 className="text-2xl font-serif tracking-[0.3em] font-medium gold-glow select-none" style={{ color: "var(--gold)" }}>
            EVE ORACLE
          </h1>
          <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent my-2" />
          
          {/* Custom Capsule Pills Switcher */}
          <div id="module-trigger" className="p-1 rounded-full bg-zinc-950/90 border border-[#d4af37]/15 flex gap-1 shadow-inner relative">
            <button
              id="tarot-pill"
              onClick={() => { audioController.playSwipe(); setActiveTab("tarot"); }}
              className={`px-4 py-1.5 rounded-full text-[9px] tracking-[0.2em] font-serif transition-all duration-500 uppercase cursor-pointer ${
                activeTab === "tarot" 
                  ? "bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 drop-shadow-[0_0_8px_rgba(212,175,55,0.25)] font-bold" 
                  : "text-[#d4af37]/40 hover:text-[#d4af37]/80 border border-transparent opacity-80"
              }`}
            >
              Tarot Ritual
            </button>
            <button
              id="birthday-pill"
              onClick={() => { audioController.playSwipe(); setActiveTab("birthday"); }}
              className={`px-4 py-1.5 rounded-full text-[9px] tracking-[0.2em] font-serif transition-all duration-500 uppercase cursor-pointer ${
                activeTab === "birthday" 
                  ? "bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 drop-shadow-[0_0_8px_rgba(212,175,55,0.25)] font-bold" 
                  : "text-[#d4af37]/40 hover:text-[#d4af37]/80 border border-transparent opacity-80"
              }`}
            >
              Birthday Signal
            </button>
          </div>
        </div>

        {/* CONTENT STAGE CONTAINER */}
        <div id="stage-viewport" className="flex-1 w-full flex items-center justify-center py-4 relative">
          
          {/* activeTab == "tarot" ORACLE SWIPE STAGE */}
          {activeTab === "tarot" && (
            <div className="w-full flex flex-col items-center justify-center relative">
              {/* Particle explosion layer */}
              <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
                {particles.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      "--tx": `${p.tx}px`,
                      "--ty": `${p.ty}px`,
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                    } as React.CSSProperties}
                    className="absolute left-1/2 top-[140px] rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24] animate-[fly-out_1.2s_cubic-bezier(0.1,0.8,0.2,1)_forwards]"
                  />
                ))}
              </div>

              {/* Central mystical aura glow */}
              <div 
                className={`absolute w-[180px] h-[280px] rounded-full bg-purple-900/10 filter blur-[45px] pointer-events-none transition-all duration-700 top-[110px] left-1/2 -translate-x-1/2 z-0 ${
                  isFlipped ? "bg-purple-600/20 shadow-[0_0_60px_rgba(139,92,246,0.35)] scale-110" : ""
                }`} 
              />
              
              {/* Subtle gold center highlight ring or glow (pure borderless ambient halo) */}
              <div 
                className={`absolute w-[180px] h-[250px] rounded-full bg-[#d4af37]/5 filter blur-[35px] pointer-events-none top-[80px] left-1/2 -translate-x-1/2 z-0 transition-all duration-700 ${
                  isFlipped ? "bg-[#d4af37]/20 filter blur-[45px] scale-115" : ""
                }`}
              />

              {/* HORIZONTAL CARD REEL VIEWPORT */}
              <div 
                ref={containerRef}
                className="w-full h-[280px] overflow-visible relative flex items-center z-10 select-none mb-4"
              >
                {/* Horizontal Track container */}
                <div
                  style={{
                    transform: `translate3d(${tarotTranslateX}px, 0, 0)`,
                    transition: tarotTransition,
                    willChange: "transform"
                  }}
                  className="absolute top-1/2 -translate-y-1/2 left-0 h-[250px] flex flex-row items-center"
                >
                  {tarotTrackCards.map((card, idx) => {
                    const diff = Math.abs(idx - selectedTarotIndex);
                    const isActive = idx === selectedTarotIndex;
                    
                    let scale = 0.85;
                    let opacity = 0.35;
                    let blur = "1px";
                    let borderClass = "border-[#d4af37]/25";
                    
                    if (isTarotSpinning) {
                      scale = 0.88;
                      opacity = 0.55;
                      blur = "0.7px";
                      borderClass = "border-[#d4af37]/45";
                    } else if (diff === 0) {
                      scale = 1.08;
                      opacity = 1.0;
                      blur = "0px";
                      borderClass = "border-[#d4af37] shadow-[0_0_25px_rgba(212,175,55,0.3)]";
                    } else if (diff === 1) {
                      scale = 0.85;
                      opacity = 0.45;
                      blur = "0.5px";
                      borderClass = "border-[#d4af37]/20";
                    } else {
                      scale = 0.72;
                      opacity = 0.15;
                      blur = "1.5px";
                      borderClass = "border-[#d4af37]/10";
                    }

                    return (
                      <div
                        key={`tarot-card-${idx}`}
                        onClick={() => {
                          if (!isTarotSpinning && !isFlipped && !isActive) {
                            setSelectedTarotIndex(idx);
                            audioController.playSwipe();
                          } else if (isActive && !isTarotSpinning && !isFlipped) {
                            drawTarotCard();
                          }
                        }}
                        style={{
                          width: `${TAROT_CARD_WIDTH}px`,
                          height: "238px",
                          marginRight: `${TAROT_CARD_GAP}px`,
                          opacity: opacity,
                          filter: blur !== "0px" ? `blur(${blur})` : "none",
                          transform: `scale(${scale})`,
                          transition: isTarotSpinning ? "transform 0.05s linear, opacity 0.3s ease" : "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1), filter 0.45s ease",
                          willChange: "transform, opacity, filter"
                        }}
                        className={`flex-shrink-0 cursor-pointer relative rounded-2xl ${isActive && isFlipped ? "perspective z-30" : "z-10"}`}
                      >
                        {isActive && isFlipped ? (
                          <motion.div
                            initial={{ rotateY: 90 }}
                            animate={{ rotateY: 180 }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full h-full transform-style-3d origin-center"
                          >
                            <TarotCardArt 
                              cardId={card.id}
                              glyph={card.glyph}
                              isFaceUp={true}
                              name={card.name}
                              value={card.value}
                              color={card.color}
                              className="rotate-y-180"
                            />
                          </motion.div>
                        ) : (
                          <TarotCardArt 
                            cardId={card.id}
                            glyph={card.glyph}
                            isFaceUp={false}
                            name={card.name}
                            value={card.value}
                            color={card.color}
                            className={borderClass}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* INTERACTIVE ACTIONS & REVELATION DETAIL VIEW */}
              <div className="w-full max-w-[340px] flex flex-col items-center">
                <AnimatePresence mode="wait">
                  {isTarotSpinning ? (
                    /* ACTIVE SPINNING/ALIGNING STATUS SENSOR */
                    <motion.div
                      key="spinning"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center w-full py-6"
                    >
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/5 border border-[#d4af37]/15 animate-pulse">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
                        <span className="text-[10px] uppercase font-serif tracking-[0.25em] text-[#d4af37]/80">
                          Aligning Celestial Patterns...
                        </span>
                      </div>
                    </motion.div>
                  ) : !isFlipped ? (
                    /* DECK DRAW ACTION BUTTON */
                    <motion.div
                      key="actions-draw"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="text-center w-full flex flex-col items-center gap-3 py-4"
                    >
                      <button
                        id="draw-trigger"
                        onClick={drawTarotCard}
                        className="w-full max-w-[240px] py-4 rounded-xl border border-[#d4af37] relative overflow-hidden group cursor-pointer shadow-[0_0_25px_rgba(212,175,55,0.15)] bg-[#030308]"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/0 via-[#d4af37]/15 to-[#d4af37]/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        <div className="flex items-center justify-center gap-2">
                          <Sparkles className="w-4 h-4 text-[#d4af37] animate-pulse" />
                          <span className="font-serif text-xs tracking-[0.3em] text-[#d4af37] uppercase font-medium">
                            Draw Your Card
                          </span>
                        </div>
                      </button>
                      
                      <div className="text-[#d4af37]/40 text-[9px] font-mono tracking-wider">
                        TAP MAIN CENTER CARD OR CLICK BUTTON
                      </div>
                    </motion.div>
                  ) : (
                    /* EXQUISITE DETAILS + DRAW ANOTHER PATH BUTTON */
                    <motion.div
                      key="actions-details"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.45 }}
                      className="text-center w-full flex flex-col items-center"
                    >
                      {/* POETIC CITATION AREA */}
                      <div id="card-interpretation" className="text-center w-full max-w-[340px] px-2 z-20 mb-5">
                        <p className="text-[#d4af37]/90 font-serif text-[11px] tracking-[0.25em] mb-1.5 uppercase">
                          {drawnCard?.keywords.join("  ·  ")}
                        </p>
                        
                        {/* Elegant hand-drawn Divider */}
                        <div className="flex items-center justify-center gap-2 mb-2.5">
                          <div className="h-[0.5px] w-8 bg-[#d4af37]/25" />
                          <Star className="w-1.5 h-1.5 text-[#d4af37]/50 fill-[#d4af37]/30" />
                          <div className="h-[0.5px] w-8 bg-[#d4af37]/25" />
                        </div>

                        {/* Intricate italicized poetry text */}
                        <p className="font-italic-serif text-[14px] italic text-amber-100/90 leading-relaxed tracking-wide px-4 drop-shadow">
                          “{drawnCard?.message}”
                        </p>
                      </div>

                      {/* DRAWS ANOTHER PATH */}
                      <button
                        id="reset-draw-trigger"
                        onClick={loadNewTarotSpread}
                        className="py-3 px-8 rounded-xl border border-[#d4af37]/20 bg-zinc-950/90 text-[#d4af37] hover:text-[#d4af37] hover:border-[#d4af37]/60 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-[10px] tracking-[0.25em] font-serif uppercase shadow-[0_0_15px_rgba(212,175,55,0.05)]"
                      >
                        <RotateCcw className="w-3 h-3 text-[#d4af37]/60" />
                        Draw Another Path
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* ACTIVE TAB == "birthday" COSMIC SIGNAL STAGE */}
          {activeTab === "birthday" && (
            <div className="w-full flex flex-col items-center justify-center relative">
              
              {/* Outer clock ring geometric artwork */}
              <div className="absolute w-[270px] h-[270px] rounded-full border border-[#d4af37]/10 flex items-center justify-center animate-[spin_60s_linear_infinite] pointer-events-none">
                <div className="w-[210px] h-[210px] rounded-full border border-dashed border-[#d4af37]/15" />
              </div>

              {/* Slot machine vertical block with antique-gold highlighting */}
              <div id="signal-slot-machine" className="w-[310px] h-[190px] rounded-2xl bg-[#090412] border border-[#d4af37]/30 flex relative overflow-hidden shadow-[0_0_45px_rgba(138,43,226,0.3)] p-1 z-20 mb-8">
                
                {/* Subtle horizontal antique-gold lines marking the selected row */}
                <div className="absolute left-3 right-3 top-[71.5px] h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/65 to-transparent shadow-[0_0_6px_rgba(212,175,55,0.4)] pointer-events-none z-20" />
                <div className="absolute left-3 right-3 top-[117.5px] h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/65 to-transparent shadow-[0_0_6px_rgba(212,175,55,0.4)] pointer-events-none z-20" />
                
                {/* Very subtle dark-gold translucent glow behind the selected row area */}
                <div className="absolute left-3 right-3 top-[72px] h-[45px] bg-[#d4af37]/[0.05] pointer-events-none z-10 blur-[0.5px]" />
                
                {/* Cylinder top-bottom shadow overlay mask */}
                <div className="absolute inset-0 slot-overlay pointer-events-none z-30" />

                 {/* LEFT REEL: MONTH COLUMN (Wider to cleanly fit long names like FEBRUARY) */}
                <div className="w-[64%] h-full overflow-hidden relative z-10 select-none">
                  <div 
                    style={{
                      transform: `translate3d(0, ${monthTranslateY}px, 0)`,
                      transition: monthTransition,
                      willChange: "transform"
                    }}
                    className="absolute top-0 left-0 w-full text-center"
                  >
                    {REPEATED_MONTHS.map(({ name: month, idx, globalIndex }) => {
                      const isLongMonth = month.length >= 7; // e.g. FEBRUARY, SEPTEMBER, NOVEMBER, DECEMBER
                      
                      let opacity = 0.12;
                      let blur = "1.5px";
                      let scale = 1.0;
                      let colorClass = "";
                      let textShadow = "none";
                      let fontSize = "13px";
                      let letterSpacing = "0.1em";

                      if (monthIsSpinning) {
                        // Beautiful motion scrolling ribbon style during spin
                        opacity = 0.55;
                        blur = "0.7px";
                        scale = 0.98;
                        colorClass = "text-[#d4af37]/75 font-serif";
                        fontSize = isLongMonth ? "clamp(15px, 4.2vw, 19px)" : "clamp(18px, 5vw, 23px)";
                        letterSpacing = isLongMonth ? "0.05em" : "0.15em";
                      } else {
                        const diff = Math.abs(globalIndex - monthDisplayIndex);
                        if (diff === 0) {
                          opacity = 1.0;
                          blur = "0px";
                          scale = 1.05;
                          colorClass = "text-amber-100 font-bold font-serif gold-glow";
                          textShadow = "0 0 12px rgba(212, 175, 55, 0.95)";
                          fontSize = isLongMonth ? "clamp(15px, 4.2vw, 19px)" : "clamp(18px, 5vw, 23px)";
                          letterSpacing = isLongMonth ? "0.05em" : "0.15em";
                        } else if (diff === 1) {
                          opacity = 0.4;
                          blur = "0.5px";
                          scale = 0.9;
                          colorClass = "text-[#d4af37]/60 font-serif";
                          fontSize = isLongMonth ? "clamp(12px, 3.5vw, 14px)" : "clamp(14px, 4vw, 16px)";
                          letterSpacing = isLongMonth ? "0.04em" : "0.12em";
                        } else {
                          opacity = 0.1;
                          blur = "1.8px";
                          scale = 0.8;
                          colorClass = "text-[#d4af37]/20 font-serif";
                          fontSize = isLongMonth ? "clamp(10px, 3vw, 12px)" : "clamp(11px, 3.5vw, 13px)";
                          letterSpacing = isLongMonth ? "0.03em" : "0.08em";
                        }
                      }

                      return (
                        <div 
                          key={`month-${globalIndex}`}
                          style={{ 
                            opacity, 
                            filter: `blur(${blur})`,
                            transform: `scale(${scale})`,
                            fontSize,
                            letterSpacing,
                            textShadow,
                            transition: "all 0.3s ease-out"
                          }}
                          className={`h-[46px] flex items-center justify-center ${colorClass}`}
                        >
                          {month}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* RIGHT REEL: DAY COLUMN */}
                <div className="w-[36%] h-full overflow-hidden relative z-10 select-none">
                  <div 
                    style={{
                      transform: `translate3d(0, ${dayTranslateY}px, 0)`,
                      transition: dayTransition,
                      willChange: "transform"
                    }}
                    className="absolute top-0 left-0 w-full text-center"
                  >
                    {REPEATED_DAYS.map(({ name: day, idx, globalIndex }) => {
                      let opacity = 0.12;
                      let blur = "1.5px";
                      let scale = 1.0;
                      let colorClass = "";
                      let textShadow = "none";
                      let fontSize = "14px";
                      let letterSpacing = "0.1em";

                      if (dayIsSpinning) {
                        // Beautiful motion scrolling ribbon style during spin
                        opacity = 0.55;
                        blur = "0.7px";
                        scale = 0.98;
                        colorClass = "text-[#d4af37]/75 font-serif";
                        fontSize = "clamp(18px, 5vw, 24px)";
                        letterSpacing = "0.15em";
                      } else {
                        const diff = Math.abs(globalIndex - dayDisplayIndex);
                        if (diff === 0) {
                          opacity = 1.0;
                          blur = "0px";
                          scale = 1.05;
                          colorClass = "text-amber-100 font-bold font-serif gold-glow";
                          textShadow = "0 0 14px rgba(212, 175, 55, 0.95)";
                          fontSize = "clamp(18px, 5vw, 24px)";
                          letterSpacing = "0.15em";
                        } else if (diff === 1) {
                          opacity = 0.4;
                          blur = "0.5px";
                          scale = 0.9;
                          colorClass = "text-[#d4af37]/60 font-serif";
                          fontSize = "clamp(14px, 4vw, 17px)";
                          letterSpacing = "0.1em";
                        } else {
                          opacity = 0.1;
                          blur = "1.8px";
                          scale = 0.8;
                          colorClass = "text-[#d4af37]/20 font-serif";
                          fontSize = "clamp(11px, 3.5vw, 13px)";
                          letterSpacing = "0.08em";
                        }
                      }

                      return (
                        <div 
                          key={`day-${globalIndex}`}
                          style={{ 
                            opacity, 
                            filter: `blur(${blur})`,
                            transform: `scale(${scale})`,
                            fontSize,
                            letterSpacing,
                            textShadow,
                            transition: "all 0.3s ease-out"
                          }}
                          className={`h-[46px] flex items-center justify-center ${colorClass}`}
                        >
                          {day}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* ACTION & DYNAMIC POETRY LANDING BOX */}
              <div id="birthday-controls" className="w-full max-w-[340px] flex flex-col items-center z-20">
                <AnimatePresence mode="wait">
                  {!showBirthdayResult ? (
                    /* NON-SPUN INSTRUCTIONS */
                    <motion.div 
                      key="instructions"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center w-full mb-6"
                    >
                      <button
                        id="spin-trigger"
                        onClick={spinBirthdaySignal}
                        disabled={isSpinning}
                        className={`w-full max-w-[220px] mx-auto py-4 rounded-xl border border-[#d4af37] bg-zinc-950 font-serif text-xs tracking-[0.3em] font-medium text-amber-200 uppercase flex items-center justify-center gap-2 relative overflow-hidden cursor-pointer ${
                          isSpinning ? "opacity-60 cursor-not-allowed" : "shadow-[0_0_20px_rgba(212,175,55,0.08)]"
                        }`}
                      >
                        <Calendar className="w-4 h-4 text-[#d4af37]" />
                        {isSpinning ? "TUNING CODES..." : "SPIN COSMIC SIGNAL"}
                      </button>
                    </motion.div>
                  ) : (
                    /* SPUN LANDED RESPONSE MESSAGE */
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center w-full flex flex-col items-center"
                    >
                      {/* Gold sparkle burst under text */}
                      <div className="absolute w-48 h-48 rounded-full bg-[#d4af37]/[0.04] filter blur-[30px] animate-ping duration-1000 -z-10" />

                      {/* Display the landed string */}
                      <div className="bg-[#d4af37]/[0.07] border border-[#d4af37]/25 py-2.5 px-6 rounded-full mb-5 animate-[pulse_2s_infinite]">
                        <span className="text-amber-100 font-serif text-sm tracking-[0.2em] uppercase">
                          MATCH LANDED: {MONTHS[selectedMonthIndex]} {DAYS[selectedDayIndex]}
                        </span>
                      </div>

                      {/* The key instruction line */}
                      <p className="font-italic-serif text-[15px] italic text-amber-100/90 leading-relaxed tracking-wide px-4 drop-shadow text-balance mb-6 bg-gradient-to-r from-transparent via-[#d4af37]/5 to-transparent py-2.5 rounded-xl border border-[#d4af37]/10">
                        “If this date feels connected to you, comment <span className="text-[#d4af37] font-bold tracking-wider underline underline-offset-4 font-sans text-xs">‘claimed’</span>.”
                      </p>

                      <button
                        id="reset-spin-trigger"
                        onClick={spinBirthdaySignal}
                        disabled={isSpinning}
                        className={`py-3 px-8 rounded-xl border border-[#d4af37]/20 bg-zinc-950/90 text-[#d4af37] hover:text-[#d4af37] hover:border-[#d4af37]/60 transition-all duration-300 flex items-center justify-center gap-2 text-[10px] tracking-[0.25em] font-serif uppercase ${
                          isSpinning ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                        }`}
                      >
                        <RotateCcw className="w-3 h-3 text-[#d4af37]/60" />
                        {isSpinning ? "TUNING CODES..." : "Spin Cosmic Signal"}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

        </div>

        {/* FOOTER METRICS AREA */}
        <div id="oracle-footer" className="flex flex-col items-center gap-2 z-20 pb-1 mt-auto">
          {/* Decorative antique gold floral lines */}
          <div className="flex items-center gap-2 mb-1 w-full max-w-[150px]">
            <div className="h-[0.5px] flex-1 bg-gradient-to-r from-transparent via-[#d4af37]/35 to-transparent" />
            <div className="w-1.5 h-1.5 rounded-full border border-[#d4af37]/45 flex items-center justify-center rotate-45">
              <div className="w-0.5 h-0.5 bg-[#d4af37]" />
            </div>
            <div className="h-[0.5px] flex-1 bg-gradient-to-l from-transparent via-[#d4af37]/35 to-transparent" />
          </div>
          
          <div className="text-[9px] tracking-[0.35em] text-[#d4af37]/50 font-serif uppercase">
            CRAFTSMANSHIP FOR SCREEN CAPTURE
          </div>
        </div>

      </main>
      
      {/* Decorative Outer ambient instructions */}
      <div className="text-[10px] tracking-widest text-[#d4af37]/35 font-mono mt-4 text-center max-sm:hidden max-w-[350px]">
        ☽ Fit for 9:16 vertical video. Focus frame inside.
      </div>
    </div>
  );
}

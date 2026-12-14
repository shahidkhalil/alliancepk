"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { trackEvent, trackVideoPlay } from "@/lib/analytics";

const VIDEO_URL =
  "https://res.cloudinary.com/jzmvisx4/video/upload/v1797256766/AllianceTech_DentalTribe_Reel_FINAL_arlfhl.mp4";

const POSTER_URL =
  "https://res.cloudinary.com/jzmvisx4/video/upload/so_0,w_720,q_auto,f_jpg/v1797256766/AllianceTech_DentalTribe_Reel_FINAL_arlfhl.jpg";

/** Compact vertical reel for the PK funnel hero */
export default function PkFunnelVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const startedRef = useRef(false);
  const milestonesRef = useRef(new Set<number>());
  const [activated, setActivated] = useState(false);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    setActivated(true);
    requestAnimationFrame(() => {
      void videoRef.current?.play();
    });
  };

  const onVideoPlay = () => {
    setPlaying(true);
    if (!startedRef.current) {
      startedRef.current = true;
      trackVideoPlay("pk_funnel_dental_tribe_reel");
    }
  };

  const onTimeUpdate = () => {
    const video = videoRef.current;
    if (!video?.duration) return;
    const percent = Math.round((video.currentTime / video.duration) * 100);
    [25, 50, 75].forEach((milestone) => {
      if (percent >= milestone && !milestonesRef.current.has(milestone)) {
        milestonesRef.current.add(milestone);
        trackEvent(`video_${milestone}` as "video_25" | "video_50" | "video_75", {
          video_title: "pk_funnel_dental_tribe_reel",
        });
      }
    });
  };

  return (
    <div className="relative max-w-[280px] sm:max-w-[320px] mx-auto">
      <div
        className="absolute -inset-8 rounded-full pointer-events-none opacity-[0.14]"
        style={{ background: "radial-gradient(circle, #00B4D8, transparent 70%)", filter: "blur(50px)" }}
        aria-hidden
      />

      <div
        className="relative rounded-[24px] p-[3px]"
        style={{ background: "linear-gradient(135deg, #00283C, #0077A8, #00B4D8)" }}
      >
        <div className="relative rounded-[21px] overflow-hidden bg-black shadow-2xl aspect-[9/16] max-h-[420px] sm:max-h-[460px] flex items-center justify-center">
          {!activated ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={POSTER_URL}
                alt=""
                width={720}
                height={1280}
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-0 bg-black/30" />
              <button
                type="button"
                onClick={handlePlay}
                aria-label="Play clinic growth video"
                data-analytics-label="play_video"
                data-analytics-location="pk_funnel_hero"
                className="absolute inset-0 flex items-center justify-center group"
              >
                <span className="relative flex items-center justify-center w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-white/95 shadow-2xl group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-7 h-7 text-[#00283C] ml-0.5" fill="#00283C" />
                </span>
              </button>
            </>
          ) : (
            <video
              ref={videoRef}
              src={VIDEO_URL}
              controls={playing}
              playsInline
              autoPlay
              preload="none"
              onPlay={onVideoPlay}
              onPause={() => setPlaying(false)}
              onTimeUpdate={onTimeUpdate}
              onEnded={() =>
                trackEvent("video_complete", { video_title: "pk_funnel_dental_tribe_reel" })
              }
              className="relative h-full w-auto max-w-full block"
              poster={POSTER_URL}
            />
          )}
        </div>
      </div>
    </div>
  );
}

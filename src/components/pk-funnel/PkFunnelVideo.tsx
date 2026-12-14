"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { trackEvent, trackVideoPlay } from "@/lib/analytics";

const VIDEO_URL =
  "https://res.cloudinary.com/jzmvisx4/video/upload/v1797256766/AllianceTech_DentalTribe_Reel_FINAL_arlfhl.mp4";

const POSTER_URL =
  "https://res.cloudinary.com/jzmvisx4/video/upload/so_0,w_720,q_auto,f_jpg/v1797256766/AllianceTech_DentalTribe_Reel_FINAL_arlfhl.jpg";

/** Small vertical reel — autoplays with sound when the browser allows */
export default function PkFunnelVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const startedRef = useRef(false);
  const milestonesRef = useRef(new Set<number>());
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = async () => {
      video.muted = false;
      setMuted(false);
      try {
        await video.play();
      } catch {
        // Browsers often block unmuted autoplay — fall back to muted, then keep unmute control.
        video.muted = true;
        setMuted(true);
        try {
          await video.play();
        } catch {
          /* ignore */
        }
      }
    };

    void tryPlay();
  }, []);

  const onVideoPlay = () => {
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

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    setMuted(next);
    if (!next) void video.play();
  };

  return (
    <div className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[380px] mx-auto">
      <div className="relative rounded-2xl overflow-hidden bg-black shadow-xl aspect-[9/16] max-h-[520px] lg:max-h-[580px]">
        <video
          ref={videoRef}
          src={VIDEO_URL}
          poster={POSTER_URL}
          playsInline
          autoPlay
          loop
          preload="auto"
          onPlay={onVideoPlay}
          onTimeUpdate={onTimeUpdate}
          onEnded={() =>
            trackEvent("video_complete", { video_title: "pk_funnel_dental_tribe_reel" })
          }
          className="absolute inset-0 h-full w-full object-cover"
        />
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          className="absolute bottom-3 right-3 z-10 w-9 h-9 rounded-full bg-black/55 text-white flex items-center justify-center backdrop-blur-sm hover:bg-black/70 transition-colors"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

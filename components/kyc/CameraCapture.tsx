"use client";

import { useRef, useState } from "react";

export default function CameraCapture({
  label,
  onCapture,
}: {
  label: string;
  onCapture: (dataUrl: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [active, setActive] = useState(false);
  const [captured, setCaptured] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function startCamera() {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setActive(true);
    } catch {
      setError("Camera access was denied or is unavailable on this device.");
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setActive(false);
  }

  function capture() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
    setCaptured(dataUrl);
    onCapture(dataUrl);
    stopCamera();
  }

  function retake() {
    setCaptured(null);
    startCamera();
  }

  return (
    <div>
      <label className="text-[13px] font-semibold mb-1.5 block">{label}</label>
      <div className="rounded-xl border-[1.5px] border-[--line] bg-cloud overflow-hidden">
        {captured ? (
          <div className="p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={captured} alt={label} className="w-full rounded-lg" />
            <button
              type="button"
              onClick={retake}
              className="btn btn-outline mt-3 w-full justify-center"
            >
              Retake Photo
            </button>
          </div>
        ) : active ? (
          <div className="p-3">
            <video ref={videoRef} className="w-full rounded-lg bg-black" muted playsInline />
            <button
              type="button"
              onClick={capture}
              className="btn btn-gold mt-3 w-full justify-center"
            >
              📸 Capture Photo
            </button>
          </div>
        ) : (
          <div className="p-6 text-center">
            <p className="text-[13px] text-ink/55 mb-3">
              Camera access is needed to capture this photo live.
            </p>
            <button
              type="button"
              onClick={startCamera}
              className="btn btn-outline justify-center"
            >
              Enable Camera
            </button>
            {error && <p className="text-[12.5px] text-red-700 mt-2">{error}</p>}
          </div>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}

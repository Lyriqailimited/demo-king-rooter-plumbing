"use client";
import { useState, useRef, useEffect, useCallback } from "react";

const CONFIG = {
  BACKEND_URL: "https://widget.numbero.org",
  ASSISTANT_ID: "assistant_plumbing_king_rooter___plumbing_1780403206",
  BADGE_TEXT: "King Rooter & Plumbing",
  TITLE: "King Rooter & Plumbing",
  SUBTITLE: "Denver's trusted master plumber — 711 families and counting",
  START_BUTTON_TEXT: "Talk to a Plumber",
  END_BUTTON_TEXT: "End Call",
  STATUS_READY: "Ready — tap to connect",
  STATUS_CONNECTED: "Connected",
  GREETING_TEXT:
    "Hi, you've reached King Rooter and Plumbing — Denver's most-reviewed local plumber. Jeff Lane's team is here to help. Is this an emergency, or can we schedule something for you?",
  CONNECTING_TEXT: "Connecting you now...",
  CONNECTED_TEXT: "Connected — go ahead",
  AGENT_READY_TEXT: "AI receptionist ready",
  DISCONNECTED_TEXT: "Call ended",
  CONNECTION_FAILED_TEXT:
    "Connection failed — please call (303) 949-2593 directly",
  PRIMARY_COLOR: "#1a3a6e",
  ACCENT_COLOR: "#C9A227",
  END_BUTTON_COLOR: "#C62828",
  SUCCESS_COLOR: "#2E7D32",
};

type ConnectionStatus =
  | "idle"
  | "connecting"
  | "connected"
  | "agent_ready"
  | "disconnected"
  | "error";

export default function VoiceWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<ConnectionStatus>("idle");
  const [transcript, setTranscript] = useState<string[]>([]);
  const wsRef = useRef<WebSocket | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const getStatusText = useCallback(() => {
    switch (status) {
      case "idle":
        return CONFIG.STATUS_READY;
      case "connecting":
        return CONFIG.CONNECTING_TEXT;
      case "connected":
        return CONFIG.CONNECTED_TEXT;
      case "agent_ready":
        return CONFIG.AGENT_READY_TEXT;
      case "disconnected":
        return CONFIG.DISCONNECTED_TEXT;
      case "error":
        return CONFIG.CONNECTION_FAILED_TEXT;
    }
  }, [status]);

  const cleanup = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  }, []);

  const startCall = useCallback(async () => {
    try {
      setStatus("connecting");
      setTranscript([CONFIG.GREETING_TEXT]);

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const ws = new WebSocket(
        `${CONFIG.BACKEND_URL.replace("https", "wss")}/ws/voice?assistant_id=${CONFIG.ASSISTANT_ID}`
      );
      wsRef.current = ws;

      ws.onopen = () => setStatus("connected");

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === "transcript") {
            setTranscript((prev) => [...prev, data.text]);
          } else if (data.type === "agent_ready") {
            setStatus("agent_ready");
          }
        } catch {
          /* binary audio data */
        }
      };

      ws.onerror = () => {
        setStatus("error");
        cleanup();
      };

      ws.onclose = () => {
        setStatus("disconnected");
        cleanup();
      };

      const audioContext = new AudioContext({ sampleRate: 16000 });
      audioContextRef.current = audioContext;
      const source = audioContext.createMediaStreamSource(stream);
      const processor = audioContext.createScriptProcessor(4096, 1, 1);

      processor.onaudioprocess = (e) => {
        if (ws.readyState === WebSocket.OPEN) {
          const inputData = e.inputBuffer.getChannelData(0);
          const pcm16 = new Int16Array(inputData.length);
          for (let i = 0; i < inputData.length; i++) {
            pcm16[i] = Math.max(-32768, Math.min(32767, inputData[i] * 32768));
          }
          ws.send(pcm16.buffer);
        }
      };

      source.connect(processor);
      processor.connect(audioContext.destination);
    } catch {
      setStatus("error");
      cleanup();
    }
  }, [cleanup]);

  const endCall = useCallback(() => {
    cleanup();
    setStatus("disconnected");
  }, [cleanup]);

  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  const isActive =
    status === "connecting" ||
    status === "connected" ||
    status === "agent_ready";

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 text-white shadow-2xl transition-all duration-300 hover:scale-105"
        style={{
          background: `linear-gradient(135deg, ${CONFIG.PRIMARY_COLOR}, #04091a)`,
          boxShadow: `0 4px 24px ${CONFIG.PRIMARY_COLOR}60`,
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {isOpen ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <>
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="23" />
              <line x1="8" y1="23" x2="16" y2="23" />
            </>
          )}
        </svg>
        <span className="font-display text-sm font-semibold uppercase tracking-wider">
          {CONFIG.BADGE_TEXT}
        </span>
      </button>

      {isOpen && (
        <div
          className="fixed bottom-24 right-6 z-50 w-[360px] overflow-hidden bg-white shadow-2xl"
          style={{ border: `2px solid ${CONFIG.PRIMARY_COLOR}20` }}
        >
          <div
            className="px-6 py-5"
            style={{
              background: `linear-gradient(135deg, ${CONFIG.PRIMARY_COLOR}, #04091a)`,
            }}
          >
            <div className="mb-1 flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill={CONFIG.ACCENT_COLOR}>
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
              <span className="text-xs font-medium" style={{ color: CONFIG.ACCENT_COLOR }}>
                4.7 stars from 711 reviews
              </span>
            </div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
              {CONFIG.TITLE}
            </h3>
            <p className="mt-1 text-sm text-white/60">{CONFIG.SUBTITLE}</p>
          </div>

          <div className="p-6">
            <div className="mb-4 flex items-center gap-2">
              <span
                className="h-2.5 w-2.5"
                style={{
                  backgroundColor: isActive
                    ? CONFIG.SUCCESS_COLOR
                    : status === "error"
                      ? CONFIG.END_BUTTON_COLOR
                      : CONFIG.PRIMARY_COLOR,
                  boxShadow: isActive
                    ? `0 0 8px ${CONFIG.SUCCESS_COLOR}80`
                    : "none",
                }}
              />
              <span className="text-sm text-gray-600">{getStatusText()}</span>
            </div>

            {transcript.length > 0 && (
              <div className="mb-4 max-h-40 overflow-y-auto bg-gray-50 p-3">
                {transcript.map((line, i) => (
                  <p key={i} className="mb-1.5 text-sm text-gray-700 last:mb-0">
                    {line}
                  </p>
                ))}
              </div>
            )}

            {!isActive ? (
              <button
                onClick={startCall}
                className="w-full px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white transition-all hover:brightness-110"
                style={{
                  background: `linear-gradient(135deg, ${CONFIG.PRIMARY_COLOR}, ${CONFIG.PRIMARY_COLOR}cc)`,
                }}
              >
                {CONFIG.START_BUTTON_TEXT}
              </button>
            ) : (
              <button
                onClick={endCall}
                className="w-full px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white transition-all hover:brightness-110"
                style={{ backgroundColor: CONFIG.END_BUTTON_COLOR }}
              >
                {CONFIG.END_BUTTON_TEXT}
              </button>
            )}

            <p className="mt-3 text-center text-xs text-gray-400">
              Or call directly:{" "}
              <a
                href="tel:+13039492593"
                className="font-semibold"
                style={{ color: CONFIG.PRIMARY_COLOR }}
              >
                (303) 949-2593
              </a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}

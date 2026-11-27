import { Mic, MicOff, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../lib/toast";

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

export function SearchBar({
  className = "",
  placeholder = "Search startup ideas, investors, businesses, or industries...",
}: {
  className?: string;
  placeholder?: string;
}) {
  const [query, setQuery] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const submitSearch = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) {
      navigate("/explore-ideas");
      return;
    }
    navigate(`/explore-ideas?q=${encodeURIComponent(trimmed)}`);
  };

  const toggleVoice = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SpeechRec) {
      toast.push("info", "Voice search is not supported in this browser. Try Chrome or Edge.");
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = "en-IN";
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript ?? "";
        if (transcript) {
          setQuery(transcript);
          toast.push("success", `Voice captured: "${transcript}"`);
          submitSearch(transcript);
        }
        setListening(false);
      };

      rec.onerror = () => {
        setListening(false);
        toast.push("error", "Could not hear clearly. Please check mic permissions and try again.");
      };

      rec.onend = () => {
        setListening(false);
      };

      recognitionRef.current = rec;
      setListening(true);
      rec.start();
    } catch {
      setListening(false);
      toast.push("error", "Unable to start voice recognition.");
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submitSearch(query);
      }}
      className={`relative flex w-full items-center rounded-full border border-slate-200 bg-slate-50/90 px-3.5 py-1.5 shadow-sm transition focus-within:border-royal focus-within:bg-white focus-within:ring-2 focus-within:ring-royal/15 ${className}`}
    >
      <Search className="h-4 w-4 shrink-0 text-muted" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={listening ? "Listening... speak now" : placeholder}
        className="w-full bg-transparent px-3 py-1 text-sm text-navy placeholder:text-slate-400 focus:outline-none"
        aria-label="Search VentureBridge"
      />
      {query ? (
        <button
          type="button"
          onClick={() => setQuery("")}
          className="mr-1 rounded-full p-1 text-slate-400 hover:bg-slate-200/70 hover:text-navy"
          aria-label="Clear search"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      ) : null}
      <button
        type="button"
        onClick={toggleVoice}
        title={listening ? "Stop voice search" : "Search by voice"}
        aria-label="Voice search"
        className={`mr-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
          listening
            ? "animate-pulse bg-red-500 text-white shadow-sm"
            : "bg-white text-royal shadow-xs hover:bg-royal/10"
        }`}
      >
        {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
      </button>
      <button
        type="submit"
        className="shrink-0 rounded-full bg-royal px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-royal/90 sm:px-4"
      >
        <span className="hidden sm:inline">Search</span>
        <Search className="h-3.5 w-3.5 sm:hidden" />
      </button>
    </form>
  );
}

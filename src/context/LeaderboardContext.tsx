import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface ScoreEntry {
  id: string;
  name: string;
  score: number;
  wordCount: number;
  date: string;
}

interface LeaderboardContextValue {
  entries: ScoreEntry[];
  addEntry: (entry: Pick<ScoreEntry, "name" | "score" | "wordCount">) => void;
  clear: () => void;
}

const STORAGE_KEY = "palabras-encadenadas:leaderboard";
const MAX_ENTRIES = 10;

const LeaderboardContext = createContext<LeaderboardContextValue | null>(null);

const loadEntries = (): ScoreEntry[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
};

export function LeaderboardProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<ScoreEntry[]>(loadEntries);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const addEntry = useCallback<LeaderboardContextValue["addEntry"]>((entry) => {
    const newEntry: ScoreEntry = {
      ...entry,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    setEntries((prev) =>
      [...prev, newEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_ENTRIES),
    );
  }, []);

  const clear = useCallback(() => setEntries([]), []);

  const value = useMemo(
    () => ({ entries, addEntry, clear }),
    [entries, addEntry, clear],
  );

  return (
    <LeaderboardContext.Provider value={value}>
      {children}
    </LeaderboardContext.Provider>
  );
}

export function useLeaderboard() {
  const context = useContext(LeaderboardContext);
  if (!context) {
    throw new Error(
      "useLeaderboard debe usarse dentro de <LeaderboardProvider>",
    );
  }
  return context;
}

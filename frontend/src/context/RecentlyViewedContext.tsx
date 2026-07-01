import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from "react";

interface RecentlyViewedContextType {
  recentIds: string[];
  addRecentlyViewed: (productId: string) => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | undefined>(undefined);

export function RecentlyViewedProvider({ children }: { children: ReactNode }) {
  const [recentIds, setRecentIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("moderno_recent");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("moderno_recent", JSON.stringify(recentIds));
  }, [recentIds]);

  const addRecentlyViewed = useCallback((productId: string) => {
    setRecentIds((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 10);
    });
  }, []);

  return (
    <RecentlyViewedContext.Provider value={{ recentIds, addRecentlyViewed }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() {
  const context = useContext(RecentlyViewedContext);
  if (!context) throw new Error("useRecentlyViewed must be used within a RecentlyViewedProvider");
  return context;
}

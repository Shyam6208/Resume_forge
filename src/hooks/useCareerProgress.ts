"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import type { CareerRoadmap, CareerProgressStats } from "@/types/career-roadmap.types";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";

const LOCAL_STORAGE_PREFIX = "resumeforge_roadmap_progress_";

function getInitialTasks(userId: string | undefined, roadmapId: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const key = `${LOCAL_STORAGE_PREFIX}${userId || "guest"}_${roadmapId}`;
    const cached = localStorage.getItem(key);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn("Failed reading roadmap progress from localStorage:", e);
  }
  return [];
}

export function useCareerProgress(roadmap: CareerRoadmap) {
  const { user } = useAuth();
  const roadmapId = roadmap.id;
  const storageKey = `${LOCAL_STORAGE_PREFIX}${user?.id || "guest"}_${roadmapId}`;

  // Lazy state initialization from localStorage (avoids setState in effect)
  const [completedTasks, setCompletedTasks] = useState<string[]>(() =>
    getInitialTasks(user?.id, roadmapId)
  );
  const [isSaving, setIsSaving] = useState(false);
  const [hasCelebrated, setHasCelebrated] = useState(false);

  const prevRoadmapIdRef = useRef(roadmapId);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Sync state if roadmap ID changes
  useEffect(() => {
    if (prevRoadmapIdRef.current !== roadmapId) {
      prevRoadmapIdRef.current = roadmapId;
      queueMicrotask(() => {
        setCompletedTasks(getInitialTasks(user?.id, roadmapId));
        setHasCelebrated(false);
      });
    }
  }, [roadmapId, user?.id]);

  // 1. Calculate all valid task IDs for this roadmap
  const allTaskIds = useMemo(() => {
    const ids: string[] = [];
    roadmap.phases.forEach((phase) => {
      phase.topics.forEach((topic) => ids.push(topic.id));
      phase.projects.forEach((proj) => ids.push(proj.id));
    });
    roadmap.jobPrepChecklist.forEach((item) => ids.push(item.id));
    return ids;
  }, [roadmap]);

  // 2. Fetch server updates if user is authenticated
  useEffect(() => {
    if (!user) return;
    let isCancelled = false;

    fetch(`/api/career-roadmap?careerPath=${encodeURIComponent(roadmapId)}`)
      .then((res) => res.json())
      .then((data) => {
        if (isCancelled) return;
        if (data.success && data.progress?.completed_tasks) {
          const serverTasks: string[] = Array.isArray(data.progress.completed_tasks)
            ? data.progress.completed_tasks
            : [];

          setCompletedTasks((prevLocal) => {
            const merged = Array.from(new Set([...prevLocal, ...serverTasks]));
            try {
              localStorage.setItem(storageKey, JSON.stringify(merged));
            } catch (e) {
              console.warn("Failed caching to localStorage:", e);
            }
            return merged;
          });
        }
      })
      .catch((err) => {
        console.warn("Could not sync roadmap progress from server:", err);
      });

    return () => {
      isCancelled = true;
    };
  }, [roadmapId, user, storageKey]);

  // 3. Save progress (debounced to Supabase, instant to localStorage)
  const persistTasks = useCallback(
    (newTasks: string[]) => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(newTasks));
      } catch (e) {
        console.warn("Failed writing roadmap progress to localStorage:", e);
      }

      if (user) {
        if (saveTimeoutRef.current) {
          clearTimeout(saveTimeoutRef.current);
        }

        saveTimeoutRef.current = setTimeout(async () => {
          setIsSaving(true);
          try {
            await fetch("/api/career-roadmap", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                careerPath: roadmapId,
                completedTasks: newTasks,
              }),
            });
          } catch (err) {
            console.error("Failed saving roadmap progress to server:", err);
          } finally {
            setIsSaving(false);
          }
        }, 800);
      }
    },
    [roadmapId, user, storageKey]
  );

  // 4. Toggle a single task
  const toggleTask = useCallback(
    (taskId: string) => {
      setCompletedTasks((prev) => {
        const next = prev.includes(taskId)
          ? prev.filter((id) => id !== taskId)
          : [...prev, taskId];
        persistTasks(next);
        return next;
      });
    },
    [persistTasks]
  );

  const isTaskCompleted = useCallback(
    (taskId: string) => completedTasks.includes(taskId),
    [completedTasks]
  );

  // 5. Mark all tasks in a phase
  const markPhaseAll = useCallback(
    (phaseId: string, markComplete = true) => {
      const phase = roadmap.phases.find((p) => p.id === phaseId);
      if (!phase) return;

      const phaseTaskIds = [
        ...phase.topics.map((t) => t.id),
        ...phase.projects.map((p) => p.id),
      ];

      setCompletedTasks((prev) => {
        let next: string[];
        if (markComplete) {
          next = Array.from(new Set([...prev, ...phaseTaskIds]));
          toast.success(`Completed all tasks in ${phase.title}! 🎉`);
        } else {
          next = prev.filter((id) => !phaseTaskIds.includes(id));
        }
        persistTasks(next);
        return next;
      });
    },
    [roadmap.phases, persistTasks]
  );

  // 6. Reset all progress for this roadmap
  const resetProgress = useCallback(() => {
    setCompletedTasks([]);
    setHasCelebrated(false);
    try {
      localStorage.removeItem(storageKey);
    } catch (e) {
      console.warn("Failed resetting localStorage:", e);
    }
    if (user) {
      fetch("/api/career-roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          careerPath: roadmapId,
          completedTasks: [],
        }),
      }).catch(console.error);
    }
    toast.success("Roadmap progress reset.");
  }, [roadmapId, user, storageKey]);

  // 7. Calculate detailed progress stats
  const stats: CareerProgressStats = useMemo(() => {
    const totalTasks = allTaskIds.length;
    const completedSet = new Set(completedTasks);
    const validCompleted = allTaskIds.filter((id) => completedSet.has(id));
    const completedTasksCount = validCompleted.length;
    const completionPercentage =
      totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;
    const remainingTasksCount = Math.max(0, totalTasks - completedTasksCount);

    const phaseProgress = roadmap.phases.map((phase) => {
      const phaseTaskIds = [
        ...phase.topics.map((t) => t.id),
        ...phase.projects.map((p) => p.id),
      ];
      const phaseTotal = phaseTaskIds.length;
      const phaseCompleted = phaseTaskIds.filter((id) => completedSet.has(id)).length;
      const percentage =
        phaseTotal > 0 ? Math.round((phaseCompleted / phaseTotal) * 100) : 0;

      return {
        phaseId: phase.id,
        total: phaseTotal,
        completed: phaseCompleted,
        percentage,
      };
    });

    const isCompleted = totalTasks > 0 && completedTasksCount === totalTasks;

    return {
      totalTasks,
      completedTasksCount,
      completionPercentage,
      remainingTasksCount,
      phaseProgress,
      isCompleted,
    };
  }, [allTaskIds, completedTasks, roadmap.phases]);

  return {
    completedTasks,
    toggleTask,
    isTaskCompleted,
    markPhaseAll,
    resetProgress,
    stats,
    isSaving,
    hasCelebrated,
    setHasCelebrated,
  };
}

import type React from "react";
import type { CalculateMetadataFunction } from "remotion";

export interface SceneItem {
  id: string;
  title: string;
  lines: string[];
}

export interface VideoPropsBase extends Record<string, unknown> {
  durations: number[];
  lineFrames: (number[] | null)[];
  speechFrames?: (number[] | null)[];
  voiceReady: boolean;
  subtitles: boolean;
  music: boolean;
}

export interface LoadedCourse {
  id: string;
  label: string;
  title: string;
  audioFolder: string;
  component: React.ComponentType<VideoPropsBase>;
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
  props: VideoPropsBase;
  scenes: SceneItem[];
}

interface CourseModule {
  SCENES: SceneItem[];
  W: number;
  H: number;
  FPS: number;
  DEFAULT_DURATION: number;
  DEFAULT_PROPS: VideoPropsBase;
  calc: CalculateMetadataFunction<VideoPropsBase>;
  [key: string]: unknown;
}

export interface CourseCatalogEntry {
  id: string;
  shortLabel: string;
  title: string;
  audioFolder: string;
  exportName: string;
  loadModule: () => Promise<CourseModule>;
}

export const COURSE_CATALOG: CourseCatalogEntry[] = [
  {
    id: "AIRoadmap",
    shortLabel: "Roadmap",
    title: "AI Engineer Course Roadmap",
    audioFolder: "roadmap",
    exportName: "AIRoadmap",
    loadModule: () => import("../AIRoadmap") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV1",
    shortLabel: "V1",
    title: "Video 1: What Is a Computer Program?",
    audioFolder: "course1",
    exportName: "AICourseV1",
    loadModule: () => import("../AICourseV1") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV2",
    shortLabel: "V2",
    title: "Video 2: Variables, Data Types & Memory",
    audioFolder: "course2",
    exportName: "AICourseV2",
    loadModule: () => import("../AICourseV2") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV3",
    shortLabel: "V3",
    title: "Video 3: Conditions, Loops & Logic",
    audioFolder: "course3",
    exportName: "AICourseV3",
    loadModule: () => import("../AICourseV3") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV4",
    shortLabel: "V4",
    title: "Video 4: Functions & Reusable Code",
    audioFolder: "course4",
    exportName: "AICourseV4",
    loadModule: () => import("../AICourseV4") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV5",
    shortLabel: "V5",
    title: "Video 5: Data Structures & Collections",
    audioFolder: "course5",
    exportName: "AICourseV5",
    loadModule: () => import("../AICourseV5") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV6",
    shortLabel: "V6",
    title: "Video 6: Files, JSON & APIs",
    audioFolder: "course6",
    exportName: "AICourseV6",
    loadModule: () => import("../AICourseV6") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV7",
    shortLabel: "V7",
    title: "Video 7: Python & NumPy Foundations",
    audioFolder: "course7",
    exportName: "AICourseV7",
    loadModule: () => import("../AICourseV7") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV8",
    shortLabel: "V8",
    title: "Video 8: Pandas & Data Cleaning",
    audioFolder: "course8",
    exportName: "AICourseV8",
    loadModule: () => import("../AICourseV8") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV9",
    shortLabel: "V9",
    title: "Video 9: Data Visualization & EDA",
    audioFolder: "course9",
    exportName: "AICourseV9",
    loadModule: () => import("../AICourseV9") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV10",
    shortLabel: "V10",
    title: "Video 10: Math & Statistics for AI",
    audioFolder: "course10",
    exportName: "AICourseV10",
    loadModule: () => import("../AICourseV10") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV11",
    shortLabel: "V11",
    title: "Video 11: Machine Learning Basics",
    audioFolder: "course11",
    exportName: "AICourseV11",
    loadModule: () => import("../AICourseV11") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV12",
    shortLabel: "V12",
    title: "Video 12: Supervised Learning Models",
    audioFolder: "course12",
    exportName: "AICourseV12",
    loadModule: () => import("../AICourseV12") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV13",
    shortLabel: "V13",
    title: "Video 13: Neural Networks & Deep Learning",
    audioFolder: "course13",
    exportName: "AICourseV13",
    loadModule: () => import("../AICourseV13") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV14",
    shortLabel: "V14",
    title: "Video 14: Transformers & LLMs",
    audioFolder: "course14",
    exportName: "AICourseV14",
    loadModule: () => import("../AICourseV14") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV15",
    shortLabel: "V15",
    title: "Video 15: RAG & Vector Databases",
    audioFolder: "course15",
    exportName: "AICourseV15",
    loadModule: () => import("../AICourseV15") as unknown as Promise<CourseModule>,
  },
  {
    id: "AICourseV16",
    shortLabel: "V16",
    title: "Video 16: AI Agents & Production Systems",
    audioFolder: "course16",
    exportName: "AICourseV16",
    loadModule: () => import("../AICourseV16") as unknown as Promise<CourseModule>,
  },
];

export async function loadCourse(
  entry: CourseCatalogEntry,
  abortSignal: AbortSignal
): Promise<LoadedCourse> {
  const mod = await entry.loadModule();
  const component = mod[entry.exportName] as React.ComponentType<VideoPropsBase>;
  const resolved = await mod.calc({
    defaultProps: mod.DEFAULT_PROPS,
    props: mod.DEFAULT_PROPS,
    abortSignal,
    compositionId: entry.id,
    isRendering: false,
  });

  return {
    id: entry.id,
    label: entry.shortLabel,
    title: entry.title,
    audioFolder: entry.audioFolder,
    component,
    width: mod.W,
    height: mod.H,
    fps: mod.FPS,
    durationInFrames: resolved.durationInFrames ?? mod.DEFAULT_DURATION,
    props: (resolved.props as VideoPropsBase | undefined) ?? mod.DEFAULT_PROPS,
    scenes: mod.SCENES,
  };
}

// ADD TO YOUR EXISTING C:\my-video\src\Root.tsx  (don't replace the file — just add these 2 things)
//
//   1) at the top:     import { AIRoadmapRoot } from "./AIRoadmap";
//   2) inside <>…</>:  <AIRoadmapRoot />
//
import React from "react";
import { AIRoadmapRoot } from "./AIRoadmap";

export const RemotionRoot: React.FC = () => (
  <>
    {/* ...your existing <Composition .../> items stay here... */}
    <AIRoadmapRoot />
  </>
);

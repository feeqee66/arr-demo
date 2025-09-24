// @ts-nocheck
import React from "react";

const ARViewer = () => (
  <div className="w-full h-[500px] flex items-center justify-center bg-gray-100 rounded-xl shadow-lg">
    <model-viewer
      src="/model.glb"
      alt="3D model"
      camera-controls
      auto-rotate
      ar
      ar-modes="webxr scene-viewer quick-look"
      style={{ width: "100%", height: "100%" }}
    />
  </div>
);

export default ARViewer;

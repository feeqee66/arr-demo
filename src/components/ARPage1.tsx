import React, { useEffect, useState } from "react";

export const ARPage1: React.FC<{ onNavigate?: any }> = ({ onNavigate }) => {
  const [modelViewerReady, setModelViewerReady] = useState(false);

  useEffect(() => {
    // Dynamically import model-viewer only when AR page mounts
    import("@google/model-viewer")
      .then(() => setModelViewerReady(true))
      .catch(() => setModelViewerReady(false));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">AR Demo</h2>

      <div className="w-full h-[500px] flex items-center justify-center bg-gray-200 rounded-xl shadow-lg relative">
        {!modelViewerReady && (
          <p className="text-gray-600">Loading 3D model…</p>
        )}

        {modelViewerReady && (
          <>
            {/* @ts-ignore */}
<model-viewer
  src="/model.glb"
  alt="3D model"
  style={{ width: "400px", height: "400px" }}
  camera-controls
  auto-rotate
/>

          </>
        )}
      </div>

      {onNavigate && (
        <button
          onClick={() => onNavigate("home")}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Back
        </button>
      )}
    </div>
  );
};

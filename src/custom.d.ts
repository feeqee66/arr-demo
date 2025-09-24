// Tell TypeScript about <model-viewer> to avoid red lines
declare global {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": any;
    }
  }
}

export {};

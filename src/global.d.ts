/// <reference types="next" />
/// <reference types="next/image-types/global" />

// Tell TypeScript that CSS imports are valid
declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare module '*.svg' {
  const content: string;
  export default content;
}

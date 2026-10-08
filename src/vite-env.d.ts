/// <reference types="vite/client" />

declare module "*.css?url" {
  const cssUrl: string;
  export default cssUrl;
}

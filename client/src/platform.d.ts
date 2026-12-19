export {};
declare global {
  interface Window {
    __FOODSKATIA_CONFIG__?: {
      projectId: string; oauthPortalUrl: string; apiUrl: string; apiBrowserKey: string;
    };
  }
}

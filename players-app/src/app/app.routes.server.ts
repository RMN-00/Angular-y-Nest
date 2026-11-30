import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    // Rendered in the browser: the players list is fetched from the API at runtime.
    path: '**',
    renderMode: RenderMode.Client,
  },
];

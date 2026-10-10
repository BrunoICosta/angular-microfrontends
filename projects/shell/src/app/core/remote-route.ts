import { Route, Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { Role } from '@mf/shared';
import { roleGuard } from './role.guard';

interface RemoteRouteOptions {
  /** Name registered in federation.manifest.json. */
  readonly remote: string;
  readonly path: string;
  /** Exposed module key, e.g. `./routes`. */
  readonly exposed: string;
  /** Name of the exported `Routes` constant. */
  readonly export: string;
  readonly minimumRole: Role;
}

/**
 * Lazy route backed by a remote. When the remote is down (network, deploy
 * skew) the shell keeps working and shows a recoverable fallback page.
 */
export function remoteRoute(options: RemoteRouteOptions): Route {
  return {
    path: options.path,
    canMatch: [roleGuard(options.minimumRole)],
    data: { remote: options.remote },
    loadChildren: () =>
      loadRemoteModule<Record<string, Routes>>(options.remote, options.exposed)
        .then((module) => module[options.export])
        .catch((error: unknown) => {
          console.error(`[shell] remote "${options.remote}" failed to load`, error);
          return unavailableRoutes(options.remote);
        }),
  };
}

function unavailableRoutes(remote: string): Routes {
  return [
    {
      path: '',
      data: { remote },
      loadComponent: () =>
        import('./remote-unavailable.component').then((m) => m.RemoteUnavailableComponent),
    },
  ];
}

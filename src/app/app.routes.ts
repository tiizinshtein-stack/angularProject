import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ComingSoon } from './pages/coming-soon/coming-soon';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'coming-soon', component: ComingSoon },
    {
        path: 'memory-game',
        loadChildren: () =>
            import('./memoryGame/memory.routes').then((m) => m.MEMORY_ROUTES),
    },
    { path: '**', component: NotFound },
];

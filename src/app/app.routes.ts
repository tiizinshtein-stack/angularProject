import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ComingSoon } from './pages/coming-soon/coming-soon';
import { NotFound } from './pages/not-found/not-found';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Profile } from './pages/profile/profile';
import { HistoryGames } from './pages/history/history';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'login', component: Login },
    {path: 'register', component: Register},
    {path: 'profile', component: Profile, canActivate: [authGuard]},
    {path: 'history-games', component: HistoryGames, canActivate: [authGuard]},

    { path: 'coming-soon', component: ComingSoon },
    {
        path: 'memory-game',
        loadChildren: () =>
            import('./memoryGame/memory.routes').then((m) => m.MEMORY_ROUTES),
    },
    { path: '**', component: NotFound },
];

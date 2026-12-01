import { Routes } from "@angular/router";
import { MemorySetup } from "./pages/memory-setup/memory-setup";
import { MemoryBoard } from "./pages/memory-board/memory-board";
import { MemoryResult } from "./pages/memory-result/memory-result";
import { Scores } from "./pages/scores/scores";

export const MEMORY_ROUTES: Routes = [
    {path: 'setup', component: MemorySetup},
    {path: 'play', component: MemoryBoard},
    {path: 'results', component: MemoryResult},
    {path: 'score', component: Scores}
];
import { Routes } from "@angular/router";
import { MemorySetup } from "./pages/memory-setup/memory-setup";
import { MemoryBoard } from "./pages/memory-board/memory-board";
import { MemoryResult } from "./pages/memory-result/memory-result";
import { Scores } from "./pages/scores/scores";
import { MemoryFail } from "./pages/memory-fail/memory-fail";

export const MEMORY_ROUTES: Routes = [
    {path: 'setup', component: MemorySetup},
    {path: 'play', component: MemoryBoard},
    {path: 'results', component: MemoryResult},
    {path: 'fail', component: MemoryFail},
    {path: 'score', component: Scores}
];
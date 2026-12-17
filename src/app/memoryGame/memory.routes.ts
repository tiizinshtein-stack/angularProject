import { Routes } from "@angular/router";
import { MemorySetup } from "./components/memory-setup/memory-setup";
import { MemoryBoard } from "./components/memory-board/memory-board";
import { MemoryResult } from "./components/memory-result/memory-result";
import { Scores } from "./components/scores/scores";
import { MemoryFail } from "./components/memory-fail/memory-fail";

export const MEMORY_ROUTES: Routes = [
    {path: 'setup', component: MemorySetup},
    {path: 'play/:level', component: MemoryBoard},
    {path: 'results', component: MemoryResult},
    {path: 'fail', component: MemoryFail},
    {path: 'score', component: Scores}
];
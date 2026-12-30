import { Routes } from "@angular/router";
import { EventDetailsComponent } from "./events/event-details/event-details.component";
import { EventListComponent } from "./events/event-list/event-list.component";
import { NotFoundComponent } from "./not-found/not-found.component";

export const routes: Routes = [
    { path: "", redirectTo: "/events", pathMatch: "full" },
    { path: "events", component: EventListComponent },
    { path: "events/:id", component: EventDetailsComponent },
    {
        path: "about",
        loadComponent: () => import("./about/about.component").then((file) => file.AboutComponent),
    },
    { path: "**", component: NotFoundComponent },
];

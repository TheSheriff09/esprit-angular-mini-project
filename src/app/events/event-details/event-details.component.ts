import { CommonModule } from "@angular/common";
import { Component, inject, OnInit, signal } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { EventModel } from "../event.model";
import { eventsData } from "../events.data";

@Component({
    selector: "app-event-details",
    imports: [CommonModule, RouterLink],
    templateUrl: "./event-details.component.html",
    styleUrl: "./event-details.component.css",
})
export class EventDetailsComponent implements OnInit {
    private route = inject(ActivatedRoute);
    currentEvent = signal<EventModel | undefined>(undefined);

    ngOnInit(): void {
        const id = Number(this.route.snapshot.params["id"]);
        this.currentEvent.set(eventsData.find((item) => item.id === id));
    }
}

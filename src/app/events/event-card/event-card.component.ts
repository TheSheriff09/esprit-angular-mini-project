import { CommonModule } from "@angular/common";
import { Component, input, output } from "@angular/core";
import { RouterLink } from "@angular/router";
import { EventModel } from "../event.model";

@Component({
    selector: "app-event-card",
    imports: [CommonModule, RouterLink],
    templateUrl: "./event-card.component.html",
    styleUrl: "./event-card.component.css",
})
export class EventCardComponent {
    eventItem = input.required<EventModel>();
    favorite = input<boolean>(false);
    favoriteChanged = output<EventModel>();
}

import { Component, computed, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { EventCardComponent } from "../event-card/event-card.component";
import { EventModel } from "../event.model";
import { eventsData, favoriteEvents } from "../events.data";

@Component({
    selector: "app-event-list",
    imports: [FormsModule, EventCardComponent],
    templateUrl: "./event-list.component.html",
    styleUrl: "./event-list.component.css",
})
export class EventListComponent {
    eventList = signal<EventModel[]>(eventsData);
    favoriteList = favoriteEvents;
    numberOfFavorites = computed(() => this.favoriteList().length);

    category = signal<string>("All");
    searchText = signal<string>("");

    displayedEvents = computed(() => {
        const text = this.searchText().trim().toLowerCase();

        return this.eventList().filter(
            (item) =>
                (this.category() === "All" || item.category === this.category()) &&
                item.title.toLowerCase().includes(text),
        );
    });

    isInFavorites(item: EventModel): boolean {
        return this.favoriteList().some((favorite) => favorite.id === item.id);
    }

    changeFavorite(item: EventModel): void {
        if (this.isInFavorites(item)) {
            this.favoriteList.set(
                this.favoriteList().filter((favorite) => favorite.id !== item.id),
            );
        } else {
            this.favoriteList.set([...this.favoriteList(), item]);
        }
    }
}

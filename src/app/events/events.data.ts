import { signal } from "@angular/core";
import { EventModel } from "./event.model";

export const eventsData: EventModel[] = [
    {
        id: 1,
        title: "Introduction to Figma",
        category: "Workshop",
        date: "2027-01-20",
        place: "Design Studio",
        price: 12,
        imageUrl: "images/figma.svg",
        description:
            "Draw the screens of a small mobile application and turn them into a clickable prototype.",
    },
    {
        id: 2,
        title: "Public Speaking Practice",
        category: "Workshop",
        date: "2027-02-06",
        place: "Room A04",
        price: 0,
        imageUrl: "images/speaking.svg",
        description:
            "Short exercises in small groups to feel more comfortable during your presentations.",
    },
    {
        id: 3,
        title: "Artificial Intelligence and Ethics",
        category: "Talk",
        date: "2027-02-11",
        place: "Amphitheatre 2",
        price: 0,
        imageUrl: "images/ethics.svg",
        description:
            "A teacher and a lawyer discuss how AI is used today and which limits it should have.",
    },
    {
        id: 4,
        title: "From Student to Founder",
        category: "Talk",
        date: "2027-02-25",
        place: "Amphitheatre 1",
        price: 6,
        imageUrl: "images/startup.svg",
        description:
            "Three young founders explain how they started their company and the mistakes they made.",
    },
    {
        id: 5,
        title: "Football Tournament",
        category: "Sport",
        date: "2027-03-06",
        place: "University Stadium",
        price: 20,
        imageUrl: "images/football.svg",
        description:
            "Teams of seven players, group matches in the morning and finals in the afternoon.",
    },
    {
        id: 6,
        title: "Campus Run 5 km",
        category: "Sport",
        date: "2027-03-21",
        place: "North Gate",
        price: 8,
        imageUrl: "images/running.svg",
        description:
            "A friendly run around the campus, open to beginners. Water and fruit at the finish line.",
    },
    {
        id: 7,
        title: "Board Games Night",
        category: "Meetup",
        date: "2027-04-02",
        place: "Cafeteria",
        price: 0,
        imageUrl: "images/games.svg",
        description:
            "Come alone or with friends and discover new games. You can also bring your own.",
    },
];

export const favoriteEvents = signal<EventModel[]>([]);

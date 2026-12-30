# EventHub - Student events

Mini-project Angular 21, Mohamed Lotfi Sherif

## Description

This application shows the activities organized by a student association (workshops, talks, sport and meetups). The user can search for an event, read its details and save the events they like in their favorites. Everything runs in the browser and the events are stored in a TypeScript array.

## How to run it

You need Node.js and Angular CLI 21.

1. Open a terminal in the project folder
2. Run `npm install`
3. Run `ng serve`
4. Go to http://localhost:4200

## Versions used

| Tool | Version |
| --- | --- |
| Angular | 21.2 |
| Angular CLI | 21.2 |
| TypeScript | 5.9 |
| Node.js | 24 |

## Organization of the code

The files are grouped by feature.

| Folder | Content |
| --- | --- |
| `layout/header` | Header of the site |
| `events` | Model, data and the three event components |
| `about` | About page |
| `not-found` | Page for wrong addresses |

### Role of each component

**HeaderComponent** contains the name of the site and the menu. `routerLinkActive` shows which page is open.

**EventListComponent** is the parent of the cards. It stores the events, the category, the search text and the favorites in signals and calculates which events to display.

**EventCardComponent** displays one event. It gets the event from the list with `input()` and sends it back with `output()` when the user clicks on the favorite button.

**EventDetailsComponent** gets the id with `ActivatedRoute` and shows all the information about the event. If the id is wrong it shows a message.

**AboutComponent** explains what the site is for. The router loads it with `loadComponent()`.

**NotFoundComponent** is the 404 page.

## What is done

- 7 events, 4 categories, 3 free events
- category list and search field with two-way binding
- favorites with the number and the titles of the selected events
- "No events available" when nothing matches the search
- routes `/events`, `/events/:id`, `/about` and `**`
- display adapted to phones

## What was checked

First display, category filter, search without result, adding and removing a favorite, opening the details, id that does not exist (`/events/99`), active link in the menu, unknown address, loading of the About page in the Network tab.

## Screenshots

![Events](screenshots/events.png)

![Details](screenshots/details.png)

![Phone](screenshots/mobile.png)

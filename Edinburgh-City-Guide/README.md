# Edinburgh City Guide

## About the project

This is a simple city guide website created for the CPU4104 Web Development assignment. It helps visitors learn about six places to visit in Edinburgh, Scotland.

## Website pages

- **Home (`pages/index.html`)** — introduction to Edinburgh and featured attractions.
- **Attractions (`pages/attractions.html`)** — six places to visit, with a search box and category filter.
- **Favourites (`pages/favourites.html`)** — add, view, and remove saved places.
- **About (`pages/about.html`)** — information about Edinburgh.
- **Contact (`pages/contact.html`)** — an enquiry form with basic validation.

## Technologies used

- HTML for page structure
- CSS for styling and responsive layout
- JavaScript for interactive features and DOM manipulation
- Browser localStorage to remember favourites

No backend, frameworks, or external JavaScript libraries are required to run the website.

## How to run the project

1. Download or extract the whole `Edinburgh-City-Guide` folder.
2. Open the folder in Visual Studio Code.
3. Open `pages/index.html` using the **Live Server** extension, or open that HTML file in a web browser.
4. Use the navigation menu to open the other pages.

All image files should be inside `media/images/`, so the website can work without downloading photographs from the internet.

## How to try the features

1. On the Attractions page, type an attraction name in Search.
2. Select a category to filter the list.
3. Click **View Details** to see extra information.
4. Click **Add to Favourites** to save a place.
5. Open Favourites to see saved places and remove them if needed.
6. On the Contact page, try submitting blank or invalid fields to see the validation messages.

The contact form is a front-end demonstration and does not send real emails.

## Photographs and licences

The site uses locally saved Edinburgh photographs. See `PHOTO_SOURCES.md` in the main project folder for photo creators, original links and licence information. Confirm that the file matches the images actually used before submitting.

## Accessibility and testing

The website is designed for mobile, tablet and desktop screens. Accessibility and Lighthouse test screenshots should be stored in `evidence/`.

## Project structure

```text
Edinburgh-City-Guide/
├── pages/
│   ├── index.html
│   ├── attractions.html
│   ├── favourites.html
│   ├── about.html
│   └── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── media/
│   └── images/
├── evidence/
├── PHOTO_SOURCES.md
└── README.md
```

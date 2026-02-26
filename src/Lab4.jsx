import React from "react";

/* =========================
   Global Stories (MUST stay outside components)
========================= */

const stories = [
  {
    objectID: 1,
    title: "React 101: Getting Started",
    url: "https://reactjs.org",
    author: "Jane Doe",
    points: 120,
    num_comments: 45
  },
  {
    objectID: 2,
    title: "Vite + React Setup Guide",
    url: "https://vitejs.dev",
    author: "John Smith",
    points: 95,
    num_comments: 30
  }
];

/* =========================
   Main App Component
========================= */

function Lab4() {
  return (
    <div>
      <Header />
      <Search />
      <List />
    </div>
  );
}

/* =========================
   Header Component
========================= */

function Header() {
  return <h1>Hacker News Clone</h1>;
}

/* =========================
   Search Component
========================= */

function Search() {
  return (
    <div>
      <label htmlFor="search">Search: </label>
      <input id="search" type="text" />
    </div>
  );
}

/* =========================
   List Component
========================= */

function List() {
  return (
    <div>
      {stories.map((story) => (
        <div key={story.objectID}>
          <h3>
            <a
              href={story.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {story.title}
            </a>
          </h3>
          <p>Author: {story.author}</p>
          <p>
            Points: {story.points} | Comments: {story.num_comments}
          </p>
          <hr />
        </div>
      ))}
    </div>
  );
}

/* =========================
   Reflection
========================= */

// App (Lab4) organizes the layout.
// Header displays the title.
// Search renders the input UI.
// List renders the stories.
// Splitting components improves readability and scalability.

export default Lab4;
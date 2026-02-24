// src/Lab3.jsx
import React from 'react'

// Step 2 — Define fake data outside the component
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
]

function Lab3() {
  return (
    <div>
      <h1>Lab 3: Hacker News–Style Stories</h1>
      {stories.map((story) => (
        <div key={story.objectID}>
          <h3>
            <a href={story.url} target="_blank" rel="noopener noreferrer">
              {story.title}
            </a>
          </h3>
          <p>Author: {story.author}</p>
          <p>Points: {story.points} | Comments: {story.num_comments}</p>
          <hr />
        </div>
      ))}
    </div>
  )
}

export default Lab3

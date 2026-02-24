import { useState } from 'react'
import './App.css'

// Lab 2: Building Your First React Component

// Step 3 — variable outside component
const courseTitle = "CS220 React"

function App() {
  // Step 2 — variable inside component
  const studentName = "Lina"

  // Step 6 — object
  const student = {
    name: "Lina",
    age: 20,
    track: "Web Development"
  }

  // Step 7 — function
  function sayHello() {
    return `Hello, ${studentName}! Welcome to ${courseTitle}`
  }

  return (
    <div>
      {/* Step 1 — h1 */}
      <h1>Welcome to My React Lab!</h1>

      {/* Step 2 — studentName */}
      <p>Student: {studentName}</p>

      {/* Step 3 & 4 — courseTitle */}
      <p>Course: {courseTitle}</p>
      <p>Message: {sayHello()}</p>

      {/* Step 5 — input */}
      <label htmlFor="nameInput">Your Name:</label>
      <input type="text" id="nameInput" />

      {/* Step 6 — object properties */}
      <p>Name: {student.name}</p>
      <p>Age: {student.age}</p>
      <p>Track: {student.track}</p>
    </div>
  )
}

export default App
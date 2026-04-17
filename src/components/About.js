import React from 'react';

export default function About(props) {
  return (
    <div
      className="container my-4"
      style={{
        color: props.mode === 'dark' ? 'white' : 'black'
      }}
    >
      <h2>About NewsMonkey</h2>

      <p>
        NewsMonkey is a React-based news application that displays the latest
        news articles using an external API.
      </p>

      <p>
        It includes features like pagination, dark mode, and dynamic content
        rendering using reusable components.
      </p>

      <p>
        This project is built to practice modern frontend development using
        React and improve UI/UX skills.
      </p>
    </div>
  );
}
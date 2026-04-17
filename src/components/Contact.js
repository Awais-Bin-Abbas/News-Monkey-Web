import React from "react";

export default function Contact(props) {
  return (
    <div
      className="container my-4"
      style={{
        color: props.mode === "dark" ? "white" : "black",
      }}
    >
      <h2>Contact Us</h2>

      <p>
        If you have any questions, feedback, or suggestions regarding NewsMonkey,
        feel free to reach out.
      </p>

      <p>
        Email: support@newsmonkey.com
      </p>

      <p>
        Phone: +92-XXX-XXXXXXX
      </p>

      <p>
        We appreciate your feedback and will get back to you as soon as possible.
      </p>
    </div>
  );
}
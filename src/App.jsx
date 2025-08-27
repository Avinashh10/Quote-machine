import React, { useState, useEffect } from "react";
import { FaTwitter, FaQuoteLeft, FaInstagram } from "react-icons/fa";
import "./index.css"; // Import CSS file

const colors = [
  "#16a085",
  "#27ae60",
  "#2c3e50",
  "#f39c12",
  "#e74c3c",
  "#9b59b6",
  "#FB6964",
  "#342224",
];

const App = () => {
  const [quote, setQuote] = useState({});
  const [color, setColor] = useState(colors[0]);

  const fetchQuote = async () => {
    const res = await fetch("https://dummyjson.com/quotes");
    if (!res.ok) throw new Error("Fetch failed");
    const result = await res.json();

    // Pick a random quote from the array
    const random =
      result.quotes[Math.floor(Math.random() * result.quotes.length)];
    setQuote(random);

    // change color randomly
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setColor(randomColor);
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="app" style={{ backgroundColor: color, color: color }}>
      <div className="quote-box" id="quote-box">
        <p id="text" className="quote-text" style={{ color: color }}>
          {" "}
          <FaQuoteLeft className="quote-icon" style={{ color: color }} />
          {quote.quote}
        </p>
        <p id="author" className="quote-author" style={{ color: color }}>
          - {quote.author}
        </p>

        <div className="container">
          <div className="icon">
            <a
              id="tweet-quote"
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                `"${quote.quote}" - ${quote.author}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter
                className="twitter-icon"
                style={{ backgroundColor: color }}
              />
            </a>
            <FaInstagram
              className="twitter-icon"
              style={{ backgroundColor: color }}
            />
          </div>
          <button
            id="new-quote"
            className="new-quote"
            onClick={fetchQuote}
            style={{ backgroundColor: color }}
          >
            New Quote
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;

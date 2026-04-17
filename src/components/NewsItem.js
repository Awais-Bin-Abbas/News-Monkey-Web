import React, { Component } from 'react';

export class NewsItem extends Component {
  handleCardClick = () => {
    const { newsUrl } = this.props;
    if (newsUrl) {
      window.open(newsUrl, "_blank");
    }
  };

  // Array of high-quality, diverse news-related placeholder images
  fallbackImages = [
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=60", // General news
    "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=800&q=60", // Breaking news
    "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=60", // Technology
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=60", // Business
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=800&q=60", // Sports
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=60", // Health
    "https://images.unsplash.com/photo-1532187863486-abf9dbad1b14?auto=format&fit=crop&w=800&q=60", // Science
    "https://images.unsplash.com/photo-1603739903236-6c6f3c9c2b5f?auto=format&fit=crop&w=800&q=60", // Entertainment
    "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=800&q=60", // Politics
    "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=800&q=60"  // World news
  ];

  // Logic: Randomly select a fallback image when no image is provided by API
  getRandomFallbackImage = () => {
    const randomIndex = Math.floor(Math.random() * this.fallbackImages.length);
    return this.fallbackImages[randomIndex];
  };

  render() {
    let { title, description, imageUrl, newsUrl, author, date, source } = this.props;

    const maxWords = 15;
    const maxAuthorChars = 60;

    const getLimitedDescription = (text) => {
      if (!text) return "No Description";
      const words = text.split(" ");
      if (words.length <= maxWords) return text;
      return words.slice(0, maxWords).join(" ");
    };

    const isDescriptionLong = description && description.split(" ").length > maxWords;

    const formatAuthor = (text) => {
      if (!text) return "Unknown";
      if (text.length <= maxAuthorChars) return text;
      return text.slice(0, maxAuthorChars) + "...";
    };

    const formatDate = (d) => {
      if (!d) return "Unknown Date";
      return new Date(d).toGMTString();
    };

    // Final image logic: Use API image if available, otherwise pick random fallback
    const displayImage = imageUrl ? imageUrl : this.getRandomFallbackImage();

    return (
      <div className="my-3">
        <div
          className="card h-100 d-flex flex-column"
          style={{ cursor: "pointer" }}
          onClick={this.handleCardClick}
        >
          <span
            className="position-absolute top-0 translate-middle badge rounded-pill bg-danger"
            style={{ left: '90%', zIndex: 1 }}
          >
            {source}
          </span>

          <img
            src={displayImage}
            className="card-img-top"
            alt="news"
            style={{ height: "200px", objectFit: "cover" }}
            onError={(e) => {
              // Fallback safety net: if image fails to load, use a default one
              e.target.src = this.fallbackImages[0];
            }}
          />

          <div className="card-body d-flex flex-column">
            <h5 className="card-title">
              {title ? title.slice(0, 45) : "No Title"}...
            </h5>

            <p className="card-text" style={{ minHeight: "72px" }}>
              {getLimitedDescription(description)}
              {isDescriptionLong && <span>...</span>}
            </p>

            <p
              className="card-text mt-auto"
              style={{
                fontSize: "0.75rem",
                lineHeight: "1.3",
                maxHeight: "40px",
                overflow: "hidden"
              }}
              title={`By ${author} on ${formatDate(date)}`}
            >
              <small className="text-muted">
                By {formatAuthor(author)} on {formatDate(date)}
              </small>
            </p>

            <a
              rel="noreferrer"
              href={newsUrl}
              target="_blank"
              className="btn btn-sm btn-dark mt-2"
              onClick={(e) => e.stopPropagation()}
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsItem;
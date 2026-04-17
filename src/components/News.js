import React, { Component } from "react";
import NewsItem from "./NewsItem";
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {
  constructor() {
    super();
    this.state = {
      articles: [],
      nextPage: null,
      totalResults: 0,
      loading: true,
      category: "top",
      hasMore: true
    };
  }

  async componentDidMount() {
    this.updateTitle(this.state.category);
    await this.fetchNews(this.state.category);
  }

  updateTitle = (category) => {
    document.title = `News Monkey - ${category.toUpperCase()}`;
  };

  fetchNews = async (category) => {
    this.props.setProgress(10);
    this.setState({ loading: true });
    let url = `https://newsdata.io/api/1/news?apikey=pub_61a246516c7748638d6081ea607a8ce5&country=pk&category=${category}&language=en`;
    this.props.setProgress(30);
    let data = await fetch(url);
    let parsedData = await data.json();
    this.props.setProgress(70);
    this.setState({
      articles: parsedData.results || [],
      totalResults: parsedData.totalResults || 0,
      nextPage: parsedData.nextPage || null,
      hasMore: parsedData.nextPage ? true : false,
      loading: false,
      category: category
    });
    this.props.setProgress(100);
  };

  fetchMoreData = async () => {
    if (!this.state.nextPage) return;
    let url = `https://newsdata.io/api/1/news?apikey=pub_61a246516c7748638d6081ea607a8ce5&country=pk&category=${this.state.category}&language=en&page=${this.state.nextPage}`;
    let data = await fetch(url);
    let parsedData = await data.json();
    const newArticles = parsedData.results || [];
    this.setState({
      articles: this.state.articles.concat(newArticles),
      nextPage: parsedData.nextPage || null,
      hasMore: parsedData.nextPage ? true : false
    });
  };

  handleCategoryChange = async (category) => {
    this.setState({ articles: [], nextPage: null, hasMore: true });
    this.updateTitle(category);
    await this.fetchNews(category);
  };

  render() {
    const { articles, category } = this.state;

    // NewsData.io category names
    const categories = [
      { label: "General", value: "top" },
      { label: "Business", value: "business" },
      { label: "Sports", value: "sports" },
      { label: "Technology", value: "technology" },
      { label: "Health", value: "health" },
      { label: "Science", value: "science" },
      { label: "Entertainment", value: "entertainment" }
    ];

    return (
      <div className="container my-3">
        <h2
          className="text-center"
          style={{ color: this.props.mode === "dark" ? "white" : "black" }}
        >
          News Monkey - {category.toUpperCase()}
        </h2>

        {/* Categories */}
        <div className="d-flex flex-wrap justify-content-center my-3">
          {categories.map((cat) => (
            <button
              key={cat.value}
              className={`btn mx-1 my-1 ${
                category === cat.value ? "btn-primary" : "btn-outline-primary"
              }`}
              onClick={() => this.handleCategoryChange(cat.value)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Initial Spinner */}
        {this.state.loading && (
          <div className="text-center my-5">
            <div
              className={`spinner-border ${
                this.props.mode === "dark" ? "text-light" : "text-primary"
              }`}
            ></div>
          </div>
        )}

        {/* Infinite Scroll */}
        {!this.state.loading && (
          <InfiniteScroll
            dataLength={articles.length}
            next={this.fetchMoreData}
            hasMore={this.state.hasMore}
            loader={
              <div className="text-center my-3">
                <div
                  className={`spinner-border ${
                    this.props.mode === "dark" ? "text-light" : "text-primary"
                  }`}
                ></div>
              </div>
            }
            endMessage={
              <p style={{ textAlign: "center" }}>
                <b>You have seen all the news!</b>
              </p>
            }
          >
            <div className="row">
              {articles.map((element, index) => (
                <div className="col-md-4 mb-4 d-flex" key={element.link || index}>
                  <NewsItem
                    title={element.title || ""}
                    description={element.description || element.content || ""}
                    imageUrl={element.image_url}
                    newsUrl={element.link}
                    author={element.creator ? element.creator[0] : "Unknown"}
                    date={element.pubDate}
                    source={element.source_id}
                    mode={this.props.mode}
                  />
                </div>
              ))}
            </div>
          </InfiniteScroll>
        )}
      </div>
    );
  }
}

export default News;  
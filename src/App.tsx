import React, { useState } from "react";

interface Book {
  title: string;
  author: string;
  cover: string;
  year?: string;
  publisher?: string;
  preview?: string;
}

const App: React.FC = () => {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const fetchBooks = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(
          query
        )}&limit=30`
      );
      const data = await response.json();

      let filtered = data.docs.map((book: any) => ({
        title: book.title,
        author: book.author_name ? book.author_name[0] : "Unknown Author",
        cover: book.cover_i
          ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
          : "https://via.placeholder.com/150x200?text=No+Cover",
        year: book.first_publish_year || "N/A",
        publisher: book.publisher ? book.publisher[0] : "Unknown Publisher",
        preview: book.key
          ? `https://openlibrary.org${book.key}`
          : "https://openlibrary.org/",
      }));

      // ✅ Sort by year descending (recent → past)
      filtered.sort((a: any, b: any) => {
        const yearA = a.year === "N/A" ? 0 : parseInt(a.year);
        const yearB = b.year === "N/A" ? 0 : parseInt(b.year);
        return yearB - yearA;
      });

      // ✅ Apply year filter (if given)
      if (year.trim()) {
        filtered = filtered.filter(
          (book: any) => String(book.year) === String(year)
        );
      }

      setBooks(filtered);
      console.log("Books sorted by year:", filtered);
    } catch (error) {
      console.error("Error fetching books:", error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-indigo-50 to-indigo-100 flex flex-col items-center p-6 relative">
      {/* Header */}
      <header className="max-w-3xl w-full text-center mt-6">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-indigo-700 mb-2">
          Know Your Book <span className="text-yellow-500">📚</span>
        </h1>
        <p className="text-gray-600 mb-6">
          Search. Discover. Explore your next favorite read by title or author.
        </p>
      </header>

      {/* Search Area */}
      <section className="w-full max-w-3xl">
        <div className="bg-white/70 backdrop-blur-sm border border-indigo-100 shadow-lg rounded-full px-4 py-4 flex flex-col sm:flex-row items-center gap-3">
          {/* Main search input */}
          <div className="relative flex-1 w-full">
            <input
              id="main-search"
              type="text"
              placeholder="Search by book title or author..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-300 text-lg"
            />
            <div className="absolute left-4 top-3 text-gray-400 pointer-events-none">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-4.35-4.35M15 11a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
          </div>

          {/* Year input */}
          <input
            id="year-input"
            type="number"
            placeholder="Year (optional)"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-32 py-2 px-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-300 text-sm"
          />

          {/* Search button */}
          <button
            id="search-btn"
            onClick={fetchBooks}
            disabled={!query.trim()}
            className={`font-semibold px-5 py-2 rounded-full shadow transition-colors ${
              !query.trim()
                ? "bg-indigo-200 text-white cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {/* Welcome Section */}
        {!searched && !loading && (
          <div className="mt-10 text-center animate-fadeIn">
            <div className="mx-auto w-40 h-40 flex items-center justify-center rounded-xl bg-white/60 border border-indigo-100 shadow-md transform transition-transform duration-700 hover:-translate-y-2">
              <div className="text-5xl animate-bounce">📖</div>
            </div>
            <p className="mt-4 text-gray-500">
              Hey! Start your journey — type a book title or author name above.
            </p>
          </div>
        )}

        {/* Book Grid / No Results */}
        {loading ? (
          <p className="text-gray-500 mt-10 animate-pulse">Loading books...</p>
        ) : books.length > 0 ? (
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {books.map((book, index) => (
              <div
                key={index}
                onClick={() => setSelectedBook(book)}
                className="bg-white/80 rounded-xl shadow-md p-3 hover:shadow-xl hover:scale-105 transition transform cursor-pointer"
              >
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <h3 className="mt-3 text-sm font-semibold text-indigo-700">
                  {book.title}
                </h3>
                <p className="text-xs text-gray-600">{book.author}</p>
                <p className="text-xs text-gray-500">Year: {book.year}</p>
              </div>
            ))}
          </div>
        ) : (
          searched &&
          !loading && (
            <div className="mt-12 text-center">
              <p className="text-2xl font-bold text-indigo-700">
                No books found 📚❌
              </p>
              <p className="text-gray-500 mt-2">
                Try searching for a different title, author, or year.
              </p>
            </div>
          )
        )}
      </section>

      {/* 📘 Book Detail Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-96 shadow-2xl animate-fadeIn">
            <img
              src={selectedBook.cover}
              alt={selectedBook.title}
              className="w-40 h-56 mx-auto object-cover rounded-lg shadow-md"
            />
            <h2 className="text-xl font-bold text-indigo-700 mt-4 text-center">
              {selectedBook.title}
            </h2>
            <p className="text-gray-600 text-center mt-1">
              {selectedBook.author}
            </p>
            <div className="mt-3 text-sm text-gray-700 space-y-1">
              <p>
                <strong>Year:</strong> {selectedBook.year}
              </p>
              <p>
                <strong>Publisher:</strong> {selectedBook.publisher}
              </p>
              <p>
                <strong>Preview:</strong>{" "}
                <a
                  href={selectedBook.preview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:underline"
                >
                  View on OpenLibrary
                </a>
              </p>
            </div>
            <button
              onClick={() => setSelectedBook(null)}
              className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-full font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

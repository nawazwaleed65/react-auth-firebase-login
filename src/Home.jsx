import { useEffect, useState } from "react";
import { useFirebase } from "./firebase";

function Home() {
  const { getBooks } = useFirebase();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      const data = await getBooks();
      setBooks(data);
      setLoading(false);
    };
    fetchBooks();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading books...</p>;
  if (books.length === 0)
    return <p className="text-center mt-10">No books available.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {books.map((book) => (
        <div
          key={book.id}
          className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
        >
          {book.fileUrl && (
            <img
              src={book.fileUrl}
              alt={book.bookName}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
          )}
          <h2 className="text-lg font-semibold">{book.bookName}</h2>
          <p className="text-gray-600">ISBN: {book.isbn}</p>
          <p className="text-gray-600">Price: ${book.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;

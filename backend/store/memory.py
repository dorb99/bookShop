"""In-memory book store. Data resets when the server restarts."""

from models.book import BookCreate, BookResponse, BookUpdate

_books: list[BookResponse] = [
    BookResponse(
        id=1,
        title="The Great Gatsby",
        author="F. Scott Fitzgerald",
        price=12.99,
        in_stock=True,
    ),
    BookResponse(
        id=2,
        title="1984",
        author="George Orwell",
        price=10.50,
        in_stock=True,
    ),
    BookResponse(
        id=3,
        title="To Kill a Mockingbird",
        author="Harper Lee",
        price=11.25,
        in_stock=False,
    ),
]
_next_id = 4


def list_books() -> list[BookResponse]:
    """Return all books."""
    return list(_books)


def get_book(book_id: int) -> BookResponse | None:
    """Return a single book by id, or None if not found."""
    for book in _books:
        if book.id == book_id:
            return book
    return None


def create_book(data: BookCreate) -> BookResponse:
    """Create a new book and return it."""
    global _next_id
    book = BookResponse(id=_next_id, **data.model_dump())
    _next_id += 1
    _books.append(book)
    return book


def update_book(book_id: int, data: BookUpdate) -> BookResponse | None:
    """Update an existing book. Returns None if not found."""
    book = get_book(book_id)
    if book is None:
        return None

    updates = data.model_dump(exclude_unset=True)
    updated = book.model_copy(update=updates)

    for index, existing in enumerate(_books):
        if existing.id == book_id:
            _books[index] = updated
            break

    return updated


def delete_book(book_id: int) -> bool:
    """Delete a book by id. Returns True if deleted, False if not found."""
    for index, book in enumerate(_books):
        if book.id == book_id:
            _books.pop(index)
            return True
    return False

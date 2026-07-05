"""SQLite book store (optional upgrade). Not wired by default — see README."""

import sqlite3
from pathlib import Path

from models.book import BookCreate, BookResponse, BookUpdate

DB_PATH = Path(__file__).resolve().parent.parent / "books.db"


def _get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    """Create the books table if it does not exist. Call once at startup."""
    # TODO:
    raise NotImplementedError("Implement init_db")


def _row_to_book(row: sqlite3.Row) -> BookResponse:
    # TODO:
    raise NotImplementedError("Implement _row_to_book")


def list_books() -> list[BookResponse]:
    """Return all books."""
    # TODO:
    raise NotImplementedError("Implement list_books")


def get_book(book_id: int) -> BookResponse | None:
    """Return a single book by id, or None if not found."""
    # TODO:
    raise NotImplementedError("Implement get_book")


def create_book(data: BookCreate) -> BookResponse:
    """Create a new book and return it."""
    # TODO:
    raise NotImplementedError("Implement create_book")


def update_book(book_id: int, data: BookUpdate) -> BookResponse | None:
    """Update an existing book. Returns None if not found."""
    # TODO:
    raise NotImplementedError("Implement update_book")


def delete_book(book_id: int) -> bool:
    """Delete a book by id. Returns True if deleted, False if not found."""
    # TODO:
    raise NotImplementedError("Implement delete_book")

from fastapi import APIRouter, HTTPException, Response, status

from models.book import BookCreate, BookResponse, BookUpdate
from store import memory as store

router = APIRouter(prefix="/books", tags=["books"])


@router.get("", response_model=list[BookResponse])
def list_books():
    """Return all books in the store."""
    return store.list_books()


@router.get("/{book_id}", response_model=BookResponse)
def get_book(book_id: int):
    """
    Return a single book by id.

    TODO: Call store.get_book(book_id).
    Return 404 if the book is not found.
    """
    # TODO:
    # book = store.get_book(book_id)
    # if book is None:
    #     raise HTTPException(status_code=404, detail="Book not found")
    # return book
    raise HTTPException(status_code=501, detail="Implement get_book")


@router.post("", response_model=BookResponse, status_code=status.HTTP_201_CREATED)
def create_book(book: BookCreate):
    """
    Create a new book.

    TODO: Call store.create_book(book) and return the created book.
    """
    # TODO: return store.create_book(book)
    raise HTTPException(status_code=501, detail="Implement create_book")


@router.put("/{book_id}", response_model=BookResponse)
def update_book(book_id: int, book: BookUpdate):
    """
    Update an existing book.

    TODO: Call store.update_book(book_id, book).
    Return 404 if the book is not found.
    """
    # TODO:
    # updated = store.update_book(book_id, book)
    # if updated is None:
    #     raise HTTPException(status_code=404, detail="Book not found")
    # return updated
    raise HTTPException(status_code=501, detail="Implement update_book")


@router.delete("/{book_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_book(book_id: int):
    """
    Delete a book by id.

    TODO: Call store.delete_book(book_id).
    Return 404 if the book is not found.
    Return 204 with no body on success.
    """
    # TODO:
    # deleted = store.delete_book(book_id)
    # if not deleted:
    #     raise HTTPException(status_code=404, detail="Book not found")
    # return Response(status_code=status.HTTP_204_NO_CONTENT)
    raise HTTPException(status_code=501, detail="Implement delete_book")

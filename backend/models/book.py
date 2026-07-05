from pydantic import BaseModel, Field


class BookCreate(BaseModel):
    """Fields required when creating a new book."""

    title: str = Field(..., min_length=1, examples=["The Great Gatsby"])
    author: str = Field(..., min_length=1, examples=["F. Scott Fitzgerald"])
    price: float = Field(..., gt=0, examples=[12.99])
    in_stock: bool = Field(default=True, examples=[True])


class BookUpdate(BaseModel):
    """Fields for updating a book. All fields are optional."""

    title: str | None = Field(default=None, min_length=1)
    author: str | None = Field(default=None, min_length=1)
    price: float | None = Field(default=None, gt=0)
    in_stock: bool | None = None


class BookResponse(BaseModel):
    """Book returned from the API."""

    id: int
    title: str
    author: str
    price: float
    in_stock: bool

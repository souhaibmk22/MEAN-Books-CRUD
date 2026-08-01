import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Book = {
  _id?: string;
  title: string;
  author: string;
  price?: number;
  publishedDate?: string;
};

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  apiUrl = 'http://localhost:3000/api/books';
  books: Book[] = [];
  form: Book = { title: '', author: '', price: 0, publishedDate: '' };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.http.get<Book[]>(this.apiUrl).subscribe((data) => {
      this.books = data;
    });
  }

  addBook(): void {
    this.http.post<Book>(this.apiUrl, this.form).subscribe(() => {
      this.form = { title: '', author: '', price: 0, publishedDate: '' };
      this.loadBooks();
    });
  }

  deleteBook(id?: string): void {
    if (!id) {
      return;
    }
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      this.loadBooks();
    });
  }
}

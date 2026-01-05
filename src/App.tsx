import { useState } from "react";
import "./App.css";

function App() {
  const [isAvailable, setIsAvailable] = useState<boolean>(true);
  /* 1. 배열 타입
  책의 제목을 담고 있는 배열을 생성하세요.
  배열에는 최소 5개의 책 제목을 포함시키세요.*/
  const bookArr: string[] = [
    "구해줘",
    "종이 여자",
    "천사의 부름",
    "당신, 거기 있어줄래요?",
    "당신 없는 나는",
  ];
  const bookArr2: Array<string> = [
    "구해줘",
    "종이 여자",
    "천사의 부름",
    "당신, 거기 있어줄래요?",
    "당신 없는 나는",
  ];
  /* 2. 객체 타입
  책을 나타내는 객체 타입(Book)을 정의하세요.
  책 객체는 title, author, publicationYear, isAvailable 속성을 가져야 합니다.
  책 객체의 예시 데이터를 하나 만드세요.*/
  let bookObj: {
    title: string;
    author: string;
    publicationYear: number;
    isAvailable?: boolean;
  };
  bookObj = {
    title: "구해줘",
    author: "기욤 뮈소",
    publicationYear: 2005,
    isAvailable: isAvailable,
  };
  type BookType = {
    title: string;
    author: string;
    publicationYear: number;
    isAvailable: boolean;
  };
  const bookObj2: BookType = {
    title: "구해줘",
    author: "기욤 뮈소",
    publicationYear: 2005,
    isAvailable: isAvailable,
  };
  // Nested 객체 (중첩 객체)
  // type Payload = {
  //   timestamp: number;
  //   type: string;
  //   user: {
  //     id: string;
  //     isActive: boolean;
  //   };
  // };
  // const payload: Payload = {
  //   timestamp: 12313,
  //   type: "event",
  //   user: {
  //     id: "아이디",
  //     isActive: true,
  //   },
  // };
  /* 3. 함수 타입
  책의 가용성을 변경하는 함수 타입(UpdateAvailability)을 정의하세요.
  함수는 책 객체와 새로운 가용성 상태를 매개변수로 받아서 책의 가용성 상태를 업데이트해야 합니다.
  함수의 예시 구현을 작성하세요.*/
  console.log(bookObj2);
  function UpdateAvailability(book: BookType, newStatus: boolean): void {
    book.isAvailable = newStatus;
  }
  UpdateAvailability(bookObj2, false);
  console.log("변경 후", bookObj2);
  /* 4. 유니언 타입
  책의 상태를 나타내는 유니언 타입(BookStatus)을 정의하세요. 상태는 "available", "checked out", "reserved" 세 가지로 한정합니다.
  책 상태를 변경하는 함수를 작성하세요. 함수는 책 객체와 새로운 상태를 매개변수로 받아서 책의 가용성 상태를 업데이트해야 합니다.
  함수의 예시 구현을 작성하세요.*/
  type BookStatus = "available" | "checked out" | "reserved";
  type Book = {
    title: string;
    author: string;
    status: BookStatus;
  };
  const book: Book = {
    title: "구해줘",
    author: "기욤 뮈소",
    status: "available",
  };
  console.log(book);
  function updateBookStatus(book: Book, newStatus: BookStatus): void {
    book.status = newStatus;
  }
  updateBookStatus(book, "checked out");
  console.log("변경 후", book);
  /* 5. 인터페이스
  도서관 시스템을 위한 인터페이스(Library)를 정의하세요. 이 인터페이스는 다음 메서드를 포함해야 합니다:
  books: Book 객체의 배열
  addBook: 책을 추가하는 메서드
  removeBook: 책을 제거하는 메서드
  인터페이스를 구현하는 예시 코드를 작성하세요.*/
  interface Library {
    books: Book[];
    addBook: (book: Book) => void;
    removeBook: (title: string) => void;
  }
  const library: Library = {
    books: [],

    addBook(book: Book) {
      this.books.push(book);
    },

    removeBook(title: string) {
      this.books = this.books.filter((book) => book.title !== title);
    },
  };
  const newBook: Book = {
    title: "종이 여자",
    author: "기욤 뮈소",
    status: "available",
  };
  library.addBook(newBook);
  console.log(library.books);
  library.removeBook("종이 여자");
  console.log(library.books);
  /* 6. 튜플
  책의 제목과 저자를 담고 있는 튜플(BookInfo)을 정의하세요.
  튜플의 예시 데이터를 하나 만드세요.*/
  let Tuple: [string, string];
  Tuple = ["구해줘", "기욤 뮈소"];
  type BookInfo = [string, string];
  const BookInfo: BookInfo = ["구해줘", "기욤 뮈소"];
  console.log(BookInfo[0]);
  /* 7. 열거형
  책의 장르를 나타내는 열거형(Genre)을 정의하세요.
  Genre는 Fiction, NonFiction, Fantasy, Biography, ScienceFiction, Romance 여섯 가지 값을 가집니다.
  Book 타입을 확장하여 DetailedBook 타입을 정의하세요. 이 타입은 기존 Book 타입에 genre 속성을 추가로 가져야 합니다.
  DetailedBook 객체의 예시 데이터를 하나 만드세요. */
  enum Genre {
    Fiction,
    NonFiction,
    Fantasy,
    Biography,
    ScienceFiction,
    Romance,
  }
  type DetailedBook = Book & {
    genre: Genre;
  };

  const myDetailedBook: DetailedBook = {
    title: "구해줘",
    author: "기욤 뮈소",
    status: "available",
    genre: Genre.Fiction,
  };

  console.log(myDetailedBook);
  return (
    <>
      <div>
        {bookArr.map((el) => (
          <span key={el}>{el}, </span>
        ))}
      </div>
      <div>
        {bookArr2.map((el) => (
          <span key={el}>{el}, </span>
        ))}
      </div>
      <div>
        <p>제목: {bookObj.title}</p>
        <p>작가: {bookObj.author}</p>
        <p>출간일: {bookObj.publicationYear}</p>
        <p>가용성: {bookObj.isAvailable ? "true" : "false"}</p>
      </div>
      <div>
        <p>제목: {bookObj2.title}</p>
        <p>작가: {bookObj2.author}</p>
        <p>출간일: {bookObj2.publicationYear}</p>
        <p>가용성: {bookObj2.isAvailable ? "true" : "false"}</p>
      </div>
      <div>
        <button
          type="button"
          onClick={() => UpdateAvailability(bookObj2, !isAvailable)}
        >
          가용성 변경
        </button>
      </div>
    </>
  );
}

export default App;

const Library = {
  book: [],
  add(tittle, author) {
    this.book.push({
      id: this.book.length + 1,
      tittle: tittle,
      author: author,
      borrowed: false,
    });
  },
  // Borrowed
  borrowBook(id) {
    let bookId = this.book.find((b) => b.id === id);
    if (!bookId) {
      return "Your id is not found";
    }
    if (bookId.borrowed === true) {
      return "Your book is already Borrowed";
    } else {
      bookId.borrowed = true;
      return `Your succefully Borrowed ${id} : name : ${bookId.tittle} `;
    }
  },
  // return
  returnBookId(id) {
    let bookId = this.book.find((b) => b.id === id);
    if (!bookId) {
      return "Wrong id ";
    }
    if (bookId.borrowed === true) {
      bookId.borrowed = false;
      return "Succefully returnBook";
    }
    else{
      return "This book is not borrowed";


    }
  },
  availableBooks() {
    let available = this.book.filter((b)=>{
      return !b.borrowed
    });
    return available;
  },
};
Library.add("JsMaster","Naresh");
Library.add("HTML CSS","Naresh");
Library.add("NOdejs","Naresh");
console.log(Library.availableBooks());
console.log("-----");
Library.borrowBook(2);
console.log(Library.availableBooks());
console.log("-----");
Library.returnBookId(2);
console.log(Library.availableBooks());



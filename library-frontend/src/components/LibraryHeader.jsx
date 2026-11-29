function LibraryHeader() {
  const books = [
    {
      code: 'SOD001',
      name: 'Software development',
      price: 100,
    },
    {
      code: 'SE001',
      name: 'Software engineering',
      price: 200,
    },
    {
      code: 'SADOO1',
      name: 'System anaysis and design',
      price: 150,
    },
    {
      code: 'MTA123',
      name: 'Mathematics',
      price: 180,
    },
  ]
  const totalPrice = books.reduce((add, books) => add+books.price, 0)
  const libraryHeader = 'LIBRARY MANAGEMENT SYSTEM'

  return (
    <div>
      <h1>{libraryHeader}</h1>
      <h2>The list of available books</h2>
      <ul>
        {books.map((book) => (
          <li key={book.code}>
            {book.name} ({book.code}) — ${book.price}
          </li>
        ))}
      </ul>
    
    <div>
        <h3>The total price for 4 books is: ${totalPrice}</h3>
    </div>
    </div>
  )
}

export default LibraryHeader

use LibraryDB;
switched to db LibraryDB
db.createCollection("books");
{ ok: 1 }
db.createCollection("users");
{ ok: 1 }
db.createCollection("transactions");
{ ok: 1 }
db.books.insertMany([
    {
        book_id: 1,
        book_name: "Python Programming",
        author: "John",
        category: "Programming",
        quantity: 5
    },
    {
        book_id: 2,
        book_name: "Web Development",
        author: "David",
        category: "Technology",
        quantity: 3
    },
    {
        book_id: 3,
        book_name: "Database Systems",
        author: "Korth",
        category: "Database",
        quantity: 4
    }
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b35325e8802df69bfcf5898'),
    '1': ObjectId('6b35325e8802df69bfcf5899'),
    '2': ObjectId('6b35325e8802df69bfcf589a')
  }
}
db.users.insertMany([
    {
        user_id: 1,
        user_name: "Arun",
        email: "arun@gmail.com",
        phone: "9876543210"
    },
    {
        user_id: 2,
        user_name: "Priya",
        email: "priya@gmail.com",
        phone: "9876543211"
    }
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b3532d18802df69bfcf589b'),
    '1': ObjectId('6b3532d18802df69bfcf589c')
  }
}
print("Library Management System Created!");
Library Management System Created!
db.books.updateOne(
    {book_id: 1, quantity: {$gt: 0}},
    {$inc: {quantity: -1}}
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.transactions.insertOne({
        transaction_id: 1,
        book_id: 1,
        user_id: 1,
        issue_date: new Date(),
        return_date: null,
        status: "Issued"
    });
{
  acknowledged: true,
  insertedId: ObjectId('6b3533018802df69bfcf589d')
}
print("Book issued successfully!");
Book issued successfully!
print("Book is not available!");
Book is not available!
db.transactions.updateOne(
    {transaction_id: 1, status: "Issued"},
    {
        $set: {
            status: "Returned",
            return_date: new Date()
        }
    }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.books.updateOne(
        {book_id: 1},
        {$inc: {quantity: 1}}
    );
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
print("Book returned successfully!");
Book returned successfully!
print("Transaction not found or book already returned!");
Transaction not found or book already returned!
db.books.find();
{
  _id: ObjectId('6b3531ead274b1769154727e'),
  book_id: 1,
  book_name: 'Python Programming',
  author: 'John',
  category: 'Programming',
  quantity: 5
}
{
  _id: ObjectId('6b3531ead274b1769154727f'),
  book_id: 2,
  book_name: 'Web Development',
  author: 'David',
  category: 'Technology',
  quantity: 3
}
{
  _id: ObjectId('6b3531ead274b17691547280'),
  book_id: 3,
  book_name: 'Database Systems',
  author: 'Korth',
  category: 'Database',
  quantity: 4
}
{
  _id: ObjectId('6b35325e8802df69bfcf5898'),
  book_id: 1,
  book_name: 'Python Programming',
  author: 'John',
  category: 'Programming',
  quantity: 5
}
{
  _id: ObjectId('6b35325e8802df69bfcf5899'),
  book_id: 2,
  book_name: 'Web Development',
  author: 'David',
  category: 'Technology',
  quantity: 3
}
{
  _id: ObjectId('6b35325e8802df69bfcf589a'),
  book_id: 3,
  book_name: 'Database Systems',
  author: 'Korth',
  category: 'Database',
  quantity: 4
}
db.users.find();
{
  _id: ObjectId('6b353202d274b17691547281'),
  user_id: 1,
  user_name: 'Arun',
  email: 'arun@gmail.com',
  phone: '9876543210'
}
{
  _id: ObjectId('6b353202d274b17691547282'),
  user_id: 2,
  user_name: 'Priya',
  email: 'priya@gmail.com',
  phone: '9876543211'
}
{
  _id: ObjectId('6b3532d18802df69bfcf589b'),
  user_id: 1,
  user_name: 'Arun',
  email: 'arun@gmail.com',
  phone: '9876543210'
}
{
  _id: ObjectId('6b3532d18802df69bfcf589c'),
  user_id: 2,
  user_name: 'Priya',
  email: 'priya@gmail.com',
  phone: '9876543211'
}
db.transactions.find({
    status: "Issued"
});

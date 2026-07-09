import factory from '@adonisjs/lucid/factories'
import Book from '#models/book'

export const BookFactory = factory
  .define(Book, async ({ faker }) => {
    return {
      name:faker.book.title(),
      author:faker.book.author(),
      bookid:faker.number.int({max:2000,min:1000})
    }
  })
  .build()
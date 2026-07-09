import vine from '@vinejs/vine'

export const booksValidator = vine.create({
name:vine.string().maxLength(10),
author:vine.string().maxLength(20),
bookid:vine.number()

  })

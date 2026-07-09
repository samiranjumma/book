import Book from '#models/book'
import { booksValidator } from '#validators/book';
import type { HttpContext } from '@adonisjs/core/http'

export default class BooksController {
  /**
   * Display a list of resource
   */
  async index({ view }: HttpContext) {
    const data = await Book.all();
    return view.render('index', { data })
  }

  /**
   * Display form to create a new record
   */
  async create({ view }: HttpContext) {
    return view.render('create')
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response }: HttpContext) {
    const information = await request.validateUsing(booksValidator)
    await Book.create(information)
    return response.redirect().toRoute('book.index')
  }

  /**
   * Show individual record
   */
  // async show({ params }: HttpContext) {}

  /**
   * Edit individual record
   */
  async edit({ params, view }: HttpContext) {
    const updateData = await Book.findOrFail(params.id)
    return view.render('edit', { updateData })
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response }: HttpContext) {
    const data = await Book.findOrFail(params.id)
    const update = await request.validateUsing(booksValidator)
    data.merge(update)
    data.save()
    return response.redirect().toRoute('book.index')
  }

  /**
   * Delete record
   */
  async destroy({ params, response, session }: HttpContext) {
    const deleteData = await Book.findOrFail(params.id)
    await deleteData.delete()
    session.flash('success', 'Deleted Successfully')
    return response.redirect().toRoute('book.index') // or return response.redirect(/event)

  }
}
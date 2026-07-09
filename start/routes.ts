/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'
import BooksController from '#controllers/books_controller'

router.on('/').render('pages/home').as('home')


router.get('/book', [BooksController, 'index']).as('book.index')
router.get('/book/create', [BooksController, 'create']).as('book.create')
router.post('/book/create', [BooksController, 'store']).as('book.store')
router.get('/book/edit/:id', [BooksController, 'edit']).as('book.edit')
router.post('/book/update/:id', [BooksController, 'update']).as('book.update')
router.delete('/book/delete/:id', [BooksController, 'destroy']).as('book.destroy')

router
  .group(() => {
    router.get('signup', [controllers.NewAccount, 'create'])
    router.post('signup', [controllers.NewAccount, 'store'])

    router.get('login', [controllers.Session, 'create'])
    router.post('login', [controllers.Session, 'store'])
  })
  .use(middleware.guest())

router
  .group(() => {
    router.post('logout', [controllers.Session, 'destroy'])
  })
  .use(middleware.auth())

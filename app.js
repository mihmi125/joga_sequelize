const express = require('express');

const ArticleRepository = require('./repositories/ArticleRepository');
const ArticleService = require('./services/ArticleService');
const ArticleController = require('./controllers/ArticleController');
const ArticleRouter = require('./routes/ArticleRouter');
const ArticleAdminController = require('./controllers/admin/ArticleAdminController');
const ArticleAdminRouter = require('./routes/ArticleAdminRouter');

const AuthorRepository = require('./repositories/AuthorRepository');
const AuthorService = require('./services/AuthorService');
const AuthorController = require('./controllers/AuthorController');
const AuthorRouter = require('./routes/AuthorRouter');

const errorHandler = require('./middleware/errorHandler');

class Application {
  constructor(db) {
    this.db = db;
    this.app = express();

    this.configureMiddleware();
    this.configureRoutes();
  }

  configureMiddleware() {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  configureRoutes() {
    // Article kihid (jagatud Repository ja Service)
    const articleRepository = new ArticleRepository(
      this.db.Article,
      this.db.Author,
      this.db.Tag
    );
    const articleService = new ArticleService(articleRepository);
    const articleController = new ArticleController(articleService);
    const articleRouter = new ArticleRouter(articleController);

    // Article Admin kihid
    const articleAdminController = new ArticleAdminController(articleService);
    const articleAdminRouter = new ArticleAdminRouter(articleAdminController);

    // Author kihid
    const authorRepository = new AuthorRepository(
      this.db.Author,
      this.db.Article,
      this.db.Tag
    );
    const authorService = new AuthorService(authorRepository);
    const authorController = new AuthorController(authorService);
    const authorRouter = new AuthorRouter(authorController);

    // Marsruutide registreerimine
    this.app.use('/', articleRouter.getRouter());
    this.app.use('/', articleAdminRouter.getRouter());
    this.app.use('/', authorRouter.getRouter());

    // Keskne veahaldus
    this.app.use(errorHandler);
  }

  getApp() {
    return this.app;
  }
}

module.exports = Application;
const express = require('express');

const articleRepository = new ArticleRepository(this.db.Article, this.db.Author);
const ArticleService = require('./services/ArticleService');
const ArticleController = require('./controllers/ArticleController');
const ArticleRouter = require('./routes/ArticleRouter');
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
    const articleRepository = new ArticleRepository(this.db.Article);
    const articleService = new ArticleService(articleRepository);
    const articleController = new ArticleController(articleService);
    const articleRouter = new ArticleRouter(articleController);

    this.app.use('/', articleRouter.getRouter());

    // Keskse veahalduri registreerimine ruuterite järel
    this.app.use(errorHandler);
  }

  getApp() {
    return this.app;
  }
}

module.exports = Application;
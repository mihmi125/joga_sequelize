class AuthorController {
  constructor(authorService) {
    this.authorService = authorService;
  }

  getAllAuthors = async (req, res, next) => {
    try {
      const authors = await this.authorService.getAllAuthors();
      res.status(200).json({ authors });
    } catch (error) {
      next(error);
    }
  };

  getAuthorArticles = async (req, res, next) => {
    try {
      const { id } = req.params;
      const parsedId = parseInt(id, 10);

      if (isNaN(parsedId) || parsedId <= 0) {
        const error = new Error("Vigane autori identifikaator");
        error.status = 400;
        throw error;
      }

      const author = await this.authorService.getAuthorArticles(parsedId);
      res.status(200).json({ author });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = AuthorController;
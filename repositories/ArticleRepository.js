class ArticleRepository {
  constructor(ArticleModel, AuthorModel) {
    this.Article = ArticleModel;
    this.Author = AuthorModel;
  }

  findAll = async () => {
    return await this.Article.findAll();
  };

  findBySlug = async (slug) => {
    return await this.Article.findOne({
      where: { slug },
      include: [
        {
          model: this.Author,
          as: 'author',
          attributes: ['id', 'name']
        }
      ]
    });
  };
}

module.exports = ArticleRepository;
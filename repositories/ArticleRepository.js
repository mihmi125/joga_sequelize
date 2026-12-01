class ArticleRepository {
  constructor(ArticleModel, AuthorModel, TagModel) {
    this.Article = ArticleModel;
    this.Author = AuthorModel;
    this.Tag = TagModel;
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
        },
        {
          model: this.Tag,
          as: 'tags',
          attributes: ['id', 'name'],
          through: { attributes: [] }
        }
      ]
    });
  };

  findById = async (id) => {
    return await this.Article.findByPk(id);
  };

  create = async (articleData) => {
    return await this.Article.create(articleData);
  };

  update = async (id, articleData) => {
    const article = await this.Article.findByPk(id);
    if (!article) {
      return null;
    }
    return await article.update(articleData);
  };

  delete = async (id) => {
    const article = await this.Article.findByPk(id);
    if (!article) {
      return null;
    }
    await article.destroy();
    return true;
  };
}

module.exports = ArticleRepository;
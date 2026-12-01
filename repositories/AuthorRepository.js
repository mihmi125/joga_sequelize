class AuthorRepository {
  constructor(AuthorModel, ArticleModel, TagModel) {
    this.Author = AuthorModel;
    this.Article = ArticleModel;
    this.Tag = TagModel;
  }

  findAll = async () => {
    return await this.Author.findAll();
  };

  findByIdWithArticles = async (id) => {
    return await this.Author.findByPk(id, {
      include: [
        {
          model: this.Article,
          as: 'articles',
          attributes: ['id', 'name'],
          include: [
            {
              model: this.Tag,
              as: 'tags',
              attributes: ['id', 'name'],
              through: { attributes: [] }
            }
          ]
        }
      ]
    });
  };
}

module.exports = AuthorRepository;
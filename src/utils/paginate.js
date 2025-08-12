module.exports = async (Model, query, { page = 1, limit = 10, sort = {} }) => {
  page = parseInt(page);
  limit = parseInt(limit);

  const total = await Model.countDocuments(query);
  const data = await Model.find(query)
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(limit);

  return {
    total,
    page,
    pages: Math.ceil(total / limit),
    data
  };
};

const { ForumPost, ForumReply, User } = require('../models');
const { Op } = require('sequelize');

exports.getAllPosts = async (req, res) => {
  try {
    const { category, search } = req.query;
    let whereClause = {};

    if (category) whereClause.category = category;
    if (search) whereClause.title = { [Op.like]: `%${search}%` };

    const posts = await ForumPost.findAll({
      where: whereClause,
      include: [
        { model: User, as: 'author', attributes: ['name'] },
        { model: ForumReply, as: 'replies', attributes: ['id'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    const data = posts.map(p => {
      const pJson = p.toJSON();
      return {
        ...pJson,
        author: pJson.author ? pJson.author.name : 'Unknown',
        replies: pJson.replies ? pJson.replies.length : 0
      };
    });

    res.json({ success: true, data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getSinglePost = async (req, res) => {
  try {
    const post = await ForumPost.findByPk(req.params.id, {
      include: [
        { model: User, as: 'author', attributes: ['name'] },
        { 
          model: ForumReply, 
          as: 'replies',
          include: [{ model: User, as: 'author', attributes: ['name'] }]
        }
      ]
    });

    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });

    const postJson = post.toJSON();
    postJson.author = postJson.author ? postJson.author.name : 'Unknown';
    postJson.replies = postJson.replies.map(r => ({
      ...r,
      author: r.author ? r.author.name : 'Unknown'
    }));

    res.json({ success: true, data: postJson });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { title, content, category } = req.body;
    const post = await ForumPost.create({
      title,
      content,
      category,
      authorId: req.user.id
    });
    
    // Add author name to match API
    const user = await User.findByPk(req.user.id);
    
    const postData = {
      ...post.toJSON(),
      author: user.name,
      replies: 0
    };

    res.status(201).json({ success: true, data: postData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.createReply = async (req, res) => {
  try {
    const postId = req.params.id;
    const post = await ForumPost.findByPk(postId);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });

    const reply = await ForumReply.create({
      content: req.body.content,
      postId,
      authorId: req.user.id
    });

    const user = await User.findByPk(req.user.id);

    res.status(201).json({ 
      success: true, 
      data: {
        ...reply.toJSON(),
        author: user.name
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await ForumPost.findByPk(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });

    if (post.authorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await post.destroy();
    res.json({ success: true, message: 'Post deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

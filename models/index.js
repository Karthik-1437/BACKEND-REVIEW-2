const User = require('./User');
const Resource = require('./Resource');
const Session = require('./Session');
const SupportGroup = require('./SupportGroup');
const GroupMember = require('./GroupMember');
const ForumPost = require('./ForumPost');
const ForumReply = require('./ForumReply');

// User <-> Session relationship
User.hasMany(Session, { foreignKey: 'userId', as: 'sessions' });
Session.belongsTo(User, { foreignKey: 'userId', as: 'student' });

// User <-> SupportGroup (Many-to-Many via GroupMember)
User.belongsToMany(SupportGroup, { through: GroupMember, foreignKey: 'userId', as: 'groups' });
SupportGroup.belongsToMany(User, { through: GroupMember, foreignKey: 'supportGroupId', as: 'members' });

// User <-> ForumPost
User.hasMany(ForumPost, { foreignKey: 'authorId', as: 'posts' });
ForumPost.belongsTo(User, { foreignKey: 'authorId', as: 'author' });

// ForumPost <-> ForumReply
ForumPost.hasMany(ForumReply, { foreignKey: 'postId', as: 'replies' });
ForumReply.belongsTo(ForumPost, { foreignKey: 'postId' });

// User <-> ForumReply
User.hasMany(ForumReply, { foreignKey: 'authorId', as: 'userReplies' });
ForumReply.belongsTo(User, { foreignKey: 'authorId', as: 'author' });

module.exports = {
  User,
  Resource,
  Session,
  SupportGroup,
  GroupMember,
  ForumPost,
  ForumReply
};

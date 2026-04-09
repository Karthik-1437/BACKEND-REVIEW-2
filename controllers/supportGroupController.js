const { SupportGroup, User, GroupMember } = require('../models');

exports.getAllGroups = async (req, res) => {
  try {
    const { category } = req.query;
    let whereClause = {};
    if (category) {
      whereClause.category = category;
    }

    const groups = await SupportGroup.findAll({
      where: whereClause,
      include: [{
        model: User,
        as: 'members',
        attributes: ['id'] // just to count members etc
      }]
    });

    const data = groups.map(g => {
      const gJson = g.toJSON();
      return {
        ...gJson,
        members: gJson.members ? gJson.members.length : 0 // member count
      };
    });

    res.json({ success: true, data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.joinGroup = async (req, res) => {
  try {
    const groupId = req.params.id;
    const group = await SupportGroup.findByPk(groupId);
    if (!group) return res.status(404).json({ success: false, message: 'Group not found' });

    // Find or create in GroupMember
    const [member, created] = await GroupMember.findOrCreate({
      where: {
        userId: req.user.id,
        supportGroupId: groupId
      }
    });

    if (!created) {
      return res.status(400).json({ success: false, message: 'Already joined this group' });
    }

    res.json({ 
      success: true, 
      message: 'Joined group successfully',
      data: {
        groupId,
        userId: req.user.id,
        joinedAt: member.createdAt
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.leaveGroup = async (req, res) => {
  try {
    const groupId = req.params.id;
    const member = await GroupMember.findOne({
      where: {
        userId: req.user.id,
        supportGroupId: groupId
      }
    });

    if (!member) {
      return res.status(400).json({ success: false, message: 'Not a member of this group' });
    }

    await member.destroy();
    res.json({ success: true, message: 'Left group successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getMyGroups = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: [{
        model: SupportGroup,
        as: 'groups'
      }]
    });

    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    res.json({ success: true, data: user.groups });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

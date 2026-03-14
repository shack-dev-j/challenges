import User from '../models/User.js';

export const getUsers = async (req, res) => {
  try {
    const { skill, q } = req.query;
    const filters = {};

    if (skill) {
      filters.$or = [{ skillsOffered: new RegExp(skill, 'i') }, { skillsWanted: new RegExp(skill, 'i') }];
    }

    if (q) {
      filters.$and = [
        {
          $or: [
            { name: new RegExp(q, 'i') },
            { bio: new RegExp(q, 'i') },
            { location: new RegExp(q, 'i') },
            { skillsOffered: new RegExp(q, 'i') },
            { skillsWanted: new RegExp(q, 'i') }
          ]
        }
      ];
    }

    const users = await User.find(filters).select('-password');
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch user', error: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    if (req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Forbidden: You can only edit your own profile' });
    }

    const allowedFields = ['name', 'bio', 'location', 'skillsOffered', 'skillsWanted', 'availability', 'profileImage'];
    const updates = Object.fromEntries(
      Object.entries(req.body).filter(([key]) => allowedFields.includes(key))
    );

    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update user', error: error.message });
  }
};

export const getSkills = async (_req, res) => {
  try {
    const users = await User.find().select('skillsOffered skillsWanted');
    const skills = new Set();

    users.forEach((user) => {
      user.skillsOffered.forEach((skill) => skills.add(skill));
      user.skillsWanted.forEach((skill) => skills.add(skill));
    });

    return res.json(Array.from(skills).sort());
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch skills', error: error.message });
  }
};

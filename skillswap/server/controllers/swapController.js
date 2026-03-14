import SwapRequest from '../models/SwapRequest.js';

export const createSwapRequest = async (req, res) => {
  try {
    const { receiverId, skillOffered, skillRequested, message } = req.body;

    if (!receiverId || !skillOffered || !skillRequested) {
      return res.status(400).json({ message: 'receiverId, skillOffered and skillRequested are required' });
    }

    const swap = await SwapRequest.create({
      senderId: req.user.id,
      receiverId,
      skillOffered,
      skillRequested,
      message
    });

    return res.status(201).json(swap);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create swap request', error: error.message });
  }
};

export const getSwaps = async (req, res) => {
  try {
    const swaps = await SwapRequest.find({
      $or: [{ senderId: req.user.id }, { receiverId: req.user.id }]
    })
      .populate('senderId', 'name email')
      .populate('receiverId', 'name email')
      .sort({ createdAt: -1 });

    return res.json(swaps);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch swap requests', error: error.message });
  }
};

export const updateSwap = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['accepted', 'rejected', 'completed'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: `status must be one of: ${validStatuses.join(', ')}` });
    }

    const swap = await SwapRequest.findById(req.params.id);
    if (!swap) {
      return res.status(404).json({ message: 'Swap request not found' });
    }

    const isParticipant = [swap.senderId.toString(), swap.receiverId.toString()].includes(req.user.id);
    if (!isParticipant) {
      return res.status(403).json({ message: 'Forbidden: not a swap participant' });
    }

    swap.status = status;
    await swap.save();

    return res.json(swap);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update swap request', error: error.message });
  }
};

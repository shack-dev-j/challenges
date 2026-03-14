import Feedback from '../models/Feedback.js';
import SwapRequest from '../models/SwapRequest.js';

export const createFeedback = async (req, res) => {
  try {
    const { toUserId, swapId, rating, comment } = req.body;

    if (!toUserId || !swapId || !rating) {
      return res.status(400).json({ message: 'toUserId, swapId and rating are required' });
    }

    const swap = await SwapRequest.findById(swapId);
    if (!swap || swap.status !== 'completed') {
      return res.status(400).json({ message: 'Feedback can only be left for completed swaps' });
    }

    const isParticipant = [swap.senderId.toString(), swap.receiverId.toString()].includes(req.user.id);
    if (!isParticipant) {
      return res.status(403).json({ message: 'Forbidden: not a swap participant' });
    }

    const feedback = await Feedback.create({
      fromUserId: req.user.id,
      toUserId,
      swapId,
      rating,
      comment
    });

    return res.status(201).json(feedback);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create feedback', error: error.message });
  }
};

export const getFeedbackForUser = async (req, res) => {
  try {
    const feedback = await Feedback.find({ toUserId: req.params.userId })
      .populate('fromUserId', 'name')
      .sort({ createdAt: -1 });

    return res.json(feedback);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch feedback', error: error.message });
  }
};

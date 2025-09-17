// controllers/billController.js
import Bill from '../models/bill.js';

const addBill = async (req, res) => {
  const { title, amount, dueDate } = req.body;
  try {
    const bill = await Bill.create({
      title,
      amount,
      dueDate: new Date(dueDate),
      user: req.user.id,
    });
    res.status(201).json(bill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getBills = async (req, res) => {
  const { month } = req.query;
  let start, end;
  if (month) {
    const [year, mon] = month.split('-').map(Number);
    start = new Date(year, mon - 1, 1);
    end = new Date(year, mon, 1);
  } else {
    const now = new Date();
    start = new Date(now.getFullYear(), now.getMonth(), 1);
    end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  }
  try {
    const bills = await Bill.find({
      user: req.user.id,
      dueDate: { $gte: start, $lt: end },
    });
    res.json(bills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBill = async (req, res) => {
  const { id } = req.params;
  try {
    const bill = await Bill.findById(id);
    if (!bill) return res.status(404).json({ message: 'Bill not found' });
    if (bill.user.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });
    const updatedBill = await Bill.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    res.json(updatedBill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteBill = async (req, res) => {
  const { id } = req.params;
  try {
    const bill = await Bill.findById(id);
    if (!bill) return res.status(404).json({ message: 'Bill not found' });
    if (bill.user.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });
    await Bill.findByIdAndDelete(id);
    res.json({ message: 'Bill deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getHistory = async (req, res) => {
  try {
    const bills = await Bill.find({ user: req.user.id }).sort({ dueDate: -1 });
    res.json(bills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { addBill, deleteBill, getBills, getHistory, updateBill };

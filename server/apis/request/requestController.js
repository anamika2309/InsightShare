const requestModel = require("./requestModel");

// Add a new book request
const add = async (req, res) => {
  const errMsgs = [];

  if (!req.body.book) errMsgs.push("book (ID string) is required!");
  if (!req.body.userId) errMsgs.push("userId is required!");

  if (errMsgs.length > 0) {
    return res.status(422).json({ success: false, message: errMsgs });
  }

  try {
    const requestCount = await requestModel.countDocuments();

    const requestObj = new requestModel({
      autoId: (requestCount + 1).toString(),
      addedById: req.decoded?._id || req.body.addedById,
      book: req.body.book,
      userId: req.body.userId,
    });

    const saved = await requestObj.save();
    return res.status(200).json({ success: true, message: "Request added", data: saved });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Internal server error", errMsgs: err.message });
  }
};

// Get all book requests
const getall = (req, res) => {
  requestModel.find(req.body)
    .populate("addedById")
    .populate("userId")
    .then(data => res.status(200).json({ success: true, message: "Data loaded", data }))
    .catch(err => res.status(500).json({ success: false, message: "Internal server error", errMsgs: err.message }));
};

// Get single request
const getsingle = async (req, res) => {
  if (!req.body._id) {
    return res.status(422).json({ success: false, message: ["_id is required!"] });
  }

  try {
    const data = await requestModel.findById(req.body._id)
      .populate("addedById")
      .populate("userId");

    if (!data) {
      return res.status(404).json({ success: false, message: "Request not found!" });
    }

    return res.status(200).json({ success: true, message: "Single request loaded", data });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Internal server error", errMsgs: err.message });
  }
};

// Paginated request list
const getpagination = async (req, res) => {
  const { pageno, limit, filter = {} } = req.body;
  const errMsgs = [];

  if (!pageno) errMsgs.push("pageno is required!");
  if (!limit) errMsgs.push("limit is required!");

  if (errMsgs.length > 0) {
    return res.status(422).json({ success: false, message: errMsgs });
  }

  try {
    const skip = (parseInt(pageno) - 1) * parseInt(limit);

    const [data, total] = await Promise.all([
      requestModel.find(filter)
        .populate("addedById")
        .populate("userId")
        .limit(limit)
        .skip(skip)
        .sort({ created_at: -1 }),
      requestModel.countDocuments(filter)
    ]);

    return res.status(200).json({ success: true, message: "Paginated data loaded", data, total });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Internal server error", errmsg: err.message });
  }
};

// Update request
const update = async (req, res) => {
  const { _id, userId, book, status } = req.body;

  if (!_id) {
    return res.status(422).json({ success: false, message: ["_id is required!"] });
  }

  try {
    const request = await requestModel.findById(_id);
    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found!" });
    }

    if (userId) request.userId = userId;
    if (book) request.book = book;
    if (status) request.status = status;

    const updated = await request.save();
    return res.status(200).json({ success: true, message: "Request updated", data: updated });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Internal server error", errmsg: err.message });
  }
};

// Update status only
const statusupdate = async (req, res) => {
  const { _id, status } = req.body;

  if (!_id) return res.status(422).json({ success: false, message: ["_id is required!"] });
  if (typeof status === "undefined") return res.status(422).json({ success: false, message: ["status is required!"] });

  try {
    const request = await requestModel.findById(_id);
    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found!" });
    }

    request.status = status;
    const updated = await request.save();
    return res.status(200).json({ success: true, message: "Status updated successfully", data: updated });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Internal server error", errmsg: err.message });
  }
};

module.exports = {
  add,
  getall,
  getsingle,
  getpagination,
  update,
  statusupdate,
};

const playlistModel = require("./playlistModel");

const add = async (req, res) => {
  const errMsgs = [];

  if (!req.body.playlistTitle) errMsgs.push("playlistTitle is required!");
  if (!Array.isArray(req.body.videoLinks) || req.body.videoLinks.length === 0)
    errMsgs.push("videoLinks array is required!");
  if (!req.body.subject_id) errMsgs.push("subject_id is required!");
  if (typeof req.body.isPublic === "undefined") errMsgs.push("isPublic is required!");

  if (errMsgs.length > 0) {
    return res.status(422).json({ success: false, message: errMsgs });
  }

  try {
    const playlistCount = await playlistModel.countDocuments();
    const isPublicVal = req.body.isPublic === "true" || req.body.isPublic === true;

    const playlistObj = new playlistModel({
      autoId: playlistCount + 1,
      playlistTitle: req.body.playlistTitle,
      videoLinks: req.body.videoLinks,
      addedById: req.decoded?._id,
      subject_id: req.body.subject_id,
      isPublic: isPublicVal,
    });

    const playdata = await playlistObj.save();
    return res.status(200).json({ success: true, message: "Playlist added", data: playdata });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Internal server error", errMsgs: err });
  }
};

const getall = (req, res) => {
  playlistModel.find(req.body)
    .populate("subject_id")
    .populate("addedById")
    .then((playdata) => {
      res.status(200).json({ success: true, message: "Data loaded", data: playdata });
    })
    .catch((err) => {
      res.status(500).json({ success: false, message: "Internal server error", errMsgs: err });
    });
};

const getsingle = (req, res) => {
  const errMsgs = [];
  if (!req.body._id) errMsgs.push("_id is required!");

  if (errMsgs.length > 0) {
    return res.status(422).json({ success: false, message: errMsgs });
  }

  playlistModel.findOne({ _id: req.body._id })
    .populate("subject_id")
    .populate("addedById")
    .then((playdata) => {
      if (!playdata) {
        return res.status(404).json({ success: false, message: "Data not found!" });
      }
      res.status(200).json({ success: true, message: "Single data loaded", data: playdata });
    })
    .catch((err) => {
      res.status(500).json({ success: false, message: "Internal server error", errMsgs: err });
    });
};

const getpagination = async (req, res) => {
  const errMsgs = [];
  if (!req.body.pageno) errMsgs.push("pageno is required!");
  if (!req.body.limit) errMsgs.push("limit is required!");

  if (errMsgs.length > 0) {
    return res.status(422).json({ success: false, message: errMsgs });
  }

  try {
    const pageno = parseInt(req.body.pageno);
    const limit = parseInt(req.body.limit);
    const skip = (pageno - 1) * limit;

    const [data, total] = await Promise.all([
      playlistModel.find().populate("addedById").populate("subject_id").limit(limit).skip(skip),
      playlistModel.countDocuments(),
    ]);

    return res.status(200).json({ success: true, message: "Data loaded", data, total });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Internal server error", errmsg: err });
  }
};

const deleteone = (req, res) => {
  const errMsgs = [];
  if (!req.body._id) errMsgs.push("_id is required!");

  if (errMsgs.length > 0) {
    return res.status(422).json({ success: false, message: errMsgs });
  }

  playlistModel.deleteOne({ _id: req.body._id })
    .then((playdata) => {
      res.status(200).json({ success: true, message: "Data deleted!", data: playdata });
    })
    .catch((err) => {
      res.status(500).json({ success: false, message: "Internal server error", errmsgs: err });
    });
};

const update = async (req, res) => {
  const errMsgs = [];
  if (!req.body._id) errMsgs.push("_id is required!");

  if (!req.body.playlistTitle) errMsgs.push("playlistTitle is required!");
  if (!Array.isArray(req.body.videoLinks) || req.body.videoLinks.length === 0) errMsgs.push("videoLinks array is required!");
  if (!req.body.subject_id) errMsgs.push("subject_id is required!");
  if (typeof req.body.isPublic === "undefined") errMsgs.push("isPublic is required!");

  if (errMsgs.length > 0) {
    return res.status(422).json({ success: false, message: errMsgs });
  }

  try {
    const playdata = await playlistModel.findOne({ _id: req.body._id });
    if (!playdata) {
      return res.status(404).json({ success: false, message: "Data not found!" });
    }

    playdata.playlistTitle = req.body.playlistTitle;
    playdata.videoLinks = req.body.videoLinks;
    playdata.subject_id = req.body.subject_id;
    playdata.isPublic = req.body.isPublic === "true" || req.body.isPublic === true;

    const updatedData = await playdata.save();
    return res.status(200).json({ success: true, message: "Data updated successfully", data: updatedData });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Internal server error", errmsg: err.message });
  }
};

const statusUpdate = (req, res) => {
  const errMsgs = [];
  if (!req.body._id) errMsgs.push("_id is required!");
  if (typeof req.body.status === "undefined") errMsgs.push("status is required!");

  if (errMsgs.length > 0) {
    return res.status(422).json({ success: false, message: errMsgs });
  }

  playlistModel.findOne({ _id: req.body._id })
    .then((playdata) => {
      if (!playdata) {
        return res.status(404).json({ success: false, message: "Data not found" });
      }

      playdata.status = req.body.status === "true" || req.body.status === true;
      return playdata.save().then((updateddata) => {
        res.status(200).json({ success: true, message: "Status updated successfully!", data: updateddata });
      });
    })
    .catch((err) => {
      res.status(500).json({ success: false, message: "Internal server error", errmsg: err });
    });
};

module.exports = { add, getall, getsingle, getpagination, deleteone, update, statusUpdate };

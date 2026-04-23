const materialModel = require("./materialModel");
const { uploadImg } = require("../../utilitizes/helper");

const add = async (req, res) => {
  let errMsgs = [];

  if (!req.body.title) errMsgs.push("title is required!");
  if (!req.body.description) errMsgs.push("description is required!");
  if (!req.body.materialType) errMsgs.push("materialType is required!");
  if (!req.files || req.files.length === 0) errMsgs.push("attachment is required!");
  if (!req.body.addById) errMsgs.push("addById is required!");
  if (!req.body.subject_id) errMsgs.push("subject_id is required!");

  if (errMsgs.length > 0) {
    return res.json({
      status: 422,
      success: false,
      message: errMsgs,
    });
  }

  try {
    const existingMaterial = await materialModel.findOne({ title: req.body.title });
    if (existingMaterial) {
      return res.status(400).json({
        success: false,
        message: "Material with this title already exists",
      });
    }

    const materialCount = await materialModel.countDocuments();
    const materialObj = new materialModel({
      autoId: materialCount + 1,
      title: req.body.title,
      description: req.body.description,
      subject_id: req.body.subject_id,
      materialType: req.body.materialType,
      addById: req.decoded?._id
    });

    for (const file of req.files) {
      const url = await uploadImg(file.buffer);
      materialObj.attachment.push(url);
    }

    const savedMaterial = await materialObj.save();

    return res.status(200).json({
      success: true,
      message: "Material is added",
      data: savedMaterial,
    });
  } catch (err) {
    console.error("Material creation error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      errMsgs: err.message || err,
    });
  }
};

const getall = (req, res) => {
  materialModel
    .find(req.body)
    .populate("addById")
    .populate({
      path: "subject_id",
      populate: {
        path: "courseId",
        model: "Course",
        strictPopulate: false,
      },
    })
    .then((materialdata) => {
      res.send({
        status: 200,
        success: true,
        message: "Data loaded",
        data: materialdata,
      });
    })
    .catch((err) => {
      res.send({
        status: 500,
        success: false,
        message: "Internal server error",
        errMsgs: err,
      });
    });
};

const getsingle = (req, res) => {
  let errMsgs = [];
  if (!req.body._id) errMsgs.push("_id is required!");

  if (errMsgs.length > 0) {
    return res.json({
      status: 422,
      success: false,
      message: errMsgs,
    });
  }

  materialModel
    .findOne({ _id: req.body._id })
    .populate("addById")
    .populate({
      path: "subject_id",
      populate: {
        path: "courseId",
        model: "Course",
        strictPopulate: false,
      },
    })
    .then((materialdata) => {
      if (!materialdata) {
        return res.send({
          status: 404,
          success: false,
          message: "Data not found!",
        });
      }
      res.send({
        status: 200,
        success: true,
        message: "Single data loaded",
        data: materialdata,
      });
    })
    .catch((err) => {
      res.send({
        status: 500,
        success: false,
        message: "Internal server error",
        errMsgs: err,
      });
    });
};

const getpagination = async (req, res) => {
  const errMsgs = [];

  if (!req.body.pageno) errMsgs.push("pageno is required!");
  if (!req.body.limit) errMsgs.push("limit is required!");

  if (errMsgs.length > 0) {
    return res.status(422).json({
      success: false,
      message: errMsgs,
    });
  }

  try {
    const pageno = parseInt(req.body.pageno);
    const limit = parseInt(req.body.limit);
    const skip = (pageno - 1) * limit;

    const [data, total] = await Promise.all([
      materialModel
        .find()
        .populate("addById")
        .populate({
          path: "subject_id",
          populate: {
            path: "courseId",
            model: "Course",
            strictPopulate: false,
          },
        })
        .limit(limit)
        .skip(skip),
      materialModel.countDocuments(),
    ]);

    return res.status(200).json({
      success: true,
      message: "Data loaded",
      data,
      total,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      errmsg: err,
    });
  }
};

const deleteone = (req, res) => {
  const errMsgs = [];
  if (!req.body._id) errMsgs.push("_id is required!");

  if (errMsgs.length > 0) {
    return res.json({
      status: 422,
      success: false,
      message: errMsgs,
    });
  }

  materialModel
    .deleteOne({ _id: req.body._id })
    .then((materialdata) => {
      res.json({
        status: 200,
        success: true,
        message: "Data deleted!",
        data: materialdata,
      });
    })
    .catch((err) => {
      res.send({
        status: 500,
        success: false,
        message: "Internal server error",
        errmsgs: err,
      });
    });
};

const update = (req, res) => {
  const errMsgs = [];
  if (!req.body._id) errMsgs.push("_id is required!");

  if (errMsgs.length > 0) {
    return res.send({
      status: 422,
      success: false,
      message: errMsgs,
    });
  }

  materialModel
    .findOne({ _id: req.body._id })
    .then(async (materialData) => {
      if (!materialData) {
        return res.send({
          status: 404,
          success: false,
          message: "Data not found!",
        });
      }

      if (!req.body.title) errMsgs.push("title is required!");
      if (!req.body.subject_id) errMsgs.push("subject_id is required!");
      if (!req.body.description) errMsgs.push("description is required!");
      if (!req.body.materialType) errMsgs.push("materialType is required!");
      if (!req.files || req.files.length === 0) errMsgs.push("attachment is required!");

      if (errMsgs.length > 0) {
        return res.send({
          status: 422,
          success: false,
          message: errMsgs,
        });
      }

      materialData.title = req.body.title;
      materialData.subject_id = req.body.subject_id;
      materialData.description = req.body.description;
      materialData.materialType = req.body.materialType;
      materialData.addById = req.decoded?._id || req.body.addById;

      materialData.attachment = [];
      for (const file of req.files) {
        const url = await uploadImg(file.buffer);
        materialData.attachment.push(url);
      }

      materialData
        .save()
        .then((updatedData) => {
          res.send({
            status: 200,
            success: true,
            message: "Data updated successfully",
            data: updatedData,
          });
        })
        .catch((err) => {
          res.send({
            status: 500,
            success: false,
            message: "Error while saving data",
            errmsg: err.message,
          });
        });
    })
    .catch((err) => {
      res.send({
        status: 500,
        success: false,
        message: "Internal server error",
        errmsg: err.message,
      });
    });
};

const statusUpdate = (req, res) => {
  const errMsgs = [];
  if (!req.body._id) errMsgs.push("_id is required!");
  if (req.body.status == null) errMsgs.push("Status is required!");

  if (errMsgs.length > 0) {
    return res.json({
      status: 422,
      success: false,
      message: errMsgs,
    });
  }

  materialModel
    .findOne({ _id: req.body._id })
    .then((matdata) => {
      if (!matdata) {
        return res.send({
          status: 404,
          success: false,
          message: "Data not found",
        });
      }

      matdata.status = req.body.status === "true" || req.body.status === true;

      matdata
        .save()
        .then((updatedData) => {
          res.send({
            status: 200,
            success: true,
            message: "Status updated successfully!",
            data: updatedData,
          });
        })
        .catch((err) => {
          res.send({
            status: 500,
            success: false,
            message: "Internal server error",
            errmsg: err,
          });
        });
    })
    .catch((err) => {
      res.send({
        status: 500,
        success: false,
        message: "Internal server error",
        errmsg: err,
      });
    });
};

module.exports = {
  add,
  getall,
  getsingle,
  getpagination,
  deleteone,
  update,
  statusUpdate,
};

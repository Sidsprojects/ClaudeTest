const { error } = require("console");
const userModel = require("../model/user");
const { read } = require("fs");

// create and save a new user
exports.create = async (req, res) => {
  if (
    !req.body.email &&
    !req.body.firstName &&
    !req.body.lastName &&
    !req.body.phone &&
    !req.body.planType &&
    !req.body.expiryDate
  ) {
    res.status(400).send({ message: "The content cannot be empty" });
  }

  const user = new userModel({
    email: req.body.email,
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    phone: req.body.phone,
    planType: req.body.planType,
    expiryDate: req.body.expiryDate,
  });

  await user
    .save()
    .then((data) => {
      res.send({
        message: "user created successfully",
        user: data,
      });
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occured while creating the user",
      });
    });
};

// Retreive all the users from the database
exports.findAll = async (req, res) => {
  try {
    const user = await userModel.find();
    res.status(200).json(user);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

// Find a single user with an ID
exports.findOne = async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id);
    res.status(200).json(user);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

// find the user by an id and update the user body
exports.update = async (req, res) => {
  if (!req.body) {
    res.status(400).send({
      messsage: "Data to update must not be empty",
    });
  }

  const id = req.params.id;
  await userModel
    .findByIdAndUpdate(id, req.body, { useFindAndModify: false })
    .then((data) => {
      if (!data) {
        res.status(404).send({
          message: "The data was not found",
        });
      } else {
        res.status(200).send({
          message: "The data was updated successfully",
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        messsage: err.message,
      });
    });
};

// delete the user by a given id
exports.Delete = async (req, res) => {
// console.log("hi this is delete")
  const id = req.params.id;
  // console.log(id)
  if (!id) {
    res.status(400).send({
      message: "please pass the ID",
    });
  }
  await userModel
    .findByIdAndDelete(id)
    .then((data) => {
      if (!data) {
        res.status(404).send({
          message: "The data was not found",
        });
      } else {
        res.status(200).send({
          message: "The user was removed successfully",
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message,
      });
    });
};

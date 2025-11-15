const fs = require('fs');
const User = require('../models/userModel');
const catchAsynce = require('../utils/catchAsync');

const users = JSON.parse(
  fs.readFileSync(`${__dirname}/../dev-data/data/users.json`),
);

exports.getAllUsers = catchAsynce(async (req, res) => {
  const user = await User.find();
  res.status(200).json({
    status: 'sucess',
    results: user.length,
    data: {
      user,
    },
  });
});

exports.createUser = (req, res) => {
  const newId = users[users.length - 1].id + 1;
  // eslint-disable-next-line prefer-object-spread
  const newUser = Object.assign({ id: newId }, req.body);

  // eslint-disable-next-line no-undef
  tours.push(newUser);
  fs.writeFile(
    `${__dirname}/dev-data/data/users.json`,
    JSON.stringify(users),
    (err) => {},
  );
  res.status(201).json({
    status: 'sucess',
    data: {
      User: newUser,
    },
  });
};

exports.getUserById = (req, res) => {
  const user = users.find((el) => el.id === req.params.id);
  console.log(user);
  if (!user) {
    return res.status(404).json({
      status: 'fail',
      message: 'Invalid ID',
    });
  }

  res.status(200).json({
    status: 'sucess',
    data: {
      user,
    },
  });
};

exports.updateUser = (req, res) => {
  const id = Number(req.params.id);
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) {
    return res.status(404).json({
      status: 'fail',
    });
  }
  // eslint-disable-next-line node/no-unsupported-features/es-syntax
  const updatedUser = { ...users[userIndex], ...req.body };
  users[userIndex] = updatedUser;
  fs.writeFile(
    `${__dirname}/dev-data/data/users.json`,
    JSON.stringify(users),
    (err) => {},
  );

  res.status(200).json({
    status: 'sucess',
    updatedUser,
  });
};

exports.deleteUser = (req, res) => {
  const id = Number(req.params.id);
  const userIndex = users.findIndex((user) => user.id === id);
  if (userIndex === -1) {
    return res.status(404).json({
      status: 'fail',
      message: 'Invalid ID',
    });
  }
  // eslint-disable-next-line no-undef
  tours.splice(userIndex, 1);
  fs.writeFile(
    `${__dirname}/dev-data/data/users.json`,
    JSON.stringify(users),
    (err) => {},
  );
  res.status(204).json({
    status: 'sucess',
    message: 'Deleted',
    results: users.length,
  });
};

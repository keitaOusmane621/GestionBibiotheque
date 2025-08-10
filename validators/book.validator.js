const { body, validationResult } = require('express-validator');

exports.validateBook = [
  body('title').notEmpty().withMessage('Le titre est requis'),
  // author et description optionnels
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];
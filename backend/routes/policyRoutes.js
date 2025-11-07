
import express from 'express';
import { body, validationResult } from 'express-validator';
import authMiddleware from '../middlewares/authMiddleware.js';
import { calculateIllustration, getPolicyDetails } from '../controllers/policyController.js';
const router = express.Router();


router.get('/details', getPolicyDetails);


router.post('/calculate',authMiddleware,
  body('dob')
    .isISO8601()
    .custom((value) => {
      const dob = new Date(value);
      const now = new Date();
      let age = now.getFullYear() - dob.getFullYear();
      const m = now.getMonth() - dob.getMonth();
      if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age--;
      if (age < 23 || age > 56) {
        throw new Error('Age must be between 23 and 56 years');
      }
      return true;
    }),
  body('gender').isIn(['M','F']),
  body('sumAssured').isNumeric(),
  body('modalPremium').isNumeric(),
  body('premiumFrequency').isIn(['Yearly','Half-Yearly','Monthly']),
  body('pt').isInt({ min: 10, max: 20 }),
  body('ppt').isInt({ min: 5, max: 10 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    calculateIllustration(req, res);
  }
);

export default router;

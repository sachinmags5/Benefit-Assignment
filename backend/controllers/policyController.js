
import { computeIllustration } from '../services/calcService.js';

export const getPolicyDetails = (req, res) => {
  res.json({
    dob: '1999-12-12',
    gender: 'M',
    sumAssured: 1200000,
    modalPremium: 80000,
    premiumFrequency: 'Yearly',
    pt: 18,
    ppt: 10
  });
};

export const calculateIllustration = (req, res) => {
  try {
    const data = req.body;

    const errors = [];

    if (!(data.ppt >=5 && data.ppt <=10)) errors.push('PPT must be between 5 and 10');
    if (!(data.pt >=10 && data.pt <=20)) errors.push('PT must be between 10 and 20');
    if (!(data.modalPremium >=10000 && data.modalPremium <=50000)) errors.push('Premium must be between 10000 and 50000');

    if (!(data.pt > data.ppt)) errors.push('PT must be greater than PPT');

    const minSA = Math.max(10 * data.modalPremium, 5000000);
    if (data.sumAssured < minSA) errors.push(`Sum Assured must be at least ${minSA}`);

    const dob = new Date(data.dob);
    const now = new Date();
    let age = now.getFullYear() - dob.getFullYear();
    const m = now.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age--;
    if (!(age >=23 && age <=56)) errors.push('Age must be between 23 and 56');

    if (errors.length) return res.status(400).json({ errors });

    const illustration = computeIllustration(data);
    res.json({ illustration, irr: 8.4 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

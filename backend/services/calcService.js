
export const computeIllustration = (data) => {
  const { modalPremium, pt, ppt, sumAssured } = data;
  
  const rates = [2.5,3,3.5,3.5,3.5,3.5,3,3,3,3,3,2.5,3,3,2.5,5,4,4.5,4,25];

  const rows = [];
  for (let y = 1; y <= pt; y++) {
    const rate = rates[y-1] ?? 3;
    const bonusAmount = Math.round((modalPremium * (rate/100)));
    let totalBenefit = 0;
    let netCashflow = 0;

    const premiumPaid = (y <= ppt) ? modalPremium : 0;

    if (y === pt) {
      totalBenefit = sumAssured + Math.round((rate/100) * modalPremium);
    }

    netCashflow = (premiumPaid ? -premiumPaid : 0) + (totalBenefit ? totalBenefit : 0);

    rows.push({
      policyYear: y,
      premium: premiumPaid,
      sumAssured: y === pt ? sumAssured : 0,
      bonusRate: rate + '%',
      bonusAmount,
      totalBenefit,
      netCashflow
    });
  }

  return rows;
};

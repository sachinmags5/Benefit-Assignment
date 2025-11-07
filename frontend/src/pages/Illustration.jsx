
import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Illustration(){
  const nav = useNavigate();
  const payload = JSON.parse(sessionStorage.getItem('illustration') || '{}');
  const illustration = payload.illustration || [];
  const irr = payload.irr;

  return (
    <div>
      <h2>Illustration</h2>
      <div>IRR: {irr}%</div>
      <table>
        <thead>
          <tr>
            <th>Policy Year</th>
            <th>Premium</th>
            <th>Sum Assured</th>
            <th>Bonus Rate</th>
            <th>Bonus Amount</th>
            <th>Total Benefit</th>
            <th>Net Cashflows</th>
          </tr>
        </thead>
        <tbody>
          {illustration.map((r,i)=> (
            <tr key={i}>
              <td>{r.policyYear}</td>
              <td>{r.premium}</td>
              <td>{r.sumAssured}</td>
              <td>{r.bonusRate}</td>
              <td>{r.bonusAmount}</td>
              <td>{r.totalBenefit}</td>
              <td>{r.netCashflow}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={()=>nav('/policy')}>Back</button>
    </div>
  )
}

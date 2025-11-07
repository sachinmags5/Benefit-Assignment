
import React, { useState } from 'react'
import API from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function PolicyForm(){
  const nav = useNavigate();
  const [form, setForm] = useState({
    dob: '1999-12-12', gender: 'M', sumAssured: 1200000,
    modalPremium: 80000, premiumFrequency: 'Yearly', pt: 18, ppt: 10
  });
  const [errors, setErrors] = useState([]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setErrors([]);
    try{
      const res = await API.post('/policy/calculate', {
        ...form,
        modalPremium: Number(form.modalPremium),
        sumAssured: Number(form.sumAssured),
        pt: Number(form.pt),
        ppt: Number(form.ppt)
      });
      sessionStorage.setItem('illustration', JSON.stringify(res.data));
      nav('/illustration');
    }catch(err){
      const data = err.response?.data;
      if(data?.errors) {
        // errors might be array or array of objects
        const errs = Array.isArray(data.errors) ? data.errors.map(e => (typeof e === 'string' ? e : (e.msg || e))) : [data.errors];
        setErrors(errs);
      }
      else setErrors([data?.message || 'Server error']);
    }
  }

  return (
    <div>
      <h2>Policy Input</h2>
      {errors.length>0 && <div className="errs">{errors.map((e,i)=><div key={i}>{e}</div>)}</div>}
      <div>
        <label>DOB <input name="dob" type="date" value={form.dob} onChange={handle} /></label>
      </div>
      <div>
        <label>Gender <select name="gender" value={form.gender} onChange={handle}><option value="M">M</option><option value="F">F</option></select></label>
      </div>
      <div>
        <label>Sum Assured <input name="sumAssured" value={form.sumAssured} onChange={handle} /></label>
      </div>
      <div>
        <label>Modal Premium <input name="modalPremium" value={form.modalPremium} onChange={handle} /></label>
      </div>
      <div>
        <label>Premium Frequency <select name="premiumFrequency" value={form.premiumFrequency} onChange={handle}><option>Yearly</option><option>Half-Yearly</option><option>Monthly</option></select></label>
      </div>
      <div>
        <label>PT <input name="pt" value={form.pt} onChange={handle} /></label>
      </div>
      <div>
        <label>PPT <input name="ppt" value={form.ppt} onChange={handle} /></label>
      </div>
      <button onClick={submit}>Calculate Illustration</button>
    </div>
  )
}

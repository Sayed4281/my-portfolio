'use client';

import { useRef, useState } from 'react';
import { ArrowRight, MapPin, X, Play, Pause } from 'lucide-react';

function Operations() {
  const flows = [
    ['Payroll', 'Attendance', 'Approved shifts', 'Payslip', 'Ledger'],
    ['Sales', 'CRM lead', 'Order', 'Invoice', 'Ledger'],
    ['Staff', 'New hire', 'Staff record', 'Access role', 'Dashboard'],
  ];
  const [index, choose] = useState(0);
  return <>
    <h2>How the modules connect</h2>
    <div className="choices">{flows.map(([name], i) => <button key={name} aria-pressed={i === index} onClick={() => choose(i)}>{name}</button>)}</div>
    <ol className="grid sm:grid-cols-4 gap-3" key={index} aria-live="polite">
      {flows[index].slice(1).map((item,i) => <li key={item} style={{animationDelay:i * 90 + 'ms'}} className="section-enter rounded-xl bg-white p-5 font-medium flex items-center justify-between">
        {item}{i < 3 && <ArrowRight size={16} className="rotate-90 sm:rotate-0"/>}
      </li>)}
    </ol>
  </>;
}

const money = (n:number) => '₹' + n.toLocaleString('en-IN');
function Finance() {
  const [month, setMonth] = useState(0);
  const data = [[82000,54000],[97000,69000],[125000,73000]];
  const [income, expenses] = data[month];
  return <>
    <h2>Monthly cash flow</h2>
    <div className="choices">{['January','February','March'].map((m,i) => <button key={m} aria-pressed={month===i} onClick={() => setMonth(i)}>{m}</button>)}</div>
    <div aria-live="polite">
      {data[month].map((n,i) => <div className="mb-5" key={i}>
        <div className="flex justify-between mb-2">{i ? 'Expenses' : 'Income'}<b>{money(n)}</b></div>
        <div className="bg-white/80 rounded-lg overflow-hidden"><div className="h-5 transition-[width] duration-500" style={{background:i ? '#56616a' : 'var(--accent)',width:n/1300+'%'}}/></div>
      </div>)}
      <strong>Net cash flow · {money(income-expenses)}</strong>
    </div>
  </>;
}

function Rooms() {
  const [selection, select] = useState('');
  const [bookings, book] = useState<string[]>([]);
  const occupied = ['101 Mon','101 Tue','102 Fri','103 Wed','103 Thu'];
  return <>
    <h2>Reserve a room</h2>
    <p>Choose an open night. Shaded nights already have a reservation.</p>
    <div className="grid grid-cols-6 gap-1 sm:gap-2 my-6 text-xs sm:text-sm text-center items-center">
      {['Room','Mon','Tue','Wed','Thu','Fri'].map(day => <b key={day}>{day}</b>)}
      {['101','102','103'].map(room => <div key={room} className="contents">
        <b>{room}</b>
        {['Mon','Tue','Wed','Thu','Fri'].map(day => {
          const id = room + ' ' + day;
          const taken = occupied.includes(id) || bookings.includes(id);
          return <button key={id} className="night" disabled={taken} aria-label={id + (taken ? ' reserved' : ' available')} aria-pressed={selection===id} onClick={() => select(id)}>{taken ? '—' : selection===id ? '✓' : '+'}</button>;
        })}
      </div>)}
    </div>
    <p role="status">{selection ? 'Selected · ' + selection : bookings.length ? 'Reserved · ' + bookings.join(', ') : 'Select a night to continue'}</p>
    <div className="choices"><button disabled={!selection} onClick={()=>{book([...bookings,selection]);select('')}}>Reserve night</button><button onClick={()=>{book([]);select('')}}>Reset</button></div>
  </>;
}

function Attendance() {
  const [distance, change] = useState(60);
  const [step, setStep] = useState(0);
  const outside = distance > 100;
  return <>
    <h2>From check-in to payroll</h2>
    <label className="flex gap-2 items-center"><MapPin size={18}/> Simulated distance · {distance} m</label>
    <input aria-label="Distance from office in metres" className="w-full my-5" type="range" min="0" max="200" disabled={step!==0} value={distance} onChange={e=>change(Number(e.target.value))}/>
    <p role="status">{step===2 ? 'Shift approved · 8 hours × ₹250 = ₹2,000 gross pay' : step===1 ? 'Checked in · Sample 8-hour shift awaiting supervisor approval' : outside ? 'Outside the 100 m check-in zone' : 'Within the 100 m check-in zone'}</p>
    <div className="choices">{step < 2 && <button disabled={outside} onClick={()=>setStep(step+1)}>{step===0 ? 'Check in' : 'Approve shift'}</button>}<button onClick={()=>{change(60);setStep(0)}}>Reset</button></div>
  </>;
}

function Showcase() {
  const modal = useRef<HTMLDialogElement>(null);
  const [playing, play] = useState(false);
  const [take, replay] = useState(0);
  return <>
    <h2>Motion study</h2>
    <p>Preview an original animated title sequence in a distraction-free player.</p>
    <div className="choices"><button onClick={()=>{modal.current?.showModal();replay(take+1);play(true)}}><Play size={16}/> Open preview</button></div>
    <dialog ref={modal} aria-label="Motion study" onClose={()=>play(false)} className="m-auto w-[min(92vw,850px)] bg-black text-white rounded-2xl backdrop:bg-black/75">
      <div className="relative overflow-hidden aspect-video grid place-items-center" key={take}>
        <div className="reel" style={{animationPlayState:playing?'running':'paused'}}/>
        <span className="relative font-heading font-bold tracking-tighter text-[clamp(2rem,9vw,7rem)]">In motion.</span>
      </div>
      <div className="p-4 flex justify-between"><button className="flex items-center gap-2" onClick={()=>play(!playing)}>{playing?<Pause/>:<Play/>}{playing?'Pause':'Play'}</button><button aria-label="Close preview" onClick={()=>modal.current?.close()}><X/></button></div>
    </dialog>
  </>;
}

const demos: Record<string, () => React.ReactElement> = {
  'hirush-erp': Operations, 'hirush-finance-tracker': Finance, 'brookvalley-hms': Rooms,
  'attendance-hrms': Attendance, 'video-editor-portfolio': Showcase,
};

export default function ProjectDemo({id}:{id:string}) {
  const Demo = demos[id];
  return Demo ? <section className="demo"><p className="eyebrow">Interactive example · {id==='video-editor-portfolio' ? 'Original animation' : 'Sample data'}</p><Demo key={id}/></section> : null;
}


exports.optimizePrice=(event)=>{
  const days=Math.max(1,(new Date(event.date)-new Date())/(1000*60*60*24));
  const demand=event.registrations.length/days;
  let m=1;
  if(demand>5) m=1.2;
  else if(demand<1) m=0.9;
  return Math.round(event.basePrice*m);
};

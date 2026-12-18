// Shared drawings for the home page, sized to work at both icon and card scale.
const drawings = {
  safe: '<rect x="10" y="19" width="60" height="48" rx="8" fill="#86baff"/><rect x="16" y="25" width="48" height="36" rx="4" fill="#e3efff"/><circle cx="36" cy="43" r="12" fill="#ffcf62"/><path d="M36 35v16m-8-8h16m10-8v16M21 68v4m38-4v4"/><circle cx="36" cy="43" r="4" fill="white"/>',
  book: '<path fill="#80d6cb" d="M6 19h68v48H6Z"/><path fill="#ffefbd" d="M40 20Q24 9 11 14v46q15-4 29 6 14-10 29-6V14q-13-5-29 6v46"/><path d="m18 26 14 3m-14 7 14 3m-14 7 14 3m16-20 14-3m-14 13 14-3"/><path d="M50 16v22l6-6 5 4V13Z" fill="#f7ad3c"/>',
  calendar: '<rect x="10" y="15" width="57" height="51" rx="7" fill="white"/><path d="M10 30V22q0-7 7-7h43q7 0 7 7v8Z" fill="#91baff"/><path d="M24 9v12M51 9v12M20 40h6m8 0h6m-20 11h6m8 0h6"/><circle cx="58" cy="55" r="16" fill="#7ce3bc"/><path d="m50 55 6 6 10-13"/>',
  pie: '<path d="M36 11a29 29 0 1 0 29 29H36Z" fill="#82ddcd"/><path d="M43 5v28h28A28 28 0 0 0 43 5Z" fill="#ffcd5e"/><path d="M36 40 16 61a29 29 0 0 0 49-21Z" fill="#84b7ff"/>',
  yield: '<circle cx="40" cy="40" r="31" fill="#ffca59"/><circle cx="40" cy="40" r="25" fill="#ffedaa" stroke="#eea423"/><circle cx="31" cy="31" r="5"/><circle cx="49" cy="49" r="5"/><path d="M28 53 52 27"/>',
  search: '<path d="m50 52 19 19" stroke-width="12"/><path d="m50 52 19 19" stroke="#ffce61" stroke-width="6"/><circle cx="33" cy="33" r="25" fill="#d4f7fa"/><path d="M20 44V34h6v10Zm11 0V26h6v18Zm11 0V20h6v24Z" fill="#50cba2"/>',
  clock: '<circle cx="40" cy="41" r="29" fill="#84b7ff"/><circle cx="40" cy="41" r="23" fill="white"/><path d="M40 25v16l12 6M18 10 8 21m54-11 10 11" stroke-width="4"/><circle cx="40" cy="41" r="3" fill="#ffca59"/>',
  swap: '<path fill="#76dec1" d="M10 38q4-27 39-22V6l21 18-21 18V31Q21 25 10 38Z"/><path fill="#ffce61" d="M70 43q-4 27-39 22v10L10 57l21-18v11q28 6 39-7Z"/>',
  chart: '<path fill="#94baff" d="M10 66V43h13v23Zm23 0V30h13v36Z"/><path fill="#7cdebf" d="M56 66V13h13v53Z"/><path d="M6 66h68M10 32 32 13l8 6 9-11"/>'
};
function art(key){
  return `<svg class="home-art" viewBox="0 0 80 80" fill="none" stroke="#183461" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[key] || drawings.book}</svg>`;
}
const topics={'us-23h-trading':'clock','etf-rebalance-1201':'swap','0056-intro':'pie','pe-english':'search','ai-cds-1127':'chart','bottom-signals-1123':'search'};
function illustrated(card, item){
  const key=topics[item.slug] || ({t40:'pie',t15:'yield',t8:'search',t16:'calendar'})[item.id];
  return card(item).replace('>', '>'+art(key));
}
module.exports={art,illustrated};

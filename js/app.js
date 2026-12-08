const datasets={
  "7D":{revenue:24500,users:8420,orders:1240,growth:[12.5,8.2,16.4]},
  "30D":{revenue:68400,users:12480,orders:3280,growth:[15.2,11.8,18.1]},
  "90D":{revenue:184149,users:24772,orders:8923,growth:[24.6,16.8,22.3]},
  "1Y":{revenue:672890,users:86420,orders:32450,growth:[31.4,27.6,35.2]}
};
const cards=[...document.querySelectorAll(".premium-stat-card")];
const buttons=[...document.querySelectorAll(".period")];
const note=document.querySelector("#periodNote");
const formatNumber=value=>new Intl.NumberFormat("en-US").format(Math.round(value));
function animateCounter(element,value,isCurrency){
  const start=Number(element.dataset.current||0);
  const duration=520;
  const startTime=performance.now();
  function tick(now){
    const progress=Math.min((now-startTime)/duration,1);
    const eased=1-Math.pow(1-progress,3);
    const current=start+(value-start)*eased;
    element.textContent=(isCurrency?"$":"")+formatNumber(current);
    if(progress<1)requestAnimationFrame(tick);
    else element.dataset.current=String(value);
  }
  requestAnimationFrame(tick);
}
function updateMiniCharts(period){
  const levels={"7D":[31,28,26,20,24,18,20,13,15,7],"30D":[34,30,32,23,25,17,20,13,14,6],"90D":[34,31,30,25,24,18,20,12,13,5],"1Y":[35,33,28,26,22,19,16,13,10,5]};
  cards.forEach((card,index)=>{
    const line=card.querySelector(".chart-line");
    const values=levels[period].map((y,i)=>y+(index*1.4)+(i%3===0?index:0));
    const width=280,step=width/(values.length-1);
    const points=values.map((y,i)=>[i*step,y]);
    const path=points.map(([x,y],i)=>`${i?"L":"M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
    line.setAttribute("d",path);
    const area=card.querySelector(".chart-area");
    area.setAttribute("d",`${path} L280 42 L0 42Z`);
  });
}
function setPeriod(period){
  const data=datasets[period];
  buttons.forEach(button=>{
    const active=button.dataset.period===period;
    button.classList.toggle("active",active);
    button.setAttribute("aria-pressed",String(active));
  });
  cards.forEach(card=>{
    const metric=card.dataset.metric;
    const value=data[metric];
    const counter=card.querySelector("[data-count]");
    animateCounter(counter,value,counter.dataset.currency==="true");
    const growth=card.querySelector(".growth-badge b");
    growth.textContent=`${data.growth[["revenue","users","orders"].indexOf(metric)]}%`;
  });
  updateMiniCharts(period);
  const labels={"7D":"last 7 days","30D":"last 30 days","90D":"last 90 days","1Y":"last year"};
  note.textContent=`Showing dashboard performance for the ${labels[period]}`;
}
buttons.forEach(button=>button.addEventListener("click",()=>setPeriod(button.dataset.period)));
cards.forEach(card=>{
  const counter=card.querySelector("[data-count]");
  counter.dataset.current=counter.dataset.count;
});
updateMiniCharts("7D");

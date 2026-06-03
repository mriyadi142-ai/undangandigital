function openInvite(){cover.style.display='none';main.style.display='block';}
const target=new Date('2026-12-20T09:00:00').getTime();
setInterval(()=>{let d=target-Date.now();if(d<0)return;let day=Math.floor(d/86400000);let hr=Math.floor(d%86400000/3600000);let mn=Math.floor(d%3600000/60000);let sc=Math.floor(d%60000/1000);countdown.innerHTML=`${day} Hari ${hr} Jam ${mn} Menit ${sc} Detik`;},1000);
const p=new URLSearchParams(location.search);if(p.get('to'))guest.innerText='Kepada '+decodeURIComponent(p.get('to'));
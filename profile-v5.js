const roles = [
  {
    company: 'Reportei',
    dates: ['Aug 2024 – Present', 'Ago 2024 – Atual'],
    title: ['Full-Stack Developer', 'Desenvolvedor full-stack'],
    description: [
      'I’ve worked on Reportei Flux since its inception, building integrations with eight social media APIs. I designed a microservices architecture with Redis queues to process scheduled posts. The platform has processed over one million posts with a failure rate below 1%, tracked in Sentry.',
      'Participo do desenvolvimento do Reportei Flux desde a concepção do produto. Integrei as APIs de oito redes sociais e projetei uma arquitetura de microsserviços com filas no Redis para processar publicações agendadas. A plataforma já processou mais de um milhão de postagens com taxa de falha inferior a 1%, monitorada pelo Sentry.'
    ],
    stack: 'Laravel · Vue.js · Node.js · Docker · Redis · MySQL · Sentry'
  },
  {
    company: 'Levty',
    dates: ['Nov 2023 – Aug 2024', 'Nov 2023 – Ago 2024'],
    title: ['Software Engineer Trainee', 'Engenheiro de software trainee'],
    description: [
      'I developed and maintained payment, billing, and subscription management features for Serasa on SYDLE ONE. I integrated payment APIs and asynchronous queues and used Elasticsearch to trace transactions and analyze payment data.',
      'Desenvolvi e mantive funcionalidades de pagamento, faturamento e gestão de planos da Serasa na plataforma SYDLE ONE. Implementei integrações com APIs de pagamento e filas assíncronas e usei o Elasticsearch para rastrear e analisar transações.'
    ],
    stack: 'JavaScript · React · SYDLE ONE · Elasticsearch'
  },
  {
    company: 'Code Empresa Jr.',
    dates: ['Jan 2022 – Jul 2023', 'Jan 2022 – Jul 2023'],
    title: ['Project Director', 'Diretor de projetos'],
    description: [
      'I progressed from project team member to project manager and then director, leading a team of four managers and five advisors. I served as Scrum Master for four concurrent web projects and taught JavaScript and PHP to developers and trainees.',
      'Comecei como projetista, passei a gerente e assumi a diretoria de projetos, onde liderei quatro gerentes e cinco assessores. Atuei como Scrum Master em quatro projetos web simultâneos e ministrei treinamentos de JavaScript e PHP para desenvolvedores e trainees.'
    ],
    stack: 'Node.js · Next.js · React · GraphQL · JavaScript · PHP'
  }
]
const labels=document.querySelectorAll('[data-pt]')
labels.forEach(el=>el.dataset.en=el.textContent)
function setLanguage(lang){
 const pt=lang==='pt-BR', i=Number(pt)
 document.documentElement.lang=lang
 labels.forEach(el=>el.textContent=pt?el.dataset.pt:el.dataset.en)
 document.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.lang===lang)))
 document.querySelector('#jobs').innerHTML = roles.map(role => `
   <div class="job">
     <time>${role.dates[i]}</time>
     <h3>${role.company} · ${role.title[i]}</h3>
     <p>${role.description[i]}</p>
     <p class="stack"><strong>${pt ? 'Tecnologias' : 'Technologies'}</strong> ${role.stack}</p>
   </div>`).join('')
}
document.querySelectorAll('button').forEach(b=>b.onclick=()=>setLanguage(b.lang))
setLanguage('en')
const wave=document.querySelector('#wave')
function drawWave(){
 const w=wave.width=wave.clientWidth*2,h=wave.height=wave.clientHeight*2,c=wave.getContext('2d')
 const peaks=[[.11,.038,.35],[.19,.018,.28],[.28,.036,.68],[.34,.025,.45],[.45,.015,.21],[.54,.044,.86],[.62,.02,.35],[.73,.035,.57],[.86,.032,.29]]
 for(let x=0;x<w;x+=5){
 const t=x/w,a=peaks.reduce((s,[p,d,v])=>s+v*Math.exp(-(((t-p)/d)**2)),.018)
 const y=h*.5*a*(.32+.68*Math.abs(Math.sin(x*72.376)*Math.cos(x*.031)))
 c.fillStyle='rgba(30,101,211,'+(.34+.66*Math.min(1,a*2))+')'
 c.fillRect(x,h/2-y,2.5,2*y)
 }}
new ResizeObserver(drawWave).observe(wave)
const c=document.querySelector('#plot').getContext('2d')
for(let x=0;x<600;x+=3)for(let y=0;y<360;y+=3){
 let f=0
 for(let k=0;k<2;k++){
 const t=x+k*48,b=19+4*Math.sin(Math.floor(t/52)*3)+.8*Math.sin(t/9)
 f+=Math.exp(-Math.pow(Math.sin((360-y)*Math.PI/b)*2.8,2))*(.55+.45*Math.sin(t*.045+k))*y/360
 }
 const a=Math.min(1,(f+.22*Math.pow(Math.cos(x*.126),20)+.09*Math.random())*(.65+.7*Math.random()))
 c.fillStyle='rgb('+(12+120*a**3)+','+(32+194*a)+','+(77+178*Math.sqrt(a))+')'
 c.fillRect(x,y,3,3)
}

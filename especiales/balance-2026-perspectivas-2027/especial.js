
{
const C={geo:'#b23a48',com:'#b8741a',ops:'#2463a6',tec:'#6a4bc4',fin:'#0f6b4f'};
const N={geo:'Geopolítica',com:'Comercio y negocios',ops:'Operación',tec:'Tecnología',fin:'Finanzas'};
const T=[
['1 ene','com','México aplica aranceles de 5% a 50% a 1,463 fracciones de países sin tratado comercial.'],
['3 ene','geo','Estados Unidos captura a Nicolás Maduro; el crudo venezolano se reorienta hacia las refinerías estadounidenses.'],
['12 ene','ops','Maersk cruza Bab el-Mandeb: las navieras tantean el regreso al mar Rojo.'],
['20 feb','com','La Corte Suprema anula los aranceles de la IEEPA; el 24 de febrero entra en vigor un gravamen global de 10% al amparo de la Sección 122.'],
['23 feb','geo','Panamá asume el control de los puertos de Balboa y Cristóbal tras anular la concesión de CK Hutchison.'],
['24 feb','geo','La guerra entre Rusia y Ucrania entra en su quinto año, con las negociaciones de paz abiertas pero sin acuerdo.'],
['28 feb','geo','Estados Unidos e Israel atacan Irán; se anuncia el cierre del estrecho de Ormuz.'],
['8 mar','fin','El Brent supera los cien dólares por primera vez en cuatro años; el 30 de abril rozará los 126.'],
['Marzo','tec','La memoria DRAM casi duplica su precio de contrato en el trimestre (TrendForce).'],
['8 abr','geo','Se pacta un cese al fuego que no frena los ataques contra buques; el 18 de abril, Irán vuelve a cerrar el estrecho.'],
['11 abr','geo','Rusia y Ucrania observan una tregua de 32 horas por la Pascua ortodoxa; Kiev denuncia cientos de violaciones.'],
['20 abr','com','La aduana estadounidense abre el sistema CAPE para reembolsar los aranceles de la IEEPA.'],
['4 may','geo','Irán ataca el puerto petrolero de Fujairah; Washington organiza escoltas para el tráfico neutral.'],
['9 may','geo','Nueva tregua breve entre Rusia y Ucrania, del 9 al 11 de mayo: una pausa humanitaria, no un acuerdo de paz.'],
['14 may','geo','Cumbre de Trump y Xi en Pekín, sin acuerdo confirmado sobre tierras raras.'],
['21 jun','geo','Colombia elige a Abelardo de la Espriella por el margen más estrecho de su historia.'],
['Jun–jul','com','México, Estados Unidos y Canadá organizan el Mundial; España se corona campeona.'],
['1 jul','com','Estados Unidos rechaza renovar el T-MEC, que pasa a revisarse cada año.'],
['Julio','geo','Bloqueo naval estadounidense a las exportaciones iraníes y embargo hutí al crudo saudí: dos estrechos en crisis.'],
['24 jul','com','Vence la Sección 122; la Sección 301 impone tasas de 10% o 12.5% a 60 socios comerciales.'],
['Agosto','ops','Ciberataque a los sistemas de los puertos de Carolina del Norte, dos meses después del que sufrió la Autoridad Portuaria del Adriático.'],
['Sept.','geo','Xi visita Washington y la tregua comercial se prorroga hasta el 10 de enero de 2027; el crudo que cruza Ormuz recupera por momentos su nivel de antes de la guerra.'],
['8 oct','com','La OMC duplica su pronóstico: el comercio de mercancías crecerá 3.9% en 2026.'],
['25 oct','geo','Lula gana un cuarto mandato en Brasil.'],
['3 nov','geo','Los demócratas conquistan la Cámara de Representantes y el Senado de Estados Unidos.'],
['12 nov','tec','Jensen Huang renuncia a la dirección de Nvidia; Colette Kress la asume de forma interina. El consejo lo restituye el 23 de noviembre.'],
['Nov.','ops','Ciberataque al puerto de Santos; Bab el-Mandeb registra su mayor tráfico desde diciembre de 2023.'],
['9 dic','fin','La Fed sube su tasa a 4.00–4.25%, segunda alza del año, y anticipa dos más para 2027.'],
['11 dic','geo','Tras llamadas de Trump con Putin y Zelenski, Rusia y Ucrania pactan treguas de 48 horas para Año Nuevo y la Navidad ortodoxa; el 14 de diciembre se suma la del 24 al 26.'],
['15 dic','geo','En el G20 de Miami, Trump y Xi cenan sin anunciar la prórroga de la tregua.'],
['15 dic','geo','Rusia y Ucrania inician un canje masivo de prisioneros: regresan más de mil soldados ucranianos en dos días.'],
['17 dic','fin','Banxico mantiene su tasa en 6.25%; el índice de Drewry sube a 4,609 dólares, e Irán ataca al menos ocho buques petroleros en 24 horas.'],
['22 dic','geo','Los hutíes afirman haber atacado el puerto de Jazán e instalaciones de Saudi Aramco, y la Guardia Revolucionaria de Irán informa que cuatro petroleros arden en el estrecho de Ormuz; el Brent cierra en 93.90 dólares.'],
['23 dic','com','Estados Unidos y China prorrogan seis meses su tregua comercial, hasta el 10 de julio de 2027; Pekín lo confirma al día siguiente.'],
['23 dic','fin','México: el INEGI reporta exportaciones récord para un noviembre (81,321 millones de dólares, 44.3% más que un año antes) y una inflación de 4.68% anual en la primera quincena de diciembre.'],
['24 dic','geo','La primera tregua de fin de año entre Rusia y Ucrania transcurre sin ataques a gran escala, aunque ambas partes se acusan de violarla; el 31 de diciembre comienza la de Año Nuevo, también con denuncias cruzadas.'],
['27–28 dic','geo','Estados Unidos bombardea instalaciones militares y el astillero naval del puerto de La Habana para destruir el programa cubano de drones y misiles.'],
['31 dic','fin','El Brent cierra el año en 90.33 dólares por barril (contrato de marzo), 48% más que al cierre de 2025, después de que The New York Times informó que Trump evalúa nuevos ataques contra Irán; Banxico fija el FIX en 20.0343 pesos por dólar.']
];
const K=[
['Brent, máximo del año (futuros)','~126 USD','▲ por barril, 30 de abril: el doble que antes de la guerra','up'],
['Petróleo que cruza Ormuz, abr–jun','4.9 mbd','▼ −77% vs. oct–dic 2025','up'],
['Flete de contenedores','4,609 USD','▲ 40 pies, índice Drewry: ×2.1 en un año','up'],
['Comercio de mercancías','+3.9%','▲ pronóstico duplicado','dn'],
['IED en México, ene–sep','43,090 mdd','▲ récord del periodo','dn'],
['Tasa de la Fed','4.00–4.25%','▲ +50 pb en el año','up'],
['Tasa de Banxico','6.25%','▼ −75 pb en el año','dn'],
['Peso por dólar (FIX, 31 de diciembre)','20.03','▲ desde 18.0 al cierre de 2025','up'],
['Inflación mundial','4.7%','▲ desde 4.1% en 2025','up'],
['Memoria DRAM, precio de contrato','×2','▲ solo en el primer trimestre','up']];
document.getElementById('tiles').innerHTML=K.map(([l,v,d,c])=>`<div class="tile"><div class="l">${l}</div><b>${v}</b><div class="d ${c}">${d}</div></div>`).join('');
const W=[['10 sep',4476],['22 oct',4585],['29 oct',4429],['5 nov',4389],['12 nov',4305],['19 nov',4176],['26 nov',4032],['3 dic',4308],['10 dic',4358],['17 dic',4609]];
const svg=document.getElementById('wci');
const draw=()=>{const w=svg.clientWidth||600,h=260,l=46,r=14,t=16,b=34,mn=3900,mx=4700;
 const x=i=>l+i*(w-l-r)/(W.length-1),y=v=>t+(mx-v)*(h-t-b)/(mx-mn);
 let g='';[4000,4200,4400,4600].forEach(v=>{g+=`<line x1="${l}" x2="${w-r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${l-8}" y="${y(v)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${v.toLocaleString('en-US')}</text>`});
 const pts=W.map((d,i)=>`${x(i)},${y(d[1])}`).join(' ');
 g+=`<polyline points="${pts}" fill="none" stroke="var(--g)" stroke-width="3"/>`;
 W.forEach((d,i)=>{g+=`<circle cx="${x(i)}" cy="${y(d[1])}" r="${i==W.length-1?6:3.5}" fill="${i==W.length-1?'var(--acc)':'var(--g)'}"/>`;if(i%3==0||i==W.length-1)g+=`<text x="${x(i)}" y="${h-10}" text-anchor="middle" font-size="12" fill="var(--mute)">${d[0]}</text>`});
 g+=`<text x="${x(W.length-1)-8}" y="${y(4609)-12}" text-anchor="end" font-size="13" font-weight="700" fill="var(--acc)">4,609</text><text x="${x(6)}" y="${y(4032)+22}" text-anchor="middle" font-size="12" fill="var(--mute)">mínimo: 4,032</text>`;
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.innerHTML=g};
const ro=new ResizeObserver(draw);ro.observe(svg);draw();
const STL=[["red", "Ormuz", "−77%", "petróleo: de 21.6 a 4.9 mbd entre oct–dic de 2025 y abr–jun de 2026"], ["amber", "Bab el-Mandeb", "1,380", "travesías en noviembre, máximo desde diciembre de 2023"], ["amber", "Suez", "11%", "de su tráfico de 2023, en promedio de 2024 a mediados de 2026"], ["green", "Panamá", "18 meses", "de transición tras recuperar los puertos de CK Hutchison"], ["amber", "Cabo de Buena Esperanza", "Plan B", "ruta de desvío mientras el mar Rojo siguió cerrado"]];const SC={"red": "#c8364a", "amber": "#d98a1c", "green": "#0f8a62"};
document.getElementById('stlist').innerHTML=STL.map(([c,h,b,l],i)=>`<li><b style="background:${SC[c]}">${i+1}</b><span><strong>${h} · ${b}</strong>${l}</span></li>`).join('');
const BR=[['ene',66.60],['feb',70.89],['mar',103.13],['abr',117.29],['may',107.14],['jun',85.40],['jul',83.76],['ago',91.08],['sep',114.16],['oct',123.93],['nov',96],['dic',95]];
const AN={2:'Cierre de Ormuz',3:'Pico de abril',5:'Cese al fuego',9:'Máximo del año',10:'Repunte de exportaciones'};
const bsv=document.getElementById('brent');
const bdraw=()=>{const w=bsv.clientWidth||700,h=380,l=44,r=16,t=40,b=36,mn=50,mx=135;
 const x=i=>l+i*(w-l-r)/11,y=v=>t+(mx-v)*(h-t-b)/(mx-mn);let g='';
 [60,80,100,120].forEach(v=>{g+=`<line x1="${l}" x2="${w-r}" y1="${y(v)}" y2="${y(v)}" stroke="#dfe7e2"/><text x="${l-8}" y="${y(v)+4}" text-anchor="end" font-size="12" fill="#55625c">${v}</text>`});
 g+=`<line x1="${l}" x2="${w-r}" y1="${y(69)}" y2="${y(69)}" stroke="#9fb8ad" stroke-dasharray="5 5"/><text x="${l+6}" y="${y(69)+16}" font-size="12" fill="#55625c">promedio 2025: 69</text>`;
 g+=`<line x1="${l}" x2="${w-r}" y1="${y(85)}" y2="${y(85)}" stroke="#d98a1c" stroke-dasharray="5 5"/><text x="${w-r}" y="${y(85)+16}" text-anchor="end" font-size="12" fill="#b8741a">EIA para 2027: 85</text>`;
 const pts=BR.map((d,i)=>[x(i),y(d[1])]);
 g+=`<path d="M${pts[0]} ${pts.slice(1).map(p=>'L'+p).join(' ')} L${x(11)},${y(mn)} L${x(0)},${y(mn)} Z" fill="#0f6b4f" opacity=".08"/>`;
 g+=`<polyline points="${pts.slice(0,11).join(' ')}" fill="none" stroke="#0f6b4f" stroke-width="3.5"/><polyline points="${pts.slice(10).join(' ')}" fill="none" stroke="#0f6b4f" stroke-width="3.5" stroke-dasharray="6 5"/>`;
 BR.forEach((d,i)=>{g+=`<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="${AN[i]?6:3.5}" fill="${AN[i]?'#c8364a':'#0f6b4f'}"/><text x="${pts[i][0]}" y="${h-12}" text-anchor="middle" font-size="12" fill="#55625c">${d[0]}</text>`;
  if(AN[i]&&w>620)g+=`<text x="${pts[i][0]}" y="${pts[i][1]-24}" text-anchor="middle" font-size="12" font-weight="700" fill="#17201c">${AN[i]}</text><text x="${pts[i][0]}" y="${pts[i][1]-10}" text-anchor="middle" font-size="12" fill="#c8364a">${Math.round(d[1])}</text>`;
  else if(AN[i])g+=`<text x="${pts[i][0]}" y="${pts[i][1]-10}" text-anchor="middle" font-size="11" fill="#c8364a">${Math.round(d[1])}</text>`;});
 bsv.setAttribute('viewBox',`0 0 ${w} ${h}`);bsv.innerHTML=g};
if(bsv){const bro=new ResizeObserver(bdraw);bro.observe(bsv);bdraw();}
const CE=[['Venezuela',6.5,6.5],['Panamá',4.5,4.5],['Paraguay',4.5,4.0],['Perú',3.0,3.3],['Argentina',1.2,2.6],['Ecuador',2.6,2.4],['México',1.9,2.3],['Colombia',2.1,2.0],['Brasil',2.0,1.9],['Bolivia',0.2,0.6],['Región',1.9,2.4]];
document.getElementById('cepal').innerHTML=CE.map(([n,a,b])=>`<div class="gb"><span style="${n=='Región'||n=='México'?'font-weight:700':''}">${n}</span><div class="tr"><i style="width:${a/6.5*100}%;background:var(--bar2)"></i><i style="width:${b/6.5*100}%;background:var(--g)"></i></div><em>${a.toFixed(1)}<br>${b.toFixed(1)}</em></div>`).join('');
const MK=[['Exportaciones ene–nov','794,524 mdd','▲ +31.6% anual','dn'],['Balanza comercial ene–nov','+10,810 mdd','▲ de déficit a superávit','dn'],['PIB, jul–sep','+3.3%','▲ mejor tasa en tres años','dn'],['IED ene–sep','43,090 mdd','▼ inversión nueva −42%','up'],['Inflación, 1.ª quincena de diciembre','4.68%','▲ desde 3.88% en noviembre','up'],['Tasa de Banxico','6.25%','▼ −75 pb en el año','dn'],['Peso por dólar (FIX, 31 de diciembre)','20.03','▲ desde 18.0','up'],['Crecimiento 2026 · 2027','1.9% · 2.3%','CEPAL','ne']];
document.getElementById('mxk').innerHTML=MK.map(([l,v,d,c])=>`<div class="tile"><div class="l">${l}</div><b>${v}</b><div class="d ${c}">${d}</div></div>`).join('');

document.getElementById('tl').innerHTML=T.map(([d,k,t])=>`<li data-k="${k}" style="--c:${C[k]}"><time>${d}</time><div><span>${N[k]}</span><p>${t}</p></div></li>`).join('');

const X=[
{t:'De Ormuz al almacén mexicano',c:['Guerra en el golfo Pérsico','Petróleo a 96 dólares en promedio','Inflación mundial de 4.7%','La Fed sube tasas','Peso a 20 por dólar','Inventario más caro'],
 p:'El choque energético no se quedó en las gasolineras. Al avivar la inflación, empujó a la Fed a subir las tasas en un año en que el mercado esperaba recortes. El diferencial con Banxico se redujo a un mínimo de 200 puntos base y el peso mexicano pasó de 18 a cerca de 20 unidades por dólar. Para una empresa instalada en México, eso se traduce en insumos importados más caros y en un inventario de seguridad que ahora se financia a una tasa más alta.',
 s:'El inventario de seguridad dejó de ser solo una decisión de nivel de servicio: hoy también es una decisión financiera.'},
{t:'Un comercio sostenido por un solo pilar',c:['Auge de inversión en IA','47% del crecimiento del comercio','70% de la memoria para la IA','Autos y celulares sin memoria','Crisis en Nvidia'],
 p:'Las cifras que salvaron el año tienen un origen muy concentrado: semiconductores y servidores. El mismo auge que sostuvo el comercio dejó sin memoria al resto de la industria. Los once días que Nvidia pasó sin su fundador, sumados a dos meses de ventas en las acciones de IA, mostraron hasta qué punto todo descansa en una sola apuesta.',
 s:'Detrás de un agregado resiliente se esconde una dependencia sectorial que casi nadie había modelado.'},
{t:'Más que el arancel, pesó la ley',c:['IEEPA anulada','Sección 122 temporal','Sección 301 duradera','Reembolsos pendientes','Contratos recalculados'],
 p:'Según CaixaBank Research, el arancel efectivo promedio de Estados Unidos bajó en marzo a menos de 7%, su nivel más bajo desde la primavera de 2025. La paradoja es que la tasa bajaba mientras la incertidumbre crecía: el fundamento legal cambió tres veces en cinco meses y abrió un frente de reembolsos que aún no se cierra.',
 s:'El riesgo arancelario de 2027 es jurídico y procesal: se gestiona desde comercio exterior y el área legal, no solo desde compras.'},
{t:'Relocalización en pausa: crecen los que ya estaban',c:['T-MEC sin renovar','Aranceles mexicanos a Asia','IED récord','Inversión nueva a la baja','Sección 301 contra México'],
 p:'México captó una inversión récord, pero casi nueve de cada diez dólares del primer semestre fueron utilidades reinvertidas por empresas ya instaladas; la inversión nueva cayó alrededor de 42% hasta septiembre. Al mismo tiempo, el país se alineó con Washington al gravar las importaciones asiáticas y, aun así, recibió en diciembre una investigación por presunta sobrecapacidad.',
 s:'La relocalización no se detuvo, pero entró en compás de espera: quien ya está, crece; quien venía, aguarda a julio de 2027.'},
{t:'La bonanza naviera siembra su propio exceso',c:['Desvíos por Ormuz y el mar Rojo','Fletes al doble','Ganancias extraordinarias','Pedidos récord de buques','Exceso de oferta en 2027'],
 p:'Las disrupciones absorbieron capacidad y dispararon las tarifas; esas ganancias financiaron una cartera de pedidos equivalente a cerca del 46% de la flota actual. Con el regreso a Suez previsto para el primer trimestre, BIMCO anticipa que la oferta de buques crecerá muy por encima de la demanda.',
 s:'Quien firme hoy contratos largos al precio de diciembre podría estar pagando la cresta de un ciclo que ya empezó a revertirse.'},
{t:'América, retaguardia de Norteamérica',c:['Venezuela bajo control estadounidense','Puertos de Panamá recuperados','México frente a Asia','Virajes políticos','Rutas y energía hacia el norte'],
 p:'Mientras el golfo Pérsico se cerraba, Washington aseguró su entorno inmediato: el petróleo venezolano rumbo a sus refinerías, las terminales del canal fuera de manos chinas y un socio mexicano que adoptó su lógica arancelaria. Para América Latina, esto abre oportunidades como proveedora, pero también profundiza su dependencia política.',
 s:'En 2027, el riesgo país en la región también se medirá por su cercanía con Washington o con Pekín.'},
{t:'El dinero caro deja a la IA en el laboratorio',c:['Tasas al alza','Retorno exigido en menos de un año','Pilotos aislados','Sistemas heredados','Menos puestos de entrada'],
 p:'De acuerdo con Gartner, el 59% de las organizaciones de cadena de suministro espera recuperar su inversión en IA en menos de un año, el 62% trabaja en casos aislados y apenas el 17% tiene un enfoque de transformación. Además, el 55% prevé contratar menos perfiles de nivel inicial. Con el capital caro, se financia lo inmediato, no lo estructural.',
 s:'El mayor riesgo de 2027 no es rezagarse en IA, sino quedarse sin la cantera de planeadores capaces de supervisarla.'}
];
document.getElementById('cx').innerHTML=X.map((x,i)=>`<article class="cross"><div class="pg">${[0,1,2,3,4,5,6].map(j=>`<i class="${j<i?'d':j==i?'on':''}"></i>`).join('')}</div><div class="ch"><div class="n">${i+1}</div><h3>${x.t}</h3></div><ul class="chain">${x.c.map(v=>`<li>${v}</li>`).join('')}</ul><div class="viz">${document.getElementById('viz'+(i+1)).innerHTML}</div><p>${x.p}</p><div class="so"><b>Lo que significa para la cadena</b><p>${x.s}</p></div></article>`).join('');

const S=[
['OMC, Global Trade Outlook and Statistics, actualización de octubre de 2026','https://www.wto.org/english/res_e/publications_e/global-trade-outlook-and-statistics_e.htm'],
['FMI, Perspectivas de la economía mundial, octubre de 2026','https://www.imf.org/en/publications/weo/issues/2026/10/13/world-economic-outlook-october-2026'],
['Drewry, World Container Index, 17 de diciembre de 2026','https://www.drewry.co.uk/world-container-index-assessed-by-drewry'],
['Strait Insider, cronología del estrecho de Ormuz en 2026','https://straitinsider.com/strait-of-hormuz/timeline/'],
['CSIS, Evolution of Energy Markets in 2026','https://www.csis.org/analysis/evolution-energy-markets-2026-supply-bottlenecks-and-search-problem-free-barrels'],
['Forbes, What Oil Markets Got Wrong Twice About Hormuz in 2026','https://www.forbes.com/sites/guneyyildiz/2026/12/20/what-oil-markets-got-wrong-twice-about-hormuz-in-2026/'],
['Khaleej Times / Reuters, Has the oil industry cracked the Hormuz chokepoint?','https://www.khaleejtimes.com/business/energy/has-the-oil-industry-cracked-the-hormuz-chokepoint'],
['S&P Global, Venezuela\'s oil industry after US seizes Maduro','https://www.spglobal.com/energy/en/news-research/latest-news/crude-oil/010326-factbox-venezuelas-oil-industry-is-operating-after-us-seizes-maduro'],
['Marine Link, Venezuelan oil exports increase to 800,000 bpd','https://www.marinelink.com/news/venezuelan-oil-exports-increase-bpd-535166'],
['EY, US Supreme Court rules IEEPA does not authorize tariffs','https://globaltaxnews.ey.com/news/2026-0486'],
['Morgan Lewis, US Administration Rebuilds Global Tariff Program Under Section 301','https://www.morganlewis.com/pubs/2026/07/us-administration-rebuilds-global-tariff-program-under-section-301'],
['CaixaBank Research, El nuevo escenario de aranceles en EE. UU.','https://www.caixabankresearch.com/es/economia-y-mercados/actividad-y-crecimiento/nuevo-escenario-aranceles-ee-uu-edicion-vuelta-al-cole'],
['COMCE Sur, Resultados de la Revisión Conjunta del T-MEC','https://www.comce-sur.org.mx/blog/croce-7/resultados-de-la-revision-conjunta-del-t-mec-01-julio-2026-25'],
['Lexis / Bloomberg, México y EE. UU. buscan un acuerdo arancelario','https://www.lexis.com.ec/noticias/mexico-y-ee-uu-buscan-un-acuerdo-arancelario-antes-de-fin-de-ano'],
['Expansión, Aranceles de México a China y países sin TLC','https://expansion.mx/economia/2026/01/01/adios-gangas-chinas-mexico-activa-nuevos-aranceles'],
['Expansión, IED récord en el primer semestre de 2026','https://expansion.mx/economia/2026/08/24/ied-mexico-record-primer-semestre-2026'],
['Mexico News Daily, Record FDI through September','https://mexiconewsdaily.com/news/mexico-record-fdi-january-september/'],
['BBVA Research, Situación México, diciembre de 2026','https://www.bbvaresearch.com/publicaciones/situacion-mexico-diciembre-2026/'],
['Banco de México, anuncio de política monetaria del 17 de diciembre de 2026','https://www.banxico.org.mx/'],
['El CEO, Banxico deja la tasa en 6.25%','https://elceo.com/economia/banxico-deja-tasa-en-6-25-ultima-reunion-2026-jonathan-heath-voto-disidente/'],
['La República, La Reserva Federal sube su tasa a 4.25%','https://www.larepublica.co/globoeconomia/reserva-federal-subio-su-tasa-de-interes-a-4-25-ante-presiones-inflacionarias-4543587'],
['Deloitte Insights, Why the memory chip crunch is greater than expected','https://www.deloitte.com/us/en/insights/industry/technology/why-memory-chip-crunch-is-greater-than-expected.html'],
['SupplyChainBrain, AI Boom Leaves Consumer Tech Fighting for Memory','https://www.supplychainbrain.com/technology/all-technology/article/15882831/ai-boom-leaves-consumer-tech-fighting-for-memory'],
['NVIDIA, NVIDIA Announces CEO Transition','https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition'],
['Gartner, pronóstico de software de cadena de suministro con IA agéntica','https://www.gartner.com/en/newsroom/press-releases/2026-04-07-gartner-forecasts-supply-chain-management-software-with-agentic-ai-will-grow-to-53-billion-in-spend-by-2030'],
['CCJ / Gartner, Fragmented AI implementation prevents scalability','https://www.ccjdigital.com/technology/artificial-intelligence/article/15832469/ai-implementation-strategy-why-fragmentation-blocks-scalability'],
['Benchmark Minerals, China\'s rare earth export controls after Trump–Xi summit','https://source.benchmarkminerals.com/article/china-s-rare-earth-export-controls-show-little-sign-of-easing-after-trump-xi-summit'],
['Al Jazeera, How are ships getting through Bab al-Mandeb','https://aljazeera.com/news/2026/12/5/how-are-ships-getting-through-bab-al-mandeb-despite-houthi-threat'],
['Seatrade Maritime, Full Suez return expected by Q1 2027','https://www.seatrade-maritime.com/containers/full-suez-return-for-container-carriers-expected-by-q1-2027'],
['Container News / BIMCO, Significant oversupply in 2027 and 2028','https://container-news.com/bimco-warns-of-significant-container-shipping-oversupply-in-2027-and-2028/'],
['Holland & Knight, Suspected cyberattacks on ships','https://www.hklaw.com/en/insights/publications/2026/12/suspected-cyberattacks-ships-raise-operational-commercial-risks'],
['Inbound Logistics, Cybercrime at the Ports','https://www.inboundlogistics.com/articles/takeaways-shaping-the-future-of-the-global-supply-chain-0726/'],
['GEP, Global Supply Chain Volatility Index, noviembre de 2026','https://www.gep.com/knowledge-bank/global-supply-chain-volatility-index'],
['La República, Panamá toma el control de los puertos de CK Hutchison','https://www.larepublica.co/globoeconomia/panama-toma-el-control-de-los-dos-puertos-que-operaba-ck-hutchison-y-escala-la-disputa-con-china-4334641'],
['Asia News Network, A year of Trump–Xi diplomacy draws to a close','https://asianews.network/a-year-of-trump-xi-diplomacy-draws-to-a-close-will-the-calm-hold/'],
['Telemundo / AP, Los demócratas ganan el Congreso','https://www.telemundo.com/noticias/noticias-telemundo/elecciones-estados-unidos-2026/los-democratas-arrebatan-el-senado-a-los-republicanos-y-sacuden-el-pod-rcna607372'],
['El Observador, Lula, reelegido para un cuarto mandato','https://www.elobservador.com.uy/lula-fue-reelegido-un-cuarto-mandato-y-flavio-bolsonaro-anuncio-que-pedira-anular-las-elecciones-n6061651'],
['Univision, De la Espriella gana la presidencia de Colombia','https://www.univision.com/noticias/america-latina/un-giro-a-la-derecha-en-colombia-abelardo-de-la-espriella-gana-la-presidencia-en-una-cerrada-jornada-electoral'],
['RFE/RL, Defying the US, Iran is cementing its control over the Strait of Hormuz','https://www.rferl.org/a/iran-strait-of-hormuz-toll-defying-united-states/33761865.html'],
['The Jerusalem Post, Iran launches the Persian Gulf Strait Authority','https://jpost.com/middle-east/iran-news/article-896582'],
['SBS / Reuters, Mojtaba Khamenei y el control del estrecho de Ormuz','https://sbs.com.au/news/article/iran-us-middle-east-war-strait-of-hormuz/oq3pavhw9'],
['Journal Arta, US midterm results leave Democrats with 260 House seats','https://journalarta.com/en/2026/12/16/us-midterm-results-louisiana-runoffs-house-majority/'],
['NPR / OPB, Democrats win full control of Congress','https://www.opb.org/article/2026/11/04/2026-midterms-democrats-win-the-senate/'],
['CIDOB, El mundo en 2027: diez temas que marcarán la agenda internacional','https://www.cidob.org/publicaciones/mundo-2027-diez-temas-marcaran-agenda-internacional'],
['Rankia Pro, Elecciones 2027 y mercados','https://rankiapro.com/es/insights/elecciones-2027-mercados-inversores/'],
['China Daily / Xinhua, estado de las negociaciones sobre Ucrania','https://www.chinadailyhk.com/article/643886'],
['IBTimes, Russia confirms New Year truce','https://www.ibtimes.co.uk/kremlin-putin-proposed-ukraine-ceasefires-new-year-christmas-1838306'],
['La República / El Economista, Riesgos del proceso electoral de México para 2027','https://www.larepublica.co/globoeconomia/violencia-e-injerencia-politica-de-partidos-amenazan-proceso-electoral-de-mexico-para-2027-4467095'],
['Cartografía de los mapas: Natural Earth, vía world-atlas','https://github.com/topojson/world-atlas'],
['EIA, Europe Brent Spot Price FOB (serie mensual RBRTE)','https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=m&n=pet&s=rbrte'],
['EIA, Short-Term Energy Outlook, diciembre de 2026','https://www.eia.gov/outlooks/steo/'],
['CEPAL, Balance Preliminar de las Economías de América Latina y el Caribe 2026','https://repositorio.cepal.org/server/api/core/bitstreams/d33b1112-5681-499a-ae61-1980496134f8/content'],
['Bloomberg Línea, Crecimiento por país según la CEPAL','https://www.bloomberglinea.com/economia/los-paises-de-america-latina-que-cerraran-2026-con-mayor-y-menor-crecimiento-segun-ultimo-balance-de-la-cepal/'],
['INEGI, Balanza Comercial de Mercancías de México, octubre de 2026 (vía Expansión)','https://expansion.mx/economia/2026/11/27/exportaciones-mexico-record-octubre-2026'],
['INEGI, PIB del tercer trimestre de 2026 (vía Excélsior)','https://www.excelsior.com.mx/finanzas/pib-crece-3-3-anual-con-0-9-tercer-trimestre-inegi'],
['INEGI, INPC de noviembre de 2026 (vía México, ¿cómo vamos?)','https://mexicocomovamos.mx/wp-content/uploads/2026/12/20261209_PublicacionMCV_inflacion_Nov26.docx-1.pdf'],
['Expansión, Récord de IED en el primer trimestre de 2026','https://expansion.mx/economia/2026/05/25/datos-clave-record-de-ied-logro-mexico-primer-trimestre-2026'],
['OilPrice, HSBC eleva su pronóstico del Brent','https://oilprice.com/Latest-Energy-News/World-News/HSBC-Raises-2026-Brent-Forecast-to-90-as-Hormuz-Crisis-Drags-On.amp.html'],
['El Nacional, Dólar FIX de cierre de 2026: Banxico lo fija en 20.0343 pesos','https://www.elnacionaldiario.com/principal/dolar-fix-cierre-2026-banxico/'],
['Global Oil Shock, Brent Crude Price: $90.33 Close as Trump Weighs Iran Strikes','https://globaloilshock.com/en/news/brent-crude-price-trump-iran-strikes-red-sea-mines-31-december-2026/'],
['Infobae / EFE, Tregua de Año Nuevo entre Rusia y Ucrania: sin misiles pero con denuncias de violaciones','https://www.infobae.com/america/agencias/2026/12/31/tregua-de-ano-nuevo-entre-rusia-y-ucrania-sin-misiles-pero-con-denuncias-de-violaciones/'],
['Infobae, Estados Unidos lanzó una operación en La Habana contra objetivos militares','https://www.infobae.com/estados-unidos/2026/12/28/estados-unidos-lanzo-una-operacion-militar-en-la-habana-contra-objetivos-militares-del-regimen-cubano/']
];
document.getElementById('src').innerHTML=S.map(([t,u])=>`<li><a href="${u}">${t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</a></li>`).join('');

/* Edición web: filtros de la cronología */
(function(){var f=document.getElementById('tlf'),ol=document.getElementById('tl'),n=document.getElementById('tln');if(!f||!ol)return;
var cur='all',ks=['all'].concat(Object.keys(N));
f.innerHTML=ks.map(function(k){return '<button type="button" data-k="'+k+'" aria-pressed="'+(k==='all')+'" style="--c:'+(k==='all'?'#17201c':C[k])+'">'+(k==='all'?'Todo el año':N[k])+'</button>'}).join('');
function ap(){var c=0;[].forEach.call(ol.children,function(li){var s=cur==='all'||li.getAttribute('data-k')===cur;li.hidden=!s;if(s)c++});
[].forEach.call(f.children,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-k')===cur)});
n.textContent=cur==='all'?c+' hitos del año':c+' hitos de '+N[cur].toLowerCase()}
f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cur=b.getAttribute('data-k');ap()});ap()})();
/* Edición web: calculadora de costo financiero del inventario */
(function(){var g=function(i){return document.getElementById(i)};if(!g('calc'))return;
var REF={usd:[3.75,4.25,'la Reserva Federal'],mxn:[7.00,6.25,'el Banco de México']},FX0=18;
var mx=function(v){return v.toLocaleString('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0})};
var pc=function(v){return v.toFixed(2).replace(/0$/,'')+'%'};
function run(){var inv=Math.max(0,parseFloat(g('c_inv').value)||0),sp=Math.max(0,parseFloat(g('c_sp').value)||0),fx=Math.max(0,parseFloat(g('c_fx').value)||0),cur=g('c_cur').value,r=REF[cur];
var a=inv*FX0*(r[0]+sp)/100,b=inv*fx*(r[1]+sp)/100,d=b-a,p=a>0?d/a*100:0,dv=FX0>0?(fx/FX0-1)*100:0;
g('c_a').textContent=mx(a);g('c_a2').textContent='Tasa de '+pc(r[0]+sp)+' · '+FX0.toFixed(2)+' pesos por dólar';
g('c_b').textContent=mx(b);g('c_b2').textContent='Tasa de '+pc(r[1]+sp)+' · '+fx.toFixed(2)+' pesos por dólar';
g('c_d').textContent=(d>=0?'+':'−')+mx(Math.abs(d))+' al año';
var t=(d>=0?'Un aumento de ':'Una baja de ')+Math.abs(p).toFixed(1)+'%. ';
if(cur==='usd')t+='Sube la tasa en dólares y sube el dólar: los dos factores empujan en el mismo sentido.';
else t+=(d>=0?'Aunque '+r[2]+' bajó su tasa, el mismo inventario vale '+dv.toFixed(1)+'% más en pesos, y eso pesa más.':'La baja de la tasa de '+r[2]+' compensa el movimiento del tipo de cambio.');
g('c_d2').textContent=t}
['c_inv','c_sp','c_fx','c_cur'].forEach(function(i){g(i).addEventListener('input',run);g(i).addEventListener('change',run)});
g('calc').addEventListener('submit',function(e){e.preventDefault()});run()})();
}

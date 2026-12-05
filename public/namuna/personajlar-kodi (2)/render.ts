import { CharacterConfig, DrawContext, Point2D } from '../../core/types';
import { computeSkeleton } from '../../core/skeleton';
import { getPose } from '../../poses/poseRegistry';
import { getProp } from '../../props/propRegistry';
import { INVESTIGATION_CAST, InvestigationType } from './catalog';

const ink = '#202733';
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]!));
const finite = (n: number) => Number.isFinite(n) ? n : 0;

/** Shared SVG geometry for the editor, storybook mode and exports. */
export function investigationMarkup(config: CharacterConfig): string {
  const c = INVESTIGATION_CAST[config.type as InvestigationType];
  if (!c) return '';
  const j = computeSkeleton(getPose(config.pose).getJoints(1), 1, false);
  const h = j.head, hip = j.hip, neck = j.neck;
  const path = (d: string, fill: string, width = 1.5) => `<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="${width}" stroke-linejoin="round"/>`;
  const circle = (x: number, y: number, r: number, fill: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${ink}" stroke-width="1"/>`;
  const limb = (a: Point2D, b: Point2D, color: string, w: number) => `<path d="M${a.x} ${a.y}L${b.x} ${b.y}" fill="none" stroke="${ink}" stroke-width="${w+2}" stroke-linecap="round"/><path d="M${a.x} ${a.y}L${b.x} ${b.y}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><path d="M${a.x-2} ${a.y}L${b.x-2} ${b.y}" fill="none" stroke="#ffffff" opacity=".10" stroke-width="2"/>`;
  const detail = (markup: string, x: number, y: number) => `<g transform="translate(${x} ${y})" stroke-linecap="round" stroke-linejoin="round">${markup}</g>`;
  let body = '';
  for (const side of ['left', 'right'] as const) {
    const knee = j[`${side}Knee`], foot = j[`${side}Foot`];
    body += `<g data-part="${side}-leg">${limb({x:hip.x+(side==='left'?-11:11), y:hip.y}, knee,c.pants,15)}${limb(knee,foot,c.pants,12)}${path(`M${foot.x-6} ${foot.y-3}l12 0 7 10-22 0Z`,'#292932')}</g>`;
  }
  // Tailoring, kneecap folds and shoes remain attached to the pose joints.
  for (const side of ['left','right'] as const) {
    const k=j[`${side}Knee`], f=j[`${side}Foot`];
    body += detail(`<path d="M-5-7l8 3-6 3m-1 5l7 2" fill="none" stroke="#122131" stroke-opacity=".5" stroke-width="1"/>`,k.x,k.y);
    const sneaker=c.kind==='longHair'||c.kind==='bobHair';
    body += detail(`<path d="M-7-5L5-5 8 0Q15 1 16 7L-8 7Z" fill="${sneaker?'#d6dce0':'#33313b'}" stroke="#17202c" stroke-width="1.3"/><path d="M-8 7h24v3H-8Z" fill="${sneaker?'#f4efe3':'#111c28'}"/><path d="M-3-3l8 1m-8 2l8 1m-8 2l8 1" stroke="${sneaker?'#8a929a':'#9e9388'}" stroke-width=".8"/><path d="M9 2q5 0 5 3" stroke="#fff" opacity=".25" fill="none"/>`,f.x,f.y);
  }
  const longHair = c.kind === 'longHair' || c.kind === 'lab';
  if (longHair || c.kind === 'bobHair') body += path(`M${h.x-22} ${h.y}Q${h.x-29} ${h.y-32} ${h.x} ${h.y-27}Q${h.x+28} ${h.y-28} ${h.x+23} ${h.y+14}L${h.x+26} ${h.y+(longHair?50:27)}L${h.x-26} ${h.y+(longHair?50:27)}Z`,c.hair);
  body += limb(neck,h,c.skin,12);
  const ls=j.leftShoulder, rs=j.rightShoulder;
  const hem = hip.y + (c.kind==='judge'?35:c.kind==='lab'?16:5);
  body += `<g data-part="torso">${path(`M${ls.x} ${ls.y-3}Q${neck.x} ${neck.y-4} ${rs.x} ${rs.y-3}L${hip.x+23} ${hem}Q${hip.x} ${hem+5} ${hip.x-23} ${hem}Z`,c.coat)}${path(`M${hip.x+5} ${neck.y+3}L${hip.x+20} ${hem}L${hip.x+8} ${hem}Z`,'#000000',0).replace('fill="#000000"','fill="#000000" opacity=".12"')}</g>`;
  if (['suit','chief','officer','lab','judge'].includes(c.kind)) {
    body += path(`M${neck.x-11} ${neck.y+3}L${neck.x} ${neck.y+23}L${neck.x+11} ${neck.y+3}Z`,c.kind==='lab'?'#65a8b4':'#e9e9e4');
    if(c.kind!=='lab' && c.kind!=='judge') body += path(`M${neck.x} ${neck.y+12}l-4 7 3 22 5-2-2-20 3-5Z`,'#344456');
    body += path(`M${ls.x+3} ${ls.y+3}L${neck.x-8} ${neck.y+29}L${hip.x-3} ${hem-3}M${rs.x-3} ${rs.y+3}L${neck.x+8} ${neck.y+29}`,'none',1);
  } else body += path(`M${neck.x-12} ${neck.y+4}Q${neck.x} ${neck.y+20} ${neck.x+12} ${neck.y+4}M${neck.x} ${neck.y+14}L${hip.x} ${hem}`,'none',1);
  if (['chief','officer','suit'].includes(c.kind)) body += path(`M${rs.x-12} ${rs.y+17}l6-3 6 3-1 8-5 4-5-4Z`,c.accent);
  if (c.kind==='chief') body += path(`M${ls.x} ${ls.y}l12 2M${rs.x-12} ${rs.y+2}l12-2`,'none',4).replace(`stroke="${ink}"`,`stroke="${c.accent}"`);
  if (c.kind==='agent') body += `<text x="${neck.x}" y="${neck.y+34}" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="${c.accent}">FBI</text>`;
  if (c.kind==='lab') body += `<rect x="${rs.x-15}" y="${rs.y+24}" width="12" height="16" rx="2" fill="white" stroke="${ink}"/><path d="M${rs.x-12} ${rs.y+29}h6m-6 4h6" stroke="${c.accent}" stroke-width="2"/>`;
  if (['chief','officer','agent'].includes(c.kind)) body += `<rect x="${hip.x-22}" y="${hip.y-3}" width="44" height="6" rx="2" fill="#202832"/><rect x="${hip.x-4}" y="${hip.y-4}" width="8" height="8" fill="${c.accent}"/>`;
  // Distinct costume construction for each occupation.
  let outfit='';
  if(c.kind==='suit') outfit=`<path d="M-18-58l10 5 7 38-15-17 5-6-9-7ZM18-58l-10 5-7 38 15-17-5-6 9-7Z" fill="#73808e" stroke="#263748"/><path d="M-19-16h13v5h-13m26-2h11v5H7" fill="#354458" stroke="#8b96a1" stroke-width=".6"/><path d="M-17-42h9v3h-9" stroke="#d2c6b3" stroke-width="1"/><circle cx="1" cy="-11" r="1.4" fill="#d4b36e"/><path d="M-20-4q7 2 14 0M8 0q6 1 11-1" fill="none" stroke="#8e9ba5" stroke-width=".6"/>`;
  if(['chief','officer'].includes(c.kind)) outfit=`<path d="M-19-35h14v16h-14ZM5-35h14v16H5Z" fill="#28445e" stroke="#61788a" stroke-width=".7"/><path d="M-19-35l7 5 7-5m10 0l7 5 7-5" fill="none" stroke="#99a9b6" stroke-width=".7"/><circle cx="-12" cy="-29" r="1" fill="#d6bd7c"/><circle cx="12" cy="-29" r="1" fill="#d6bd7c"/><path d="M0-39v34" stroke="#0f2337" stroke-width="2"/><path d="M0-36v30" stroke="#c4b17e" stroke-width="1.5" stroke-dasharray="1 7"/><rect x="-17" y="-43" width="12" height="4" rx=".6" fill="#d4bd84"/><path d="M-15-41h8" stroke="#4e4835" stroke-width=".8"/><rect x="17" y="-8" width="9" height="16" rx="2" fill="#152534" stroke="#677482"/><rect x="-27" y="-9" width="9" height="17" rx="2" fill="#152534" stroke="#677482"/><path d="M-23-9v-7m-2 12h4m-4 3h4" stroke="#8795a0" stroke-width="1"/>`;
  if(c.kind==='chief') outfit+=`<path d="M-18-57h10m-10 3h10m16-3h10m-10 3h10" stroke="#dec17d" stroke-width="2"/><rect x="6" y="-44" width="4" height="3" fill="#a65955"/><rect x="10" y="-44" width="4" height="3" fill="#76a2af"/><rect x="14" y="-44" width="4" height="3" fill="#d7c283"/>`;
  if(c.kind==='agent') outfit=`<path d="M-18-55l8-4v11h20v-11l8 4 3 48h-42Z" fill="#26394a" stroke="#111f2c" stroke-width="1.5"/><path d="M-16-53v13m32-13v13" stroke="#5b6b74" stroke-width="5"/><text x="0" y="-33" text-anchor="middle" fill="#e8c978" font-family="Arial" font-size="11" font-weight="bold">FBI</text><path d="M-17-25h14v13h-14Zm20 0h14v13H3Z" fill="#304b5a" stroke="#829194" stroke-width=".6"/><path d="M-14-21h8m12 0h8m-28 5h8m12 0h8" stroke="#172a38" stroke-width="1.5"/><rect x="-22" y="-53" width="7" height="13" rx="1" fill="#162635"/><path d="M-19-53v-7m-2 14h4m-4 3h4" stroke="#8e9ca2" stroke-width=".8"/>`;
  if(c.kind==='lab') outfit=`<path d="M-19-58l8 3 10 26-13-9 4-5-10-7m39-8l-8 3-10 26 13-9-4-5 10-7" fill="#fcfaf2" stroke="#96a7b1" stroke-width=".6"/><path d="M-19-12h13V3h-13ZM7-12h13V3H7Z" fill="#d3dce3" stroke="#93a4ae" stroke-width=".7"/><path d="M-16-15v8m3-9v9" stroke="#527d91" stroke-width="2"/><path d="M-5-47l5 18 6-18" fill="none" stroke="#3b7c8f" stroke-width="1.5"/><rect x="-5" y="-30" width="11" height="15" rx="1" fill="#fffaf0" stroke="#819aa9" stroke-width=".7"/><circle cx=".5" cy="-26" r="2" fill="#86a6b2"/><path d="M-3-22h7m-7 3h5" stroke="#5e8394" stroke-width=".7"/><path d="M0-10v23" stroke="#9aa9b3"/><path d="M1-8v18" stroke="#617d8c" stroke-width="1.5" stroke-dasharray="1 6"/>`;
  if(c.kind==='judge') outfit=`<path d="M-18-57l8 4-2 82h-7Zm36 0l-8 4 2 82h7Z" fill="#444451" stroke="#76717a" stroke-width=".6"/><path d="M-8-48l-2 78m18-78l2 78M-2-35v65m6-65v65" stroke="#141d2a" stroke-width="2"/><path d="M-7-54l7 8 7-8-3 18H-4Z" fill="#e9e5d9" stroke="#9ea3a4" stroke-width=".6"/><path d="M-4-46h8m-8 4h8" stroke="#b7b6b0" stroke-width=".6"/>`;
  if(c.kind==='casual') outfit=`<path d="M-18-56l10 3 8 12 8-12 10-3-5 17-13 4-13-4Z" fill="#59616e" stroke="#25313f"/><path d="M-7-42v18m14-18v18" stroke="#adb0b3" stroke-width="1"/><path d="M-14-18h28l5 13h-38Z" fill="#394654" stroke="#7a8490" stroke-width=".8"/><path d="M-15-14l5 5m25-5l-5 5" stroke="#172c3e"/>`;
  if(c.kind==='custody') outfit=`<path d="M-14-57l14 15 14-15-7 1-7 7-7-7Z" fill="#e39c5b" stroke="#77482f"/><path d="M-18-33h14v14h-14Z" fill="#b05f32" stroke="#e6a46c" stroke-width=".8"/><path d="M0-40V4" stroke="#82492e"/><path d="M-20-6H20" stroke="#e2a16b" stroke-width="1.3"/>`;
  if(c.kind==='longHair'||c.kind==='bobHair') {
    outfit=`<path d="M-12-58q12 14 24 0" fill="none" stroke="${c.accent}" stroke-width="3"/><path d="M-21 0h42" stroke="${c.accent}" stroke-width="4"/><path d="M-19-48v42m8-42v42m11-40v40m11-42v42m8-42v42" stroke="${c.accent}" stroke-opacity=".25" stroke-width=".7"/>`;
    for(let yy=-40;yy<-5;yy+=7) outfit+=`<path d="M-16 ${yy}l3 2 3-2m5 0l3 2 3-2m5 0l3 2 3-2" stroke="${c.accent}" stroke-opacity=".45" stroke-width=".6" fill="none"/>`;
    if(c.kind==='bobHair') outfit+=`<path d="M-10-55q10 18 20 0" fill="none" stroke="#e3bc78" stroke-width=".8"/><circle cx="0" cy="-42" r="2" fill="#e6bc74"/>`;
  }
  body+=detail(outfit,hip.x,hip.y);
  for (const side of ['left','right'] as const) {
    const a=j[`${side}Shoulder`], b=j[`${side}Elbow`], hand=j[`${side}Hand`];
    body += `<g data-part="${side}-arm">${limb(a,b,c.coat,16)}${limb(b,hand,c.coat,13)}${circle(hand.x,hand.y,5,c.kind==='lab'?'#8bd1dc':c.skin)}</g>`;
  }
  for (const side of ['left','right'] as const) {
    const a=j[`${side}Elbow`], hand=j[`${side}Hand`];
    const angle=Math.atan2(hand.y-a.y,hand.x-a.x)*180/Math.PI-90;
    const skin=c.kind==='lab'?'#8bd1dc':c.skin;
    body+=`<g transform="translate(${hand.x} ${hand.y}) rotate(${angle})"><path d="M-6-10h12v7H-6Z" fill="${c.kind==='suit'?'#dddeda':c.coat}" stroke="#243543" stroke-width=".7"/><path d="M-4-3h8l2 7-1 6-2 2-6-1-2-5-2-2 1-3 2 1Z" fill="${skin}" stroke="#634d45" stroke-width=".7"/><path d="M0 4v6m3-6v6m-6-7l1 5" fill="none" stroke="#835e4d" stroke-opacity=".6" stroke-width=".5"/><circle cx="3" cy="-7" r=".8" fill="${c.accent}"/></g>`;
    body+=detail(`<path d="M-5-3l8 2m-7 3l6 2" fill="none" stroke="#101c2a" stroke-opacity=".4" stroke-width=".7"/>`,a.x,a.y);
    if(side==='left'&&c.kind==='suit') body+=detail(`<rect x="-6" y="-12" width="12" height="5" rx="2" fill="#b8b9b1"/><circle cy="-9.5" r="3" fill="#1b2b3c" stroke="#d3cbb9" stroke-width=".8"/><path d="M0-11v2h2" stroke="#e9debe" stroke-width=".6" fill="none"/>`,hand.x,hand.y);
  }
  const face = config.expression || 'neutral';
  const ey=h.y-2;
  body += `<g data-part="head">${circle(h.x-21,h.y+2,4,c.skin)}${circle(h.x+21,h.y+2,4,c.skin)}${path(`M${h.x-20} ${h.y-10}Q${h.x-22} ${h.y-26} ${h.x} ${h.y-24}Q${h.x+22} ${h.y-24} ${h.x+20} ${h.y-6}L${h.x+17} ${h.y+12}Q${h.x} ${h.y+30} ${h.x-17} ${h.y+12}Z`,c.skin)}${path(`M${h.x-21} ${h.y-3}L${h.x-22} ${h.y-17}Q${h.x-12} ${h.y-32} ${h.x+12} ${h.y-24}L${h.x+23} ${h.y-12}L${h.x+20} ${h.y+1}L${h.x+13} ${h.y-14}Q${h.x-3} ${h.y-6} ${h.x-14} ${h.y-14}Z`,c.hair)}`;
  body+=detail(`<path d="M14-12q7 8 2 23L4 21 0 20Q14 13 12 0Z" fill="#805849" opacity=".17"/><path d="M-16 7q4 4 8 2m16 0q4 2 8-2" fill="none" stroke="#a97058" stroke-opacity=".45" stroke-width=".7"/><path d="M-21 0l2 3-2 3m42-6l-2 3 2 3" fill="none" stroke="#9d6e57" stroke-width=".6"/>`,h.x,h.y);
  // Swept strands and directional hair highlights vary by character.
  let hairLines='';
  for(let i=0;i<7;i++) hairLines+=`<path d="M${-17+i*5} -15q${c.kind==='casual'||c.kind==='custody'? -5:6} -9 ${10-i*2} -9" fill="none" stroke="#f6dab2" stroke-opacity=".19" stroke-width=".8"/>`;
  if(longHair||c.kind==='bobHair') for(const sign of [-1,1]) hairLines+=`<path d="M${sign*19} -12q${sign*4} 12 ${sign*2} 28t${sign*2} ${longHair?23:8}" fill="none" stroke="#f0cda7" stroke-opacity=".4" stroke-width="1"/>`;
  body+=detail(hairLines,h.x,h.y);
  if(c.kind==='suit') body+=detail(`<path d="M-16 10q16 19 32 0l-4 10q-12 11-24 0Z" fill="#4d3f39" opacity=".22"/><path d="M-9 15l1 2m3 1l1 2m3 0v2m4-3l-1 2m4-5l-1 2" stroke="#594335" stroke-width=".5"/>`,h.x,h.y);
  if(c.kind==='chief'||c.kind==='judge') body+=detail(`<path d="M-8-9q8-2 16 0m-23 13l-3 2m33-2l3 2m-29 6l-2 5m22-5l2 5" stroke="#9d725b" fill="none" stroke-width=".6"/><path d="M-18-14l-1 8m37-8l1 8" stroke="#c5c5c1" stroke-width="2"/>`,h.x,h.y);
  for(const dx of [-8,8]) body += `<ellipse cx="${h.x+dx}" cy="${ey}" rx="4" ry="${face==='scared'||face==='surprised'?5:3}" fill="#fff8ed"/>${circle(h.x+dx,ey,1.8,'#28394b')}`;
  for(const dx of [-8,8]) body+=detail(`<circle cx="${dx-.5}" cy="-2.7" r=".6" fill="white"/><path d="M${dx-4}-3q4-3 8 0" fill="none" stroke="#513d37" stroke-width=".7"/>`,h.x,h.y);
  if(c.kind==='longHair'||c.kind==='bobHair') body+=detail(`<circle cx="-21" cy="8" r="1.8" fill="#e8c47b"/><circle cx="21" cy="8" r="1.8" fill="#e8c47b"/>`,h.x,h.y);
  const tilt=face==='angry'?3:face==='sad'?-3:0;
  body += path(`M${h.x-13} ${ey-7-tilt}l9 ${tilt}M${h.x+4} ${ey-7}l9 ${-tilt}`,'none',1.7);
  body += path(`M${h.x} ${ey+2}l-2 6 4 0`,'none',.8);
  body += ['scared','surprised','laughing'].includes(face) ? `<ellipse cx="${h.x}" cy="${h.y+14}" rx="4" ry="5" fill="#653d3e"/>` : path(`M${h.x-6} ${h.y+13}Q${h.x} ${h.y+(['happy','confident'].includes(face)?19:face==='sad'?8:13)} ${h.x+6} ${h.y+13}`,'none',1.4);
  if(c.kind==='lab'||c.kind==='judge') body += `<g fill="none" stroke="#334757" stroke-width="1.3"><circle cx="${h.x-8}" cy="${ey}" r="7"/><circle cx="${h.x+8}" cy="${ey}" r="7"/><path d="M${h.x-1} ${ey}h2"/></g>`;
  if(c.kind==='officer') body += path(`M${h.x-22} ${h.y-14}L${h.x-18} ${h.y-27}Q${h.x} ${h.y-34} ${h.x+18} ${h.y-27}L${h.x+22} ${h.y-14}Z`,c.coat)+path(`M${h.x-23} ${h.y-14}Q${h.x} ${h.y-5} ${h.x+24} ${h.y-14}Z`,'#202d3d')+circle(h.x,h.y-23,3,c.accent);
  body += '</g>';
  const s=finite(config.scale);
  return `<g aria-label="${esc(c.name)}" data-investigation-character="${config.type}" transform="translate(${finite(config.x)} ${finite(config.y)}) rotate(${finite(config.rotation)}) scale(${config.flipX?-s:s} ${s})">${body}</g>`;
}

export function drawInvestigationCharacter(ctx: DrawContext, config: CharacterConfig) {
  const root=ctx.svg.group();
  root.svg(investigationMarkup(config));
  const props=root.group().attr('transform', `translate(${config.x} ${config.y}) rotate(${config.rotation}) scale(${config.flipX?-config.scale:config.scale} ${config.scale})`);
  const j=computeSkeleton(getPose(config.pose).getJoints(1));
  if(config.prop && config.prop!=='none') getProp(config.prop)?.render({...ctx,svg:props},j.rightHand,{scale:1});
  if(config.headProp && config.headProp!=='none') getProp(config.headProp)?.render({...ctx,svg:props},j.head,{headRadius:22,scale:1});
  return root;
}

const motion=(cx:number,cy:number,a=2,d=4)=>`<animateTransform attributeName="transform" type="rotate" values="${-a} ${cx} ${cy};${a} ${cx} ${cy};${-a} ${cx} ${cy}" dur="${d}s" repeatCount="indefinite"/>`;
const rivets=(pts:number[][])=>pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#e4c88a" stroke="#4a392b" stroke-width="2"/>`).join('');
function shell(id:string,label:string,body:string){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="${label}"><defs><linearGradient id="${id}skin" x2=".8" y2="1"><stop stop-color="${id==='orc'?'#93ad68':'#d8ac82'}"/><stop offset=".5" stop-color="${id==='orc'?'#657c46':'#ad7558'}"/><stop offset="1" stop-color="${id==='orc'?'#364b38':'#684437'}"/></linearGradient><linearGradient id="${id}steel" x2=".6" y2="1"><stop stop-color="#a6b3ae"/><stop offset=".35" stop-color="#53696a"/><stop offset="1" stop-color="#24353e"/></linearGradient><linearGradient id="${id}gold" x2=".7" y2="1"><stop stop-color="#edcf83"/><stop offset=".4" stop-color="#b48a4d"/><stop offset="1" stop-color="#6c4d2e"/></linearGradient><radialGradient id="${id}bg"><stop stop-color="#34443f"/><stop offset="1" stop-color="#111e24"/></radialGradient></defs><g data-backdrop="true"><rect width="1280" height="720" fill="url(#${id}bg)"/><circle cx="640" cy="342" r="275" fill="none" stroke="#b49b65" stroke-opacity=".16"/><circle cx="640" cy="342" r="258" fill="none" stroke="#b49b65" stroke-opacity=".09"/><path d="M230 632H1050" stroke="#d0b584" opacity=".15"/></g><ellipse cx="646" cy="633" rx="268" ry="22" fill="#091317" opacity=".5"/><g stroke="#202733" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`}
function horseLeg(x:number,y:number,back=false){return `<g>${motion(x,y,back?2:-2,3.2)}<path d="M${x-23} ${y} Q${x-32} ${y+53} ${x-10} ${y+83} L${x-18} ${y+147} L${x+6} ${y+153} L${x+19} ${y+79} Q${x+29} ${y+35} ${x+23} ${y}Z" fill="${back?'#49382f':'#79503b'}"/><path d="M${x-19} ${y+136}l27 4 5 23q-18 10-42 0Z" fill="#292932"/><path d="M${x-12} ${y+43}l7 27-7 48" stroke="#bb8b5b" opacity=".45" fill="none"/><path d="M${x-22} ${y+90}l37 5-4 25-37-6Z" fill="url(#centaurgold)"/></g>`}
export function centaur(){return shell('centaur','Kentavr — o‘rmon qo‘riqchisi',`
<g><path d="M817 401Q929 407 939 500T967 573Q907 563 898 499T811 436Z" fill="#322a29">${motion(818,411,4,4)}</path>
${horseLeg(784,454,true)}${horseLeg(502,454,true)}
<path d="M460 352Q528 385 635 374Q772 348 828 404Q868 467 808 499Q741 525 644 493L529 477Q465 467 448 420Z" fill="url(#centaurskin)"/>
<path d="M553 401Q677 438 821 407M604 474Q723 504 799 471" fill="none" stroke="#6c4937"/><path d="M626 381Q643 429 620 490L661 496Q684 439 661 377Z" fill="#413833"/>
<path d="M638 387l15 1 5 78-18 1Z" fill="url(#centaurgold)"/>
${horseLeg(817,466)}${horseLeg(546,461)}
<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="3.2s" repeatCount="indefinite"/>
<path d="M429 232Q475 210 519 238L536 332 565 393Q504 427 449 391L451 322Z" fill="url(#centaurskin)"/>
<path d="M456 250Q478 268 500 251M455 292Q476 304 500 292M474 310v56M451 329l14 5M491 330l16-6" stroke="#80543f" fill="none"/>
<path d="M435 235L455 224 527 344 512 361Z" fill="#493b32"/><path d="M443 237L449 233 518 349" stroke="#bd985b" fill="none"/>
<path d="M440 365Q493 387 539 369L549 398Q497 422 445 396Z" fill="url(#centaurgold)"/><rect x="483" y="379" width="28" height="26" rx="4" fill="#263d3b" stroke="#dec17a"/><path d="M495 384l8 7-8 8-7-8Z" fill="#73b7a3"/>
<g>${motion(431,252,2,3.2)}<path d="M432 242Q405 233 391 261L368 322 391 335 427 285 448 272Z" fill="url(#centaurskin)"/><path d="M369 312L359 366Q358 389 378 391L397 329Z" fill="url(#centaursteel)"/><path d="M364 360l28 5M368 345l28 5" fill="none" stroke="#b48a4d"/><path d="M360 380q-6 22 9 29l18-5 2-21Z" fill="url(#centaurskin)"/>
<path d="M370 400L338 578" stroke="#64482f" stroke-width="12"/><path d="M337 575L324 617 350 596Z" fill="url(#centaursteel)"/><path d="M370 397L405 182" stroke="#a78652" stroke-width="10"/><path d="M403 185L395 147 418 105 428 151 410 186Z" fill="url(#centaursteel)"/><path d="M417 116l-12 63" stroke="#d9ddd0" stroke-width="2"/></g>
<g>${motion(520,250,-2,3.2)}<path d="M514 243Q541 229 555 255L577 315 557 333 525 284Z" fill="url(#centaurskin)"/><path d="M555 316l28-6 12 56-27 12Z" fill="url(#centaursteel)"/><path d="M564 329l22-5m-18 23 22-5" stroke="#d0aa65"/><path d="M569 372q-3 23 16 24l17-9-10-21Z" fill="url(#centaurskin)"/><path d="M580 379l2 11m7-14 2 10" stroke-width="2"/></g>
<path d="M414 230Q428 209 454 230L463 255 416 270 400 254Z" fill="url(#centaurgold)"/>${rivets([[418,250],[443,238],[452,251]])}
<path d="M458 183v47q21 18 40-1v-49" fill="url(#centaurskin)"/>
<path d="M445 137Q442 100 483 101Q521 106 516 151L504 190 480 206 455 185Z" fill="url(#centaurskin)"/>
<path d="M445 148L430 135 435 160 451 164M511 146l17-14-5 26-14 6" fill="url(#centaurskin)"/>
<path d="M445 153Q430 116 449 99Q480 75 509 107L517 146 502 139 497 118Q473 137 450 127Z" fill="#342c2b"/>
<path d="M449 170l14 14 16-5 19 1 11-15-5 31-24 22-24-20Z" fill="#43342d"/>
<path d="M456 144l13-2m16 0 14 3" fill="none" stroke-width="5"/><path d="M455 152q7-5 14 0m15 0q8-4 15 1" stroke="#e8dfc5" stroke-width="4"/><circle cx="463" cy="152" r="2" fill="#243e3a"/><circle cx="491" cy="153" r="2" fill="#243e3a"/><path d="M478 152l-5 17 9 2M469 184l15 1" fill="none" stroke-width="2"/>
<path d="M446 132q31-14 64 1" stroke="#c6a365" stroke-width="7"/><path d="M476 123l9 8-9 9-8-9Z" fill="#80b4a0" stroke="#e4c98a"/>
<path d="M451 108l10-8m0 17 17-14m20 8 8 11" stroke="#706052" stroke-width="2"/>
</g></g>`)}
export function orc(){return shell('orc','Ork — temir qalqonli jangchi',`
<g><path d="M548 451L537 542 548 606 589 607 611 483Z" fill="url(#orcskin)"/><path d="M653 475L678 608 718 605 727 534 697 449Z" fill="url(#orcskin)"/>
<path d="M537 534l55-4 9 68-64 10Z M675 532l48-3 8 77-54-5Z" fill="url(#orcsteel)"/><path d="M547 544l32-3 10 51-42 5Z M685 540l26-3 9 58-33-3Z" fill="#4e6265" stroke="#bb9b61"/>
<path d="M540 596L526 621Q524 636 546 637H603L598 606Z M676 602l-4 32h76q9-13-14-26l-16-11Z" fill="#292932"/><path d="M540 624h49m95 0h42" stroke="#7e8580"/>
<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="3.5s" repeatCount="indefinite"/>
<path d="M532 230Q625 195 705 232L729 346 696 466Q618 498 543 455L516 346Z" fill="url(#orcskin)"/>
<path d="M547 275Q579 302 610 277M638 279Q673 302 704 272M626 288l-3 59M571 325l26 9m52 1 28-10" fill="none" stroke="#415538"/>
<path d="M568 225l28-9 104 182-27 16Z" fill="#4b3b30"/><path d="M580 225l107 179" stroke="#b39760" stroke-width="3"/>${rivets([[595,255],[616,291],[636,325],[657,363]])}
<path d="M541 379Q627 404 711 376L704 417Q625 444 540 417Z" fill="#342f2c"/><path d="M539 389Q620 412 708 387" stroke="#b39157" fill="none"/><rect x="600" y="392" width="48" height="37" rx="5" fill="url(#orcgold)"/><path d="M612 400h23v19h-23Z" fill="#333d3a"/>
<path d="M546 422l36 9-7 80-43-19Z M588 430l35 6 7 83-47-5Z M635 434l35-7 18 79-46 12Z M680 423l24-8 21 72-30 20Z" fill="#57493c" stroke="#9a7a4c"/>
<g>${motion(531,267,2,3.5)}<path d="M535 246Q499 221 476 255L450 328Q451 350 478 356L520 307 550 277Z" fill="url(#orcskin)"/><path d="M455 332Q428 367 432 405L467 420 491 350Z" fill="url(#orcskin)"/><path d="M438 369l39 9-8 40-40-9Z" fill="url(#orcsteel)"/>${rivets([[442,386],[467,392]])}<path d="M433 406q-17 21 2 39l30-1 11-23-11-11Z" fill="url(#orcskin)"/>
<path d="M449 351L419 578" stroke="#382e29" stroke-width="19"/><path d="M449 349L465 239" stroke="#b1905b" stroke-width="16"/>
<path d="M462 256Q411 273 386 226Q381 294 400 324Q427 350 454 312L471 313Q499 340 530 316Q551 285 550 248Q518 275 471 257Z" fill="url(#orcsteel)"/><path d="M392 249Q393 311 420 323M540 268q-1 38-23 48" stroke="#c3cebe" stroke-width="5" fill="none"/><path d="M452 271l23 3-5 32-23-4Z" fill="url(#orcgold)"/>
</g>
<g>${motion(709,265,-2,3.5)}<path d="M700 240Q735 224 756 260L786 326 764 356 721 315 688 274Z" fill="url(#orcskin)"/><path d="M769 330l29 11 11 66-41 8-16-61Z" fill="url(#orcskin)"/>
<path d="M741 351Q788 327 848 351L862 449Q847 500 795 533Q739 508 723 461Z" fill="url(#orcsteel)" stroke="#bca06b" stroke-width="8"/><path d="M749 365l46-12 42 12 10 80q-8 38-52 70-44-24-56-61Z" fill="#35474b"/>
<path d="M795 359v151M740 435h105" stroke="#8d9b90" stroke-width="9"/><circle cx="793" cy="430" r="28" fill="url(#orcgold)"/><path d="M777 430l16-20 16 20-16 22Z" fill="#bac6b5"/>${rivets([[749,373],[832,373],[742,460],[841,457],[795,500]])}</g>
<path d="M481 235Q511 201 551 224L563 263 524 292 475 271Z M679 222Q720 198 752 228L768 264 722 287 684 263Z" fill="url(#orcsteel)" stroke="#ad905c" stroke-width="5"/>
<path d="M489 232l-9-31 28 21 10-35 14 35M704 217l11-34 12 34 29-20-9 34" fill="#ded8bd"/>
${rivets([[491,255],[524,269],[546,250],[702,249],[727,266],[751,250]])}
<path d="M590 180l-7 48q40 37 78-2l-7-50" fill="url(#orcskin)"/>
<path d="M573 119Q617 87 657 117L680 153 672 199Q653 230 620 234Q588 227 572 204L560 155Z" fill="url(#orcskin)"/>
<path d="M563 145l-39-17 18 42 27 8M674 145l39-19-19 43-21 9" fill="url(#orcskin)"/><path d="M548 148l11 15m128 0 12-18" stroke="#3e5035"/>
<path d="M572 131Q573 104 604 101L608 77 633 81 640 106Q661 108 666 135L643 121 604 118Z" fill="#262c29"/>
<path d="M576 151l29 6m30 0 28-9" stroke="#30412d" stroke-width="10"/><path d="M580 163l22 2m36-1 23-3" stroke="#e3c576" stroke-width="6"/><circle cx="593" cy="164" r="3" fill="#131d1a"/><circle cx="648" cy="163" r="3" fill="#131d1a"/>
<path d="M618 157l-10 25 18 3" fill="none"/><path d="M586 200q35 17 69-3" fill="none" stroke-width="7"/><path d="M589 209Q578 196 585 179L602 210Z M646 207l14-29q11 17-1 32Z" fill="#eee5c9" stroke-width="2"/>
<path d="M647 131l-11 15m17-9-11 16" stroke="#c0bc86" stroke-width="2"/><path d="M606 220l28 1" fill="none" stroke="#42523a"/>
<circle cx="547" cy="174" r="9" fill="none" stroke="#d3ad62" stroke-width="5"/>
</g></g>`)}

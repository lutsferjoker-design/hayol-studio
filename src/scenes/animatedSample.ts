export const ANIMATED_SAMPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" role="img" aria-labelledby="animated-sample-title animated-sample-desc">
  <title id="animated-sample-title">Yulduzli tun — animatsiya namunasi</title>
  <desc id="animated-sample-desc">Yulduzlar miltillaydi, fon bulutlari siljiydi, chiroq lipillaydi, sayohatchilar qo‘l silkitadi va kuchuk dumini likillatadi.</desc>
  <defs>
    <linearGradient id="animated-sample-sky" x2="0" y2="1"><stop stop-color="#101936"/><stop offset=".62" stop-color="#354d70"/><stop offset="1" stop-color="#e49a68"/></linearGradient>
    <linearGradient id="animated-sample-ground" x2="0" y2="1"><stop stop-color="#46533e"/><stop offset="1" stop-color="#202a29"/></linearGradient>
    <linearGradient id="animated-sample-wood" x2="1" y2="1"><stop stop-color="#633e35"/><stop offset=".55" stop-color="#9a6045"/><stop offset="1" stop-color="#563936"/></linearGradient>
    <linearGradient id="animated-sample-cloak" x2="1" y2="0"><stop stop-color="#744c69"/><stop offset="1" stop-color="#c17b73"/></linearGradient>
    <radialGradient id="animated-sample-warm"><stop stop-color="#ffe69a" stop-opacity=".95"/><stop offset=".42" stop-color="#ffbd67" stop-opacity=".45"/><stop offset="1" stop-color="#ff9b55" stop-opacity="0"/></radialGradient>
    <radialGradient id="animated-sample-halo"><stop stop-color="#fff8c8" stop-opacity=".8"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient>
    <filter id="animated-sample-soft-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="13"/></filter>
  </defs>
  <style>
    .animated-sample-star{animation:sample-twinkle 3.6s ease-in-out infinite alternate}
    .animated-sample-star:nth-of-type(3n){animation-delay:-1.7s}
    .animated-sample-cloud{animation:sample-cloud 36s ease-in-out infinite alternate}
    .animated-sample-glow{transform-box:fill-box;transform-origin:center;animation:sample-glow 3s ease-in-out infinite alternate}
    .animated-sample-light{animation:sample-flicker 1.25s steps(4,end) infinite}
    .animated-sample-left-head,.animated-sample-right-head{transform-box:fill-box;transform-origin:center bottom;animation:sample-nod 3.5s ease-in-out infinite alternate}
    .animated-sample-right-head{animation-delay:-1.4s}
    .animated-sample-blink{transform-box:fill-box;transform-origin:center;animation:sample-blink 5.5s infinite}
    .animated-sample-wave-left{transform-box:fill-box;transform-origin:100% 100%;animation:sample-wave 1.1s ease-in-out infinite alternate}
    .animated-sample-wave-right{transform-box:fill-box;transform-origin:0 100%;animation:sample-wave 1.1s ease-in-out -0.55s infinite alternate}
    .animated-sample-center{transform-box:fill-box;transform-origin:center bottom;animation:sample-breathe 2.8s ease-in-out infinite}
    .animated-sample-dog{transform-box:fill-box;transform-origin:center bottom;animation:sample-bob .48s ease-in-out infinite alternate}
    .animated-sample-tail{transform-box:fill-box;transform-origin:0 100%;animation:sample-tail .32s ease-in-out infinite alternate}
    .animated-sample-firefly{animation:sample-firefly 5s ease-in-out infinite}
    .animated-sample-firefly:nth-of-type(even){animation-delay:-2.5s}
    @keyframes sample-twinkle{from{opacity:.38}to{opacity:1}}
    @keyframes sample-cloud{from{transform:translateX(-24px)}to{transform:translateX(28px)}}
    @keyframes sample-glow{from{transform:scale(.92);opacity:.72}to{transform:scale(1.08);opacity:1}}
    @keyframes sample-flicker{0%,100%{opacity:.62}25%{opacity:.9}50%{opacity:.7}75%{opacity:1}}
    @keyframes sample-nod{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}
    @keyframes sample-blink{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.08)}}
    @keyframes sample-wave{from{transform:rotate(-9deg)}to{transform:rotate(11deg)}}
    @keyframes sample-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
    @keyframes sample-bob{from{transform:translateY(0)}to{transform:translateY(-3px)}}
    @keyframes sample-tail{from{transform:rotate(-20deg)}to{transform:rotate(22deg)}}
    @keyframes sample-firefly{0%,100%{opacity:.2;transform:translate(0,0)}50%{opacity:1;transform:translate(12px,-20px)}}
    @media (prefers-reduced-motion:reduce){.animated-sample-star,.animated-sample-cloud,.animated-sample-glow,.animated-sample-light,.animated-sample-left-head,.animated-sample-right-head,.animated-sample-blink,.animated-sample-wave-left,.animated-sample-wave-right,.animated-sample-center,.animated-sample-dog,.animated-sample-tail,.animated-sample-firefly{animation:none!important}}
  </style>
  <rect width="1280" height="720" fill="url(#animated-sample-sky)"/>
  <circle cx="183" cy="140" r="91" fill="#cedcf2" opacity=".12"/>
  <circle cx="183" cy="140" r="47" fill="#f5e9c8"/>
  <circle cx="169" cy="128" r="7" fill="#d6d7cb" opacity=".7"/><circle cx="198" cy="154" r="5" fill="#d6d7cb" opacity=".65"/>
  <g fill="#fff6db">
    <circle class="animated-sample-star" cx="83" cy="89" r="2.5"/><circle class="animated-sample-star" cx="330" cy="109" r="2"/><circle class="animated-sample-star" cx="432" cy="57" r="3"/>
    <circle class="animated-sample-star" cx="848" cy="90" r="2.4"/><circle class="animated-sample-star" cx="1095" cy="118" r="2.8"/><circle class="animated-sample-star" cx="1190" cy="67" r="2"/>
    <path class="animated-sample-star" d="M1010 177l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/>
    <path class="animated-sample-star" d="M283 221l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
  </g>
  <g class="animated-sample-cloud" fill="#8094b3" opacity=".2"><ellipse cx="375" cy="219" rx="95" ry="20"/><ellipse cx="424" cy="211" rx="64" ry="17"/><ellipse cx="932" cy="249" rx="116" ry="20"/><ellipse cx="980" cy="241" rx="73" ry="16"/></g>
  <path d="M0 412Q160 337 326 397T663 372T1000 395T1280 355V720H0Z" fill="#253b54"/>
  <path d="M0 477Q209 404 391 466T780 434T1127 468L1280 430V720H0Z" fill="#1c3042"/>
  <path d="M0 530Q226 484 437 525T842 512T1280 500V720H0Z" fill="url(#animated-sample-ground)"/>
  <g fill="#182c34" opacity=".85"><path d="M42 540l-24-86 42 62-5-100 32 90 29-55-15 89z"/><path d="M1150 531l-20-82 39 61-2-95 30 86 27-52-10 83z"/><path d="M1070 533l-19-63 34 46-3-76 27 70 23-39-8 67z"/></g>
  <ellipse cx="642" cy="566" rx="360" ry="155" fill="url(#animated-sample-warm)" opacity=".54"/>
  <g aria-label="Kichik yog‘och boshpana">
    <path d="M359 373L640 246L921 373L897 397L640 285L383 397Z" fill="#44333a" stroke="#281f2b" stroke-width="10" stroke-linejoin="round"/>
    <path d="M390 376L640 281L890 376V579H390Z" fill="url(#animated-sample-wood)" stroke="#34252c" stroke-width="9"/>
    <path d="M423 395V568M475 376V579M526 355V579M755 355V579M807 376V579M858 395V568" stroke="#d39165" stroke-width="4" opacity=".32"/>
    <path d="M390 458H890M390 541H890" stroke="#3b292e" stroke-width="11"/>
    <path d="M543 579V437Q640 366 737 437V579Z" fill="#39252a" stroke="#32252d" stroke-width="8"/>
    <path d="M562 579V453Q640 390 718 453V579Z" fill="#f1b768"/>
    <path d="M640 421V579" stroke="#b67a53" stroke-width="7"/>
    <circle cx="695" cy="506" r="5" fill="#694536"/>
  </g>
  <g class="animated-sample-glow"><circle cx="640" cy="126" r="142" fill="url(#animated-sample-halo)"/><circle cx="640" cy="126" r="86" fill="url(#animated-sample-halo)" filter="url(#animated-sample-soft-glow)"/></g>
  <g class="animated-sample-glow" fill="#fff3ab" stroke="#ffd66e" stroke-width="4" stroke-linejoin="round">
    <path d="M640 30L654 104L726 126L654 148L640 223L626 148L554 126L626 104Z"/>
    <path d="M640 72L648 118L693 126L648 134L640 180L632 134L587 126L632 118Z" fill="#fffbe4" stroke-width="2"/>
  </g>
  <g class="animated-sample-light"><path d="M453 394V439" stroke="#32252d" stroke-width="7"/><path d="M436 440L453 426L470 440L465 477H441Z" fill="#ffd278" stroke="#39252a" stroke-width="5"/><circle cx="453" cy="453" r="43" fill="url(#animated-sample-warm)"/></g>
  <g fill="#f8d786">
    <circle class="animated-sample-firefly" cx="315" cy="543" r="4"/><circle class="animated-sample-firefly" cx="962" cy="578" r="3"/><circle class="animated-sample-firefly" cx="1035" cy="531" r="4"/>
  </g>
  <ellipse cx="405" cy="631" rx="91" ry="11" fill="#121b20" opacity=".38"/><ellipse cx="640" cy="631" rx="91" ry="11" fill="#121b20" opacity=".38"/><ellipse cx="884" cy="631" rx="91" ry="11" fill="#121b20" opacity=".38"/>
  <g class="animated-sample-center" stroke="#332832" stroke-width="7" stroke-linejoin="round">
    <path d="M602 445Q640 426 678 445L704 626H576Z" fill="#d06c54"/>
    <path d="M614 447L640 462L666 447L677 626H603Z" fill="#f3c97e" stroke-width="4"/>
    <path d="M609 525H671L675 540H605Z" fill="#824b49" stroke-width="4"/>
    <path d="M614 621L609 654H580L589 626M667 621L674 654H703L690 626" fill="#594443"/>
    <g class="animated-sample-wave-left"><path d="M606 466Q569 448 574 403L582 359" fill="none" stroke="#332832" stroke-width="22" stroke-linecap="round"/><path d="M606 466Q569 448 574 403L582 359" fill="none" stroke="#d06c54" stroke-width="14" stroke-linecap="round"/><circle cx="582" cy="352" r="12" fill="#e9b995"/></g>
    <g class="animated-sample-wave-right"><path d="M674 466Q711 448 706 403L698 359" fill="none" stroke="#332832" stroke-width="22" stroke-linecap="round"/><path d="M674 466Q711 448 706 403L698 359" fill="none" stroke="#d06c54" stroke-width="14" stroke-linecap="round"/><circle cx="698" cy="352" r="12" fill="#e9b995"/></g>
    <circle cx="640" cy="405" r="38" fill="#edbd99"/>
    <path d="M603 402Q600 361 640 358Q680 361 677 402Q660 381 640 382Q620 381 603 402Z" fill="#80564c" stroke-width="5"/>
    <g class="animated-sample-blink" stroke="none" fill="#342832"><ellipse cx="627" cy="406" rx="3.5" ry="5"/><ellipse cx="653" cy="406" rx="3.5" ry="5"/></g>
    <path d="M630 423Q640 431 650 423" fill="none" stroke="#9e5b55" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g stroke="#332832" stroke-width="7" stroke-linejoin="round">
    <path d="M366 493Q404 475 442 493L462 626H346Z" fill="url(#animated-sample-cloak)"/>
    <path d="M390 493H418L428 626H380Z" fill="#eee0c6" stroke-width="4"/>
    <path d="M359 620L352 654H379L389 626M429 620L436 654H463L449 626" fill="#463740"/>
    <path d="M369 511L347 472M439 511L459 482" fill="none" stroke="#332832" stroke-width="18" stroke-linecap="round"/>
    <path d="M369 511L347 472M439 511L459 482" fill="none" stroke="#a86b68" stroke-width="12" stroke-linecap="round"/>
    <g class="animated-sample-left-head"><circle cx="404" cy="458" r="32" fill="#e5b99d"/><path d="M374 451Q374 414 404 414Q434 414 434 451Q417 439 404 439Q391 439 374 451Z" fill="#42363b" stroke-width="5"/><g class="animated-sample-blink" stroke="none" fill="#342832"><ellipse cx="393" cy="461" rx="3" ry="4"/><ellipse cx="415" cy="461" rx="3" ry="4"/></g><path d="M397 476Q404 481 411 476" fill="none" stroke="#9e5b55" stroke-width="3"/></g>
  </g>
  <g stroke="#332832" stroke-width="7" stroke-linejoin="round">
    <path d="M846 493Q884 475 922 493L942 626H826Z" fill="#727764"/>
    <path d="M870 493H898L908 626H860Z" fill="#ddd5bf" stroke-width="4"/>
    <path d="M838 620L832 654H859L869 626M909 620L916 654H943L929 626" fill="#45423b"/>
    <path d="M849 509Q819 490 806 452L796 430" fill="none" stroke="#332832" stroke-width="18" stroke-linecap="round"/>
    <path d="M849 509Q819 490 806 452L796 430" fill="none" stroke="#858878" stroke-width="12" stroke-linecap="round"/>
    <path d="M919 511L948 479" fill="none" stroke="#332832" stroke-width="18" stroke-linecap="round"/>
    <path d="M919 511L948 479" fill="none" stroke="#858878" stroke-width="12" stroke-linecap="round"/>
    <g class="animated-sample-right-head"><circle cx="884" cy="458" r="32" fill="#e5b99d"/><path d="M853 449Q856 413 884 414Q914 413 916 449L884 441Z" fill="#ded4bd" stroke-width="5"/><path d="M858 435H910M862 426H906" fill="none" stroke="#a79c87" stroke-width="4"/><g class="animated-sample-blink" stroke="none" fill="#342832"><ellipse cx="873" cy="461" rx="3" ry="4"/><ellipse cx="895" cy="461" rx="3" ry="4"/></g><path d="M877 476Q884 481 891 476" fill="none" stroke="#9e5b55" stroke-width="3"/></g>
  </g>
  <g class="animated-sample-dog" stroke="#332832" stroke-width="5" stroke-linejoin="round">
    <ellipse cx="498" cy="611" rx="37" ry="21" fill="#b58b61"/>
    <path d="M474 624V649M511 624V649" stroke="#8c694c" stroke-width="10" stroke-linecap="round"/>
    <circle cx="531" cy="591" r="18" fill="#c59a6d"/><path d="M518 578L520 559L536 576Z" fill="#795b43"/>
    <ellipse cx="546" cy="592" rx="11" ry="7" fill="#e0bb91"/><circle cx="550" cy="590" r="2.5" fill="#332832" stroke="none"/>
    <g class="animated-sample-tail"><path d="M466 604Q448 591 453 570" fill="none" stroke="#8c694c" stroke-width="11" stroke-linecap="round"/></g>
  </g>
</svg>`;

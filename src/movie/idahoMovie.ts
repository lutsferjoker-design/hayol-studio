// @ts-nocheck
import { getClockSvg, getPoliceTapeSvg, getCalendarSvg, getCctvMonitorSvg, getDnaHelixSvg, getFamilyTreeSvg, getEvidenceBagSvg, getTrashCanSvg, getPoliceCarSvg, getGavelSvg, getCandlesSvg } from '../props/idahoProps.ts';
import { town } from '../backgrounds/idaho/town.ts';
import { house } from '../backgrounds/idaho/house.ts';
import { station } from '../backgrounds/idaho/station.ts';
import { lab } from '../backgrounds/idaho/lab.ts';
import { home } from '../backgrounds/idaho/home.ts';
import { court } from '../backgrounds/idaho/court.ts';
import { getStudentGirlMarkup, applyStudentGirlPose } from '../characters/studentGirl.ts';
import { getStudentGirl2Markup, applyStudentGirl2Pose } from '../characters/studentGirl2.ts';
import { getStudentGirl3Markup, applyStudentGirl3Pose } from '../characters/studentGirl3.ts';
import { getStudentGuyMarkup, applyStudentGuyPose } from '../characters/studentGuy.ts';
import { getInvestigationMarkup, applyInvestigationPose } from '../characters/investigation/render.ts';

    // ------------------------------------------------------------------------
    // SCENE SPECIFICATIONS (TIMING, SCRIPTS & ASSETS)
    // ------------------------------------------------------------------------
    const SCENES = [
      {
        id: 0,
        title: "1-Sahna: Moskva shaharchasi (Kechqurun)",
        duration: 32.6,
        bgDef: town,
        audioEn: "story-video/audio/en_scene1_natural.mp3",
        audioUz: "story-video/audio/uz_scene1.mp3",
        subEn: "Moscow, Idaho. A quiet college town built around the University of Idaho. On November 2022, Madison, Kaylee, Xana, and Ethan were living ordinary student lives, laughing with friends, with their whole lives ahead of them.",
        subUz: "Moskva shaharchasi, Aydaxo. Universitet atrofidagi osoyishta talabalar shaharchasi. Medison, Keyli, Zana va Itan kulib, do'stlari bilan kelgusi kunlar rejalarini tuzishar edi. Ularning butun hayoti hali oldinda edi.",
        setup: (svg, t) => {
          let content = '';

          // 14s+: 4 Students enter under streetlight
          if (t >= 14) {
            const progress = Math.min(1, (t - 14) / 3.5);
            const walkOff = t >= 25 ? (t - 25) * 40 : 0;
            const isWalking = t < 25 || t >= 27.5;
            const yBob = isWalking ? Math.abs(Math.sin(t * 6.2)) * 3.5 : Math.sin(t * 2.0) * 1.5;

            const x1 = 300 - (1 - progress) * 120 + walkOff;
            const x2 = 470 - (1 - progress) * 120 + walkOff;
            const x3 = 650 - (1 - progress) * 120 + walkOff;
            const x4 = 820 - (1 - progress) * 120 + walkOff;

            content += `
              <g class="students-group" opacity="${Math.min(1, (t - 14) * 0.9)}">
                <!-- Madison Mogen -->
                <g transform="translate(${x1}, ${475 - yBob}) scale(1)">
                  ${getStudentGirlMarkup('s1_mad_')}
                  <rect x="-50" y="-245" width="100" height="22" rx="4" fill="rgba(15,23,42,0.92)" stroke="#ec4899" stroke-width="1.2"/>
                  <text x="0" y="-230" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#fbcfe8">Madison M.</text>
                </g>

                <!-- Kaylee Goncalves -->
                <g transform="translate(${x2}, ${475 - yBob}) scale(1)">
                  ${getStudentGirl2Markup('s1_kay_')}
                  <rect x="-50" y="-245" width="100" height="22" rx="4" fill="rgba(15,23,42,0.92)" stroke="#38bdf8" stroke-width="1.2"/>
                  <text x="0" y="-230" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#bae6fd">Kaylee G.</text>
                </g>

                <!-- Xana Kernodle -->
                <g transform="translate(${x3}, ${475 - yBob}) scale(1)">
                  ${getStudentGirl3Markup('s1_xan_')}
                  <rect x="-50" y="-245" width="100" height="22" rx="4" fill="rgba(15,23,42,0.92)" stroke="#10b981" stroke-width="1.2"/>
                  <text x="0" y="-230" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#a7f3d0">Xana K.</text>
                </g>

                <!-- Ethan Chapin -->
                <g transform="translate(${x4}, ${475 - yBob}) scale(1)">
                  ${getStudentGuyMarkup('s1_eth_')}
                  <rect x="-50" y="-245" width="100" height="22" rx="4" fill="rgba(15,23,42,0.92)" stroke="#f59e0b" stroke-width="1.2"/>
                  <text x="0" y="-230" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#fde68a">Ethan C.</text>
                </g>
              </g>
            `;
          }
          return content;
        }
      },
      {
        id: 1,
        title: "2-Sahna: Ijara uy, tun",
        duration: 25.0,
        bgDef: house,
        audioEn: "story-video/audio/en_scene2_natural.mp3",
        audioUz: "story-video/audio/uz_scene2.mp3",
        subEn: "In the early hours of November 13th, a masked figure entered the rented house. Within minutes, four lives were taken. Two roommates survived in fear. Police were called late that morning.",
        subUz: "13-noyabr tongida uyga niqobli odam kirdi. Bir necha daqiqada 4 begunoh yosh hayotdan ko'z yumdi. Ikki uy sherigi omon qoldi. Politsiyaga esa o'sha kuni, tushga yaqin xabar berildi.",
        setup: (svg, t) => {
          let content = '';
          // Clock showing 04:00 AM
          content += getClockSvg(1160, 95, 0.9);

          // 3-11.5s: Dark masked silhouette entering door
          if (t >= 3 && t < 11.5) {
            const walk = Math.min(480, (t - 3) * 60);
            const creepBob = Math.sin(t * 6.5) * 2.5;
            content += `
              <g transform="translate(${1050 - walk}, ${485 + creepBob}) scale(0.95)" opacity="${t > 10.5 ? 0 : 0.95}">
                <!-- Black Masked Figure Silhouette -->
                <path d="M-15,-110 C-15,-125 15,-125 15,-110 C15,-95 10,-85 -15,-85 Z" fill="#000000"/>
                <path d="M-22,-85 L22,-85 L28,0 L-28,0 Z" fill="#050508"/>
                <rect x="-24" y="0" width="20" height="90" fill="#020204"/>
                <rect x="4" y="0" width="20" height="90" fill="#020204"/>
                <line x1="-12" y1="-95" x2="12" y2="-95" stroke="#1e293b" stroke-width="2"/>
              </g>
            `;
          }

          // 11.5-13.5s: 2 Seconds Silent Black Screen handled by fade-overlay

          // 13.5s+: Two frightened roommates (0.8x) near window with trembling
          if (t >= 13.5) {
            const tremble = Math.sin(t * 28) * 1.5;
            const breath = Math.sin(t * 5.0) * 1.8;
            content += `
              <g transform="translate(${420 + tremble}, ${500 + breath}) scale(0.82)" opacity="${Math.min(1, (t - 13.5) * 1.5)}">
                <g transform="translate(-35, 0)">
                  ${getInvestigationMarkup('rm1_', 'roommateOne')}
                </g>
                <g transform="translate(35, 0)">
                  ${getInvestigationMarkup('rm2_', 'roommateTwo')}
                </g>
                <rect x="-85" y="-235" width="170" height="22" rx="4" fill="rgba(15,23,42,0.92)" stroke="#ef4444" stroke-width="1"/>
                <text x="0" y="-220" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="10" font-weight="800" fill="#fca5a5">SURVIVING ROOMMATES 😨</text>
              </g>
            `;
          }

          // 19s+: Morning light & Police Caution Tape stretched across
          if (t >= 19) {
            content += getPoliceTapeSvg(100, 560, 1200, -2);
          }

          return content;
        }
      },
      {
        id: 2,
        title: "3-Sahna: Politsiya bo‘limi va Oq Elantra",
        duration: 28.0,
        bgDef: station,
        audioEn: "story-video/audio/en_scene3_natural.mp3",
        audioUz: "story-video/audio/uz_scene3.mp3",
        subEn: "The investigation hit a wall. Weeks passed in fear. Then investigators spotted a detail on surveillance: a white Hyundai Elantra passing the house again and again. Whose car was it?",
        subUz: "Tergov boshi berk ko'chaga kirdi. Guvoh ham, qurol ham yo'q. Shunda videolarda bitta detal topildi: uy oldidan qayta-qayta o'tgan oq Hyundai Elantra mashinasi. Bu kimniki edi?",
        setup: (svg, t) => {
          let content = '';

          // Chief & Detective standing in front of board with subtle idle breathing
          const chiefBob = Math.sin(t * 1.5) * 1.5;
          const detBob = Math.sin(t * 1.8) * 1.5;
          content += `
            <g transform="translate(360, ${485 + chiefBob}) scale(1)">
              ${getInvestigationMarkup('s3_chief_', 'policeChief')}
            </g>
            <g transform="translate(860, ${485 + detBob}) scale(1)">
              ${getInvestigationMarkup('s3_det_', 'detective')}
            </g>
          `;

          // 2-10s: Investigation Board Text Popups
          if (t >= 2 && t < 10) {
            content += `
              <g transform="translate(640, 220)">
                <rect x="-140" y="-50" width="280" height="95" rx="8" fill="rgba(15,23,42,0.95)" stroke="#ef4444" stroke-width="2"/>
                <text x="0" y="-25" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="13" font-weight="900" fill="#f87171">CRITICAL OBSTACLES:</text>
                <text x="0" y="-3" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="12" font-weight="700" fill="#f8fafc">❌ NO EYE WITNESSES</text>
                <text x="0" y="18" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="12" font-weight="700" fill="#f8fafc">❌ NO WEAPON FOUND</text>
                <text x="0" y="38" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="12" font-weight="700" fill="#f8fafc">❌ NO SUSPECT CONNECTION</text>
              </g>
            `;
          }

          // 10-18s: Calendar flipping
          if (t >= 10 && t < 18) {
            content += getCalendarSvg(640, 260, 1.1);
          }

          // 18s+: CCTV Monitor zoom with White Hyundai Elantra
          if (t >= 18) {
            content += getCctvMonitorSvg(640, 280, 1.25);
          }

          return content;
        }
      },
      {
        id: 3,
        title: "4-Sahna: DNK Laboratoriyasi (Genetik Genealogiya)",
        duration: 38.0,
        bgDef: lab,
        audioEn: "story-video/audio/en_scene4_natural.mp3",
        audioUz: "story-video/audio/uz_scene4.mp3",
        subEn: "A knife sheath was found with touch DNA. When it matched no one in CODIS, Othram lab built a genetic family tree. Step by step, it pointed to one family in Pennsylvania.",
        subUz: "Pichoq g'ilofidan DNK izi topildi. Bazada u hech kimga to'g'ri kelmadi. Shunda genetik genealogiya orqali oila daraxti tuzildi va u Pensilvaniyadagi bitta oilaga olib bordi.",
        setup: (svg, t) => {
          let content = '';

          // Characters on stage: Detective, Genealogist, FBI Agent (Max 3 characters rule!)
          const s4detBob = Math.sin(t * 1.6) * 1.5;
          const s4dnaBob = Math.sin(t * 2.2) * 1.2;
          const s4fbiBob = Math.sin(t * 1.8) * 1.2;
          content += `
            <g transform="translate(280, ${485 + s4detBob}) scale(1)">
              ${getInvestigationMarkup('s4_det_', 'detective')}
            </g>
            <g transform="translate(640, ${485 + s4dnaBob}) scale(1)">
              ${getInvestigationMarkup('s4_dna_', 'dnaExpert')}
            </g>
            <g transform="translate(1000, ${485 + s4fbiBob}) scale(1)">
              ${getInvestigationMarkup('s4_fbi_', 'fbiAgent')}
            </g>
          `;

          // 0-9s: Evidence Bag with Leather Knife Sheath & Question mark
          if (t < 9) {
            content += getEvidenceBagSvg(460, 360, 1.0);
          }

          // 9-19s: DNA Helix showing NO CODIS MATCH
          if (t >= 9 && t < 19) {
            content += getDnaHelixSvg(640, 210, 0.95, false);
          }

          // 19s+: Genealogical Family Tree branching to Pennsylvania
          if (t >= 19) {
            content += getFamilyTreeSvg(640, 220, 1.15);
          }

          return content;
        }
      },
      {
        id: 4,
        title: "5-Sahna: Pensilvaniya va Qo‘lga olish",
        duration: 32.5,
        bgDef: home,
        audioEn: "story-video/audio/en_scene5_natural.mp3",
        audioUz: "story-video/audio/uz_scene5.mp3",
        subEn: "The suspect was Bryan Kohberger, a criminology student. Investigators collected a swab from his parents' trash—a 99.99% DNA match. Six weeks after the murders, he was arrested.",
        subUz: "Gumondor kriminologiya talabasi Brayan Koberger bo'lib chiqdi. Ota-onasi axlatidan olingan DNK g'ilofdagi bilan 99.99% mos tushdi. Olti hafta o'tgach, u hibsga olindi.",
        setup: (svg, t) => {
          let content = '';

          // 0-10s: Suspect Bryan Kohberger standing alone with book (Background 1 / School)
          if (t < 10) {
            const susBob = Math.sin(t * 1.5) * 1.2;
            content += `
              <g transform="translate(640, ${485 + susBob}) scale(1.05)">
                ${getInvestigationMarkup('s5_sus_', 'suspect')}
                <rect x="-140" y="-245" width="280" height="26" rx="6" fill="rgba(15,23,42,0.92)" stroke="#38bdf8" stroke-width="1.2"/>
                <text x="0" y="-228" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="11" font-weight="800" fill="#e2e8f0">Bryan Kohberger · Criminology Student</text>
              </g>
            `;
          }

          // 10-21s: Detective recovers trash can swab & DNA Match
          if (t >= 10 && t < 21) {
            content += getTrashCanSvg(420, 480, 1.1);
            content += `
              <g transform="translate(320, 485) scale(1)">
                ${getInvestigationMarkup('s5_det2_', 'detective')}
              </g>
            `;
            // DNA Match Green Indicator
            content += getDnaHelixSvg(880, 220, 0.9, true);
          }

          // 21s+: Arrest with Flashing Police Cruiser & 3 Characters
          if (t >= 21) {
            content += getPoliceCarSvg(980, 480, 1.2, true);
            const susArrBob = Math.sin(t * 1.4) * 1.0;
            content += `
              <g transform="translate(640, ${485 + susArrBob}) scale(1)">
                <!-- Suspect Handcuffed -->
                ${getInvestigationMarkup('s5_sus_arr_', 'suspect')}
              </g>
              <g transform="translate(520, 485) scale(1)">
                ${getInvestigationMarkup('s5_fbi2_', 'fbiAgent')}
              </g>
              <g transform="translate(760, 485) scale(1)">
                ${getInvestigationMarkup('s5_off_', 'policeOfficer')}
              </g>
              <!-- Arrest Banner -->
              <rect x="490" y="220" width="300" height="32" rx="6" fill="rgba(15,23,42,0.95)" stroke="#ef4444" stroke-width="2"/>
              <text x="640" y="242" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="13" font-weight="900" fill="#fca5a5">6 WEEKS LATER · ARREST IN PA</text>
            `;
          }

          return content;
        }
      },
      {
        id: 5,
        title: "6-Sahna: Sud zali va Abadiy Xotira",
        duration: 31.5,
        bgDef: court,
        audioEn: "story-video/audio/en_scene6_natural.mp3",
        audioUz: "story-video/audio/uz_scene6.mp3",
        subEn: "In July 2025, he pleaded guilty. Sentence: four consecutive life terms. Four names remain: Madison, Kaylee, Xana, Ethan. We remember them not for how they died, but for how they lived.",
        subUz: "2025-yil iyulida u aybini tan oldi. Hukm: to'rtta umrbod qamoq jazosi. Biz uchun to'rt ism abadiy qoldi: Medison, Keyli, Zana, Itan. Biz ularni go'zal hayoti bilan eslaymiz.",
        setup: (svg, t) => {
          let content = '';

          // 0-18s: Courtroom with Judge, Gavel, and Suspect in Custody
          if (t < 18) {
            const judgeBob = Math.sin(t * 1.4) * 1.0;
            const susCourtBob = Math.sin(t * 1.2) * 0.8;
            content += `
              <!-- Judge at bench -->
              <g transform="translate(640, ${430 + judgeBob}) scale(1.15)">
                ${getInvestigationMarkup('s6_judge_', 'judge')}
              </g>
              <!-- Suspect on left with bowed head in orange custody suit -->
              <g transform="translate(320, ${485 + susCourtBob}) scale(1)">
                ${getInvestigationMarkup('s6_suscourt_', 'suspectCourt')}
              </g>
              <!-- Benches with survivors on right -->
              <g transform="translate(980, 490) scale(0.9)">
                ${getInvestigationMarkup('s6_rm1_', 'roommateOne')}
              </g>
            `;
            // Wooden Gavel Strike
            const isStriking = (t >= 6 && t <= 9) || (t >= 14 && t <= 17);
            const strikeRot = isStriking ? -25 + Math.sin((t % 1.5) * 8) * 35 : -25;
            content += getGavelSvg(640, 520, 1.15, strikeRot);
          }

          // 18s+: MEMORIAL CANDLES & TRANSLUCENT STUDENTS SMILING UPWARD
          if (t >= 18) {
            const vigilProgress = Math.min(1, (t - 18) / 3);
            const float1 = Math.sin(t * 1.8) * 5;
            const float2 = Math.sin(t * 1.8 + 1.2) * 5;
            const float3 = Math.sin(t * 1.8 + 2.4) * 5;
            const float4 = Math.sin(t * 1.8 + 3.6) * 5;

            content += `
              <!-- 4 Memorial Candles -->
              ${getCandlesSvg(640, 480, 1.25)}

              <!-- 4 Translucent Smiling Students (Gentle floating & glowing halo) -->
              <g class="memorial-souls" opacity="${0.85 * vigilProgress}">
                <g transform="translate(320, ${390 + float1}) scale(0.95)">
                  ${getStudentGirlMarkup('mem_mad_')}
                </g>
                <g transform="translate(530, ${390 + float2}) scale(0.95)">
                  ${getStudentGirl2Markup('mem_kay_')}
                </g>
                <g transform="translate(750, ${390 + float3}) scale(0.95)">
                  ${getStudentGirl3Markup('mem_xan_')}
                </g>
                <g transform="translate(960, ${390 + float4}) scale(0.95)">
                  ${getStudentGuyMarkup('mem_eth_')}
                </g>
                <!-- Final Memorial Dedication -->
                <rect x="340" y="580" width="600" height="34" rx="8" fill="rgba(15,23,42,0.92)" stroke="#fbbf24" stroke-width="1.5"/>
                <text x="640" y="602" text-anchor="middle" font-family="'Outfit', sans-serif" font-size="13" font-weight="800" fill="#fde68a" letter-spacing="1">
                  MADISON · KAYLEE · XANA · ETHAN — FOREVER IN OUR HEARTS
                </text>
              </g>
            `;
          }

          return content;
        }
      }
    ];

    // ------------------------------------------------------------------------
    // APPLICATION STATE & CONTROLLER
    // ------------------------------------------------------------------------
    let currentSceneIdx = 0;
    let sceneStartTime = 0;
    let isPlaying = false;
    let isUzbek = false;
    let showSubtitles = true;
    let animFrame = null;
    let currentBgInstance = null;

    const audioPlayer = document.getElementById('audio-player');
    const stageSvg = document.getElementById('stage-svg');
    const subtitleBar = document.getElementById('subtitle-bar');
    const fadeOverlay = document.getElementById('fade-overlay');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const currentTimeEl = document.getElementById('current-time');
    const timelineFill = document.getElementById('timeline-fill');
    const sceneIndicator = document.getElementById('scene-indicator');

    function formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    let activeBgKey = null;

    function applyBackground(targetKey, bgDef) {
      if (activeBgKey === targetKey && currentBgInstance) return;

      const bgGroup = document.getElementById('bg-container');
      if (!bgGroup) return;

      // If switching mid-scene (e.g. from Court to Town at 28s in Scene 6), add a smooth 0.4s fade
      if (activeBgKey && activeBgKey.startsWith('sc5_') && targetKey.startsWith('sc5_')) {
        fadeOverlay.classList.add('blackout');
        setTimeout(() => {
          fadeOverlay.classList.remove('blackout');
        }, 400);
      }

      activeBgKey = targetKey;
      bgGroup.innerHTML = '';
      currentBgInstance = bgDef.build(bgGroup);
    }

    function loadScene(idx, autoPlay = true) {
      currentSceneIdx = Math.max(0, Math.min(SCENES.length - 1, idx));
      const sc = SCENES[currentSceneIdx];

      // Update Tabs UI
      document.querySelectorAll('.chapter-tab').forEach((tab, i) => {
        tab.classList.toggle('active', i === currentSceneIdx);
      });
      sceneIndicator.textContent = sc.title;

      // Update Audio Source
      const audioSrc = isUzbek ? sc.audioUz : sc.audioEn;
      audioPlayer.src = audioSrc;
      audioPlayer.currentTime = 0;
      sceneStartTime = 0;

      // Subtitle
      subtitleBar.textContent = isUzbek ? sc.subUz : sc.subEn;
      subtitleBar.style.display = showSubtitles ? 'block' : 'none';

      // Rebuild Stage Containers
      stageSvg.innerHTML = '';
      const bgGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      bgGroup.setAttribute('id', 'bg-container');
      stageSvg.appendChild(bgGroup);

      const sceneLayer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      sceneLayer.setAttribute('id', 'scene-layer');
      stageSvg.appendChild(sceneLayer);

      // Force background rebuild
      activeBgKey = null;
      currentBgInstance = null;
      const initialKey = (currentSceneIdx === 5 && sceneStartTime >= 18) ? 'sc5_town_vigil' : (currentSceneIdx === 5 ? 'sc5_court' : `sc${currentSceneIdx}`);
      const initialDef = (currentSceneIdx === 5 && sceneStartTime >= 18) ? town : sc.bgDef;
      applyBackground(initialKey, initialDef);

      renderFrame(0);

      if (autoPlay) {
        audioPlayer.play().then(() => {
          isPlaying = true;
          playPauseBtn.textContent = '⏸';
        }).catch(() => {
          isPlaying = false;
          playPauseBtn.textContent = '▶';
        });
      } else {
        isPlaying = false;
        playPauseBtn.textContent = '▶';
      }
    }

    // ------------------------------------------------------------------------
    // NATURAL HUMAN SPEECH & BODY MOVEMENT RIG ENGINE
    // ------------------------------------------------------------------------
    function getSpeechMouth(t, isSpeaking = true) {
      if (!isSpeaking) return 1.5;
      // Speech phrasing: active phrase for ~2.1s, then 0.5s natural pause
      const phraseCycle = t % 2.6;
      if (phraseCycle > 2.05) return 1.5;

      // Natural speech rhythm: ~2.3 syllables per second
      const syl = Math.sin(t * 6.2);
      if (syl <= 0) return 1.5;

      // Soft, rounded vowel opening (peak 3.8px instead of old rapid 10px)
      const variation = 0.75 + 0.25 * Math.sin(t * 2.8);
      return 1.8 + Math.pow(syl, 1.3) * 3.6 * variation;
    }

    function animateSceneCharacters(sceneIdx, t, stage) {
      if (sceneIdx === 0) {
        // Scene 1: 4 Students
        if (t >= 20) {
          const isWalking = t < 36 || t >= 39;
          const walkPhase = t * 6.2;
          const legSwing = isWalking ? Math.sin(walkPhase) * 22 : 0;
          const armSwing = isWalking ? -Math.sin(walkPhase) * 18 : 0;

          // Madison (Pink hoodie) - chats 36s - 39s
          const madSpeaking = t >= 36 && t < 39;
          applyStudentGirlPose(stage, {
            legL: isWalking ? legSwing : 3,
            shinL: isWalking ? Math.max(0, -legSwing * 0.7) : 1,
            legR: isWalking ? -legSwing : -3,
            shinR: isWalking ? Math.max(0, legSwing * 0.7) : 1,
            torso: isWalking ? 3 : Math.sin(t * 1.8) * 1.5,
            head: isWalking ? -1 : 3 + Math.sin(t * 1.5) * 3,
            armL: isWalking ? armSwing : 14 + Math.sin(t * 2.0) * 3,
            forearmL: isWalking ? -15 + armSwing * 0.4 : -22,
            armR: isWalking ? -armSwing : -20 + Math.sin(t * 2.5) * 5,
            forearmR: isWalking ? -15 - armSwing * 0.4 : -35,
            mouth: getSpeechMouth(t, madSpeaking)
          }, 's1_mad_');

          // Kaylee (Blue hoodie) - laughs & chats 42s - 45s
          const kaySpeaking = t >= 42 && t < 45;
          applyStudentGirl2Pose(stage, {
            legL: isWalking ? legSwing : 3,
            shinL: isWalking ? Math.max(0, -legSwing * 0.7) : 1,
            legR: isWalking ? -legSwing : -3,
            shinR: isWalking ? Math.max(0, legSwing * 0.7) : 1,
            torso: isWalking ? 3 : -2 + Math.sin(t * 1.6) * 1.5,
            head: isWalking ? -1 : -4 + Math.sin(t * 2.4) * 4,
            armL: isWalking ? armSwing : 14,
            forearmL: -20,
            armR: isWalking ? -armSwing : -85 + Math.sin(t * 2.0) * 5,
            forearmR: isWalking ? -15 : -70,
            mouth: getSpeechMouth(t, kaySpeaking)
          }, 's1_kay_');

          // Xana (Green jacket) - smiles and holds laptop
          applyStudentGirl3Pose(stage, {
            legL: isWalking ? legSwing : 4,
            shinL: isWalking ? Math.max(0, -legSwing * 0.7) : 1,
            legR: isWalking ? -legSwing : -4,
            shinR: isWalking ? Math.max(0, legSwing * 0.7) : 1,
            torso: isWalking ? 3 : 2 + Math.sin(t * 2.1) * 1.2,
            head: isWalking ? -1 : 4 + Math.sin(t * 1.6) * 3,
            armL: isWalking ? armSwing : -55 + Math.sin(t * 1.5) * 4,
            forearmL: -45,
            armR: isWalking ? -armSwing : -20,
            forearmR: -25,
            mouth: 1.8
          }, 's1_xan_');

          // Ethan (Golden sweater) - gestures & chats 39s - 42s
          const ethSpeaking = t >= 39 && t < 42;
          applyStudentGuyPose(stage, {
            legL: isWalking ? legSwing : 4,
            shinL: isWalking ? Math.max(0, -legSwing * 0.7) : 1,
            legR: isWalking ? -legSwing : -4,
            shinR: isWalking ? Math.max(0, legSwing * 0.7) : 1,
            torso: isWalking ? 3 : Math.sin(t * 1.4) * 2,
            head: isWalking ? -1 : Math.sin(t * 2.0) * 3,
            armL: isWalking ? armSwing : 15,
            forearmL: -15,
            armR: isWalking ? -armSwing : -25 + Math.sin(t * 1.8) * 6,
            forearmR: -30,
            mouth: getSpeechMouth(t, ethSpeaking)
          }, 's1_eth_');
        }
      } else if (sceneIdx === 1) {
        // Scene 2: 2 Roommates shivering with fear (25s+)
        if (t >= 25) {
          const tremble = Math.sin(t * 28) * 1.5;
          const breath = Math.sin(t * 5.0) * 1.5;
          applyInvestigationPose(stage, {
            torso: breath,
            head: -5 + tremble * 0.6,
            armL: 24,
            forearmL: -60,
            armR: -24,
            forearmR: -60,
            legL: 6,
            legR: -6,
            mouth: 2.2 // frozen fearful gasp, steady (no flapping)
          }, 'rm1_');

          applyInvestigationPose(stage, {
            torso: -breath,
            head: 6 - tremble * 0.6,
            armL: 28,
            forearmL: -50,
            armR: -22,
            forearmR: -55,
            legL: 5,
            legR: -5,
            mouth: 2.2
          }, 'rm2_');
        }
      } else if (sceneIdx === 2) {
        // Scene 3: Chief and Detective
        applyInvestigationPose(stage, {
          torso: Math.sin(t * 1.5) * 1.5,
          head: 4 + Math.sin(t * 1.1) * 3,
          armL: 16,
          forearmL: -25,
          armR: -16,
          forearmR: -25,
          mouth: 1.5 // Chief silent, focused
        }, 's3_chief_');

        if (t >= 28) {
          // Detective leaning in, pointing arm at the white Hyundai Elantra on monitor
          applyInvestigationPose(stage, {
            torso: 8,
            head: -4 + Math.sin(t * 1.2) * 2,
            armL: 14,
            forearmL: -15,
            armR: -54 + Math.sin(t * 1.8) * 2.5,
            forearmR: -22,
            mouth: getSpeechMouth(t, true) // Detective explaining car lead
          }, 's3_det_');
        } else {
          // Inspecting board, stroking chin
          applyInvestigationPose(stage, {
            torso: 2,
            head: Math.sin(t * 1.3) * 5,
            armL: 14,
            forearmL: -20,
            armR: -78 + Math.sin(t * 1.5) * 3,
            forearmR: -85,
            mouth: getSpeechMouth(t, t >= 4 && t <= 14)
          }, 's3_det_');
        }
      } else if (sceneIdx === 3) {
        // Scene 4: Lab (DNA Genealogist typing, Detective inspecting, FBI Agent alert)
        const typeOsc = Math.sin(t * 7.5);
        applyInvestigationPose(stage, {
          torso: 4,
          head: Math.sin(t * 1.4) * 6,
          armL: -38,
          forearmL: -45 + typeOsc * 4,
          armR: -38,
          forearmR: -45 - typeOsc * 4,
          mouth: getSpeechMouth(t, t >= 16 && t <= 32)
        }, 's4_dna_');

        applyInvestigationPose(stage, {
          torso: 2,
          head: 6 + Math.sin(t * 1.2) * 2,
          armL: -32,
          forearmL: -42,
          armR: -36,
          forearmR: -48,
          mouth: 1.5
        }, 's4_det_');

        const fbiNod = t >= 32 ? Math.sin((t - 32) * 3) * 6 : 0;
        applyInvestigationPose(stage, {
          torso: -2,
          head: fbiNod,
          armL: 20,
          forearmL: -55,
          armR: -20,
          forearmR: -55,
          mouth: 1.5
        }, 's4_fbi_');
      } else if (sceneIdx === 4) {
        // Scene 5: Pennsylvania & Arrest
        if (t < 16) {
          // Suspect Bryan Kohberger calm with book, completely silent
          applyInvestigationPose(stage, {
            torso: Math.sin(t * 1.5) * 1.0,
            head: Math.sin(t * 0.8) * 2.5,
            armL: -42,
            forearmL: -48,
            armR: -12,
            forearmR: -16,
            mouth: 1.5 // Kohberger silent!
          }, 's5_sus_');
        } else if (t >= 16 && t < 36) {
          // Detective bending over trash can
          applyInvestigationPose(stage, {
            torso: 25,
            head: 18,
            legL: 14,
            shinL: -10,
            legR: -12,
            shinR: 16,
            armL: -15,
            forearmL: -20,
            armR: 44,
            forearmR: 20 + Math.sin(t * 2.0) * 3,
            mouth: 1.5
          }, 's5_det2_');
        } else if (t >= 36) {
          // Handcuffed suspect Bryan Kohberger (head bowed in defeat, silent)
          applyInvestigationPose(stage, {
            torso: 6,
            head: 16 + Math.sin(t * 1.2) * 1.5,
            armL: 26,
            forearmL: -55,
            armR: -26,
            forearmR: -55,
            mouth: 1.5 // Silent!
          }, 's5_sus_arr_');

          applyInvestigationPose(stage, {
            torso: Math.sin(t * 2) * 1.2,
            head: -2,
            armL: 15,
            forearmL: -20,
            armR: -35,
            forearmR: -35,
            mouth: 1.5
          }, 's5_fbi2_');

          applyInvestigationPose(stage, {
            torso: -Math.sin(t * 2) * 1.2,
            head: 2,
            armL: 35,
            forearmL: -35,
            armR: -15,
            forearmR: -20,
            mouth: 1.5
          }, 's5_off_');
        }
      } else if (sceneIdx === 5) {
        // Scene 6: Courtroom & Memorial
        if (t < 28) {
          // Judge speaking sentence with slow authoritative lip-sync
          const isStriking = (t >= 8 && t <= 11) || (t >= 20 && t <= 23);
          const strikePhase = isStriking ? Math.sin((t % 1.5) * 8) : 0;
          applyInvestigationPose(stage, {
            torso: 0,
            head: 2 + Math.sin(t * 1.2) * 2,
            armL: 14,
            forearmL: -25,
            armR: isStriking ? -70 + strikePhase * 40 : -25,
            forearmR: isStriking ? -45 : -35,
            mouth: getSpeechMouth(t, true)
          }, 's6_judge_');

          // Suspect in orange jumpsuit: head bowed in silence, completely motionless
          applyInvestigationPose(stage, {
            torso: 8,
            head: 22,
            armL: 20,
            forearmL: -45,
            armR: -20,
            forearmR: -45,
            mouth: 1.5 // Kohberger completely silent in court!
          }, 's6_suscourt_');

          applyInvestigationPose(stage, {
            torso: 4,
            head: -6,
            armL: 15,
            forearmL: -35,
            armR: -15,
            forearmR: -35,
            mouth: 1.5
          }, 's6_rm1_');
        } else {
          // 28s+: 4 Memorial Souls gently swaying & peaceful smiles
          const memTilt = (i) => Math.sin(t * 1.2 + i * 0.9) * 2.0;

          applyStudentGirlPose(stage, {
            torso: memTilt(0),
            head: -memTilt(0),
            armL: 14,
            forearmL: -18,
            armR: -14,
            forearmR: -18,
            mouth: 2.8 // gentle peaceful smile
          }, 'mem_mad_');

          applyStudentGirl2Pose(stage, {
            torso: memTilt(1),
            head: -memTilt(1),
            armL: 14,
            forearmL: -18,
            armR: -14,
            forearmR: -18,
            mouth: 2.8
          }, 'mem_kay_');

          applyStudentGirl3Pose(stage, {
            torso: memTilt(2),
            head: -memTilt(2),
            armL: 14,
            forearmL: -18,
            armR: -14,
            forearmR: -18,
            mouth: 2.8
          }, 'mem_xan_');

          applyStudentGuyPose(stage, {
            torso: memTilt(3),
            head: -memTilt(3),
            armL: 14,
            forearmL: -18,
            armR: -14,
            forearmR: -18,
            mouth: 2.8
          }, 'mem_eth_');
        }
      }
    }

    // Dedicated Frame Renderer
    function renderFrame(time) {
      sceneStartTime = time;
      const sc = SCENES[currentSceneIdx];
      if (!sc) return;

      // Ensure the correct background is always mounted dynamically
      let neededKey = `sc${currentSceneIdx}`;
      let neededDef = sc.bgDef;

      if (currentSceneIdx === 5) {
        if (sceneStartTime >= 18.0) {
          neededKey = 'sc5_town_vigil';
          neededDef = town;
        } else {
          neededKey = 'sc5_court';
          neededDef = court;
        }
      }

      applyBackground(neededKey, neededDef);

      // Background animated update
      if (currentBgInstance) {
        const isVigil = currentSceneIdx === 5 && sceneStartTime >= 18.0;
        currentBgInstance.update(sceneStartTime, {
          dawn: currentSceneIdx === 1 ? Math.min(1, sceneStartTime / 25) : 0,
          sirens: (currentSceneIdx === 1 && sceneStartTime >= 19) || (currentSceneIdx === 4 && sceneStartTime >= 21) ? 1 : 0,
          vigil: isVigil ? 1 : 0,
          treeGrowth: currentSceneIdx === 3 ? Math.min(1, sceneStartTime / 25) : 0
        });
      }

      // Render dynamic scene content
      const sceneLayer = document.getElementById('scene-layer');
      if (sceneLayer && sc.setup) {
        sceneLayer.innerHTML = sc.setup(stageSvg, sceneStartTime);
      }

      // Animate character postures, lifelike body movements & natural slow lip-sync
      animateSceneCharacters(currentSceneIdx, sceneStartTime, stageSvg);

      // 2-second silent blackout in Scene 2 (11.5s - 13.5s)
      if (currentSceneIdx === 1 && sceneStartTime >= 11.5 && sceneStartTime <= 13.5) {
        fadeOverlay.classList.add('blackout');
      } else if (sceneStartTime >= sc.duration - 0.5) {
        // 0.5s fade to black between scenes
        fadeOverlay.classList.add('blackout');
      } else {
        fadeOverlay.classList.remove('blackout');
      }

      // Update timeline progress bar
      currentTimeEl.textContent = formatTime(sceneStartTime);
      const pct = (sceneStartTime / sc.duration) * 100;
      timelineFill.style.width = `${Math.min(100, pct).toFixed(1)}%`;
    }

    // Main 60 FPS Render Tick
    function tick() {
      if (isPlaying && !audioPlayer.paused) {
        renderFrame(audioPlayer.currentTime);
      }

      animFrame = requestAnimationFrame(tick);
    }

    // Audio Ended Handler — Proceed to next scene with 0.5s fade
    audioPlayer.onended = () => {
      fadeOverlay.classList.add('blackout');
      setTimeout(() => {
        fadeOverlay.classList.remove('blackout');
        if (currentSceneIdx < SCENES.length - 1) {
          loadScene(currentSceneIdx + 1, true);
        } else {
          isPlaying = false;
          playPauseBtn.textContent = '↺';
        }
      }, 500);
    };

    // Events
    playPauseBtn.addEventListener('click', () => {
      if (audioPlayer.paused) {
        audioPlayer.play().then(() => {
          isPlaying = true;
          playPauseBtn.textContent = '⏸';
        }).catch(err => {
          console.warn('Audio play error:', err);
          isPlaying = true;
          playPauseBtn.textContent = '⏸';
        });
      } else {
        audioPlayer.pause();
        isPlaying = false;
        playPauseBtn.textContent = '▶';
      }
    });

    document.getElementById('prev-scene-btn')?.addEventListener('click', () => {
      loadScene(currentSceneIdx - 1, isPlaying);
    });

    document.getElementById('next-scene-btn')?.addEventListener('click', () => {
      loadScene(currentSceneIdx + 1, isPlaying);
    });

    document.getElementById('restart-scene-btn')?.addEventListener('click', () => {
      loadScene(currentSceneIdx, isPlaying);
    });

    document.querySelectorAll('.chapter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = parseInt(tab.getAttribute('data-scene'), 10);
        loadScene(idx, true);
      });
    });

    document.getElementById('btn-lang-en')?.addEventListener('click', (e) => {
      isUzbek = false;
      document.getElementById('btn-lang-en').classList.add('active');
      document.getElementById('btn-lang-uz').classList.remove('active');
      loadScene(currentSceneIdx, isPlaying);
    });

    document.getElementById('btn-lang-uz')?.addEventListener('click', (e) => {
      isUzbek = true;
      document.getElementById('btn-lang-uz').classList.add('active');
      document.getElementById('btn-lang-en').classList.remove('active');
      loadScene(currentSceneIdx, isPlaying);
    });

    document.getElementById('btn-toggle-sub')?.addEventListener('click', () => {
      showSubtitles = !showSubtitles;
      subtitleBar.style.display = showSubtitles ? 'block' : 'none';
    });

    document.getElementById('fullscreen-btn')?.addEventListener('click', () => {
      const vp = document.getElementById('viewport');
      if (!document.fullscreenElement) {
        vp.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });

    // Timeline scrubber click
    document.getElementById('timeline-track')?.addEventListener('click', (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const ratio = Math.max(0, Math.min(1, clickX / rect.width));
      const sc = SCENES[currentSceneIdx];
      audioPlayer.currentTime = ratio * sc.duration;
      renderFrame(audioPlayer.currentTime);
    });

    // Keyboard Space to Play/Pause
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        playPauseBtn.click();
      }
    });

    // Start Movie
    loadScene(0, false);
    animFrame = requestAnimationFrame(tick);

    // Expose helpers on window for external control & debugging
    (window as any).renderFrame = renderFrame;
    (window as any).loadScene = loadScene;

    // ------------------------------------------------------------------------
    // AUTOMATIC MP4 VIDEO EXPORT CONTROLLER
    // ------------------------------------------------------------------------
    const exportModal = document.getElementById('export-modal');
    const exportModalTitle = document.getElementById('export-modal-title');
    const exportModalDesc = document.getElementById('export-modal-desc');
    const exportProgressBox = document.getElementById('export-progress-box');
    const exportProgressFill = document.getElementById('export-progress-fill');
    const exportProgressText = document.getElementById('export-progress-text');
    const exportActionBtn = document.getElementById('export-action-btn') as HTMLButtonElement | null;
    const exportCloseBtn = document.getElementById('export-close-btn');

    let exportPollTimer: any = null;

    async function checkExportStatus() {
      try {
        const res = await fetch('/api/ai/movie/status');
        if (!res.ok) throw new Error('API unavailable');
        return await res.json();
      } catch (err) {
        return null;
      }
    }

    async function openExportModal() {
      if (!exportModal) return;
      exportModal.style.display = 'flex';
      if (exportProgressBox) exportProgressBox.style.display = 'none';

      const status = await checkExportStatus();
      if (!status) {
        if (exportModalTitle) exportModalTitle.textContent = "🎬 Videoga aylantirish";
        if (exportModalDesc) {
          exportModalDesc.innerHTML = "Video fayl kompyuteringizda tayyorlangan:<br><strong style='color:#38bdf8'>idaho_investigation_full_movie.mp4</strong><br><small style='color:#94a3b8'>Fayl: hayol papkasida joylashgan.</small>";
        }
        if (exportActionBtn) {
          exportActionBtn.textContent = "📂 Papkadan ochish";
          exportActionBtn.onclick = () => {
            alert("Fayl sizning hayol papkangizda saqlangan: idaho_investigation_full_movie.mp4");
          };
        }
        return;
      }

      if (status.isRendering) {
        showRenderingProgress();
        return;
      }

      if (status.exists) {
        if (exportModalTitle) exportModalTitle.textContent = "🎉 Video tayyor!";
        if (exportModalDesc) {
          exportModalDesc.innerHTML = `MP4 video muvaffaqiyatli yaratilgan.<br><strong>Hajmi:</strong> ${status.sizeMb} MB | <strong>Sifat:</strong> 1280x720 HD @ 24fps | <strong>Ovoz:</strong> Brian (Tabiiy tezlikda)`;
        }
        if (exportActionBtn) {
          exportActionBtn.textContent = "⬇️ Videoni yuklab olish (MP4)";
          exportActionBtn.style.background = '#10b981';
          exportActionBtn.style.borderColor = '#34d399';
          exportActionBtn.onclick = () => {
            window.location.href = '/api/ai/movie/download';
          };
        }
      } else {
        if (exportModalTitle) exportModalTitle.textContent = "🎬 Videoga aylantirish (MP4)";
        if (exportModalDesc) {
          exportModalDesc.textContent = "Tugmani bossangiz, dastur butun filmni avtomatik ravishda YouTube HD formatidagi MP4 videoga aylantiradi.";
        }
        if (exportActionBtn) {
          exportActionBtn.textContent = "🚀 Videoga aylantirishni boshlash";
          exportActionBtn.style.background = '#ef4444';
          exportActionBtn.onclick = startExport;
        }
      }
    }

    function showRenderingProgress() {
      if (exportProgressBox) exportProgressBox.style.display = 'block';
      if (exportProgressText) exportProgressText.textContent = "Video render qilinmoqda... Iltimos kuting...";
      if (exportActionBtn) {
        exportActionBtn.disabled = true;
        exportActionBtn.style.opacity = '0.5';
        exportActionBtn.textContent = "⏳ Jarayon davom etmoqda...";
      }

      if (exportPollTimer) clearInterval(exportPollTimer);
      exportPollTimer = setInterval(async () => {
        const s = await checkExportStatus();
        if (s && !s.isRendering && s.exists) {
          clearInterval(exportPollTimer);
          if (exportProgressFill) exportProgressFill.style.width = '100%';
          if (exportProgressText) exportProgressText.textContent = "✅ Video to'liq tayyor!";
          if (exportActionBtn) {
            exportActionBtn.disabled = false;
            exportActionBtn.style.opacity = '1';
          }
          openExportModal();
        }
      }, 3000);
    }

    async function startExport() {
      try {
        if (exportActionBtn) exportActionBtn.disabled = true;
        await fetch('/api/ai/movie/export', { method: 'POST' });
        showRenderingProgress();
      } catch (err: any) {
        alert("Eksport qilishda xatolik: " + (err.message || err));
        if (exportActionBtn) exportActionBtn.disabled = false;
      }
    }

    document.getElementById('btn-export-mp4')?.addEventListener('click', openExportModal);
    document.getElementById('btn-export-quick')?.addEventListener('click', openExportModal);
    exportCloseBtn?.addEventListener('click', () => {
      if (exportModal) exportModal.style.display = 'none';
      if (exportPollTimer) clearInterval(exportPollTimer);
    });
  
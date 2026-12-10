// Original decorative artwork for the signature skin generator.
const repeat = (count, draw) => Array.from({ length: count }, (_, index) => draw(index)).join('');

module.exports = {
  'cyanotype': () => `<defs><g id="fern"><path d="M-2 28H2V421H-2Z"/>${repeat(11, i => {
      const y = 40 + i * 28;
      const width = 25 + i * 6;
      return `<path d="M0 ${y}q${-width} -62 ${-width} -7q${width * .5} 12 ${width} 7M0 ${y}q${width} -62 ${width} -7q${-width * .5} 12 ${-width} 7"/>`;
    })}</g></defs>` +
    `<path d="M26 27L973 21 979 623 24 629Z" fill="none" stroke="#d4f1ef" stroke-width="3" opacity=".38"/>
    <g fill="#bdeae7" opacity=".29">
    <g transform="translate(120 292) rotate(16)"><use href="#fern"/></g>
    <g transform="translate(905 -28) rotate(-22) scale(.83)"><use href="#fern"/></g></g>`,
  'subway-signal': () => `<path d="M0 69H146L235 158H455L515 98H745L823 20H1000" fill="none" stroke="#79a7a9" stroke-width="7" opacity=".44"/>
    <path d="M0 545H180L266 459H373M560 564H832L906 490H1000" fill="none" stroke="#cf743e" stroke-width="11" opacity=".62"/>
    <path d="M27 125V523M973 125V408" fill="none" stroke="#7b858c" stroke-width="2" stroke-dasharray="2 8" opacity=".52"/>
    <g fill="#282f35" stroke="#a4c5c1" stroke-width="4" opacity=".76"><circle cx="109" cy="69" r="8"/><circle cx="235" cy="158" r="8"/><circle cx="515" cy="98" r="8"/><circle cx="745" cy="98" r="8"/><circle cx="906" cy="490" r="8"/><circle cx="180" cy="545" r="8"/></g>`,
  'zellige-courtyard': () => `<defs><pattern id="tiles" width="68" height="68" patternUnits="userSpaceOnUse">
    <path d="M34 2L44 24 66 34 44 44 34 66 24 44 2 34 24 24Z" fill="#235d82"/>
    <path d="M0 0H19L0 19ZM68 68H49L68 49ZM68 0V19L49 0ZM0 68V49L19 68Z" fill="#c28b38"/>
    <path d="M34 18L50 34 34 50 18 34Z" fill="#eee0af"/></pattern></defs>
    <path d="M0 0H1000V650H0Z M96 650V119Q96 78 138 78H862Q904 78 904 119V650Z" fill="url(#tiles)" fill-rule="evenodd" opacity=".52"/>
    <path d="M108 650V120Q108 90 140 90H860Q892 90 892 120V650" fill="none" stroke="#a87d48" stroke-width="2" opacity=".65"/>`,
  'risograph': () => `<defs><pattern id="dots" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.7" fill="#304884"/></pattern></defs>
    <path d="M0 0H1000V650H0Z" fill="url(#dots)" opacity=".18"/>
    <path d="M0 0H445L294 132 0 190Z M1000 469V650H557Z" fill="#d56185" opacity=".35"/>
    <path d="M0 0H373L269 95 0 167Z M1000 500V650H627Z" fill="#405da2" opacity=".30"/>
    <path d="M926 46h46m-23-23v46M31 595h46m-23-23v46" fill="none" stroke="#414d81" stroke-width="2" opacity=".55"/>`,
  'polar-station': () => `<path d="M0 48H227L253 22H1000M1000 596H821L791 625H0" fill="none" stroke="#6d97ad" stroke-width="2" opacity=".5"/>
    <path d="M737 22h122M74 625h97" stroke="#b35530" stroke-width="10" opacity=".68"/>` +
    `<g fill="none" stroke="#628fa6" stroke-width="2" opacity=".38">${repeat(9, i => `<path d="M-20 ${410 + i * 21}Q${98 + i * 12} ${205 + i * 14} ${240 + i * 13} ${390 + i * 19}T${623 + i * 6} ${461 + i * 21} 1020 ${348 + i * 29}"/>`)}</g>`,
  'cherry-lacquer': () => `<defs><g id="blossom" fill="#e6b79b">${repeat(5, i => `<ellipse cy="-12" rx="6" ry="11" transform="rotate(${72 * i})"/>`)}<circle r="4" fill="#f4cf97"/></g></defs>` +
    `<path d="M-20 196Q194 53 438 102T1040 4V0H-20Z" fill="#a64055" opacity=".36"/>
    <path d="M0 695Q58 533 189 525T392 434M1000-3Q907 135 727 135" fill="none" stroke="#d58a73" stroke-width="3" opacity=".50"/>
    <g opacity=".63"><use href="#blossom" x="65" y="575"/><use href="#blossom" x="143" y="532"/><use href="#blossom" x="239" y="503"/><use href="#blossom" x="352" y="455"/><use href="#blossom" x="940" y="61"/><use href="#blossom" x="861" y="113"/><use href="#blossom" x="774" y="129"/></g>`,
  'acid-warehouse': () => `<path d="M-25 160L310 25 585 -25H465L-25 91Z M1025 440L712 549 457 675H603L1025 532Z" fill="#7552ad" opacity=".49"/>
    <path d="M0 130L302 0M0 146L332 0M1000 512L696 650M1000 530L735 650" fill="none" stroke="#d1e957" stroke-width="3" opacity=".54"/>
    <defs><pattern id="stipple" width="23" height="19" patternUnits="userSpaceOnUse">
    <path d="M2 4h3M13 15h5" stroke="#a698c5"/></pattern></defs>
    <path d="M0 0H1000V650H0Z" fill="url(#stipple)" opacity=".19"/>`,
  'honeycomb': () => `<defs><pattern id="cells" width="108" height="94" patternUnits="userSpaceOnUse">
    <path d="M27 1H81L107 47 81 93H27L1 47Z M1 47H-26M107 47H134" fill="#e9ad42" fill-opacity=".54" stroke="#ad7135" stroke-width="2"/>
    <path d="M28 5H78L103 47" fill="none" stroke="#fff5c5" stroke-width="3"/></pattern></defs>
    <path d="M0 0H395Q291 78 178 93T0 237ZM1000 650H553Q666 580 792 578T1000 369Z" fill="url(#cells)" opacity=".67"/>
    <path d="M0 575Q105 573 189 650H0Z" fill="#df9c39" opacity=".24"/>`,
  'shortwave': () => `<defs><linearGradient id="amber-dial"><stop stop-color="#d69a45" stop-opacity="0"/><stop offset=".47" stop-color="#d69a45" stop-opacity=".24"/><stop offset="1" stop-color="#d69a45" stop-opacity="0"/></linearGradient></defs>
    <rect x="26" y="26" width="948" height="90" rx="8" fill="url(#amber-dial)" stroke="#a38c56" opacity=".65"/>
    <path d="M51 79H949M51 91H949" stroke="#b19458" opacity=".53"/>
    <path d="M773 42V100" stroke="#ea9e57" stroke-width="3" opacity=".8"/>
    <path d="M38 575H962M38 586H962M38 597H962M38 608H962" stroke="#9d895b" stroke-width="2" opacity=".29"/>` +
    `<g stroke="#e0bc6a" opacity=".55">${repeat(61, i => `<path d="M${55 + i * 15} 75v-${i % 5 === 0 ? 24 : 10}"/>`)}</g>`,
  'poolside': () => `<g fill="none" stroke="#f3fffb" opacity=".63">${repeat(7, i => `<path d="M-20 ${120 + i * 73}Q128 ${38 + i * 73} 293 ${126 + i * 73}T605 ${121 + i * 73} 1030 ${117 + i * 68}" stroke-width="${i % 2 ? 4 : 2}"/>`)}</g>` +
    `<g transform="translate(947 53)" opacity=".55"><circle r="103" fill="#fff2da"/>
    <path d="M0 0L0 -103A103 103 0 0 1 73 -73ZM0 0L103 0A103 103 0 0 1 73 73ZM0 0L0 103A103 103 0 0 1-73 73ZM0 0L-103 0A103 103 0 0 1-73 -73Z" fill="#c65d63"/><circle r="5" fill="#8a4959"/></g>
    <path d="M0 614Q144 549 325 650H0Z" fill="#64abad" opacity=".30"/>`,
  'ink-marble': () => `<path d="M-20 452C126 504 128 294 303 401S410 611 678 601 835 471 1020 529V650H-20Z" fill="#9b8cad" opacity=".24"/>
    <path d="M590-20Q766 48 909 23T1020 144M640-20Q784 25 901 12T1020 108" fill="none" stroke="#7b6c9a" stroke-width="2" opacity=".38"/>` +
    `<g fill="none">${repeat(14, i => `<path d="M-65 ${419 + i * 13}C${81 + i * 8} ${529 + i * 10} ${145 - i * 5} ${265 + i * 12} ${307 + i * 9} ${402 + i * 9}S${422 + i * 8} ${605 + i * 4} 688 ${598 + i * 6} 827 ${471 + i * 10} 1040 ${520 + i * 11}" stroke="${i % 4 === 0 ? "#615281" : "#9180a1"}" stroke-width="${i % 4 === 0 ? 2.8 : 1.2}" opacity=".44"/>`)}</g>`,
  'fjord-ferry': () => `<path d="M0 346L78 264 127 282 241 198 335 298 417 263 572 373 695 301 771 318 909 193 1000 265V650H0Z" fill="#2a5261" opacity=".85"/>
    <path d="M0 453L130 334 267 396 392 353 527 450 646 397 810 341 1000 416V650H0Z" fill="#142d3c" opacity=".82"/>
    <path d="M0 513H1000M35 534H167M455 561H720M798 546H957M133 592H465" fill="none" stroke="#a7c3c7" stroke-width="2" opacity=".35"/>
    <path d="M0 80h167l25 25h84M840 572h160" fill="none" stroke="#e8be61" stroke-width="4" opacity=".67"/>`,
  'bakery-paper': () => `<defs><pattern id="gingham" width="32" height="32" patternUnits="userSpaceOnUse">
    <path d="M0 0H16V32H0Z" fill="#c67588" opacity=".55"/>
    <path d="M0 0H32V16H0Z" fill="#c67588" opacity=".55"/></pattern></defs>
    <path d="M0 0H1000V104Q975 122 950 104T900 104 850 104 800 104 750 104 700 104 650 104 600 104 550 104 500 104 450 104 400 104 350 104 300 104 250 104 200 104 150 104 100 104 50 104 0 104ZM0 620H1000V650H0Z" fill="url(#gingham)" opacity=".72"/>
    <path d="M0 615H1000" fill="none" stroke="#b5757e" stroke-width="2" stroke-dasharray="3 5" opacity=".55"/>`,
  'museum-brutal': () => `<path d="M0 0H328V70H166V250H0ZM1000 650H602V570H821V442H1000Z" fill="#aeb7b9" opacity=".76"/>
    <path d="M0 170H117V46H295M1000 517H886V602H723" fill="none" stroke="#717d86" stroke-width="3" opacity=".55"/>
    <path d="M837 30h163v15H837ZM0 600h141v9H0Z" fill="#3e59a5" opacity=".72"/>
    <defs><pattern id="concrete" width="29" height="31" patternUnits="userSpaceOnUse">
    <path d="M5 3h2m13 13h3m-9 8h1" stroke="#535b5d"/></pattern></defs>
    <path d="M0 0H1000V650H0Z" fill="url(#concrete)" opacity=".19"/>`,
  'opalescent': () => `<defs><linearGradient id="prism" x2="1" y2="1"><stop stop-color="#fbf8ff"/><stop offset=".36" stop-color="#bdade8"/><stop offset=".63" stop-color="#f8cbdf"/><stop offset=".83" stop-color="#aacddf"/><stop offset="1" stop-color="#fbfaff"/></linearGradient></defs>
    <path d="M-40 55Q151 -17 360 74T1060 99V171Q772 202 460 145T-40 215Z" fill="url(#prism)" opacity=".74"/>
    <path d="M-40 572Q302 505 513 580T1060 492V531Q777 679 557 641T-40 628Z" fill="url(#prism)" opacity=".61"/>
    <path d="M0 136Q239 18 448 102T1000 127M30 600Q276 540 539 617T1000 527" fill="none" stroke="#fff" stroke-width="4" opacity=".72"/>`,
  'darkroom': () => `<defs><radialGradient id="safelight"><stop stop-color="#bd423a" stop-opacity=".53"/><stop offset="1" stop-color="#bd423a" stop-opacity="0"/></radialGradient><pattern id="film" width="42" height="32" patternUnits="userSpaceOnUse">
    <rect x="10" y="7" width="22" height="19" rx="3" fill="#1c1117" stroke="#906264"/></pattern></defs>
    <ellipse cx="904" cy="28" rx="362" ry="260" fill="url(#safelight)"/>
    <path d="M0 31H1000M0 80H1000M0 571H1000M0 620H1000" stroke="#956a65" stroke-width="2" opacity=".4"/>
    <path d="M0 32H1000V64H0ZM0 576H1000V608H0Z" fill="url(#film)" opacity=".82"/>`,
  'cloud-atlas': () => `<path d="M-30 151Q42 67 122 108 160 22 243 68 289 0 378 45Q458 15 512 76L583 0H-30Z M1020 476Q931 433 862 515 794 480 745 555 669 527 602 650H1020Z" fill="#fff" opacity=".64"/>
    <path d="M-20 610C213 410 681 212 1020 223M-20 642C253 440 698 254 1020 248" fill="none" stroke="#6a89aa" stroke-width="2" stroke-dasharray="9 7" opacity=".38"/>
    <g transform="translate(906 85)" fill="none" stroke="#617b9c" opacity=".56"><circle r="31"/>
    <path d="M0-42V42M-42 0H42M-10 10L18-18 6-10 10-6Z" stroke-width="2"/></g>`,
  'copper-patina': () => `<defs><pattern id="hammered" width="54" height="43" patternUnits="userSpaceOnUse">
    <path d="M1 13Q12 6 24 13M27 37Q39 30 51 37M28 17Q43 11 50 20" fill="none" stroke="#81b5a0" stroke-width="2"/></pattern></defs>
    <path d="M0 0H1000V650H0Z" fill="url(#hammered)" opacity=".26"/>
    <path d="M0 0H357Q347 53 276 49T185 76 104 91 53 156 0 191ZM1000 650H588Q598 613 673 607T749 573 833 560 919 487 1000 481Z" fill="#bb8062" opacity=".45"/>
    <path d="M0 171Q65 139 79 108T172 69 261 39 360 14M1000 502Q932 506 887 556T802 581 728 617 626 650" fill="none" stroke="#e8b591" stroke-width="3" opacity=".52"/>`,
  'letterpress': () => `<path d="M56 0V650M944 0V650M0 58H1000M0 592H1000" stroke="#8b5d75" stroke-width="1" opacity=".44"/>
    <path d="M40 58h32m-16-16v32M928 58h32m-16-16v32M40 592h32m-16-16v32M928 592h32m-16-16v32" stroke="#704762" stroke-width="2" opacity=".7"/>
    <path d="M79 608H245M79 614H245M755 36H921M755 42H921" stroke="#785274" stroke-width="2" opacity=".5"/>
    <g fill="#8f6682" opacity=".63"><circle cx="91" cy="38" r="3"/><circle cx="107" cy="38" r="4"/><circle cx="123" cy="38" r="5"/><circle cx="139" cy="38" r="6"/><circle cx="909" cy="612" r="3"/><circle cx="893" cy="612" r="4"/><circle cx="877" cy="612" r="5"/><circle cx="861" cy="612" r="6"/></g>`,
  'bioluminescent': () => `<defs><radialGradient id="plankton"><stop stop-color="#45d9c7" stop-opacity=".50"/><stop offset="1" stop-color="#45d9c7" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="806" cy="545" rx="331" ry="190" fill="url(#plankton)"/>
    <ellipse cx="80" cy="72" rx="248" ry="173" fill="url(#plankton)"/>
    <path d="M-20 120Q180 30 335 133M616 565Q777 463 1020 532" fill="none" stroke="#9afedf" stroke-width="1.5" opacity=".4"/>` +
    `<g fill="#a7ffed">${repeat(86, i => {
      const x = (i * 173 + 8) % 1000;
      const y = Math.round((i % 2 ? 520 : 110) + Math.sin(x / 113) * 46 + ((i * 41) % 96) - 48);
      return `<circle cx="${x}" cy="${y}" r="${i % 9 === 0 ? 2.9 : 1.2}" opacity="${.20 + (i % 4) * .13}"/>`;
    })}</g>`,
  'stadium-scoreboard': () => `<defs>
    <pattern id="scoreboard-leds" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="6" cy="6" r="2.05" fill="#eeb656" opacity=".64"/>
    </pattern>
    <pattern id="scoreboard-vents" width="18" height="22" patternUnits="userSpaceOnUse">
      <rect x="4" y="2" width="7" height="18" rx="2" fill="#050707"/>
    </pattern>
    <linearGradient id="scoreboard-fascia" x2="0" y2="1">
      <stop stop-color="#674222"/><stop offset=".5" stop-color="#241b16"/><stop offset="1" stop-color="#3c2b1c"/>
    </linearGradient>
  </defs>
    <rect x="14" y="14" width="972" height="622" rx="12" fill="none" stroke="#734e2d" stroke-width="12"/>
    <rect x="38" y="86" width="924" height="478" fill="#100c0a" stroke="#8a4b2b" stroke-width="4"/>
    <rect x="40" y="88" width="920" height="474" fill="url(#scoreboard-leds)" opacity=".47"/>
    <path d="M0 0H1000V83H0ZM0 571H1000V650H0Z" fill="url(#scoreboard-fascia)"/>
    <path d="M0 75H1000M0 577H1000" stroke="#e7a34c" stroke-width="7"/>
    <path d="M0 90H1000M0 562H1000" stroke="#9d3928" stroke-width="4"/>
    <rect x="42" y="23" width="916" height="28" fill="url(#scoreboard-vents)" opacity=".72"/>
    <rect x="42" y="600" width="916" height="26" fill="url(#scoreboard-vents)" opacity=".83"/>
    <path d="M0 119H18V538H0ZM982 119H1000V538H982Z" fill="#e2a44b" opacity=".66"/>
    <g fill="#ff9a54" stroke="#582820" stroke-width="3">
      <circle cx="32" cy="76" r="9"/><circle cx="968" cy="76" r="9"/>
      <circle cx="32" cy="577" r="9"/><circle cx="968" cy="577" r="9"/>
    </g>`,
  'pit-wall': () => `<defs>
    <pattern id="pit-carbon" width="16" height="16" patternUnits="userSpaceOnUse">
      <path d="M0 0h8v8H0zM8 8h8v8H8z" fill="#080b13"/>
      <path d="M0 7h8M8 15h8" stroke="#818db1" opacity=".55"/>
    </pattern>
    <pattern id="pit-checker" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M0 0h14v14H0zM14 14h14v14H14z" fill="#c7d0e1"/>
    </pattern>
    <linearGradient id="pit-fascia"><stop stop-color="#55287d"/><stop offset="1" stop-color="#15182c"/></linearGradient>
  </defs>
    <rect width="1000" height="650" fill="url(#pit-carbon)" opacity=".58"/>
    <path d="M0 0H604L487 73H181L106 149H0ZM1000 650H396L513 577H819L894 501H1000Z" fill="url(#pit-fascia)"/>
    <path d="M0 150H106L182 74H487L605 0M1000 500H894L818 576H513L395 650" fill="none" stroke="#d88cf8" stroke-width="7"/>
    <path d="M0 119H92L165 46H368M1000 532H909L837 605H635" fill="none" stroke="#bafb71" stroke-width="9"/>
    <path d="M0 22H140L103 59H0ZM1000 628H860L897 591H1000Z" fill="url(#pit-checker)" opacity=".45"/>
    <path d="M1000 112H902L829 185H721M0 538H98L171 465H279" fill="none" stroke="#9e76d7" stroke-width="2" stroke-dasharray="7 5" opacity=".8"/>
    <g fill="none" stroke="#956cb9" stroke-width="5" opacity=".65" transform="translate(790 296)">
      <path d="M0 68L34 21Q48 2 77 9L126 19Q147 23 146 42L137 71Q133 83 117 84H95L67 117Q55 132 36 125L10 114Q-16 104 0 68Z"/>
      <path d="M2 63L16 75" stroke="#bafb71" stroke-width="8"/>
    </g>`,
  'rink-control': () => `<rect x="26" y="29" width="948" height="592" rx="105" fill="none" stroke="#fff" stroke-width="18"/>
    <rect x="26" y="29" width="948" height="592" rx="105" fill="none" stroke="#789bb0" stroke-width="3" opacity=".74"/>
    <path d="M500 30V620" stroke="#b54756" stroke-width="6" stroke-dasharray="9 4" opacity=".37"/>
    <path d="M325 30V620M675 30V620" stroke="#407cb1" stroke-width="8" opacity=".22"/>
    <g fill="none" stroke="#b54756" stroke-width="3" opacity=".34">
      <circle cx="500" cy="325" r="85"/><circle cx="160" cy="173" r="62"/><circle cx="160" cy="477" r="62"/>
      <circle cx="840" cy="173" r="62"/><circle cx="840" cy="477" r="62"/>
    </g>
    <path d="M26 284h35a41 41 0 0 1 0 82H26M974 284h-35a41 41 0 0 0 0 82h35" fill="#9ed2e9" stroke="#ad4757" stroke-width="2" opacity=".57"/>
    <path d="M34 545V105M966 105V545" stroke="#e3b868" stroke-width="3" opacity=".68"/>`,
  'gridiron': () => `<defs>
    <pattern id="turf-bands" width="200" height="650" patternUnits="userSpaceOnUse">
      <path d="M0 0H100V650H0Z" fill="#0d362b" opacity=".53"/>
      <path d="M0 0V650M100 0V650" stroke="#d2e6b8" stroke-width="3" opacity=".46"/>
      <path d="M24 207v24m25-24v24m25-24v24M124 207v24m25-24v24m25-24v24
               M24 419v24m25-24v24m25-24v24M124 419v24m25-24v24m25-24v24" stroke="#e6f4ca" stroke-width="3" opacity=".59"/>
    </pattern>
    <pattern id="end-zone" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
      <path d="M0 0H12V28H0Z" fill="#d6e58c" opacity=".47"/>
    </pattern>
  </defs>
    <path d="M0 0H1000V650H0Z" fill="url(#turf-bands)"/>
    <path d="M0 0H1000V75H0ZM0 575H1000V650H0Z" fill="#102f25"/>
    <path d="M0 0H1000V75H0ZM0 575H1000V650H0Z" fill="url(#end-zone)"/>
    <path d="M0 76H1000M0 574H1000" stroke="#e5e9c6" stroke-width="5"/>
    <path d="M43 49V105H103V49M73 105v33M957 601V545H897V601M927 545v-33"
      fill="none" stroke="#ffd362" stroke-width="5" opacity=".82"/>
    <path d="M96 323H194M145 279V367M811 323H909M860 279V367" stroke="#e2ecc5" stroke-width="3" opacity=".29"/>`,
  'coachs-playbook': () => `<defs>
    <pattern id="whiteboard-grid" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M0 28V0H28" fill="none" stroke="#698da8" opacity=".28"/>
    </pattern>
    <marker id="play-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto">
      <path d="M0 0L8 4 0 8" fill="none" stroke="#a64642" stroke-width="1.5"/>
    </marker>
  </defs>
    <rect width="1000" height="650" fill="url(#whiteboard-grid)"/>
    <path d="M0 0H1000V35H0ZM0 611H1000V650H0Z" fill="#26486e"/>
    <path d="M0 44H1000M0 603H1000" stroke="#6d9bb4" stroke-width="4"/>
    <g fill="none" stroke="#a64642" stroke-width="4" stroke-linecap="round" opacity=".7" marker-end="url(#play-arrow)">
      <path d="M68 520Q64 465 111 448L185 416"/>
      <path d="M751 90H817Q856 90 872 137L894 188"/>
      <path d="M907 493q-43-61-112-65l-56 1" stroke-dasharray="10 6"/>
    </g>
    <g fill="none" stroke="#335f86" stroke-width="5" stroke-linecap="round" opacity=".69">
      <circle cx="68" cy="520" r="15"/><circle cx="751" cy="90" r="15"/><circle cx="907" cy="493" r="15"/>
      <path d="M41 562l23 24m0-24-23 24M113 552l23 24m0-24-23 24M872 72l23 24m0-24-23 24
               M925 87l23 24m0-24-23 24M920 557l23 24m0-24-23 24"/>
    </g>`,
  'match-night': () => `<defs>
    <linearGradient id="floodlight-beam" x2="0" y2="1">
      <stop stop-color="#c8fff0" stop-opacity=".61"/><stop offset="1" stop-color="#74e7cb" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="night-pitch" x2="0" y2="1"><stop stop-color="#132538"/><stop offset="1" stop-color="#084337"/></linearGradient>
    <pattern id="pitch-mow" width="180" height="650" patternUnits="userSpaceOnUse">
      <path d="M0 0H90V650H0Z" fill="#70cda4" opacity=".15"/>
    </pattern>
  </defs>
    <path d="M0 0H1000V650H0Z" fill="url(#night-pitch)"/>
    <path d="M0 51L500 426 189 510 50 58ZM1000 51L500 426 811 510 950 58Z" fill="url(#floodlight-beam)"/>
    <rect x="28" y="160" width="944" height="451" fill="url(#pitch-mow)"/>
    <g fill="none" stroke="#cef1de" stroke-width="4" opacity=".53">
      <rect x="28" y="160" width="944" height="451" rx="5"/>
      <path d="M500 160V611M28 275H174V492H28M972 275H826V492H972M28 337H77V430H28M972 337H923V430H972"/>
      <circle cx="500" cy="383" r="81"/>
      <path d="M174 337a55 55 0 0 1 0 93M826 337a55 55 0 0 0 0 93"/>
    </g>
    <path d="M23 41H163M837 41H977" stroke="#122632" stroke-width="23"/>
    <path d="M25 40H161M839 40H975" stroke="#d8fff3" stroke-width="9" stroke-dasharray="15 5"/>`,
  'the-terrace': () => `<defs>
    <pattern id="scarf-knit" width="13" height="15" patternUnits="userSpaceOnUse">
      <path d="M3 1l4 6 4-6M3 8l4 6 4-6" fill="none" stroke="#f1ccaa" opacity=".48"/>
    </pattern>
    <pattern id="scarf-fringe" width="15" height="27" patternUnits="userSpaceOnUse">
      <path d="M4 0v20m4-20v24m4-24v16" stroke="#8d2940" stroke-width="2"/>
    </pattern>
  </defs>
    <path d="M0 0H1000V98Q742 121 503 95T0 108ZM0 550Q282 520 502 558T1000 542V650H0Z" fill="#a52845"/>
    <path d="M0 0H1000V98Q742 121 503 95T0 108ZM0 550Q282 520 502 558T1000 542V650H0Z" fill="url(#scarf-knit)"/>
    <path d="M0 34H1000M0 614H1000" stroke="#ffefcc" stroke-width="11"/>
    <path d="M0 54H1000M0 594H1000" stroke="#efc986" stroke-width="3" stroke-dasharray="6 4"/>
    <path d="M0 108H1000V125H0ZM0 536H1000V550H0Z" fill="url(#scarf-fringe)" opacity=".62"/>
    <path d="M27 127V532M973 127V532" stroke="#8d2940" stroke-dasharray="3 6" stroke-width="3" opacity=".59"/>
    <path d="M-20 212L222 0H268L-20 259ZM1020 391L762 650H709L1020 350Z" fill="#a72e49" opacity=".13"/>`,
  'hardwood': () => `<defs>
    <pattern id="maple-planks" width="206" height="76" patternUnits="userSpaceOnUse">
      <path d="M0 0H206V38H0Z" fill="#e3a862" opacity=".32"/>
      <path d="M0 0H206M0 38H206M154 0v38M48 38v38" stroke="#9f6734" stroke-width="2" opacity=".33"/>
      <path d="M8 15q40-8 90-3m-21 40q42 7 100-3M11 27q45-7 75-4" fill="none" stroke="#be8546" opacity=".41"/>
    </pattern>
  </defs>
    <rect width="1000" height="650" fill="url(#maple-planks)"/>
    <rect x="24" y="27" width="952" height="596" rx="13" fill="none" stroke="#264e82" stroke-width="8"/>
    <path d="M0 228H202V422H0ZM1000 228H798V422H1000Z" fill="#487aab" opacity=".38"/>
    <g fill="none" stroke="#284e82" stroke-width="5" opacity=".67">
      <path d="M500 27V623M25 228H202V422H25M975 228H798V422H975"/>
      <path d="M202 228a97 97 0 0 1 0 194M798 228a97 97 0 0 0 0 194"/>
      <path d="M24 102h77a223 223 0 0 1 0 446H24M976 102h-77a223 223 0 0 0 0 446h77"/>
      <circle cx="500" cy="325" r="75"/>
    </g>
    <path d="M77 293v64M923 293v64" stroke="#fff4d3" stroke-width="7"/>`,
  'blacktop': () => `<defs>
    <pattern id="blacktop-grit" width="37" height="29" patternUnits="userSpaceOnUse">
      <path d="M3 6h1m14 0h1m11 4h2M11 16h2m15 8h2M4 24h1m17-9h1" stroke="#b8c9ed" stroke-width="2" opacity=".32"/>
    </pattern>
    <pattern id="chain-link" width="34" height="21" patternUnits="userSpaceOnUse">
      <path d="M-17 10.5L0 0l17 10.5L34 0l17 10.5M-17 10.5L0 21l17-10.5L34 21l17-10.5"
        fill="none" stroke="#93b3d6" stroke-width="2" opacity=".45"/>
    </pattern>
  </defs>
    <rect width="1000" height="650" fill="url(#blacktop-grit)"/>
    <path d="M0 0H1000V106H0ZM0 559H1000V650H0Z" fill="url(#chain-link)"/>
    <path d="M0 140H69a185 185 0 0 1 0 370H0M1000 140h-69a185 185 0 0 0 0 370h69"
      fill="none" stroke="#bb98f5" stroke-width="9" stroke-dasharray="72 4 31 3" opacity=".54"/>
    <path d="M0 239H132V410H0M1000 239H868V410H1000" fill="none" stroke="#89e2fc" stroke-width="5" opacity=".61"/>
    <path d="M0 67H188L233 21H340M1000 586H819l-44 45H665" fill="none" stroke="#89e2fc" stroke-width="8"/>
    <path d="M0 80H196l47-47h97M1000 573H811l-45 45H665" fill="none" stroke="#b58cf7" stroke-width="3"/>`,
  'bowling-alley': () => `<defs>
    <pattern id="lane-boards" width="117" height="202" patternUnits="userSpaceOnUse">
      <path d="M0 0H39V202H0Z" fill="#dc9f53" opacity=".28"/>
      <path d="M78 0H117V202H78Z" fill="#fff2d1" opacity=".40"/>
      <path d="M0 0V202M39 0V202M78 0V202M0 68H39M39 157H78M78 99H117" stroke="#a97748" stroke-width="2" opacity=".48"/>
      <path d="M13 12q-5 21 3 54t1 55m34-23q-5 20 5 44t1 44m38-136q4 26-1 52" fill="none" stroke="#a76f3b" opacity=".39"/>
    </pattern>
    <linearGradient id="lane-gloss" x2="0" y2="1">
      <stop stop-color="#f9dfa5" stop-opacity="0"/><stop offset=".44" stop-color="#fff7db" stop-opacity=".66"/>
      <stop offset="1" stop-color="#f9dfa5" stop-opacity="0"/>
    </linearGradient>
    <g id="bowling-pin">
      <path d="M-5-15c-1 8-3 12-6 18-3 7-2 16 1 20h20c3-4 4-13 1-20-3-6-5-10-6-18Z"
        fill="#ffedcf" stroke="#783d32" stroke-width="1.5"/>
      <path d="M-6-9H6M-7-4H7" stroke="#b7493b" stroke-width="2"/>
    </g>
  </defs>
    <rect width="1000" height="650" fill="url(#lane-boards)"/>
    <path d="M0 198L1000 138V453L0 493Z" fill="url(#lane-gloss)"/>
    <path d="M0 0H1000V63H0ZM0 589H1000V650H0Z" fill="#7e2c2b"/>
    <path d="M0 44H1000M0 609H1000" stroke="#f6dfb1" stroke-width="9"/>
    <path d="M0 69H1000M0 581H1000" stroke="#41786f" stroke-width="10"/>
    <path d="M56 78V572M944 78V572" stroke="#7f352d" stroke-width="5" opacity=".64"/>
    <g fill="#a73d32" opacity=".62">
      <path d="M242 486l13-24 13 24ZM322 471l13-24 13 24ZM402 456l13-24 13 24ZM482 441l13-24 13 24ZM562 456l13-24 13 24ZM642 471l13-24 13 24ZM722 486l13-24 13 24Z"/>
    </g>
    <g transform="translate(833 204) scale(1.06)">
      <path d="M0-37l93 141H-93Z" fill="#a94f3b" opacity=".24"/>
      <use href="#bowling-pin" x="0" y="-20"/>
      <use href="#bowling-pin" x="-17" y="10"/><use href="#bowling-pin" x="17" y="10"/>
      <use href="#bowling-pin" x="-34" y="40"/><use href="#bowling-pin" x="0" y="40"/><use href="#bowling-pin" x="34" y="40"/>
      <use href="#bowling-pin" x="-51" y="70"/><use href="#bowling-pin" x="-17" y="70"/>
      <use href="#bowling-pin" x="17" y="70"/><use href="#bowling-pin" x="51" y="70"/>
    </g>`,
  'weather-radar': () => `<defs>
    <pattern id="radar-grid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M0 36V0H36" fill="none" stroke="#426d85" stroke-opacity=".56"/>
    </pattern>
    <linearGradient id="radar-sweep" x1="0" x2="1" y1="0" y2="1">
      <stop stop-color="#83f2ba" stop-opacity="0"/><stop offset="1" stop-color="#83f2ba" stop-opacity=".40"/>
    </linearGradient>
    <linearGradient id="radar-echo">
      <stop stop-color="#59d992" stop-opacity=".18"/><stop offset=".48" stop-color="#63d9aa" stop-opacity=".41"/>
      <stop offset="1" stop-color="#6dda8c" stop-opacity=".62"/>
    </linearGradient>
  </defs>
    <rect width="1000" height="650" fill="url(#radar-grid)"/>
    <path d="M828 344L622 128a298 298 0 0 1 252-78Z" fill="url(#radar-sweep)"/>
    <g transform="translate(828 344)" fill="none" stroke="#72b3a7" opacity=".65">
      <circle r="62"/><circle r="118"/><circle r="175"/><circle r="232"/><circle r="288"/>
      <path d="M-313 0H313M0-313V313M-222-222L222 222M-222 222L222-222" stroke-dasharray="4 7"/>
      <circle r="3" fill="#a3e8c2"/>
    </g>
    <g stroke-linejoin="round">
      <path d="M849 160l20-21 42 1 17 20 32 4 16 23-9 21-25 3-18 24-36-5-15-23-32-9Z" transform="translate(0 94)" fill="url(#radar-echo)" stroke="#4cbe85" stroke-width="2"/>
      <path d="M627 495l23-19 34 2 17 15-8 20-25 8-16 20-31-6-12-25Z" fill="url(#radar-echo)" stroke="#4cbe85" stroke-width="2"/>
      <path d="M886 174l21-9 17 12 23 3 4 18-21 12-30-7-16-12Z" transform="translate(0 94)" fill="#e2bd50" opacity=".68"/>
      <path d="M907 180l19 6-2 13-17 2-9-12Z" transform="translate(0 94)" fill="#ff7669" opacity=".75"/>
    </g>
    <path d="M24 117V28H118M882 28H976V117M24 533v89h94m764 0h94v-89" stroke="#73acbd" fill="none" stroke-width="3"/>
    <path d="M24 42h81m-81 566h81m790-566h81m-81 566h81" stroke="#78d7ab" stroke-width="3" stroke-dasharray="7 5" opacity=".72"/>`,
  'laundromat': () => `<defs>
    <linearGradient id="porcelain-enamel" x2="0" y2="1">
      <stop stop-color="#edf7e3"/><stop offset=".20" stop-color="#bfdcc6"/>
      <stop offset=".75" stop-color="#cce7d0"/><stop offset="1" stop-color="#a7cbbb"/>
    </linearGradient>
    <linearGradient id="washer-chrome" x2="0" y2="1">
      <stop stop-color="#65847f"/><stop offset=".25" stop-color="#eaf7ec"/>
      <stop offset=".55" stop-color="#9db4ae"/><stop offset=".80" stop-color="#f6fff1"/><stop offset="1" stop-color="#6f9290"/>
    </linearGradient>
  </defs>
    <rect width="1000" height="650" fill="url(#porcelain-enamel)"/>
    <rect x="25" y="26" width="950" height="598" rx="45" fill="none" stroke="#f8fced" stroke-width="9"/>
    <rect x="35" y="36" width="930" height="578" rx="36" fill="none" stroke="#658d7d" stroke-width="3"/>
    <path d="M0 98H1000M0 551H1000" stroke="url(#washer-chrome)" stroke-width="15"/>
    <path d="M0 109H1000M0 562H1000" stroke="#708d86" stroke-width="2"/>
    <rect x="797" y="34" width="122" height="36" rx="7" fill="url(#washer-chrome)" stroke="#6b8b84" stroke-width="2"/>
    <rect x="815" y="47" width="79" height="9" rx="4" fill="#2f554c"/>
    <g fill="none" stroke="#f3fff0" stroke-width="3" opacity=".80">
      <circle cx="888" cy="246" r="24"/><circle cx="925" cy="185" r="15"/><circle cx="956" cy="222" r="9"/>
      <circle cx="146" cy="485" r="17"/><circle cx="84" cy="443" r="24"/><circle cx="53" cy="486" r="9"/>
    </g>
    <path d="M779 592H922M779 601H922" stroke="#507568" stroke-width="2" stroke-dasharray="5 6" opacity=".65"/>`,
  'ski-patrol': () => `<defs>
    <linearGradient id="ski-enamel" x2="0" y2="1">
      <stop stop-color="#bf5247"/><stop offset=".48" stop-color="#96372f"/><stop offset="1" stop-color="#672827"/>
    </linearGradient>
    <g id="lift-chair">
      <path d="M0 0v18l10 8v19H-11V29M-12 37h24" fill="none" stroke="#295b8a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M-11 45v5m21-5v5" stroke="#295b8a" stroke-width="3"/>
    </g>
  </defs>
    <path d="M-25 360L159 193l61 54L395 84l151 141 56-44 110 102 95-75 218 142v300H-25Z" fill="#99becd" opacity=".39"/>
    <path d="M-25 486L147 360l127 27 129-102 113 148 72-76 100 35 158-157 180 162v253H-25Z" fill="#c6d7d1" opacity=".62"/>
    <path d="M0 0H1000V88H0ZM0 565H1000V650H0Z" fill="url(#ski-enamel)"/>
    <path d="M0 28H1000M0 613H1000" stroke="#f8e8c4" stroke-width="10"/>
    <path d="M0 93H1000M0 558H1000" stroke="#3a6490" stroke-width="5"/>
    <path d="M0 495q136-94 259-44t271 18 254-44 216-49M0 513q136-94 259-44t271 18 254-44 216-49
             M0 533q136-94 259-44t271 18 254-44 216-49M0 553q136-94 259-44t271 18 254-44 216-49"
      fill="none" stroke="#487791" stroke-width="2" opacity=".35"/>
    <path d="M30 493L216 410 449 368 622 271 971 137" fill="none" stroke="#f7f2db" stroke-width="11" opacity=".71"/>
    <path d="M30 493L216 410 449 368 622 271 971 137" fill="none" stroke="#34689e" stroke-width="4" opacity=".69"/>
    <g opacity=".68">
      <use href="#lift-chair" x="142" y="444"/><use href="#lift-chair" x="446" y="368"/>
      <use href="#lift-chair" x="681" y="248"/><use href="#lift-chair" x="897" y="165"/>
    </g>
    <path d="M24 119v-17h27m925 17v-17h-27M24 531v17h27m925-17v17h-27" stroke="#9b3f39" fill="none" stroke-width="4"/>`,
  'pinball-backglass': () => `<defs>
    <linearGradient id="pinball-chrome" x2="0" y2="1">
      <stop stop-color="#6873af"/><stop offset=".27" stop-color="#f8e6ff"/><stop offset=".50" stop-color="#67538c"/>
      <stop offset=".78" stop-color="#e6c9ff"/><stop offset="1" stop-color="#615b9f"/>
    </linearGradient>
    <radialGradient id="pinball-blue"><stop stop-color="#4d6bd3" stop-opacity=".8"/><stop offset="1" stop-color="#4d6bd3" stop-opacity="0"/></radialGradient>
    <pattern id="pinball-spark" width="97" height="87" patternUnits="userSpaceOnUse">
      <path d="M31 12l3 7 7 3-7 3-3 7-3-7-7-3 7-3ZM78 62l2 4 4 2-4 2-2 4-2-4-4-2 4-2Z" fill="#e3a9ff" opacity=".42"/>
      <circle cx="48" cy="57" r="2" fill="#94d4ff" opacity=".58"/>
    </pattern>
  </defs>
    <ellipse cx="186" cy="295" rx="404" ry="325" fill="url(#pinball-blue)"/>
    <ellipse cx="1007" cy="333" rx="420" ry="360" fill="url(#pinball-blue)"/>
    <rect width="1000" height="650" fill="url(#pinball-spark)"/>
    <path d="M0 0H330L233 102H117L0 196ZM1000 650H670l97-102h116l117-94Z" fill="#981d72" opacity=".79"/>
    <path d="M0 166L108 77H224L304 0M1000 484l-108 89H776l-80 77" fill="none" stroke="#ff88ce" stroke-width="12"/>
    <path d="M0 124l99-77h111l51-47M1000 526l-99 77H790l-51 47" fill="none" stroke="#84cfff" stroke-width="4"/>
    <path d="M22 611V187Q22 164 43 151L134 78Q146 69 161 69H251M978 39v424q0 23-21 36l-91 73q-12 9-27 9h-90"
      fill="none" stroke="url(#pinball-chrome)" stroke-width="10"/>
    <g fill="none" stroke="#ffc77a" opacity=".60">
      <circle cx="867" cy="186" r="48" stroke-width="4"/><circle cx="867" cy="186" r="34" stroke-dasharray="6 5" stroke-width="3"/>
      <circle cx="744" cy="109" r="27" stroke-width="3"/><circle cx="899" cy="291" r="29" stroke-width="3"/>
    </g>
    <path d="M85 548l108 43q14 6 8 20t-21 9L72 577q-15-6-10-20t23-9Zm322 61q-5-14 9-20l105-43q14-5 20 9t-9 20l-106 43q-14 5-19-9Z"
      fill="#e998de" stroke="#ffdafa" stroke-width="3" opacity=".78"/>`,
  'baseball-scorebook': () => `<defs>
    <pattern id="scorebook-grid" width="116" height="99" patternUnits="userSpaceOnUse">
      <path d="M0 0H116V99H0Z" fill="none" stroke="#718b73" stroke-width="2" opacity=".63"/>
      <path d="M0 18H116M105 0V99" fill="none" stroke="#8c9b7a" opacity=".48"/>
      <path d="M58 24l28 29-28 31-28-31Z" fill="none" stroke="#718b73" stroke-width="2" opacity=".47"/>
      <path d="M58 24v7m28 22h-7M58 84v-7m-28-24h7" stroke="#718b73" opacity=".52"/>
    </pattern>
    <linearGradient id="clipboard-clip" x2="0" y2="1">
      <stop stop-color="#daa76e"/><stop offset=".42" stop-color="#a8784b"/>
      <stop offset=".63" stop-color="#f0c285"/><stop offset="1" stop-color="#805b3c"/>
    </linearGradient>
  </defs>
    <rect x="18" y="25" width="964" height="600" rx="13" fill="#a18057" stroke="#735e44" stroke-width="4" opacity=".58"/>
    <path d="M46 40H953V604H46Z" fill="#f2e6c6" stroke="#877b58" stroke-width="3"/>
    <rect x="60" y="84" width="880" height="504" fill="url(#scorebook-grid)"/>
    <path d="M47 84H953M47 587H953" stroke="#355d45" stroke-width="5" opacity=".81"/>
    <path d="M419 25h162l-6 44H425Z" fill="url(#clipboard-clip)" stroke="#72583c" stroke-width="3"/>
    <path d="M458 44h84" stroke="#6c553a" stroke-width="5" stroke-linecap="round"/>
    <g fill="none" stroke="#894237" stroke-width="4" stroke-linecap="round" opacity=".65">
      <path d="M789 244l15 16 27-37m-43 39q24 8 52-7"/>
      <path d="M127 461q18-31 42-14 20 14-2 34-31 17-45-7-6-15 7-26"/>
      <path d="M827 511l59-13m-64 19l71-14"/>
    </g>
    <path d="M65 45v551M934 45v551" stroke="#a75242" stroke-width="2" opacity=".54"/>`,
};

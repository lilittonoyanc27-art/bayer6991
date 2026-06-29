/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  id: number;
  type: 'number' | 'time';
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  // For time questions, we can specify hour/minute to draw on the SVG clock
  timeConfig?: {
    hour: number;
    minute: number;
  };
}

export const NUMBER_QUESTIONS: Question[] = [
  {
    id: 1,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 15 թիվը:",
    options: ["quince", "cinco", "diecinueve", "trece"],
    answer: "quince",
    explanation: "15 թիվը իսպաներենում ունի հատուկ անվանում՝ «quince»: Այն չի հետևում ընդհանուր տասնավորների կազմության կանոնին և պետք է անգիր հիշել:"
  },
  {
    id: 2,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 24 թիվը:",
    options: ["veinticuatro", "veintiuno", "treinta y cuatro", "cuatro"],
    answer: "veinticuatro",
    explanation: "21-ից 29 թվերը իսպաներենում գրվում են որպես մեկ բառ: Veinte (20) բառի վերջին 'e'-ն դառնում է 'i', և ավելանում է միավորը՝ «veinticuatro»:"
  },
  {
    id: 3,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 35 թիվը:",
    options: ["treinta y cinco", "veinticinco", "treintacinco", "cincuenta y tres"],
    answer: "treinta y cinco",
    explanation: "30-ից բարձր բոլոր թվերի տասնավորներն ու միավորները գրվում են առանձին և միացվում են 'y' (և) շաղկապով՝ «treinta y cinco» (երեսուն և հինգ):"
  },
  {
    id: 4,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 100 թիվը (ճիշտ 100-ը):",
    options: ["cien", "ciento", "mil", "ciento cien"],
    answer: "cien",
    explanation: "Ճիշտ 100 թիվը իսպաներենում «cien» է: Եթե 100-ից հետո կա այլ թիվ (օրինակ՝ 101, 150), ապա այն դառնում է «ciento»:"
  },
  {
    id: 5,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 105 թիվը:",
    options: ["ciento cinco", "cien cinco", "ciento y cinco", "doscientos cinco"],
    answer: "ciento cinco",
    explanation: "100-ից բարձր թվերում 'ciento' բառից հետո միանգամից գրվում է հաջորդ թիվը՝ առանց 'y' շաղկապի՝ «ciento cinco»:"
  },
  {
    id: 6,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 16 թիվը:",
    options: ["dieciséis", "diez y seis", "veintiséis", "diecisiete"],
    answer: "dieciséis",
    explanation: "16-ից 19 թվերը գրվում են մեկ բառով՝ diez-ի փոխարեն dieci- նախածանցով: 16-ի դեպքում 'e' տառի վրա դրվում է շեշտադրման նշան (tilde)՝ «dieciséis»:"
  },
  {
    id: 7,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 42 թիվը:",
    options: ["cuarenta y dos", "cuarentados", "cincuenta y dos", "treinta y dos"],
    answer: "cuarenta y dos",
    explanation: "40-ը «cuarenta» է, իսկ 2-ը՝ «dos»: Նրանք միացվում են 'y' շաղկապով՝ «cuarenta y dos»:"
  },
  {
    id: 8,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 99 թիվը:",
    options: ["noventa y nueve", "nueventa y nueve", "ochenta y nueve", "ciento noventa"],
    answer: "noventa y nueve",
    explanation: "90-ը «noventa» է, իսկ 9-ը՝ «nueve»: Միասին կազմում են «noventa y nueve»:"
  },
  {
    id: 9,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 116 թիվը:",
    options: ["ciento dieciséis", "cien dieciséis", "ciento y dieciséis", "ciento diez y seis"],
    answer: "ciento dieciséis",
    explanation: "100-ի համար օգտագործվում է «ciento», իսկ 16-ի համար՝ «dieciséis»: Միասին ստացվում է «ciento dieciséis»:"
  },
  {
    id: 10,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 58 թիվը:",
    options: ["cincuenta y ocho", "cincuentaocho", "cuarenta y ocho", "sesenta y ocho"],
    answer: "cincuenta y ocho",
    explanation: "50-ը «cincuenta» է, իսկ 8-ը՝ «ocho»: Նրանք միացվում են 'y' շաղկապով՝ «cincuenta y ocho»:"
  },
  {
    id: 11,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 73 թիվը:",
    options: ["setenta y tres", "sesenta y tres", "setentatres", "setenta y dos"],
    answer: "setenta y tres",
    explanation: "70-ը «setenta» է, իսկ 3-ը՝ «tres»: Զգույշ եղեք, որպեսզի չշփոթեք 60-ի (sesenta) և 70-ի (setenta) անվանումները:"
  },
  {
    id: 12,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 143 թիվը:",
    options: ["ciento cuarenta y tres", "cien cuarenta y tres", "ciento cincuenta y tres", "cuarenta y tres"],
    answer: "ciento cuarenta y tres",
    explanation: "100-ի համար՝ «ciento», 40-ի համար՝ «cuarenta», և 3-ի համար՝ «tres»: Ստացվում է «ciento cuarenta y tres»:"
  },
  {
    id: 13,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 200 թիվը:",
    options: ["doscientos", "cien cien", "dos cien", "doscientos y uno"],
    answer: "doscientos",
    explanation: "200-ը կազմվում է «dos» (երկու) և «cientos» (հարյուրներ) բառերի միացումից՝ «doscientos» (բառացի՝ երկու հարյուր):"
  },
  {
    id: 14,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 87 թիվը:",
    options: ["ochenta y siete", "setenta y siete", "noventa y siete", "ochentasiete"],
    answer: "ochenta y siete",
    explanation: "80-ը «ochenta» է, իսկ 7-ը՝ «siete»: Միասին կազմում են «ochenta y siete»:"
  },
  {
    id: 15,
    type: 'number',
    question: "Ինչպե՞ս կլինի իսպաներեն 129 թիվը:",
    options: ["ciento veintinueve", "cien veintinueve", "ciento veinte y nueve", "ciento treinta"],
    answer: "ciento veintinueve",
    explanation: "100-ի համար՝ «ciento», իսկ 29-ի համար՝ «veintinueve»: Միասին գրվում են առանց շաղկապի՝ «ciento veintinueve»:"
  }
];

export const TIME_QUESTIONS: Question[] = [
  {
    id: 16,
    type: 'time',
    question: "Ինչպե՞ս կասեք իսպաներեն «Ժամը մեկն է» (01:00):",
    options: ["Es la una.", "Son las una.", "Son las dos.", "Es el uno."],
    answer: "Es la una.",
    timeConfig: { hour: 1, minute: 0 },
    explanation: "Ժամը 1-ի դեպքում օգտագործվում է եզակի թիվը՝ «Es la una» (քանի որ hora բառը իգական սեռի է): Մյուս բոլոր ժամերի համար օգտագործվում է հոգնակին՝ «Son las...»:"
  },
  {
    id: 17,
    type: 'time',
    question: "Ինչպե՞ս կասեք իսպաներեն «Ժամը երեքն է» (03:00):",
    options: ["Son las tres.", "Es la tres.", "Son las tres horas.", "Es las tres."],
    answer: "Son las tres.",
    timeConfig: { hour: 3, minute: 0 },
    explanation: "Քանի որ 3-ը հոգնակի թիվ է, օգտագործվում է «Son las tres» տարբերակը:"
  },
  {
    id: 18,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Չորսն անց տասնհինգ» (04:15):",
    options: ["Son las cuatro y cuarto.", "Son las cuatro menos cuarto.", "Es la cuatro y quince.", "Son las cuatro quince."],
    answer: "Son las cuatro y cuarto.",
    timeConfig: { hour: 4, minute: 15 },
    explanation: "Իսպաներենում 15 րոպե անցը սովորաբար արտահայտվում է «cuarto» (քառորդ) բառով՝ «Son las cuatro y cuarto» (չորսն ու քառորդ):"
  },
  {
    id: 19,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Ութն անց կես» (08:30):",
    options: ["Son las ocho y media.", "Son las ocho y treinta.", "Es las ocho y media.", "Son las nueve menos media."],
    answer: "Son las ocho y media.",
    timeConfig: { hour: 8, minute: 30 },
    explanation: "30 րոպե անցը արտահայտվում է «media» (կես) բառով՝ «Son las ocho y media» (ութն ու կես):"
  },
  {
    id: 20,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Վեցից տասնհինգ պակաս» կամ «05:45»:",
    options: ["Son las seis menos cuarto.", "Son las cinco y cuarenta y cinco.", "Son las cinco menos cuarto.", "Es la seis menos cuarto."],
    answer: "Son las seis menos cuarto.",
    timeConfig: { hour: 5, minute: 45 },
    explanation: "30 րոպեից հետո իսպաներենում ժամն ասելու համար վերցնում ենք հաջորդ ժամը (6-ը) և հանում մնացած րոպեները (15 րոպե կամ քառորդ)՝ «Son las seis menos cuarto»:"
  },
  {
    id: 21,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Տասն անց տասը» (10:10):",
    options: ["Son las diez y diez.", "Es la diez y diez.", "Son las diez menos diez.", "Son las diez diez."],
    answer: "Son las diez y diez.",
    timeConfig: { hour: 10, minute: 10 },
    explanation: "Ժամը 10-ն անց 10 րոպե կազմվում է՝ Son las diez (ժամը 10-ն է) + y (և) + diez (10 րոպե)՝ «Son las diez y diez»:"
  },
  {
    id: 22,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Երեքից տասը պակաս» (02:50):",
    options: ["Son las tres menos diez.", "Son las dos y cincuenta.", "Son las dos menos diez.", "Es la tres menos diez."],
    answer: "Son las tres menos diez.",
    timeConfig: { hour: 2, minute: 50 },
    explanation: "2:50-ը նույնն է, ինչ երեքից տասը պակաս: Վերցնում ենք հաջորդ ժամը (tres) և հանում 10 րոպե (diez)՝ «Son las tres menos diez»:"
  },
  {
    id: 23,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Ժամը 12-ն է (կեսօր)»:",
    options: ["Es mediodía.", "Es medianoche.", "Son las doce de la noche.", "Es el doce."],
    answer: "Es mediodía.",
    timeConfig: { hour: 12, minute: 0 },
    explanation: "Կեսօրն իսպաներենում ունի հատուկ անվանում՝ «mediodía»: «Es mediodía» նշանակում է «Կեսօր է»:"
  },
  {
    id: 24,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Մեկն անց քսան» (01:20):",
    options: ["Es la una y veinte.", "Son las una y veinte.", "Es la una veinte.", "Son las dos menos cuarenta."],
    answer: "Es la una y veinte.",
    timeConfig: { hour: 1, minute: 20 },
    explanation: "Քանի որ ժամը 1-ն է, օգտագործվում է եզակին՝ «Es la una», և ավելացվում է 20 րոպեն՝ «y veinte»:"
  },
  {
    id: 25,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Տասից քսան պակաս» (09:40):",
    options: ["Son las diez menos veinte.", "Son las nueve y cuarenta.", "Son las diez y veinte.", "Es la diez menos veinte."],
    answer: "Son las diez menos veinte.",
    timeConfig: { hour: 9, minute: 40 },
    explanation: "9:40-ը տասից քսան պակաս է: Ուստի վերցնում ենք հաջորդ ժամը (diez) և հանում 20 րոպե (veinte)՝ «Son las diez menos veinte»:"
  },
  {
    id: 26,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Յոթն անց քառորդ» (07:15):",
    options: ["Son las siete y cuarto.", "Son las siete y quince.", "Es la siete y cuarto.", "Son las siete menos cuarto."],
    answer: "Son las siete y cuarto.",
    timeConfig: { hour: 7, minute: 15 },
    explanation: "Ժամը 7-ն անց քառորդ կազմվում է որպես «Son las siete» և քառորդ («y cuarto»):"
  },
  {
    id: 27,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Տասնմեկն անց կես» (11:30):",
    options: ["Son las once y media.", "Son las once y treinta.", "Es la once y media.", "Son las doce menos media."],
    answer: "Son las once y media.",
    timeConfig: { hour: 11, minute: 30 },
    explanation: "11-ն անց կեսը կազմվում է «Son las once» և կես («y media»):"
  },
  {
    id: 28,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Վեցն անց հինգ» (06:05):",
    options: ["Son las seis y cinco.", "Es la seis y cinco.", "Son las seis cinco.", "Son las seis menos cinco."],
    answer: "Son las seis y cinco.",
    timeConfig: { hour: 6, minute: 5 },
    explanation: "Ժամը 6-ն է և 5 րոպե՝ «Son las seis y cinco»:"
  },
  {
    id: 29,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Երեքից քառորդ պակաս» (02:45):",
    options: ["Son las tres menos cuarto.", "Son las dos y cuarenta y cinco.", "Son las tres y cuarto.", "Es la tres menos cuarto."],
    answer: "Son las tres menos cuarto.",
    timeConfig: { hour: 2, minute: 45 },
    explanation: "2:45-ը երեքից քառորդ (15 րոպե) պակաս է: Ուստի ասում ենք՝ «Son las tres menos cuarto»:"
  },
  {
    id: 30,
    type: 'time',
    question: "Ինչպե՞ս կասեք «Ժամը 12-ն է (կեսգիշեր)»:",
    options: ["Es medianoche.", "Es mediodía.", "Son las doce de la tarde.", "Es el doce medianoche."],
    answer: "Es medianoche.",
    timeConfig: { hour: 12, minute: 0 },
    explanation: "Կեսգիշերն իսպաներենում ունի հատուկ անվանում՝ «medianoche»: «Es medianoche» նշանակում է «Կեսգիշեր է»:"
  }
];

export function getSpanishTimeAndExplanation(hours: number, minutes: number): { spanish: string; explanationArm: string } {
  // Map hours (can be 0-23 or 1-12) to 1-12 standard format for general time telling
  let h = hours % 12;
  if (h === 0) h = 12;

  let nextH = (h % 12) + 1;

  const numbersSp = [
    "cero", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez",
    "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve",
    "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis",
    "veintisiete", "veintiocho", "veintinueve", "treinta"
  ];

  const getMinSp = (m: number): string => {
    if (m === 15) return "cuarto";
    if (m === 30) return "media";
    if (m <= 30) {
      if (numbersSp[m]) return numbersSp[m];
      if (m > 20 && m < 30) return "veinti" + numbersSp[m - 20];
      return "treinta y " + numbersSp[m - 30];
    }
    const rem = 60 - m;
    if (rem === 15) return "cuarto";
    if (numbersSp[rem]) return numbersSp[rem];
    if (rem > 20 && rem < 30) return "veinti" + numbersSp[rem - 20];
    return "treinta y " + numbersSp[rem - 30];
  };

  let spanish = "";
  let explanationArm = "";

  if (minutes === 0) {
    if (h === 1) {
      spanish = "Es la una.";
      explanationArm = "Ժամը ճիշտ մեկն է: Քանի որ 1-ը եզակի է, օգտագործվում է «Es la una» (իգական սեռով):";
    } else {
      const hStr = h === 2 ? "dos" : h === 3 ? "tres" : h === 4 ? "cuatro" : h === 5 ? "cinco" : h === 6 ? "seis" : h === 7 ? "siete" : h === 8 ? "ocho" : h === 9 ? "nueve" : h === 10 ? "diez" : h === 11 ? "once" : "doce";
      spanish = `Son las ${hStr}.`;
      explanationArm = `Ժամը ճիշտ ${h}-ն է: Քանի որ այն հոգնակի է, օգտագործվում է «Son las» և ժամի անունը՝ «Son las ${hStr}»:`;
    }
  } else if (minutes <= 30) {
    const mStr = getMinSp(minutes);
    if (h === 1) {
      spanish = `Es la una y ${mStr}.`;
      const minLabel = minutes === 15 ? "քառորդ" : minutes === 30 ? "կես" : `${minutes} րոպե`;
      explanationArm = `Ժամը մեկն անց ${minLabel} է: Օգտագործվում է «Es la una» և ավելացվում է րոպեն «y» (և) շաղկապով՝ «Es la una y ${mStr}»:`;
    } else {
      const hStr = h === 2 ? "dos" : h === 3 ? "tres" : h === 4 ? "cuatro" : h === 5 ? "cinco" : h === 6 ? "seis" : h === 7 ? "siete" : h === 8 ? "ocho" : h === 9 ? "nueve" : h === 10 ? "diez" : h === 11 ? "once" : "doce";
      spanish = `Son las ${hStr} y ${mStr}.`;
      const minLabel = minutes === 15 ? "քառորդ" : minutes === 30 ? "կես" : `${minutes} րոպե`;
      explanationArm = `Ժամը ${h}-ն անց ${minLabel} է: Օգտագործվում է «Son las ${hStr}» և ավելացվում է րոպեն «y» (և) շաղկապով՝ «Son las ${hStr} y ${mStr}»:`;
    }
  } else {
    const remMinutes = 60 - minutes;
    const mStr = getMinSp(remMinutes);
    if (nextH === 1) {
      spanish = `Es la una menos ${mStr}.`;
      const minLabel = remMinutes === 15 ? "քառորդ" : `${remMinutes} րոպե`;
      explanationArm = `Ժամը մեկից ${minLabel} պակաս է (կամ ${h}:${minutes < 10 ? '0' + minutes : minutes}): 30 րոպեից հետո իսպաներենում վերցնում ենք հաջորդ ժամը (1-ը՝ una) և «menos» (պակաս) բառով հանում մնացած րոպեները՝ «Es la una menos ${mStr}»:`;
    } else {
      const nextHStr = nextH === 2 ? "dos" : nextH === 3 ? "tres" : nextH === 4 ? "cuatro" : nextH === 5 ? "cinco" : nextH === 6 ? "seis" : nextH === 7 ? "siete" : nextH === 8 ? "ocho" : nextH === 9 ? "nueve" : nextH === 10 ? "diez" : nextH === 11 ? "once" : "doce";
      spanish = `Son las ${nextHStr} menos ${mStr}.`;
      const minLabel = remMinutes === 15 ? "քառորդ" : `${remMinutes} րոպե`;
      explanationArm = `Ժամը ${nextH}-ից ${minLabel} պակաս է (կամ ${h}:${minutes < 10 ? '0' + minutes : minutes}): 30 րոպեից հետո իսպաներենում վերցնում ենք հաջորդ ժամը (տվյալ դեպքում՝ ${nextH}-ը) և «menos» (պակաս) բառով հանում մնացած րոպեները՝ «Son las ${nextHStr} menos ${mStr}»:`;
    }
  }

  return { spanish, explanationArm };
}

export const SPANISH_NUMBERS_THEORY = [
  {
    title: "1-15 Թվեր (Հատուկ անվանումներ)",
    content: "Այս թվերն ունեն յուրահատուկ անվանումներ և պետք է պարզապես անգիր սովորել.",
    list: [
      "1: uno / una", "2: dos", "3: tres", "4: cuatro", "5: cinco",
      "6: seis", "7: siete", "8: ocho", "9: nueve", "10: diez",
      "11: once", "12: doce", "13: trece", "14: catorce", "15: quince"
    ]
  },
  {
    title: "16-29 Թվեր (Մեկ բառով գրություն)",
    content: "16-ից 19 թվերը կազմվում են «dieci-» նախածանցով (diez-ից), իսկ 21-29 թվերը՝ «veinti-» նախածանցով (veinte-ից): Գրվում են մեկ բառով.",
    list: [
      "16: dieciséis (ե-ն՝ շեշտով)", "17: diecisiete", "18: dieciocho", "19: diecinueve",
      "20: veinte",
      "21: veintiuno", "22: veintidós (ո-ն՝ շեշտով)", "23: veintitrés (ե-ն՝ շեշտով)", "24: veinticuatro",
      "25: veinticinco", "26: veintiséis (ե-ն՝ շեշտով)", "27: veintisiete", "28: veintiocho", "29: veintinueve"
    ]
  },
  {
    title: "30-99 Թվեր (Առանձին գրություն)",
    content: "30-ից բարձր թվերում տասնավորն ու միավորը գրվում են առանձին և միացվում են «y» (և) շաղկապով. օրինակ՝ treinta y uno (31), cuarenta y cinco (45):",
    list: [
      "30: treinta", "40: cuarenta", "50: cincuenta",
      "60: sesenta", "70: setenta", "80: ochenta",
      "90: noventa"
    ]
  },
  {
    title: "100-200 Թվեր",
    content: "100-ը ճիշտ «cien» է: Սակայն եթե հաջորդում է որևէ այլ թիվ, այն դառնում է «ciento»: Այստեղ «y» շաղկապ ՉԻ դրվում հարյուրավորի և տասնավորի միջև.",
    list: [
      "100: cien",
      "101: ciento uno",
      "115: ciento quince",
      "130: ciento treinta",
      "145: ciento cuarenta y cinco",
      "199: ciento noventa y nueve",
      "200: doscientos"
    ]
  }
];

export const SPANISH_TIME_THEORY = [
  {
    title: "Հարցումը",
    content: "Իսպաներենում «Ո՞ր ժամն է» կամ «Որքա՞ն է ժամը» հարցնելու համար ասում են.",
    list: ["¿Qué hora es? (Ո՞ր ժամն է:)"]
  },
  {
    title: "Ժամը 1-ը (Es la una)",
    content: "Քանի որ 1-ը եզակի թիվ է, իսպաներենում 1:00-ն ասելու համար օգտագործում ենք եզակի բայաձև՝ «Es la una»: «hora» (ժամ) բառը իգական սեռի է, ուստի օգտագործում ենք իգական արտիկլը՝ «la», և թվի իգական տարբերակը՝ «una» (ոչ թե uno):",
    list: ["1:00 - Es la una.", "1:05 - Es la una y cinco."]
  },
  {
    // Adding correct index/key/structure to match rules
    title: "Մյուս բոլոր ժամերը (Son las ...)",
    content: "2-ից 12-ը բոլոր ժամերը հոգնակի են, ուստի օգտագործում ենք հոգնակի բայաձևը՝ «Son las» և ժամի անվանումը.",
    list: [
      "2:00 - Son las dos.",
      "5:00 - Son las cinco.",
      "12:00 - Son las doce."
    ]
  },
  {
    title: "Րոպեների ավելացումը (Մինչև 30 րոպե)",
    content: "Մինչև 30 րոպեն ավելացնելու համար օգտագործում ենք «y» (և) շաղկապը: 15 րոպեի համար սովորաբար ասում ենք «cuarto» (քառորդ), իսկ 30 րոպեի համար՝ «media» (կես).",
    list: [
      "3:10 - Son las tres y diez.",
      "4:15 - Son las cuatro y cuarto.",
      "8:30 - Son las ocho y media."
    ]
  },
  {
    title: "Րոպեների հանումը (30 րոպեից հետո)",
    content: "30 րոպեից հետո սովորաբար ասում են հաջորդ ժամը և «menos» (պակաս) բառով հանում մինչև հաջորդ ժամը մնացած րոպեները.",
    list: [
      "6:40 - Son las siete menos veinte (Յոթից քսան պակաս):",
      "1:45 - Son las dos menos cuarto (Երկուսից քառորդ պակաս):",
      "11:55 - Son las doce menos cinco (Տասներկուսից հինգ պակաս):"
    ]
  },
  {
    title: "Կեսօր և Կեսգիշեր",
    content: "Սրանք ունեն հատուկ արտահայտություններ.",
    list: [
      "Es mediodía (Կեսօր է):",
      "Es medianoche (Կեսգիշեր է):"
    ]
  }
];

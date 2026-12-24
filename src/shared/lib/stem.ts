import type { AppLanguage } from "@/shared/i18n";

/** Основа слова без окончаний. Слова принимает уже после normalize: без ё, ө, ү, ң. */

const byLength = (endings: string) =>
  endings.split(/\s+/).sort((a, b) => b.length - a.length);

// От длинных к коротким, чтобы «управлением» не стало «управлени».
const RU_ENDINGS = byLength(
  "ованиями ированию ирования ирование остями ениями аниями ениях аниях ением анием остей остью " +
    "ского скому скими ения ению ение ений ания анию ание аний ости ость ский ская ское ские ских " +
    "ском ской ными ного ному иями ями ами ого его ому ему ыми ими иях ией ный ная ное ные ных ной " +
    "ном ую юю ая яя ое ее ые ие ый ий ой ей ом ем ам ям ах ях ов ев ия ии ию ть ти ы и а я о е у ю ь",
);

// Множественное число, принадлежность, падежи и отглагольные -уу, -оо.
const KY_ENDINGS = byLength(
  "лар лер лор дар дер дор тар тер тор ымыз имиз умуз ыныз иниз унуз ым им ум ын ин ун сы си су " +
    "нын нин нун дын дин дун тын тин тун га ге го ка ке ко на не но ды ди ду ты ти ту ны ни ну " +
    "да де до та те то нда нде ндо дан ден дон тан тен тон нан нен нон ндан нден ндон " +
    "луу дуу туу уу оо юу ы и у",
);

const MIN_STEM = 4;

function strip(word: string, endings: string[]): string {
  const ending = endings.find(
    (item) => word.endsWith(item) && word.length - item.length >= MIN_STEM,
  );
  return ending === undefined ? word : word.slice(0, -ending.length);
}

/** «продажи», «продажам» → «продаж»; «кардарлар», «кардарларга» → «кардар». */
export function toStem(word: string, language: AppLanguage): string {
  if (!/[а-я]/.test(word)) return word;
  if (language === "ru") return strip(word, RU_ENDINGS);
  // В кыргызском окончания идут друг за другом: документ-тер-ин-де.
  let stem = word;
  for (let next = strip(stem, KY_ENDINGS); next !== stem; next = strip(stem, KY_ENDINGS)) stem = next;
  return stem;
}

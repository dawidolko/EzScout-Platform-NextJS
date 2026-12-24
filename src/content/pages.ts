/* Longer texts of the pages that are not guides, in both languages. */
import type { Localized } from '@/lib/i18n';
import type { Article } from './blocks';

type Words = Pick<Article, 'body' | 'faq'>;

export const HOME_FAQ: Localized<[string, string][]> = {
  en: [
    [
      'Does EzScout work without an account?',
      'Yes. There is no account and no server behind the page. Reports are kept in the storage of your browser, on this device only.',
    ],
    [
      'Can I use it at a real match?',
      'You can. Once the site has been opened, it also works without a connection, and the pitch stands upright on a phone. Save the report as a file afterwards, because a browser can clear its storage.',
    ],
    [
      'Are the players real?',
      'No. The three players, their teams and their match are made up, and every place that shows them says so. No real person is judged here.',
    ],
    [
      'Can I move a report to another computer?',
      'Yes. Save it as a file on the report page and open that file at the desk of the other computer. The events can also be saved as CSV for a spreadsheet.',
    ],
  ],
  pl: [
    [
      'Czy EzScout działa bez konta?',
      'Tak. Nie ma tu konta ani serwera. Raporty są zapisane w pamięci Twojej przeglądarki, tylko na tym urządzeniu.',
    ],
    [
      'Czy mogę użyć go na prawdziwym meczu?',
      'Możesz. Gdy strona była już raz otwarta, działa także bez internetu, a na telefonie boisko stoi pionowo. Po meczu zapisz raport do pliku, bo przeglądarka może wyczyścić swoją pamięć.',
    ],
    [
      'Czy zawodnicy są prawdziwi?',
      'Nie. Trzej zawodnicy, ich drużyny i mecz są zmyślone i jest to napisane wszędzie tam, gdzie się pojawiają. Nikt prawdziwy nie jest tu oceniany.',
    ],
    [
      'Czy przeniosę raport na inny komputer?',
      'Tak. Zapisz go do pliku na stronie raportu, a potem otwórz ten plik na stanowisku na drugim komputerze. Same zdarzenia zapiszesz też jako CSV do arkusza.',
    ],
  ],
};

export const DESK_TEXT: Localized<Words> = {
  en: {
    body: [
      { h: 'How to record a match' },
      {
        steps: [
          'Fill in the match and the player, above all the minutes played. Figures per 90 minutes depend on them.',
          'Start the clock at the kick-off. With a recorded match, move it by ten seconds or drag the slider.',
          'Choose what happened, then mark the place. Passes need two places: where the ball left and where it arrived.',
          'If it failed, change the result before you mark it. The result goes back to the good one after every event.',
          'After the match, open the Verdict tab, give marks and write the notes while you still remember.',
        ],
      },
      {
        p: 'The player always attacks in the same direction, also after half-time, so both halves lie on top of each other. If you are watching from the other stand, imagine turning the pitch round. What each event means is written down in the [definitions](guide-events).',
      },
      { h: 'Working with the keyboard' },
      {
        table: {
          caption: 'Keys, once the pitch is focused with Tab',
          head: ['Key', 'What it does'],
          rows: [
            ['Arrows', 'Move the cross by one metre'],
            ['Shift and an arrow', 'Move it by five metres'],
            ['Enter or Space', 'Mark the spot'],
            ['1, 2, 3, 4', 'Pass, shot, duel, touch'],
            ['X', 'Change how it ended'],
            ['Escape', 'Drop a pass that is not finished'],
          ],
        },
      },
    ],
    faq: [
      [
        'Can I correct an event?',
        'Yes. Open it in the list beside the pitch and change its time or result, or delete it. Undo takes back the last sixty steps.',
      ],
      [
        'Which events can I record?',
        'Passes, shots, duels and touches. Four kinds are as much as one person can follow live without looking away from the match.',
      ],
      [
        'Do I have to follow the whole team?',
        'No, and the desk does not try to. One report is about one player in one match, which is how the work is usually done from the stand.',
      ],
    ],
  },
  pl: {
    body: [
      { h: 'Jak zapisać mecz' },
      {
        steps: [
          'Uzupełnij mecz i zawodnika, a przede wszystkim minuty na boisku. Zależą od nich liczby na 90 minut.',
          'Uruchom zegar przy pierwszym gwizdku. Przy meczu z nagrania przesuwaj go po dziesięć sekund albo suwakiem.',
          'Wybierz, co się stało, i zaznacz miejsce. Podanie ma dwa miejsca: skąd piłka wyszła i dokąd doszła.',
          'Jeśli się nie udało, zmień wynik przed zaznaczeniem. Po każdym zdarzeniu wynik wraca na udany.',
          'Po meczu otwórz zakładkę Wniosek, daj oceny i zapisz notatki, póki pamiętasz.',
        ],
      },
      {
        p: 'Zawodnik zawsze atakuje w tę samą stronę, także po przerwie, więc obie połowy nakładają się na siebie. Jeśli siedzisz po drugiej stronie stadionu, obróć boisko w myślach. Co oznacza każde zdarzenie, mówią [definicje](guide-events).',
      },
      { h: 'Praca z klawiaturą' },
      {
        table: {
          caption: 'Klawisze, gdy boisko jest wybrane klawiszem Tab',
          head: ['Klawisz', 'Co robi'],
          rows: [
            ['Strzałki', 'Przesuwają krzyżyk o metr'],
            ['Shift i strzałka', 'Przesuwa go o pięć metrów'],
            ['Enter albo spacja', 'Zaznacza miejsce'],
            ['1, 2, 3, 4', 'Podanie, strzał, pojedynek, kontakt'],
            ['X', 'Zmienia wynik zdarzenia'],
            ['Escape', 'Porzuca niedokończone podanie'],
          ],
        },
      },
    ],
    faq: [
      [
        'Czy mogę poprawić zdarzenie?',
        'Tak. Otwórz je na liście obok boiska i zmień czas albo wynik, albo je usuń. Cofanie sięga sześćdziesięciu kroków wstecz.',
      ],
      [
        'Jakie zdarzenia mogę zapisywać?',
        'Podania, strzały, pojedynki i kontakty. Cztery rodzaje to tyle, ile jedna osoba zapisze na żywo bez odrywania wzroku od meczu.',
      ],
      [
        'Czy muszę śledzić całą drużynę?',
        'Nie i stanowisko do tego nie służy. Jeden raport dotyczy jednego zawodnika w jednym meczu, bo tak zwykle pracuje się na trybunach.',
      ],
    ],
  },
};

export const REPORT_TEXT: Localized<Words> = {
  en: {
    body: [
      { h: 'How to read this report' },
      {
        p: 'Start with the pitch and not with the table. The first drawing shows every event where it happened; the second one shows where the player spent the match. Only then look at the figures, and ask whether they fit what you see.',
      },
      {
        p: 'The figures come from the events alone. The marks, the notes and the verdict come from the person who watched. They are kept apart on purpose: somebody who disagrees with the verdict can still use the figures. More about that in [how to write a report](guide-report).',
      },
      { h: 'What the files contain' },
      {
        list: [
          'The saved file (JSON) holds the whole report. The desk can open it again, also on another device.',
          'The CSV holds one row per event: time, kind, result, both places in metres and the part of the pitch.',
          'Printing gives one A4 page. To get a PDF, choose "Save as PDF" in the print window.',
        ],
      },
    ],
    faq: [
      [
        'Why is there a dash instead of a percentage?',
        'Because there was nothing to count. A player without a single duel has no share of duels won, and 0% would be unfair.',
      ],
      [
        'Is there an overall rating?',
        'No. One number for a whole player hides more than it tells, so the report ends with a verdict in words.',
      ],
    ],
  },
  pl: {
    body: [
      { h: 'Jak czytać ten raport' },
      {
        p: 'Zacznij od boiska, a nie od tabeli. Pierwszy rysunek pokazuje każde zdarzenie w jego miejscu, drugi to, gdzie zawodnik spędził mecz. Dopiero potem spójrz na liczby i sprawdź, czy pasują do tego, co widzisz.',
      },
      {
        p: 'Liczby biorą się wyłącznie ze zdarzeń. Oceny, notatki i wniosek pochodzą od osoby, która oglądała mecz. Stoją osobno celowo: kto nie zgadza się z wnioskiem, wciąż może skorzystać z liczb. Więcej o tym w tekście [jak napisać raport](guide-report).',
      },
      { h: 'Co jest w plikach' },
      {
        list: [
          'Zapisany plik (JSON) zawiera cały raport. Stanowisko otworzy go ponownie, także na innym urządzeniu.',
          'CSV ma jeden wiersz na zdarzenie: czas, rodzaj, wynik, oba miejsca w metrach i część boiska.',
          'Wydruk to jedna strona A4. Żeby dostać PDF, wybierz w oknie drukowania „Zapisz jako PDF”.',
        ],
      },
    ],
    faq: [
      [
        'Dlaczego zamiast procentu jest kreska?',
        'Bo nie było czego liczyć. Zawodnik bez ani jednego pojedynku nie ma skuteczności pojedynków, a 0% byłoby niesprawiedliwe.',
      ],
      [
        'Czy jest jedna ocena ogólna?',
        'Nie. Jedna liczba za całego zawodnika więcej ukrywa, niż mówi, dlatego raport kończy się wnioskiem zapisanym słowami.',
      ],
    ],
  },
};

export const COMPARE_TEXT: Localized<Words> = {
  en: {
    body: [
      { h: 'How to compare two players fairly' },
      {
        list: [
          'Compare the same position. A winger and a centre-back do different jobs, and the bars will only confirm it.',
          'Look at the minutes. A player who came on for 20 minutes against tired defenders has flattering figures per 90.',
          'Remember the opponent. The same winger looks different against the leader and against the bottom of the table.',
          'Use several matches. Two reports are the beginning of an answer, not the answer.',
        ],
      },
      {
        p: 'Counts are divided by the minutes played and multiplied by 90. Shares and distances stay as they are. When somebody played fewer than 60 minutes or has fewer than 30 events, the page says so above the bars.',
      },
      {
        p: 'The two heat maps have separate scales. The strongest colour is where that player was most often, so they answer the question "where", and the bars answer "how much".',
      },
    ],
    faq: [
      [
        'Can I compare the same player in two matches?',
        'Yes, and it is one of the best uses of this page. Record a separate report for each match and choose them both.',
      ],
      [
        'Can I compare more than two?',
        'Not here. Two sets of bars can be read at a glance, five cannot. For a longer list, save the events as CSV and use a spreadsheet.',
      ],
    ],
  },
  pl: {
    body: [
      { h: 'Jak porównać dwóch zawodników uczciwie' },
      {
        list: [
          'Porównuj tę samą pozycję. Skrzydłowy i stoper mają inną pracę, a paski tylko to potwierdzą.',
          'Spójrz na minuty. Kto wszedł na 20 minut przeciw zmęczonym obrońcom, ma bardzo ładne liczby na 90 minut.',
          'Pamiętaj o rywalu. Ten sam skrzydłowy wygląda inaczej na tle lidera i na tle ostatniej drużyny.',
          'Weź kilka meczów. Dwa raporty to początek odpowiedzi, a nie odpowiedź.',
        ],
      },
      {
        p: 'Liczby zdarzeń są dzielone przez minuty na boisku i mnożone przez 90. Procenty i odległości zostają bez zmian. Gdy ktoś grał krócej niż 60 minut albo ma mniej niż 30 zdarzeń, strona mówi o tym nad paskami.',
      },
      {
        p: 'Każda mapa ciepła ma własną skalę. Najmocniejszy kolor jest tam, gdzie dany zawodnik bywał najczęściej, więc mapy odpowiadają na pytanie „gdzie”, a paski na pytanie „ile”.',
      },
    ],
    faq: [
      [
        'Czy porównam jednego zawodnika w dwóch meczach?',
        'Tak i to jedno z najlepszych zastosowań tej strony. Zapisz osobny raport z każdego meczu i wybierz oba.',
      ],
      [
        'Czy porównam więcej niż dwóch?',
        'Tutaj nie. Dwa zestawy pasków czyta się od razu, pięciu już nie. Do dłuższej listy zapisz zdarzenia jako CSV i użyj arkusza.',
      ],
    ],
  },
};

export const TEMPLATE_TEXT: Localized<Article> = {
  en: {
    h1: 'Football scouting report template',
    lead: 'One A4 page for the stand: the match, a pitch to draw on, boxes for tallies, five marks and room for what you saw.',
    body: [
      { h: 'How to fill it in' },
      {
        steps: [
          'Fill in the top lines before the kick-off. You will not have time later.',
          'Draw only what matters on the pitch: shots, passes into the box, places where the ball was lost.',
          'Tally the rest in the table, one stroke for each event. A crossed bundle of five is quick to count.',
          'Write under "What I saw" during the match and under "What I think" after it.',
          'Leave a mark empty if you did not see that side of the player. An empty box is honest.',
        ],
      },
      {
        p: 'At home you can copy the drawing to the [scouting desk](desk). It counts the shares and draws the heat map, and the finished page has the same order as this one.',
      },
      { h: 'Why one page' },
      {
        p: 'A report is read by somebody with a pile of others. If the verdict is on the second page, it may never be found. One page also makes you choose the three things that really describe the player.',
      },
    ],
    faq: [
      [
        'Can I get the template as a PDF?',
        'Press Print and choose "Save as PDF" as the printer. The page is set for A4 in portrait.',
      ],
      [
        'May I use it at my club?',
        'Yes. The project is under the MIT licence, so you can print, change and share it.',
      ],
    ],
  },
  pl: {
    h1: 'Szablon raportu skauta piłkarskiego',
    lead: 'Jedna strona A4 na trybuny: mecz, boisko do rysowania, tabela na kreski, pięć ocen i miejsce na to, co widać.',
    body: [
      { h: 'Jak go wypełnić' },
      {
        steps: [
          'Górne linie uzupełnij przed pierwszym gwizdkiem. Później nie będzie czasu.',
          'Na boisku rysuj tylko to, co ważne: strzały, podania w pole karne, miejsca strat.',
          'Resztę licz kreskami w tabeli, po jednej na zdarzenie. Pęczki po pięć policzysz szybko.',
          'W polu „Co widać” pisz w czasie meczu, a w polu „Co o tym sądzę” po meczu.',
          'Zostaw ocenę pustą, jeśli tej strony zawodnika nie było widać. Puste pole jest uczciwe.',
        ],
      },
      {
        p: 'W domu przeniesiesz rysunek na [stanowisko skauta](desk). Policzy ono skuteczność i narysuje mapę ciepła, a gotowa strona ma tę samą kolejność co ta kartka.',
      },
      { h: 'Dlaczego jedna strona' },
      {
        p: 'Raport czyta ktoś, kto ma przed sobą cały stos innych. Wniosek z drugiej strony może nigdy nie zostać znaleziony. Jedna strona zmusza też do wyboru trzech rzeczy, które naprawdę opisują zawodnika.',
      },
    ],
    faq: [
      [
        'Czy dostanę szablon jako PDF?',
        'Naciśnij „Drukuj szablon” i wybierz „Zapisz jako PDF” zamiast drukarki. Strona jest ustawiona na A4 w pionie.',
      ],
      [
        'Czy mogę używać go w swoim klubie?',
        'Tak. Projekt ma licencję MIT, więc możesz go drukować, zmieniać i podawać dalej.',
      ],
    ],
  },
};

export const GUIDES_TEXT: Localized<{ h1: string; lead: string }> = {
  en: {
    h1: 'Football scouting guides for beginners',
    lead: 'Four texts for somebody who wants to watch one player and write down something useful. Every drawing comes from the made-up example players, so you can open the same report and look closer. None of it needs a paid tool: a pencil, a match and patience are enough. If you read only one, read the one about writing the report, because everything else serves it.',
  },
  pl: {
    h1: 'Poradnik początkującego skauta piłkarskiego',
    lead: 'Cztery teksty dla kogoś, kto chce obejrzeć jednego zawodnika i zapisać coś pożytecznego. Rysunki pochodzą od zmyślonych zawodników z przykładów, więc możesz otworzyć ten sam raport i przyjrzeć się bliżej. Nie potrzeba do tego płatnych narzędzi: wystarczą ołówek, mecz i cierpliwość. Jeśli masz przeczytać tylko jeden tekst, wybierz ten o pisaniu raportu, bo reszta mu służy.',
  },
};

export const ABOUT_TEXT: Localized<Pick<Article, 'h1' | 'lead' | 'body'>> = {
  en: {
    h1: 'About EzScout, a demonstration project',
    lead: 'EzScout is a portfolio project by Dawid Olko. The desk really records and counts. The scouting company that you might expect around it does not exist.',
    body: [
      { h: 'What works' },
      {
        list: [
          'The [desk](desk), the [report](report) and the [comparison](compare) work with your own data, in your browser.',
          'Printing, the saved file and the CSV are real files made on your device.',
          'After the first visit the site opens without a connection, and it can be installed as an app.',
        ],
      },
      { h: 'What is made up' },
      {
        p: 'The three example players, their teams, the match and every event in it. The events were scattered over the pitch by a small program with a fixed seed, so they look like a match but describe nobody. Similar names or numbers are a coincidence. Nobody offers scouting services here, and there is nothing to buy, book or order.',
      },
      { h: 'How the figures are counted' },
      {
        p: 'All definitions are on [one page](guide-events). The pitch is 105 by 68 metres in every report. If the real one was smaller, distances are slightly off, but shares and places stay right.',
      },
      { h: 'What happens to your reports' },
      {
        p: 'They stay in the local storage of this browser. The site has no server that could receive them, no analytics and no cookies. The site has no form that sends anything. Clearing the data of the browser deletes the reports, so save the ones you need as files.',
      },
      {
        p: 'A report about a real player is information about a real person. If you write one, tell the player or the parents of a young player, keep the file safe and do not publish it without their consent.',
      },
      { h: 'A word about health' },
      {
        p: 'Nothing on this site is medical advice, and a figure cannot show whether somebody is fit to play. When something hurts, the player should stop and see a doctor.',
      },
    ],
  },
  pl: {
    h1: 'O projekcie EzScout',
    lead: 'EzScout to projekt do portfolio Dawida Olko. Stanowisko naprawdę zapisuje i liczy. Firma skautingowa, której można by się wokół niego spodziewać, nie istnieje.',
    body: [
      { h: 'Co działa' },
      {
        list: [
          '[Stanowisko](desk), [raport](report) i [porównanie](compare) pracują na Twoich danych, w Twojej przeglądarce.',
          'Wydruk, zapisany plik i CSV to prawdziwe pliki, które powstają na Twoim urządzeniu.',
          'Po pierwszej wizycie strona otwiera się bez internetu i można ją zainstalować jak aplikację.',
        ],
      },
      { h: 'Co jest zmyślone' },
      {
        p: 'Trzej przykładowi zawodnicy, ich drużyny, mecz i każde zdarzenie w tym meczu. Zdarzenia rozrzucił po boisku mały program ze stałym ziarnem losowania, więc wyglądają jak mecz, ale nikogo nie opisują. Podobieństwo nazw i liczb jest przypadkowe. Nikt nie oferuje tu usług skautingowych i niczego nie można kupić, zarezerwować ani zamówić.',
      },
      { h: 'Jak liczone są liczby' },
      {
        p: 'Wszystkie definicje są na [jednej stronie](guide-events). Boisko w każdym raporcie ma 105 na 68 metrów. Jeśli prawdziwe było mniejsze, odległości trochę się różnią, ale procenty i miejsca pozostają dobre.',
      },
      { h: 'Co dzieje się z Twoimi raportami' },
      {
        p: 'Zostają w pamięci lokalnej tej przeglądarki. Strona nie ma serwera, który mógłby je odebrać, nie ma statystyk odwiedzin ani ciasteczek. Żaden formularz niczego stąd nie wysyła. Wyczyszczenie danych przeglądarki usuwa raporty, więc te potrzebne zapisz do plików.',
      },
      {
        p: 'Raport o prawdziwym zawodniku to informacje o prawdziwej osobie. Jeśli taki piszesz, powiedz o tym zawodnikowi albo rodzicom młodego zawodnika, pilnuj pliku i nie publikuj go bez zgody.',
      },
      { h: 'Słowo o zdrowiu' },
      {
        p: 'Nic na tej stronie nie jest poradą medyczną, a żadna liczba nie powie, czy ktoś jest zdolny do gry. Gdy coś boli, zawodnik powinien przerwać i iść do lekarza.',
      },
    ],
  },
};

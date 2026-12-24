/* The four guides in both languages. Definitions in them match the code in lib/stats.ts. */
import type { Localized } from '@/lib/i18n';
import type { GuideKey } from '@/lib/routes';
import type { Article } from './blocks';
import { SOURCES } from './sources';

export const GUIDE_TEXTS: Record<GuideKey, Localized<Article>> = {
  'guide-report': {
    en: {
      h1: 'How to write a football scouting report',
      lead: 'A good report answers one question: should we look at this player again? Everything in it either helps with the answer or takes up space.',
      body: [
        { h: 'Before the match' },
        {
          p: 'Find out who you are writing for and what the team needs. "A left-footed centre-back who can play out under pressure" is a task. "A good defender" is not. Write the question at the top of your notes and come back to it at half-time.',
        },
        {
          p: 'Come early and watch the warm-up. You will see which foot the player prefers, how the first touch looks without an opponent and how he talks to the others.',
        },
        { h: 'The order of a report' },
        {
          steps: [
            'Who, where and when: player, position, teams, date, minutes played.',
            'The verdict in one sentence. The reader should not have to look for it.',
            'What the player does with the ball, with the two or three actions that repeat.',
            'What he does without the ball: how he moves, presses and comes back.',
            'What did not work, and whether it was the player, the opponent or the day.',
            'What you want to check next time.',
          ],
        },
        {
          figure: { kind: 'events', of: 'winger-7' },
          caption:
            'Every event of the example winger, no. 7. One look tells you the side he plays on and where he finishes; the text should explain why.',
        },
        { h: 'Write what you saw, then what you think' },
        {
          p: 'Mixing the two is the commonest mistake. "Slow" is an opinion. "Lost all three races to balls behind the defence" is something another person can check. Put the second kind first and let the opinion follow from it.',
        },
        {
          table: {
            caption: 'The same thing said twice',
            head: ['Too general', 'Better'],
            rows: [
              [
                'Great technique',
                'Takes the ball on the move with either foot, also under pressure',
              ],
              [
                'Lazy in defence',
                'Stayed up front in five of eight counter-attacks after the hour',
              ],
              ['Good passer', 'Finds the striker early; long passes to the far side often go out'],
              [
                'A leader',
                'Moves the defenders with his voice and calmed a team-mate after a mistake',
              ],
            ],
          },
        },
        { h: 'An example paragraph' },
        {
          p: '"Runs at the full-back again and again and wins more duels than he loses. The best actions start near the touchline and end at the edge of the box. After the hour he tires and the last pass gets worse. I would like to see him against a full-back who does not give him space." Four sentences: a repeated action, a place, a weakness with a time and the next question.',
        },
        {
          p: 'It belongs to the made-up winger from the [example report](report), where you can check it against the pitch and the figures.',
        },
        { h: 'Respect the person' },
        {
          p: 'The player, or the parents, may read the report one day. Describe football, not character, and never guess at health, family or private matters. With young players leave the strong words out completely: they are still growing.',
        },
      ],
      faq: [
        [
          'How long should a scouting report be?',
          'One page. The figures and drawings take half of it, and the text rarely needs more than ten sentences.',
        ],
        [
          'How many matches do I need?',
          'One match is enough to say whether to come back. For a recommendation, watch several, home and away, and against opponents of different strength.',
        ],
        [
          'Should I give marks?',
          'Yes, if you say what they are measured against. Here a three means "at the level the player should reach".',
        ],
      ],
    },
    pl: {
      h1: 'Jak napisać raport skautingowy piłkarza',
      lead: 'Dobry raport odpowiada na jedno pytanie: czy warto obejrzeć tego zawodnika jeszcze raz? Wszystko, co w nim jest, albo pomaga odpowiedzieć, albo zajmuje miejsce.',
      body: [
        { h: 'Przed meczem' },
        {
          p: 'Dowiedz się, dla kogo piszesz i czego drużyna potrzebuje. „Lewonożny stoper, który wyprowadzi piłkę pod naciskiem” to zadanie. „Dobry obrońca” nim nie jest. Zapisz pytanie na górze notatek i wróć do niego w przerwie.',
        },
        {
          p: 'Przyjdź wcześniej i obejrzyj rozgrzewkę. Zobaczysz, którą nogę zawodnik woli, jak przyjmuje piłkę bez przeciwnika i jak rozmawia z innymi.',
        },
        { h: 'Kolejność w raporcie' },
        {
          steps: [
            'Kto, gdzie i kiedy: zawodnik, pozycja, drużyny, data, minuty na boisku.',
            'Wniosek w jednym zdaniu. Czytelnik nie powinien go szukać.',
            'Co zawodnik robi z piłką, z dwiema lub trzema akcjami, które się powtarzają.',
            'Co robi bez piłki: jak się porusza, naciska i wraca.',
            'Co nie wyszło i czy zawinił zawodnik, rywal czy słabszy dzień.',
            'Co chcesz sprawdzić następnym razem.',
          ],
        },
        {
          figure: { kind: 'events', of: 'winger-7' },
          caption:
            'Wszystkie zdarzenia przykładowego skrzydłowego z numerem 7. Jedno spojrzenie mówi, po której stronie gra i gdzie kończy akcje. Tekst ma wyjaśnić dlaczego.',
        },
        { h: 'Najpierw co widzisz, potem co sądzisz' },
        {
          p: 'Mieszanie tych dwóch rzeczy to najczęstszy błąd. „Wolny” to opinia. „Przegrał wszystkie trzy wyścigi do piłek za obronę” to coś, co inna osoba może sprawdzić. Zdania drugiego rodzaju daj na początek, a opinia niech z nich wynika.',
        },
        {
          table: {
            caption: 'To samo powiedziane dwa razy',
            head: ['Zbyt ogólnie', 'Lepiej'],
            rows: [
              ['Świetna technika', 'Przyjmuje w ruchu obiema nogami, także pod naciskiem'],
              ['Nie chce bronić', 'Po godzinie gry został z przodu w pięciu z ośmiu kontr rywala'],
              [
                'Dobrze podaje',
                'Szybko znajduje napastnika, ale długie podania na drugą stronę często wychodzą na aut',
              ],
              ['Lider', 'Ustawia obrońców głosem i uspokoił kolegę po błędzie'],
            ],
          },
        },
        { h: 'Przykładowy akapit' },
        {
          p: '„Raz za razem atakuje bocznego obrońcę i wygrywa więcej pojedynków, niż przegrywa. Najlepsze akcje zaczyna przy linii i kończy na skraju pola karnego. Po godzinie gry słabnie i ostatnie podanie jest gorsze. Warto zobaczyć go przeciw obrońcy, który nie zostawi mu miejsca”. Cztery zdania: powtarzalna akcja, miejsce, słabość z czasem i następne pytanie.',
        },
        {
          p: 'Akapit dotyczy zmyślonego skrzydłowego z [przykładowego raportu](report), gdzie możesz porównać go z boiskiem i liczbami.',
        },
        { h: 'Szanuj człowieka' },
        {
          p: 'Zawodnik albo jego rodzice mogą kiedyś przeczytać ten raport. Opisuj grę, a nie charakter, i nigdy nie zgaduj w sprawach zdrowia, rodziny ani życia prywatnego. Przy młodych zawodnikach mocne słowa pomiń zupełnie: oni wciąż rosną.',
        },
      ],
      faq: [
        [
          'Ile powinien mieć raport skautingowy?',
          'Jedną stronę. Liczby i rysunki zajmują połowę, a tekst rzadko potrzebuje więcej niż dziesięciu zdań.',
        ],
        [
          'Ile meczów trzeba obejrzeć?',
          'Jeden mecz wystarczy, żeby powiedzieć, czy warto wrócić. Zanim kogoś polecisz, obejrzyj kilka, u siebie i na wyjeździe, przeciw rywalom o różnej sile.',
        ],
        [
          'Czy dawać oceny?',
          'Tak, jeśli napiszesz, do czego się odnoszą. Tutaj trójka znaczy „na poziomie, na którym zawodnik ma grać”.',
        ],
      ],
    },
  },

  'guide-heatmap': {
    en: {
      h1: 'How to read a football heat map',
      lead: 'A heat map is a picture of places. It says where a player had something to do. It does not say whether he did it well.',
      body: [
        {
          figure: { kind: 'heat', of: 'winger-7' },
          caption:
            'The example winger, no. 7. He attacks to the right and works close to the right touchline.',
        },
        { h: 'How this map is drawn' },
        {
          p: 'Every event puts a small round hill on the pitch, about as wide as the space one player can cover with a few steps. Where many hills overlap, the ground gets higher. The map is then cut at five heights, like a map of mountains, and the highest part gets the strongest colour.',
        },
        {
          p: 'So the scale is always the player himself. The strongest colour is where this player was busiest, even if he was hardly in the match at all. That is why the number of events is printed beside every map here.',
        },
        { h: 'What to look for' },
        {
          list: [
            'The side and the height: does the player keep to the position on the team sheet?',
            'One centre or two: two hot places often mean two jobs, such as building up and finishing.',
            'The edge of the box: a winger whose map ends before it seldom threatens the goal.',
            'Empty ground right beside a hot place: sometimes the opponent closed it, sometimes the player avoids it.',
          ],
        },
        { h: 'Compare parts of the match' },
        {
          figure: { kind: 'two', of: 'winger-7', at: [45, 45] },
          caption:
            'The same player before and after minute 45. A change of place often says more than the place itself.',
        },
        {
          p: 'At the [desk](desk) you can pull the ends of the timeline and watch the map change. If the map sinks towards the own goal in the last half hour, ask whether the player got tired or the team was defending a lead.',
        },
        { h: 'Three ways to fool yourself' },
        {
          steps: [
            'Comparing colours between two players. Each map has its own scale, so a stronger colour does not mean more activity.',
            'Reading a map made of ten events. Ten dots always make a pattern, and the next match will make another one.',
            'Forgetting what is not recorded. This map knows events, not runs. A striker who drags two defenders away leaves no trace at all.',
          ],
        },
      ],
      faq: [
        [
          'Is a heat map made from positions or events?',
          'It depends on the source. Broadcasters with tracking cameras can use every position of the player. This site uses only the events you record, so it shows involvement and not running.',
        ],
        [
          'How many events make a useful map?',
          'With fewer than about 30 the shape depends on chance. That is also the limit below which the comparison page warns you.',
        ],
        [
          'What is the cross on the report?',
          'The average place of all events. For a player with two busy areas it can lie between them, where he hardly ever was, so read it together with the map.',
        ],
      ],
    },
    pl: {
      h1: 'Jak czytać mapę ciepła piłkarza',
      lead: 'Mapa ciepła to obraz miejsc. Mówi, gdzie zawodnik miał coś do zrobienia. Nie mówi, czy zrobił to dobrze.',
      body: [
        {
          figure: { kind: 'heat', of: 'winger-7' },
          caption:
            'Przykładowy skrzydłowy z numerem 7. Atakuje w prawo i pracuje blisko prawej linii.',
        },
        { h: 'Jak powstaje ta mapa' },
        {
          p: 'Każde zdarzenie stawia na boisku małe okrągłe wzniesienie, mniej więcej tak szerokie jak miejsce, które zawodnik pokryje kilkoma krokami. Gdzie wiele wzniesień się nakłada, teren rośnie. Potem mapa jest przecięta na pięciu wysokościach, jak mapa gór, a najwyższa część dostaje najmocniejszy kolor.',
        },
        {
          p: 'Skalą jest więc zawsze sam zawodnik. Najmocniejszy kolor jest tam, gdzie miał najwięcej pracy, nawet jeśli w meczu prawie nie istniał. Dlatego obok każdej mapy jest tu podana liczba zdarzeń.',
        },
        { h: 'Na co patrzeć' },
        {
          list: [
            'Strona i wysokość: czy zawodnik trzyma się pozycji ze składu?',
            'Jeden środek czy dwa: dwa gorące miejsca często znaczą dwa zadania, na przykład rozegranie i wykończenie.',
            'Skraj pola karnego: skrzydłowy, którego mapa kończy się wcześniej, rzadko zagraża bramce.',
            'Pusto tuż obok gorącego miejsca: czasem zamknął to rywal, a czasem zawodnik sam tam nie wchodzi.',
          ],
        },
        { h: 'Porównuj części meczu' },
        {
          figure: { kind: 'two', of: 'winger-7', at: [45, 45] },
          caption:
            'Ten sam zawodnik przed 45. minutą i po niej. Zmiana miejsca często mówi więcej niż samo miejsce.',
        },
        {
          p: 'Na [stanowisku](desk) możesz przesuwać końce osi czasu i patrzeć, jak mapa się zmienia. Jeśli w ostatniej półgodzinie cofa się ku własnej bramce, zapytaj, czy zawodnik się zmęczył, czy drużyna broniła wyniku.',
        },
        { h: 'Trzy sposoby, żeby się pomylić' },
        {
          steps: [
            'Porównywanie kolorów dwóch zawodników. Każda mapa ma własną skalę, więc mocniejszy kolor nie znaczy większej aktywności.',
            'Czytanie mapy z dziesięciu zdarzeń. Dziesięć punktów zawsze ułoży się w jakiś wzór, a następny mecz da inny.',
            'Zapominanie o tym, czego nie zapisano. Ta mapa zna zdarzenia, a nie biegi. Napastnik, który odciąga dwóch obrońców, nie zostawia na niej śladu.',
          ],
        },
      ],
      faq: [
        [
          'Czy mapa ciepła powstaje z pozycji czy ze zdarzeń?',
          'Zależy od źródła. Telewizje z kamerami śledzącymi mogą użyć każdej pozycji zawodnika. Ta strona zna tylko zapisane zdarzenia, więc pokazuje udział w grze, a nie bieganie.',
        ],
        [
          'Ile zdarzeń daje sensowną mapę?',
          'Poniżej około 30 kształt zależy od przypadku. To także granica, poniżej której strona porównania ostrzega.',
        ],
        [
          'Co oznacza krzyżyk na raporcie?',
          'Średnie miejsce wszystkich zdarzeń. U zawodnika z dwoma ruchliwymi obszarami może leżeć między nimi, gdzie prawie go nie było, więc czytaj go razem z mapą.',
        ],
      ],
    },
  },

  'guide-positions': {
    en: {
      h1: 'What football scouts look for in each position',
      lead: 'The ball draws your eye, and most of a match happens without it. Decide beforehand what to watch, or you will watch the ball like everybody else.',
      body: [
        { h: 'Questions for every position' },
        {
          table: {
            caption: 'What to watch and what the desk can show of it',
            head: ['Position', 'Watch for', 'Record on the pitch'],
            rows: [
              [
                'Goalkeeper',
                'Starting position, calls, decision to come out or stay',
                'Passes: length, side, share completed',
              ],
              [
                'Full-back',
                'When he goes forward and who covers him',
                'Duels near the touchline, passes into the final third',
              ],
              [
                'Centre-back',
                'Distance to the striker, body turned to see ball and man',
                'Duels, passes under pressure',
              ],
              [
                'Midfielder',
                'Looks over the shoulder before the ball comes',
                'All passes and touches: where he offers himself',
              ],
              [
                'Winger',
                'First step after the ball arrives, runs behind the defence',
                'Duels, touches in the box, passes into the box',
              ],
              [
                'Striker',
                'Movement just before the pass, not after it',
                'Shots with their distance, touches in the box',
              ],
            ],
          },
        },
        { h: 'A midfielder and a winger on the same pitch' },
        {
          figure: { kind: 'heat', of: 'midfielder-8' },
          caption:
            'The example midfielder, no. 8, is spread over the middle. The best sign here is that the map has no hole.',
        },
        {
          p: 'A good map for one position is a bad one for another. A midfielder should be found everywhere around the centre. A winger with the same map has left his side empty. So always ask what the coach wanted from the player.',
        },
        { h: 'Things no event will show' },
        {
          list: [
            'Looking around before receiving the ball.',
            'The reaction to a mistake, his own or that of a team-mate.',
            'Runs that open space for somebody else.',
            'Talking, pointing, putting the others in the right place.',
          ],
        },
        {
          p: 'Follow the player alone for five minutes in each half, without looking at the ball. Write these things into the notes, because they are what separates two players with the same figures.',
        },
        { h: 'Young players' },
        {
          p: 'Children of the same age can be years apart in growth. The tall and fast one wins duels today and may not in three years. With young players, watch decisions and joy in the game more than strength, and write down the month of birth if you know it. If a player holds a leg or limps, he should stop and be seen by a doctor; that is never a question of attitude.',
        },
      ],
      faq: [
        [
          'What is the first thing to watch?',
          'The first touch and what happens just before it. A player who has looked around already knows where the ball should go next.',
        ],
        [
          'Is it better to watch live or on video?',
          'Live you see the whole pitch and the player without the ball. On video you can go back. If you can, do both: notes from the stand, events from the recording.',
        ],
      ],
    },
    pl: {
      h1: 'Na co patrzy skaut na każdej pozycji',
      lead: 'Piłka przyciąga wzrok, a większość meczu dzieje się bez niej. Zdecyduj wcześniej, na co patrzysz, bo inaczej będziesz patrzeć na piłkę jak wszyscy.',
      body: [
        { h: 'Pytania do każdej pozycji' },
        {
          table: {
            caption: 'Na co patrzeć i co z tego pokaże stanowisko',
            head: ['Pozycja', 'Na co patrzeć', 'Co zapisać na boisku'],
            rows: [
              [
                'Bramkarz',
                'Ustawienie, komunikaty, decyzja: wyjść czy zostać',
                'Podania: długość, strona, celność',
              ],
              [
                'Boczny obrońca',
                'Kiedy idzie do przodu i kto go wtedy zabezpiecza',
                'Pojedynki przy linii, podania w tercję ataku',
              ],
              [
                'Stoper',
                'Odległość od napastnika, ciało ustawione tak, by widzieć piłkę i rywala',
                'Pojedynki, podania pod naciskiem',
              ],
              [
                'Pomocnik',
                'Spojrzenie przez ramię, zanim piłka dojdzie',
                'Wszystkie podania i kontakty: gdzie pokazuje się do gry',
              ],
              [
                'Skrzydłowy',
                'Pierwszy krok po przyjęciu, wyjścia za obronę',
                'Pojedynki, kontakty i podania w pole karne',
              ],
              [
                'Napastnik',
                'Ruch tuż przed podaniem, a nie po nim',
                'Strzały z odległością, kontakty w polu karnym',
              ],
            ],
          },
        },
        { h: 'Pomocnik i skrzydłowy na tym samym boisku' },
        {
          figure: { kind: 'heat', of: 'midfielder-8' },
          caption:
            'Przykładowy pomocnik z numerem 8 zajmuje cały środek. Najlepszy znak: na tej mapie nie ma dziury.',
        },
        {
          p: 'Dobra mapa dla jednej pozycji jest zła dla innej. Pomocnika powinno być widać wszędzie wokół środka. Skrzydłowy z taką samą mapą zostawił swoją stronę pustą. Zawsze więc pytaj, czego trener od zawodnika oczekiwał.',
        },
        { h: 'Czego nie pokaże żadne zdarzenie' },
        {
          list: [
            'Rozglądania się przed przyjęciem piłki.',
            'Reakcji na błąd, swój albo kolegi.',
            'Biegów, które robią miejsce komuś innemu.',
            'Podpowiadania, wskazywania, ustawiania innych.',
          ],
        },
        {
          p: 'W każdej połowie przez pięć minut patrz tylko na zawodnika, bez zerkania na piłkę. Zapisz to w notatkach, bo właśnie to różni dwóch graczy z takimi samymi liczbami.',
        },
        { h: 'Młodzi zawodnicy' },
        {
          p: 'Dzieci w tym samym wieku może dzielić kilka lat rozwoju. Wysoki i szybki dziś wygrywa pojedynki, a za trzy lata może już nie. U młodych patrz bardziej na decyzje i radość z gry niż na siłę, a miesiąc urodzenia zapisz, jeśli go znasz. Gdy zawodnik trzyma się za nogę albo utyka, powinien przerwać grę i iść do lekarza. To nigdy nie jest kwestia postawy.',
        },
      ],
      faq: [
        [
          'Na co patrzeć najpierw?',
          'Na pierwszy kontakt i na to, co dzieje się tuż przed nim. Kto się rozejrzał, ten już wie, dokąd zagrać.',
        ],
        [
          'Lepiej oglądać na żywo czy z nagrania?',
          'Na żywo widać całe boisko i zawodnika bez piłki. Nagranie można cofnąć. Jeśli się da, zrób jedno i drugie: notatki z trybun, zdarzenia z nagrania.',
        ],
      ],
    },
  },

  'guide-events': {
    en: {
      h1: 'Match events: what each one means here',
      lead: 'Two companies can count the same match and publish different numbers. Neither is wrong; they use different rules. These are ours.',
      body: [
        { h: 'The four events' },
        {
          table: {
            caption: 'What to record',
            head: ['Event', 'When', 'Good', 'Bad'],
            rows: [
              [
                'Pass',
                'The player tries to play the ball to a team-mate. Crosses count too.',
                'A team-mate gets it first',
                'It goes out or to an opponent',
              ],
              [
                'Shot',
                'An attempt to score',
                'A goal, a save, or a clearance off the line',
                'Wide, over, on the post, or blocked early',
              ],
              [
                'Duel',
                'Two opponents fight for one ball, on the ground or in the air, or one runs at the other',
                'The player or the team keeps the ball',
                'The opponent has it',
              ],
              [
                'Touch',
                'Anything else worth keeping: receiving, carrying, clearing',
                'No result',
                'No result',
              ],
            ],
          },
        },
        {
          p: 'Do not record the same moment twice. If the player receives the ball and passes it at once, the pass is enough.',
        },
        { h: 'Progressive pass' },
        {
          p: 'Here it is a completed pass that ends at least 10 metres closer to the centre of the goal than it began, or one that enters the penalty area from outside. There is no single rule for everyone. Wyscout asks for 30 metres inside the own half, 15 metres across the halfway line and 10 metres in the half of the opponent. Opta counts completed passes in the attacking two thirds that bring the ball at least 25% closer to the goal.',
        },
        {
          figure: { kind: 'progress' },
          caption:
            'Four completed passes. The ringed ones are progressive by our rule: one gains more than 10 metres, one enters the box.',
        },
        { h: 'Shot on target' },
        {
          p: 'A goal, or a shot that would have gone in without the goalkeeper or the last defender. Opta also counts a shot stopped by a player on the last line. A shot against the post is off target, however close it was.',
        },
        { h: 'Parts of the pitch' },
        {
          p: 'The pitch is 105 by 68 metres, a size that the Laws of the Game allow for international matches. The thirds are 35 metres each. The penalty area reaches 16.5 metres from the goal line and 16.5 metres to each side of the posts. An event belongs to the place where it began.',
        },
        { h: 'Per 90 minutes' },
        {
          p: 'Divide the count by the minutes played and multiply by 90. Four shots in 60 minutes are 6 per 90. This makes different playing times comparable, but it also magnifies chance: one lucky shot in 10 minutes becomes 9 per 90. Shares, such as passes completed, are not converted.',
        },
      ],
      faq: [
        [
          'Why are my figures different from those on television?',
          'Because the rules are different, and so are the eyes. For a comparison of two players, use reports made with the same rules and, best of all, by the same person.',
        ],
        [
          'Does a lost ball have its own event?',
          'It is a failed pass or a lost duel, depending on how it happened. That keeps the number of buttons at four.',
        ],
      ],
      sources: [SOURCES.wyscout, SOURCES.duel, SOURCES.opta, SOURCES.field],
    },
    pl: {
      h1: 'Zdarzenia meczowe: co tutaj oznaczają',
      lead: 'Dwie firmy mogą policzyć ten sam mecz i podać różne liczby. Żadna się nie myli, po prostu mają inne zasady. To są nasze.',
      body: [
        { h: 'Cztery zdarzenia' },
        {
          table: {
            caption: 'Co zapisywać',
            head: ['Zdarzenie', 'Kiedy', 'Udane', 'Nieudane'],
            rows: [
              [
                'Podanie',
                'Zawodnik próbuje zagrać do kolegi. Dośrodkowania też się liczą.',
                'Kolega pierwszy dochodzi do piłki',
                'Piłka wychodzi albo trafia do rywala',
              ],
              [
                'Strzał',
                'Próba zdobycia gola',
                'Gol, obrona bramkarza albo wybicie z linii',
                'Obok, nad bramką, w słupek albo zablokowany wcześnie',
              ],
              [
                'Pojedynek',
                'Dwóch rywali walczy o jedną piłkę, na ziemi lub w powietrzu, albo jeden drybluje drugiego',
                'Piłka zostaje u zawodnika lub jego drużyny',
                'Piłkę ma rywal',
              ],
              [
                'Kontakt',
                'Wszystko inne, co warto zachować: przyjęcie, prowadzenie, wybicie',
                'Bez wyniku',
                'Bez wyniku',
              ],
            ],
          },
        },
        {
          p: 'Nie zapisuj tej samej chwili dwa razy. Jeśli zawodnik przyjmuje piłkę i od razu ją podaje, wystarczy podanie.',
        },
        { h: 'Podanie progresywne' },
        {
          p: 'Tutaj to celne podanie, które kończy się co najmniej 10 metrów bliżej środka bramki, niż się zaczęło, albo wchodzi w pole karne spoza niego. Nie ma jednej zasady dla wszystkich. Wyscout wymaga 30 metrów na własnej połowie, 15 metrów przez linię środkową i 10 metrów na połowie rywala. Opta liczy celne podania w dwóch bardziej ofensywnych tercjach boiska, które zbliżają piłkę do bramki co najmniej o 25%.',
        },
        {
          figure: { kind: 'progress' },
          caption:
            'Cztery celne podania. Te w kółku są według naszej zasady progresywne: jedno zyskuje ponad 10 metrów, drugie wchodzi w pole karne.',
        },
        { h: 'Strzał celny' },
        {
          p: 'Gol albo strzał, który wpadłby do bramki, gdyby nie bramkarz lub ostatni obrońca. Opta także zalicza strzał zatrzymany przez zawodnika na ostatniej linii. Strzał w słupek jest niecelny, choćby był najbliżej.',
        },
        { h: 'Części boiska' },
        {
          p: 'Boisko ma 105 na 68 metrów, czyli wymiary dozwolone przez Przepisy gry w meczach międzynarodowych. Każda tercja ma 35 metrów. Pole karne sięga 16,5 metra od linii bramkowej i 16,5 metra w bok od słupków. Zdarzenie należy do miejsca, w którym się zaczęło.',
        },
        { h: 'Na 90 minut' },
        {
          p: 'Podziel liczbę przez minuty na boisku i pomnóż przez 90. Cztery strzały w 60 minut to 6 na 90 minut. Dzięki temu można porównać różny czas gry, ale przypadek też rośnie: jeden szczęśliwy strzał w 10 minut zamienia się w 9 na 90. Procentów, na przykład celności podań, się nie przelicza.',
        },
      ],
      faq: [
        [
          'Dlaczego moje liczby różnią się od tych z telewizji?',
          'Bo zasady są inne i oko jest inne. Do porównania dwóch zawodników bierz raporty zrobione według tych samych zasad, a najlepiej przez tę samą osobę.',
        ],
        [
          'Czy strata ma osobne zdarzenie?',
          'To nieudane podanie albo przegrany pojedynek, zależnie od tego, jak do niej doszło. Dzięki temu przyciski są tylko cztery.',
        ],
      ],
      sources: [SOURCES.wyscout, SOURCES.duel, SOURCES.opta, SOURCES.field],
    },
  },
};

# Current State

Krotki stan projektu dla nowych sesji. Szczegoly historyczne zostaja w
`BACKLOG.md`, a stale zasady pracy w `AGENTS.md`.

## Where We Are

- 2026-09-14: na prosbe uzytkownika zapisano w BACKLOG.md potrzebe
  uzupelniania dowolnych podrozy i miejsc offline (samolot/pociag).
  Temat PARKING; zakres i technologia nie sa zatwierdzone. Nie rozpoczynac
  realizacji do powrotu uzytkownika do tematu.

- 2027-01-02: przeprowadzono przekrojowy audyt **Gmaila pod kątem polskich
  organizatorów wycieczek** (Rainbow, Itaka, TUI, Exim Tours, Wezyr Holidays,
  Ecco Holiday / Travelplanet, Wakacje.pl, Wytwórnia Wypraw, JPEdukacja,
  Mesti Orienta; backup `scratch/backup_tour_operators_20270102.json`):
  - **Uzupełniono w bazie Neon 4 istniejące podróże** (z umów PDF i maili):
    - **`#42` Baśniowa Tajlandia z Rainbow Tours (`2010-02-12`–`2010-02-27`)**:
      z maila MITOUR/Rainbow potwierdzono wylot i powrót z **Warszawy-Okęcia
      (`WAW`)** liniami **Turkish Airlines** przez Stambuł — podpięto `#896 WAW`
      (`2010-02-12` i `2010-02-27`, `tl_id=1871, 1872`), uzupełniono
      `travels.notes` i zdjęto `#42` z listy braków lotniskowych 4A (zostało `5`).
    - **`#17` Malediwy Hani i Jarka (`2019-10-30`–`2019-11-08`)**: dopisano w
      `travels.notes` dane umowy PDF **TUI Poland** (`41745248`, `19 928,00 PLN`,
      *Sun Island Resort and Spa 4**, FB, 8 nocy, ubezp. Allianz).
    - **`#34` Tropea z Rainbow (`2021-05-30`–`2021-06-06`)**: dopisano dane
      zamówienia **Rainbow** `4436129` (`5 143,38 PLN`, `LO8539` `WAW 06:30 →
      SUF 09:05`, zwrot seatingu `41,82 PLN`).
    - **`#28` Skopelos Hani i Jarka (`2022-06-14`–`2022-06-21`)**: dopisano dane
      zamówienia **Rainbow** `4775806` (`5 556,72 PLN`, dokładne godziny
      `ENT1121`/`ENT1122` `WAW ↔ JSI`).
  - **Uzupełniono i rozbudowano `TRAVELS_BACKLOG.md` (3E: `49` → `51` pozycji,
    razem `111` znanych podróży):**
    - Doprecyzowano **6 istniejących pozycji 3E** o dokładne daty, organizatorów,
      numery umów, loty i kwoty: *Meksyk* (`2018-01-05`–`2018-01-13`, Rainbow
      „Hasta la vista!” `2928055`, `WAW ↔ CUN`), *Besarabia — Lwów, Mołdawia,
      Odessa* (`2018-08-10`–`2018-08-19`, Wytwórnia Wypraw `10515`, `2 205 PLN`),
      *Tunezja z całą rodzinką* (`2009-06-11`–`2009-06-18`, Exim Tours /
      Wakacje.pl `616242`, *Mahdia Palace Thalasso 5**, `GDN ↔ MIR`, `5 176 PLN`),
      *Korfu #1 z Pudełkami* (`2015-06-09`–`2015-06-16`, TUI przelot `23828088`/
      `23828038`, Enter Air `WAW ↔ CFU`, `1 098 PLN`), *Malta — obóz językowy
      Hani* (`2018-02-12`–`2018-02-23`, JPEdukacja `12888`) oraz bonusowo
      *Rodos* (`2016-05-20`–`2016-05-27`, wylot `WAW`).
    - Dopisano **2 nowo odkryte wyjazdy w 3E**: *Egipt (Taba) + Jerozolima /
      Petra — Hania i Jarek* (`2009-02-16`–`2009-02-23`, Exim Tours / Wakacje.pl
      `415145`, *Radisson SAS Taba 5**, `WAW ↔ TCP`, `4 798,02 PLN`) oraz
      *wyjazd z Wezyr Holidays / Wakacje.pl z Gdańska* (wylot `2012-03-09`,
      kierunek do potwierdzenia — prawdopodobnie Egipt).
    - Odnotowano jako **niedodane**: anulowaną w VIII 2017 rezerwację **Ecco
      Holiday / Travelplanet** „Magia Izraela” (`17–25.10.2017`, z p. Hekiert),
      brak zrealizowanych umów **Itaki** (tylko 2 zapytania/linki: Turcja 2010
      i Madera 2020) oraz kurs językowy Olgi na Malcie (JPEdukacja, I 2014).
    - Brak zmian kodu aplikacji.

- 2027-01-02: wykonano **partię 3 losowych 50 miejsc z największą liczbą braków**
  w bazie Neon (wszystkie `2` rekordy z `missing_count = 3` + `48` losowych z
  `93` rekordów z `missing_count = 2`; backup
  `scratch/backup_random50_batch3_20270102.json`, snapshot
  `scratch/after_random50_batch3_20270102.json`):
  - Zaktualizowano i ustandaryzowano **47 z 50 miejsc** (dwuakapitowe opisy w
    `address`, pełne metryczki `notes` z `Nazwa:`/`Adres:`/`Region:`/`GPS:`/
    `Typ:`, 100% zachowanych wpisów Revolut/Booking/tras):
    - **12 nowych zweryfikowanych WGS-84 GPS** (Gmail Booking/Ryanair + OSM
      Nominatim/Overpass): `#197` (*Świątynia Świtu / Wat Arun*), `#203`
      (*Kolej Śmierci* — wiadukt Tham Krasae / Wang Pho), `#546` (*Cafe Bar
      Madrid Barajas* — Terminal 1 MAD, potwierdzony wylot `FR2528` `04.08.2019`),
      `#551` (*Spaghetti Pizza & Seafood*, Via Giuseppe Garibaldi 51, Lipari),
      `#588` (*Bar Gelateria La Sirenetta*, Via Savoia 4, San Vito Lo Capo),
      `#665` (*Noclegi Beata*, Żukowo Morskie 3A k. Dąbek), `#669` (*Bohaterów
      Modlina Point by sleepwell*, ul. Bohaterów Modlina 20/79, Nowy Dwór Maz.),
      `#676` (*Premiere Classe Varsovie/Warszawa*, ul. Towarowa 2), `#677`
      (*Hotel Czerniewski*, ul. Jutrzenki 119, Warszawa), `#688` (*Apartamentos
      Doctor Clara*, Av. Doctor Clara 18, Castellón de la Plana), `#691`
      (*Gdynia4You Apartment*, ul. Legionów 107G/14) oraz `#693` (*Novotel
      Gdańsk Marina*, ul. Jelitkowska 20).
    - **1 korekta błędnego GPS**: `#75` (*Gdynia* — korekta o **~4,0 km** z
      centroidu w wodach Zatoki Gdańskiej `54.52333, 18.60403` na Śródmieście /
      Skwer Kościuszki `54.51918, 18.54266`).
    - **1 oczywiste podpięcie do istniejącej podróży**: `#669` (*Bohaterów
      Modlina Point by sleepwell*, Booking `4087138851`, `2023-11-04 ->
      2023-11-05`) podpięte jako `tl_id=1870` do **`#23` Długie workation w
      Catani** (potwierdzony w Gmailu poranny wylot Ryanair `EFCQFF` `FR5440`
      **WMI 06:15 → CTA** w dniu `05.11.2023`). Pozostałych `10` zaktualizowanych
      miejsc bez wizyt nie podpięto (brak pasującej podróży w bazie — m.in.
      wyjazdy z sekcji 3E: Singapur 2019, Berlin 2018, pobyty krajowe/Hiszpania
      oraz nieodwiedzone *Lecce*).
  - **3 miejsca wątpliwe odłożone bez zmian do weryfikacji z użytkownikiem**:
    - `#420` (*Cala Venezia*, Trapani, `#4 Workation w Trapani`, `2025-05-12`):
      brak oficjalnej plaży o tej nazwie w OSM i lokalnych przewodnikach — do
      sprawdzenia ze zdjęć Hani / pinezki Google Maps z `12.05.2025` (obok
      *Mura di Tramontana* i *Bastione Conca*).
    - `#600` (*Portopizza*, Rzym, Revolut `2025-11-17`, `20,00 EUR`, brak
      podróży): jedyne lokale *Porto Pizza S.r.l.* leżą na dalekich północnych
      obrzeżach Rzymu (Cesano i Flaminia, 15–25 km od `#648 Domus Viola in San
      Giovanni`) — do weryfikacji przy dopisywaniu wyjazdu `Rzym z Hanią (2025)`.
    - `#548` (*Wine Art Gallery*, Santorini, `#37`, Revolut `2020-07-26`,
      `21,00 EUR`): trzy pasujące kandydatury na wyspie (*Alisachni Art & Wine
      Gallery* w Megalochori odwiedzanym `25.07`, sklep *Wine & Art* w Firze
      oraz *Art Space* w Exo Gonia) — do potwierdzenia ze zdjęć/paragonu.
  - **Bilans jakości lokalizacji po partii 3 (`1 612` aktywnych miejsc)**:
    w pełni kompletnych **`1 447` (`89,8%`**, wzrost z `1 410` / `87,5%`),
    do uzupełnienia w `/api/locations/todo` **`165`** (spadek z `202`), braki
    per pole: `missing_gps` `30` (z `42`), `missing_address` `75` (z `114`),
    `missing_notes` `46` (z `78`), `not_visited` `64` (z `65`); rozkład:
    `3` braki = `2`, `2` braki = `46` (z `93`), `1` brak = `117`. Brak zmian
    kodu aplikacji.

- 2026-12-30 / 2027-01-02: domknięto i zweryfikowano w bazie Neon szkielet
  9-dniowej podróży **`#56` Sycylia 55** (`2026-05-10`–`2026-05-18`, `Wakacje`,
  5 os.: Jarek `#1`, Hania `#2`, Kuba `#3`, Olga `#4`, Adam `#5`, ocena `4.5`,
  koszt `14 162,52 PLN`, 2 loty, `is_description_complete = false`, przeniesiona
  w `TRAVELS_BACKLOG.md` z 3A do **2B** — sekcja 3A jest teraz pusta `0`;
  łącznie w bazie **`1 612`** aktywnych lokalizacji; `60` aktywnych podróży:
  `28` kompletnych, `14` gotowych szkieletów, `18` niegotowych w bazie, `49`
  spoza bazy; `31` odwiedzonych krajów; backup
  `scratch/backup_sycylia56_before.json` i snapshot
  `scratch/after_sycylia56_snapshot.json`):
  - Materiał dla dni `12–18.05.2026` (dni `10–11.05` były już w pełni opisane
    przez Jarka) zweryfikowano na bazie **Gmaila** (Ryanair `VSW7KF`
    `FR5440`/`FR5441` **WMI ↔ CTA**, `Lider Parking Modlin` `PC89120984`,
    `Sicily by Car` `940782164`, Booking: `Casa Manila` `5050804489`,
    `La Maison Sicula` `6534563334`, `B&B Scala dei Turchi Beach` `5948447391`),
    **zdjęć Jarka w iCloud Photos** (`12–18.05.2026`), **zdjęć Hani w Google
    Photos** (`579` plików z `12–18.05.2026` — potwierdzone `Bar Stesicoro`,
    `Caffè Sicilia`, brak dodatkowych kolacji i brak Ortygii `17.05`, dodany
    kośc. `Chiesa di San Domenico` w Agrigento `16.05`) oraz **OSM Overpass**.
  - Wzbogacono i ustandaryzowano **15 istniejących lokalizacji** (w tym
    uzupełniono brakujący GPS w `#614 Bar Sinue Di Di Fini` `37.56298,
    14.68846` na podstawie zdjęć z wnętrza lokalu, uściślono GPS `#312
    Trattoria Sicula`, uzupełniono opisy `#293 Casa Manila`, `#298`, `#302`,
    `#303`, `#307`, `#315`, `#316`, `#318`, `#319`, `#611 Caffè Sicilia`,
    `#613 Catenanuova`, `#615 Sferro`, `#616 Bar Granata`), podpięto wszystkie
    **14 czekających sycylijskich lokalizacji-sierot** (`#295`, `#302` 2×,
    `#303`, `#304`, `#307`, `#308`, `#313`, `#314`, `#315`, `#316`, `#317`,
    `#319`, `#610`, `#778`) i dodano **16 nowych kompletnych lokalizacji**
    (`#1630`–`#1645`: *Fera 'o Luni*, *Panificio di Rotatore Roberto*, *Red
    Bar*, *Monastero del SS. Salvatore*, *Katedra św. Mikołaja w Noto*, *Chiesa
    di San Carlo al Corso*, *Piazza XVI Maggio*, *Mercato di Avola*, *Spiaggia
    di Vendicari*, *Lido Rossello*, *Belvedere Scala dei Turchi*, *Chiesa di
    Santa Maria dei Greci*, *Cavagrande del Cassibile*, *Belvedere di Avola
    Antica*, *Spiaggia della Loggia*, *Chiesa di San Domenico (Agrigento)*).
  - Skorygowano 1-dniowe opóźnienia księgowań Revolut (`#611` `14→13.05`,
    `#614` `16→15.05`, `#616` & `#312` `17→16.05`, `#318` `18→17.05`) przy
    100% zachowaniu wszystkich **43** istniejących notatek `travel_locations`;
    uzupełniono pełny spis 9 dni i logistykę w `travels.notes` (zachowując
    oryginalne `10–11.05`, `reflections`, `rating`, `amount`). Wynik: **`81`
    wpisów / `75` unikalnych miejsc**, **`9/9` dni**, `0` duplikatów
    `visit_order`, `0` braków GPS/opisów. Brak zmian kodu aplikacji.

- 2026-12-30: zweryfikowano, poprawiono i w pełni rozbudowano w bazie Neon
  6-dniową podróż **`#40` Pueblos Blancos i Sevilla** (`2019-03-07`–
  `2019-03-12`, `Wakacje`, Jarek `#1`, Hania `#2`, Beata Jagódka `#10`, koszt
  `5 568,83 PLN`, `rating = NULL`, 2 loty, `is_description_complete = false`,
  poprawiona literówka tytułu `Peublos` → `Pueblos`, przeniesiona w
  `TRAVELS_BACKLOG.md` z 3B do **2A**; łącznie w bazie **`1 596`** aktywnych
  lokalizacji; `60` aktywnych podróży: `28` kompletnych, `13` gotowych
  szkieletów, `19` niegotowych w bazie, `49` spoza bazy; `31` odwiedzonych
  krajów; backup `scratch/backup_pueblos40_before.json` i snapshot
  `scratch/after_pueblos40_snapshot.json`):
  - Materiał zweryfikowano na bazie **Gmaila** (Ryanair `A46TQQ` `FR5202`/
    `FR5201` **SXF ↔ SVQ** `133,16 EUR`, `APCOA Parking P3 BER` `2558271`
    `29,00 EUR`, Europcar `1099219504` `282,75 EUR`, Booking `La Casa Grande`
    `1430975788` w Arcos `07–08.03` i `Casa de las Remigias` `1754358393` w
    Esteponie `08–09.03`), **zdjęć Jarka w iCloud Photos** (`574` zdjęcia z
    pełnym GPS), **zdjęć Hani w Google Photos** oraz **OSM Overpass/Nominatim**.
  - Naprawiono istniejące dane: wzbogacono i ustandaryzowano **7 istniejących
    lokalizacji** (`#523 Arcos de la Frontera`, `#684 La Casa Grande`, `#524
    Taberna Jóvenes Flamencos`, `#525 Estepona`, `#683 Casa de las Remigias`,
    `#528 Hotel Mediterraneo Estepona`, `#479 Plaza de España w Sewilli`) oraz
    skorygowano 2–3-dniowe opóźnienia księgowań Revolut (`#524` `09.03` →
    `07.03`, `#526/#527/#528/#529` `12.03` → `09.03`, pobyt `#528` `09–10.03`)
    z zachowaniem 100% wszystkich **7** oryginalnych notatek Booking/Revolut.
  - Dodano **26 nowych kompletnych lokalizacji** (`#1604`–`#1629` w Andaluzji:
    Arcos, Mirador del Puerto del Boyar, Grazalema, Setenil de las Bodegas,
    Ronda, Estepona, Tocina / Los Rosales i Sewilla; 0 braków GPS/opisów/
    metryczek) i podpięto **43 wpisy / 41 unikalnych miejsc** (**6/6 dni**,
    `0` duplikatów `visit_order`, `0` braków GPS, `36/43` nowych wpisów z
    pustym `travel_locations.notes`, pełna logistyka i spis 6 dni w
    `travels.notes` z zachowaniem oryginalnej notatki o kosztach, oryginalne
    `reflections`/`amount` nietknięte). Brak zmian kodu aplikacji.

- 2026-12-30: zweryfikowano, naprawiono i w pełni rozbudowano w bazie Neon
  9-dniową podróż **`#39` Gran Canaria z Agnieszką i Romanem** (`2019-05-30`–
  `2019-06-07`, `Wakacje`, Jarek `#1`, Hania `#2`, Roman `#15`, Agnieszka `#16`,
  ocena `4.0`, koszt `9 632,30 PLN`, 2 loty, `is_description_complete = false`,
  przeniesiona w `TRAVELS_BACKLOG.md` z 3C do **2A** oraz zdjęta z listy braków
  lotniskowych 4A po potwierdzeniu `WAW`; łącznie w bazie **`1 570`** aktywnych
  lokalizacji; **`0`** niekompletnych lokalizacji w całym drzewie Gran Canarii
  `44/44`; `60` aktywnych podróży: `28` kompletnych, `12` gotowych szkieletów,
  `20` niegotowych w bazie, `49` spoza bazy; `31` odwiedzonych krajów; backup
  `scratch/backup_grancanaria39_before.json` i snapshot
  `scratch/after_grancanaria39_snapshot.json`):
  - Materiał zweryfikowano na bazie **Gmaila** (Rainbow Tours umowa `3625881`,
    czarter Enter Air `ENT1535` / `SP-ENV` **WAW ↔ LPA**, `START Parking`
    `R-971940`, Booking `3048501242` `Cichy Apartament na Nowym Świecie`,
    `LABRANDA Riviera Marina` 4* AI w Playa del Cura, CICAR `T92PE` — biały
    SEAT Leon ST `6060 KLV`), **zdjęć Jarka w iCloud Photos** (`774` pliki z
    pełnym GPS), **zdjęć Hani w Google Photos** (`~560` plików z `H P`) oraz
    **OSM Overpass/Nominatim**.
  - Naprawiono istniejące dane i braki Gran Canarii:
    - Rozwiązano zagadkę **`#535 Palmitos Park`** (`64,00 EUR` online
      `Www.palmitospark.es` = dokładnie 2 bilety normalne; `0` zdjęć zarówno u
      Jarka, jak i u Hani przy w pełni domkniętych lukach czasowych) — za zgodą
      użytkownika odpięto `tl=494` z `#39` i oznaczono `#535` soft-delete
      (`deleted_at`), odnotowując w `travels.notes` jako bilety prezentowe dla
      Agnieszki i Romana (podobnie jak rejs żółtą łodzią podwodną `Atlántida`
      `05.06`, którym płynęli tylko oni).
    - Skorygowano 3-dniowe opóźnienie księgowań Revolut na faktyczne daty wizyt
      z zachowaniem 100% oryginalnych notatek (`#531 Cactualdea Park` `05.06` →
      `02.06`, `#533 Restaurante El Cactus` `06.06` → `03.06`, `#537
      Restaurante Asador Grill El Almendro` `07.06` → `04.06`).
    - Poprawiono błędny GPS w **`#533 Restaurante El Cactus`** (z Playa del
      Inglés na `Cactus Faro` przy Paseo del Faro `27.73579, -15.59624`,
      potwierdzone zdjęciem paelli Hani `27.7359, -15.5965`) oraz w **`#537
      Restaurante Asador Grill El Almendro`** (na `27.99215, -15.61505` w
      Tejedzie); uzupełniono puste opisy i metryczki w **`#530 La Aldea de San
      Nicolás`** i **`#536 Tejeda`**, ustandaryzowano `#532` i `#534` oraz
      podpięto całą hierarchię (w tym `#1540 LPA`) pod nową wyspę **`#1564 Gran
      Canaria`**.
  - Dodano **40 nowych kompletnych lokalizacji** (`#1564`–`#1603`: `4` w
    Warszawie, `36` na Gran Canarii; 0 braków GPS/opisów/metryczek) i podpięto
    **48 wpisów / 45 unikalnych miejsc** (**9/9 dni**, `0` duplikatów
    `visit_order`, `0` braków GPS, `45/48` nowych wpisów z pustym
    `travel_locations.notes` na osobiste opisy Jarka, pełna logistyka i spis 9
    dni w `travels.notes`, oryginalne `reflections`/`rating`/`amount`
    nietknięte). Brak zmian kodu aplikacji.

- 2026-12-29: przeprowadzono przekrojowy audyt i uporządkowanie lotnisk w bazie
  Neon (weryfikacja z **Gmaila** i **OSM Overpass**, backup przed zmianą
  `scratch/backup_airports_before.json`, snapshot po zmianie
  `scratch/after_airports_snapshot.json`; łącznie w bazie **`1 531`** aktywnych
  lokalizacji, w tym **`73`** lotniska typu `lotnisko` — `0` braków GPS/opisów/
  metryczek; wszystkie **`44/44`** aktywne podróże lotnicze w bazie mają już
  podpięte lotniska; liczba odwiedzonych krajów pozostała niezmieniona = `31`,
  bez sztucznego zawyżania przez tranzyty):
  - Dodano **4 nowe kraje** do słownika `countries` pod węzły tranzytowe:
    `Malezja` (`#49`), `Zjednoczone Emiraty Arabskie` (`#50`), `Dania` (`#51`),
    `Egipt` (`#52`).
  - Dodano **43 nowe kompletne lotniska** (`#1521`–`#1563`, ze zweryfikowanym
    WGS-84 GPS, dwuakapitowymi opisami i pełnymi metryczkami `notes`):
    - **7 tranzytowych** (wzorzec `#1178 SVO` — niepodpięte w `travel_locations`,
      widoczne na mapie, odnotowane w `travels.notes`, gotowe pod przyszłą
      flagę `is_transit`): `CDG` Paryż (`#1521`, z `#66`), `KUL` Kuala Lumpur
      (`#1522`, z `#66`), `FRA` Frankfurt (`#1523`, z `#66`), `DXB` Dubaj
      (`#1524`, z `#17`), `CPH` Kopenhaga (`#1525`, z `#65`), `HRG` Hurghada
      (`#1526`, z `#41`) i `ISL/IST` Stambuł-Atatürk (`#1527`, z `#42`).
    - **28 lotnisk dla istniejących podróży w bazie**: `KTW` (`#1528`), `WRO`
      (`#1529`), `BRU` (`#1530`), `ZAD` (`#1531`), `BGY` (`#1532`), `STN`
      (`#1533`), `SVQ` (`#1534`), `CIA` (`#1535`), `FCO` (`#1536`), `SXF/BER`
      (`#1537`), `MAD` (`#1538`), `SCQ` (`#1539`), `LPA` (`#1540`), `MLE`
      (`#1541`), `VAM` (`#1542`), `JTR` (`#1543`), `SUF` (`#1544`), `OPO`
      (`#1545`), `PDL` (`#1546`), `FLW` (`#1547`), `PMO` (`#1548`), `TPS`
      (`#1549`), `TGD` (`#1550`), `DTM` (`#1551`), `SMI` (`#1552`), `HER`
      (`#1553`), `BKK` (`#1554`), `MBA` (`#1555`).
    - **8 niepodpiętych lotnisk z backlogu** (do podpięcia przy dopisywaniu
      wycieczek z sekcji 3E): `VAR` Warna (`#1556`), `TFN` Teneryfa-Północ
      (`#1557`), `KGS` Kos (`#1558`), `RHO` Rodos (`#1559`), `CFU` Korfu
      (`#1560`), `NAP` Neapol (`#1561`), `BRI` Bari (`#1562`), `BCN` Barcelona
      (`#1563`).
  - Podpięto **115 nowych wpisów lotniskowych** w `travel_locations` (w tym
    powrót przez `BRU` w `#1 Lizbona Hani i Jarka`), ustawiono
    chronologiczną kolejność (`visit_order`) w **34 dniach** (w tym poprawiono
    kolejność istniejących miejsc w `#1` Lizbona/Bruksela, `#9` Stansted/
    Sewilla, `#38` Madryt, `#6` Malaga, `#56` Sycylia 55) oraz zaktualizowano
    notatki lotnicze w **29 podróżach** (`#1`, `#4`, `#5`, `#6`, `#7`, `#8`,
    `#9`, `#12`, `#13`, `#17`, `#21`, `#23`, `#24`, `#27`, `#28`, `#30`, `#32`,
    `#34`, `#36`, `#37`, `#38`, `#39`, `#40`, `#41`, `#42`, `#55`, `#56`, `#63`,
    `#64`, `#66`).
  - Zapisano w nowej sekcji **4** pliku `TRAVELS_BACKLOG.md` kontrolną listę
    **7 podróży** z brakującym jeszcze polskim lotniskiem wylotu (lub lotami
    wewnętrznymi na Azorach `#24`) oraz zestawienie niepodpiętych lotnisk
    backlogowych i tranzytowych. Brak zmian kodu aplikacji.

- 2026-12-29: zweryfikowano, poprawiono i w pełni rozbudowano w bazie Neon
  11-dniową podróż **`#2` Helsinki, Tallin i Tartu** (`2025-07-18`–`2025-07-28`,
  11 dni / 10 nocy, `Wakacje`, Jarek `#1` + Hania `#2`, ocena `4.5`, koszt
  `17 296,96 PLN`, 2 loty, `is_description_complete = false`, przeniesiona w
  `TRAVELS_BACKLOG.md` z 3B do **2A**; łącznie w bazie `1 488` aktywnych
  lokalizacji; `0` niekompletnych lokalizacji w całej Finlandii i Estonii;
  `60` aktywnych podróży: `28` kompletnych, `11` gotowych szkieletów, `21`
  niegotowych w bazie, `49` spoza bazy; backup
  `scratch/backup_helsinki2_before.json` i snapshot
  `scratch/after_helsinki2_snapshot.json`):
  - Materiał zweryfikowano na bazie **Gmaila** (Ryanair `XM94WI` `FR9318`/
    `FR9317` **WMI ↔ HEL**, `1 661,37 PLN`, po zmianie rozkładu z 20.03.2025;
    `Lider Parking Modlin` `PC85388726`; `AXA Assistance` `4571581896`,
    `187,04 PLN`; promy `Eckerö Line` `17240086` `M/S Finlandia`, `102,00 EUR`
    w obie strony; pociągi `Elron` Tallin ↔ Tartu; 4 faktyczne noclegi
    Booking: `Hotel Bastian` `4878092312` `€409,50`, `Hygge Home` w Tartu
    `4478886108` `€175,50`, `Lovely studio 5 min walk from Old Town and
    seaside` przy `Roseni 12` w Tallinie `4903487594` `€243,00`, `Clarion Hotel
    Helsinki Airport` `4614411429` `€156,60`; rezerwacja w gwiazdkowej
    `Restaurant Grön` `56423002` `19.07` oraz rachunki Uber/Bolt), **zdjęć
    Jarka w iCloud Photos** (18–28.07.2025 z pełnym GPS), **zdjęć Hani w
    Google Photos** (`Udostępnione przez H P`) oraz **OSM Nominatim**.
  - Naprawiono wszystkie błędy, duplikaty i braki w Finlandii i Estonii:
    - Rozwiązano zagadkę **`#597 Clarion Hotel Helsinki`** z 24.12 (`Nor -
      Clarion Vaanta, Helsinki / 119,70 EUR`): to dachowa restauracja
      **`Restaurant NÒR (Clarion Hotel Helsinki Airport)`** w Vantaa (`27.07`
      wieczór) — zmieniono nazwę, typ (`restauracja`), rodzica (`Vantaa`), GPS
      (`60.31644, 24.96905`), dodano dwuakapitowy opis i metryczkę z
      zachowaniem wpisu Revolut.
    - Usunięto z trasy `#2` i oznaczono soft-delete (`deleted_at`) anulowaną/
      zastąpioną rezerwację **`#652 Cozy Studio Apartments 47`** (Booking
      `4607672988`, `21–28.07`, zastąpioną podziałem na Tartu + `Roseni 12` w
      Tallinie + `Clarion Airport`).
    - Uzupełniono brakujące dwuakapitowe opisy i metryczki w `#591 Scandinavia
      Cafe` (w *Starej Hali Targowej*), `#592 Enchanté Café` (`Eerikinkatu 9`)
      oraz ustandaryzowano `#6 Helsinki`, `#7 Suomenlinna`, `#241 Tartu`,
      `#594 Werner Café-Lounge` (przepięto `#589 Viaporin Deli & Café` pod
      `#7 Suomenlinna` i `#651 Clarion Hotel Helsinki Airport` pod `Vantaa`).
    - Skorygowano 1-dniowe opóźnienie księgowań dla wszystkich **9 transakcji
      Revolut** (`#590 Cafe Java` i `#589 Viaporin Deli` → `19.07`, `#592
      Enchanté`, `#591 Scandinavia Cafe` i `#593 Café Ursula` → `20.07`, `#594
      Werner` → `22–23.07`, `#595 Reval Café` w Kvartal w Tartu → `24.07`,
      `#596 Kanuti Ramen Bar` → `26.07`, `#597 Restaurant NÒR` → `27.07`),
      zachowując 100% oryginalnych notatek Revolut/Booking (`11` wpisów;
      wyczyszczono `"Tbd"` przy Suomenlinnie).
  - Dodano **75 nowych kompletnych lokalizacji** (`#1446`–`#1520`: `28` w
    Finlandii, `18` w Tartu, `29` w Tallinie; 0 braków GPS/opisów/metryczek,
    pełna hierarchia) i podpięto **109 wpisów / 90 unikalnych miejsc** (z
    istniejącym `#1243 WMI`, **11/11 dni**, `0` braków GPS, `98/109` nowych
    wpisów z pustym `travel_locations.notes` na osobiste opisy Jarka, pełna
    logistyka i spis 11 dni w `travels.notes`, oryginalne `reflections`/
    `rating`/`amount` nietknięte). Ponadto dodano prefiksy `[...]` do 8
    nieoznaczonych czatów projektu. Brak zmian kodu aplikacji.

- 2026-12-28: dodano w bazie Neon nową, pełną wycieczkę ramową **`#72` Malta
  i Gozo** (`2018-09-30`–`2018-10-07`, 8 dni / 7 nocy, `Wakacje`, Jarek `#1` +
  Hania `#2`, 2 loty, `is_description_complete = false`, przeniesiona w
  `TRAVELS_BACKLOG.md` z 3E do **2A**; łącznie w bazie `1 414` aktywnych
  lokalizacji — `1 197` w pełni kompletnych `84,7%`, niekompletnych w
  `/api/locations/todo` spadło z `236` do **`217`**, `not_visited` z `80` do
  `62`, `missing_address` z `133` do `127`, `missing_notes` z `88` do `87`;
  `60` aktywnych podróży: `28` kompletnych, `10` gotowych szkieletów, `22`
  niegotowe w bazie, `49` spoza bazy; backup `scratch/backup_malta_before.json`
  i snapshot `scratch/after_malta_snapshot.json`):
  - Materiał zweryfikowano na bazie **Gmaila** (Ryanair `CZUPXG` `FR5208`/
    `FR5207` **GDN ↔ MLA**, `1 211,43 PLN`, `30.09–07.10`; AXA Travel `136,68
    PLN`; Booking `1390486363` `Sunset Seaview Apartments` na Gozo `03–05.10`),
    **zdjęć Jarka w iCloud Photos** (`1 134` pliki z pełnym GPS) oraz **zdjęć
    Hani w Google Photos** (`99` ujęć z iPada, w tym przedwyjazdowe zdjęcie
    profilu rodziny goszczącej `Easy SL Host Family` — **Juanita Zarb Grech,
    148 Merchant Street, Valletta**, a także `Dolne Ogrody Barrakka`, `Siege
    Bell`, `Wiatrak Ta' Kola`, `Bazylika w Xagħra` i `The Granaries` we
    Florianie) oraz **OSM Nominatim/Overpass**.
  - Naprawiono **100% dotychczasowych braków Malty (`18` → `0` niekompletnych
    na `65` miejsc)** plus bonusowo **`#76 Gdańsk`** (brak opisu, notatek i
    błędny GPS ze Świbna poprawiony na `54.34829, 18.65402`):
    - Uzupełniono brakujące dwuakapitowe opisy i metryczki (`missing_address`)
      w 5 miejscach: `#500 La Sfoglia`, `#504 Vinum Wine Bar & Bistro`, `#510
      Horizon Restaurant`, `#512 Ggantija`, `#515 Ortygia Food Experience`.
    - Ustandaryzowano 4 kolejne (`#499 Valletta`, `#502 Wignacourt Museum`,
      `#509 Marsalforn`, `#511 Xaghra` — ostatnie dwa przepięte pod nowe
      `Gozo`).
    - Rozwiązano zagadkę `#505 Gululu Restaurant` (`Gululu-kcina Maltija,
      Valletta` w Revolut + zdjęcia z 01.10 w hali `Is-Suq tal-Belt`):
      przepięto `#505` spod `#906 St. Julian's` pod `#499 Valletta` z GPS
      `35.89783, 14.51453`, a pusty artefakt `#906 St. Julian's` oznaczono
      soft-delete (`deleted_at`), analogicznie do artefaktów ze Sztokholmu.
    - Skorygowano 2–3-dniowe opóźnienie księgowań Revolut na rzeczywiste daty
      wizyt ze zdjęć (zachowując 100% wpisów Revolut w `locations.notes`).
  - Dodano **48 nowych kompletnych lokalizacji na Malcie i Gozo**
    (`#1398`–`#1445`, `country_id = 15`, 0 braków GPS/opisów/metryczek, pełna
    hierarchia) i podpięto **81 wpisów / 67 unikalnych miejsc** (z `#76 Gdańsk`
    i `#776 GDN`, **8/8 dni**, `0` braków GPS, wszystkie `travel_locations.notes`
    puste `0/81` na osobiste opisy Jarka, pełna logistyka i spis 8 dni w
    `travels.notes`, `reflections`/`rating`/`amount` do uzupełnienia przez
    Jarka). Brak zmian kodu aplikacji.

- 2026-12-28: zbudowano w bazie Neon pełny, zweryfikowany szkielet 12-dniowej
  podróży **`#20` Dookoła Azerbejdżanu z Kubą** (`2024-04-19`–`2024-04-30`,
  `Wakacje`, Jarek `#1`, Hania `#2`, Kuba `#3`, ocena `5.0`, koszt
  `19 947,03 PLN`, 2 loty, `is_description_complete = false`, przeniesiona w
  `TRAVELS_BACKLOG.md` z 3D do **2A**; łącznie w bazie `1 367` aktywnych
  lokalizacji; 59 aktywnych podróży: 28 kompletnych, 9 gotowych szkieletów,
  22 niegotowe w bazie; backup `scratch/backup_azerbaijan20_before.json` i
  snapshot `scratch/after_azerbaijan20_snapshot.json`):
  - Materiał bazowy zebrano ze **zdjęć Jarka w iCloud Photos** (959 plików z
    pełnym GPS z iPhone'a, 19–30.04.2024), a następnie zweryfikowano kolejność
    i uzupełniono nazwy/miejsca ze **zdjęć Hani w Google Photos** (`Udostępnione
    przez H P`), **Gmaila** (PLL LOT `LO721`/`LO722` **WAW ↔ GYD** `TV6FKH` i
    `SHAWUP`, parking `Park for you / Parklot #535982`, e-wizy ASAN, polisa
    Warta `910100436884`, pociągi Kuby GDN↔BYD) oraz **OpenStreetMap
    Nominatim/Overpass**.
  - Dodano **75 nowych kompletnych lokalizacji w Azerbejdżanie** (`#1323`–`#1397`,
    `country_id = 28`, 0 braków GPS/opisów/metryczek, pełna hierarchia):
    - **Baku i Półwysep Apszeroński (33):** `Baku`, `GYD`, `Apartament w Baku
      (Rəşid Behbudov 144B)`, `Dolma Restaurant`, `Państwowy Teatr Lalek w
      Baku`, `Bulwar w Baku`, `Stare Miasto w Baku (İçərişəhər)`, `Baszta
      Dziewicza`, `Park im. Heydəra Əliyeva`, `Yanardağ`, `Świątynia Ognia
      Atəşgah`, `Highland Park`, `Pomnik Męczenników Tureckich`, `Flame Towers`,
      `Kolejka linowo-terenowa w Baku`, `Mała Wenecja`, `Narodowe Muzeum
      Dywanów`, `Dəniz Mall`, `Ogród Filharmonii`, `Plac Bazarowy`, `Çay Bağı
      145`, `Muzeum Literatury im. Nizamiego`, `Park Nizamiego`, `Meczet
      Bibiheybət`, `Qaynana Restaurant`, `Brama Gosha Gala`, `Pałac
      Szirwanszachów`, `Plac Fontann`, `Rosyjski Teatr Dramatyczny`, `Park
      Mołokański`, `the BRONX COFFEE & BAR`, `Düşbərə Restaurant`, `Teatr
      Pieśni im. Rəşida Behbudova`.
    - **Południe / Góry Tałyskie (8):** `Siyavar`, wieś górska `Sım` (nocleg
      21–22.04, UAZ `90-HT-273`), `Wodospad Şırhal`, `Yanar Bulaq` (Ərçivan),
      `Astara`, `Bulwar w Astarze`, `Park Narodowy Hirkan`, `Baba Nənə Çayı`.
    - **Zachód i Kaukaz (20):** `Pirsaat Baba`, `Qəbələ`, `Rus Meşəsi Restoran`,
      `Tufandağ Mountain Resort`, `Gabala Shooting Club`, `Jezioro Nohur`,
      `Nohur Göl Restoran`, `Vəndam` (nocleg 24–25.04), `Laza (Qəbələ)`, `Laza
      Qartalı`, `Kiş`, `Świątynia Albańska w Kiş`, `Şəki`, `Twierdza w Şəki`,
      `Cerkiew Trzech Świętych / Muzeum Sztuki Ludowej`, `Pałac Chanów
      Szekijskich`, `ABAD Ceramics & Applied Arts Center`, `Górny Karawanseraj`,
      wieś rodziców przewodnika Ibry `Kiçik Dəhnə` (nocleg 25–26.04), `Wodospad
      Yeddi Gözəl`.
    - **Qobustan (3):** `Park Narodowy Qobustan`, `Muzeum Qobustan`, `Wulkany
      błotne Dashgil`.
    - **Północ (11):** `Beş Barmaq ProCoffee`, `Góry Cukierkowe (Xızı)`, `Quba`,
      `Las Qəçrəş`, `Qımılqazma`, `Qrızdəhnə` (przesiadka na białą Ładę Nivę),
      `Xınalıq`, `Muzeum Historyczno-Etnograficzne w Xınalıq`, `Qırmızı Qəsəbə`,
      `Mykwa w Qırmızı Qəsəbə`, `Sześciokopułowa Synagoga`.
  - Podpięto **89 wpisów / 77 unikalnych miejsc** (z istniejącą `Warszawą #265`
    i `Lotniskiem Chopina #896`, **12/12 dni**, 0 braków GPS, wszystkie
    `travel_locations.notes` puste `0/89` na osobiste opisy Jarka, pełna
    logistyka i spis 12 dni w `travels.notes`, oryginalne `reflections`
    nietknięte). Brak zmian kodu aplikacji.

- 2026-12-27: zweryfikowano nowy przepływ ze zdjęciami Jarka w **iCloud Photos**
  (`icloud.com/photos`, iPhone z pełnym GPS) — domknięto i doprecyzowano **trzy
  podróże** w bazie Neon (łącznie `1 292` aktywne lokalizacje; 59 aktywnych
  podróży: 28 kompletnych, 8 gotowych szkieletów, 23 niegotowe w bazie):
  - **`#16` Jarek i Olga w Sztokholmie** (`2024-07-25`–`2024-07-28`, 4 dni,
    `Wakacje`, Jarek `#1` + Olga `#4`, ocena `5.0`, koszt `5 147,38 PLN`,
    `is_description_complete = false`, przeniesiona w `TRAVELS_BACKLOG.md` z 3B
    do **2A**; backup `scratch/backup_stockholm16_before.json`):
    - Z Gmaila (Wizz Air `YJKISZ` **GDN ↔ ARN**, `480 PLN`, `Flygbussarna`,
      `Booking 4491549748` `Best Western Kom Hotel Stockholm`, rejs Strömma
      `ZAJI89` `Under the Bridges of Stockholm`, bilety `Skansen` `1192528`)
      i iCloud Photos z pełnym GPS dodano **21 nowych kompletnych lokalizacji**
      (`#1302`–`#1322`, w tym `ARN`, `Best Western Kom Hotel Stockholm`,
      `Solna` + `Strawberry Arena (Friends Arena) — 18. południk wschodni 18°E`
      z GPS `59.37309, 17.99992`, `Gamla Stan`, `Stortorget`, `Mårten Trotzigs
      gränd`, `Riddarholmen`, `Stacja metra Stadion`, `Kungsträdgården`,
      `Strömkajen`, `Djurgården`, `Gröna Lund`, `Hötorgshallen`, `Södermalm`,
      `Monteliusvägen`, `Zamek Królewski`, `Belgian Bakery`, `Café Schweizer`,
      `Taco Bar`, `Cityterminalen`).
    - Rozwiązano wszystkie wątpliwości z 24.12 i z importu Revolut: `#634
      Mamaokami` potwierdzono jako **`MamaWolf (Mamaokami)`** (`Timmermansgatan
      15`, Södermalm, `59.31888, 18.05993`, 27.07 wieczór), `#630 CH Thai Asia
      Mat` i `#632 Oooh Gelato` potwierdzono jako stoiska na `#623 Streetfood
      Festival Stockholm` w Anna Lindhs park (`26.07`), `#627 Le Mirage` jako
      butik przy `Västerlånggatan 29` (`28.07`), a 3 puste artefakty adresów
      firmowych (`#629 Furusund`, `#631 Ekerö`, `#633 Nacka Strand`) oznaczono
      soft-delete (`deleted_at`).
    - Skorygowano opóźnienia księgowania Revolut na właściwe dni wizyt z
      zachowaniem nietkniętych wszystkich 16 dotychczasowych notatek Revolut w
      `travel_locations.notes` (26 nowych wpisów z pustym `notes`) — łącznie
      **42 wpisy / 38 unikalnych miejsc, 4/4 dni, 0 braków GPS**.
  - **`#61` Deszczowe i chłodne Brindisi** (`2026-02-10`–`2026-02-14`, 5 dni,
    `Wakacje`, Jarek `#1` + Hania `#2`, ocena `4.0`, koszt `4 276,68 PLN`,
    `is_description_complete = false`, przeniesiona w `TRAVELS_BACKLOG.md` z 3C
    do **2A**; backupy `scratch/backup_brindisi61_before.json` i
    `backup_brindisi61_before_icloud_refine.json`):
    - Najpierw zbudowano szkielet z Gmaila (Wizz Air `YW658T` **WMI ↔ BDS**,
      `568,09 PLN` z `Lider Parking Modlin`, `Booking 6395261392` `Bed and
      Breakfast Station`) i Google Photos Hani, a następnie zweryfikowano go
      ze zdjęciami Jarka w iCloud Photos (iPhone 13 z GPS): dodano łącznie
      **43 nowe kompletne lokalizacje** (`#1243`–`#1285`, m.in. `WMI`, `BDS`,
      `Taranto`, `My Poké (Poke U Poke)`, `Piazza del Ferrarese`, `Teatro
      Margherita`, `Castello Normanno-Svevo di Bari`, `Bar Europa Bistrot`,
      `La Locanda del Porto`, `FAO 37`, `Bar Ausonia`, `Nicanto`, `Tempio
      Dorico`), wzbogacono 5 istniejących (`#321`, `#323`, `#332`, `#603 Bar
      Betty` + GPS, `#605 Cafe Do Mar` + GPS) i poprawiono adres `Caffè
      Continental 33` (`Corso Umberto I 33`).
    - Skorygowano 1-dniowe opóźnienia księgowania Revolut dla `#603 Bar Betty`
      (`12.02` → `11.02`) i `#605 Cafe Do Mar` (`14.02` → `13.02`), zachowując
      nietknięte wszystkie 4 dotychczasowe notatki w `travel_locations.notes`
      (osobisty opis przy `#332` + 3 surowe wpisy Revolut) oraz puste `notes`
      dla wszystkich 52 nowych wpisów — łącznie **56 wpisów / 50 unikalnych
      miejsc, 5/5 dni, 0 braków GPS**.
  - **`#65` Grosseto, Piza i … finanse** (`2026-10-08`–`2026-10-10`, 3 dni,
    `Project ITALY`, samotny wyjazd Jarka `#1`, 4 loty, `is_description_complete
    = false`, przeniesiona w `TRAVELS_BACKLOG.md` z 3D do **2A**; backup
    `scratch/backup_grosseto65_before.json`):
    - Z Gmaila i iCloud Photos (iPhone 17 Pro Max z pełnym GPS) odtworzono całą
      trasę: loty **SAS** (Mytrip `1151-116-470`, `1 036,12 PLN`, **GDN ↔ CPH
      ↔ PSA**, w tym powrotne `SK 0698` i `SK 753`; tranzytowe lotnisko
      Kopenhaga `CPH` celowo niepodpięte jako kraj odwiedzony i odnotowane w
      `travels.notes`), nocleg `La Locanda Chic B&B` (`Booking 5683006204`,
      `Via Goffredo Mameli 3`, `151 EUR`), spotkanie finansowe/hipoteczne
      `09.10` o `16:00` przy `Via Tripoli 109/A` (Matteo Evangelisti, Katarzyna
      Malinowska), pociąg powrotny Trenitalia `Regionale 18300` (`10.10`,
      `Grosseto 11:37 → Pisa Centrale 13:29`, `15,10 EUR`).
    - Wykorzystano **17 istniejących lokalizacji** (Gdańsk, GDN, Piza, PSA,
      Grosseto, `Trattoria Da Maria`, zabytki Grosseto i Pizy z `#70`) i dodano
      **16 nowych kompletnych lokalizacji** (`#1286`–`#1301`: `La Locanda Chic
      B&B`, `Basilica del Sacro Cuore di Gesù`, `Piazza Fratelli Rosselli`,
      `Bar La Vasca dal 1966`, `Essenza`, `Hashtag Cafè`, `Osteria del Mercato`,
      `Pasticceria Corsini`, `Pisa Centrale`, `Mural Tuttomondo`, `Corso Italia
      w Pizie`, `Chiesa di San Michele in Borgo`, `Chiesa di San Sisto`,
      `Osteria I Santi`, `Cavalieri Specialty Coffee`, `Chiesa di Santa Maria
      della Spina`) — łącznie **38 wpisów / 33 unikalne miejsca, 3/3 dni, 0
      braków GPS**, puste `travel_locations.notes` (`0/38`) na osobiste opisy
      Jarka, pełna logistyka i spis dni w `travels.notes`. Brak zmian kodu
      aplikacji.

- 2026-12-26: utworzono w bazie Neon ramowy rekord nowej podróży `#71`
  (**Wyprawa na Kubę**, `2016-02-05`–`2016-02-22`, 18 dni, `Wakacje`, ocena
  `4.5`, loty `4`, `has_photo_album = true`, koszt `0.00 PLN`,
  `is_description_complete = false`, `reflections = NULL`, puste
  `travel_locations.notes`; uczestnicy: Jarek `#1`, Hania `#2`, Ania Rzeszko
  `#18`, Marek Rzeszko `#19`):
  - Dodano kraj **Kuba** (`#48`) w tabeli `countries`.
  - Dodano niepodpięte lotnisko tranzytowe **Port lotniczy Moskwa-Szeremietiewo
    (Sheremetyevo International Airport)** (`#1178`, `lotnisko`, `Rosja #8`,
    GPS `55.97609, 37.42380`, pełny opis i metryczka) — celowo bez podpięcia do
    `#71` (`0` wizyt dla Rosji w statystykach), gotowe na przyszłą flagę
    `is_transit`; przesiadki WAW↔SVO↔HAV odnotowane w `travels.notes`.
  - Dodano **19 kompletnych lokalizacji na Kubie** (`#1179`–`#1197`, 0 braków
    GPS, dwuakapitowe opisy `address`, metryczki `notes`, hierarchia):
    `Hawana` (`#1179`), `Port lotniczy Hawana im. José Martí` (`#1180`, pod
    `Hawana`), `Palma Rubia` (`#1181`), `Viñales` (`#1182`), `Playa Larga`
    (`#1183`), `Playa Girón` (`#1184`), `Cienfuegos` (`#1185`), `Playa Rancho
    Luna` (`#1186`, pod `Cienfuegos`), `El Nicho` (`#1187`), `Trinidad`
    (`#1188`), `Torre de Manaca Iznaga` (`#1189`, pod `Trinidad`), `Finca
    Guachinango` (`#1190`, pod `Trinidad`), `Playa Ancón` (`#1191`, pod
    `Trinidad`), `Santiago de Cuba` (`#1192`), `Gran Piedra` (`#1193`, pod
    `Santiago de Cuba`), `Cafetal La Isabelica` (`#1194`, pod `Santiago de
    Cuba`), `Castillo de San Pedro de la Roca (Castillo del Morro)` (`#1195`,
    pod `Santiago de Cuba`), `El Verraco` (`#1196`, pod `Santiago de Cuba`)
    oraz `Varadero` (`#1197`).
  - Podpięto **75 wpisów / 65 unikalnych miejsc** (z istniejącą `Warszawą #265`
    i `Lotniskiem Chopina #896`, 18/18 dni pokrytych zakresem ramowej trasy)
    oraz zapisano spis dni, lotów i sekcję przewodniczki **Carolina Núñez
    Cuesta** w `travels.notes` (backupy w `scratch/`).
  - `2016-02-06` (Hawana — dzień 1): dodano 3 kompletne lokalizacje ze
    zweryfikowanym WGS-84 GPS (`#1198`–`#1200`) i podpięto do `#71`
    (`visit_order` 3–5 po `HAV` i `Hawana`): `Stare Miasto w Hawanie (La Habana
    Vieja)` (`#1198`, `dzielnica`, pod `Hawana`, `23.13610, -82.35293`), `Casa
    Azul (Azul Habana)` (`#1199`, `apartament`, Calle Habana 54, pod `#1198`,
    `06.02–09.02`, `23.14239, -82.35519`) oraz `El del Frente` (`#1200`,
    `restauracja`, Calle O'Reilly 303, pod `#1198`, `23.13927, -82.35329` —
    spotkanie z przewodniczką Caroliną Núñez Cuestą); odnotowano noc spędzoną
    na lotnisku Moskwa-Szeremietiewo.
  - `2016-02-07` (Hawana — dzień 2): dodano 27 kompletnych lokalizacji ze
    zweryfikowanym WGS-84 GPS OSM (`#1202`–`#1228`) i podpięto 28 wizyt dnia
    (`visit_order` 1–28, w tym ponowne `El del Frente #1200`): rano samodzielny
    spacer po `La Habana Vieja` (`Plaza de la Catedral`, `Archikatedra
    Niepokalanego Poczęcia NMP w Hawanie`, `Pomnik Antonio Gadesa`, `Plaza de
    Armas`, `Palacio de los Capitanes Generales (Casa de Gobierno)`, drewniana
    `Calle de Madera (Calle Tacón)`, `Castillo de la Real Fuerza`, `El
    Templete`, `Hotel Ambos Mundos`, `Café Bohemia`, `Restaurante Paladar El
    Cubano` przy Muralla 309); po południu zwiedzanie z Caroliną (`El Malecón`
    z widokiem na El Morro, `Pomnik Francisco de Mirandy`, `Parque 13 de
    Marzo`, `Muzeum Rewolucji`, `Sloppy Joe's Bar`, `Pomnik José Martíego w
    Parque Central`, `El Capitolio`, `Palacio de los Condes de Jaruco`, `Plaza
    Vieja`, `Antigua Cámara de Representantes`, `Casa Gaia`, `Coche Mambí`,
    `Plaza de San Francisco de Asís`, `Terminal Sierra Maestra`, `Convento de
    San Francisco de Asís`, `Pomnik Fray Junípero Serry` oraz ponownie `El del
    Frente`).
  - `2016-02-08` (Hawana — dzień 3): dodano 14 kompletnych lokalizacji ze
    zweryfikowanym WGS-84 GPS OSM (`#1229`–`#1242`) i podpięto 19 wizyt dnia
    (`visit_order` 1–19, w tym 5 ponownych): `Droguería Johnson`, ponownie
    `Plaza Vieja`, ulice `Calle Mercaderes`, `Calle Santa Clara`, `Calle San
    Ignacio`, `Mercado Artesanal San José (Almacenes San José)`, `Restaurante
    Los Nardos`, `Parque de la Fraternidad` (objazd zabytkowym samochodem),
    `Barrio Chino`, `Plaza de la Revolución`, `Vedado`, `Calle 23 (La Rampa)`
    (wypożyczenie białego chińskiego BYD na objazd po Kubie), ponownie `El
    Malecón`, `Ambasada Stanów Zjednoczonych w Hawanie`, `Hotel Nacional de
    Cuba`, ponownie `Plaza de la Catedral`, `El Templete`, zwiedzanie `Castillo
    de la Real Fuerza` oraz wieczorem `Máximo Mojito Bar` (Calle Cuba 6).
  - Zaktualizowano `TRAVELS_BACKLOG.md` (59 aktywnych podróży w bazie: 28
    kompletnych, 5 gotowych szkieletów, 26 niegotowych w bazie — przeniesiono
    `Kuba` z 3E do 3B jako `#71`; 50 spoza bazy; łącznie 1 215 aktywnych
    lokalizacji). Następny krok w kolejnej sesji: uzupełnianie `#71` od dnia
    `2016-02-09` (wyjazd białym BYD z Hawany w kierunku `Palma Rubia` i
    `Viñales`). Brak zmian kodu aplikacji.

- 2026-12-24: wykonano losową partię 50 niekompletnych / nieustandaryzowanych
  miejsc w bazie Neon (uproszczone podejście: pewne rekordy zaktualizowane od
  razu, wątpliwe odłożone do wspólnej decyzji z użytkownikiem):
  - Zaktualizowano **48 z 50 miejsc** (dwuakapitowe opisy w `address`, pełne
    metryczki `notes` z `Nazwa:`/`Adres:`/`Region:`/`GPS:`/`Typ:`, zachowane
    100% wpisów Revolut/Booking/osobistych):
    - **11 nowych zweryfikowanych WGS-84 GPS**: `#196` (`Świątynia Odpoczywającego
      Buddy / Wat Pho`), `#648` (`Domus Viola in San Giovanni`), `#650` (`Żurawi
      Jar`), `#651` (`Clarion Hotel Helsinki Airport`), `#654` (`Mazarassai`),
      `#660` (`Pocanic's apartment` — punkt orientacyjny Tomići/Dobrota przy
      plaży Virtu), `#667` (`Poggiamico Guest House`), `#673` (`Casa BuonVento`),
      `#692` (`Marcelin Apartments Poznań`), `#694` (`Art Nouveau Centre`) oraz
      `#695` (`Campanile Varsovie / Warszawa`).
    - **3 korekty istniejącego GPS**: `#186` (`Voi` — korekta o **32,5 km** z
      centroidu okręgu w buszu na centrum miasta `-3.39328, 38.56353`), `#151`
      (`Cefalu` — ok. 550 m na historyczne centrum / Duomo `38.03981, 14.02359`)
      oraz `#341` (`Zamek Sarny` — ok. 144 m na budynek pałacu `50.54615,
      16.46255`). Poprawiono też literówkę wielkości litery w nazwie `#194`
      (`Wielki Pałac Królewski w Bangkoku`).
  - **2 miejsca wątpliwe pozostawione bez zmian na życzenie użytkownika (do
    późniejszej naprawy, z zapisanymi ustaleniami)**:
    - `#597` (`Clarion Hotel Helsinki`, Finlandia, `parent=Helsinki #6`, GPS
      `60.15968, 24.92202` — śródmiejski hotel przy `Tyynenmerenkatu 2`,
      Jätkäsaari): wpis pochodzi z Revolut `2025-07-28: Clarion Hotels / Nor -
      Clarion Vaanta, Helsinki / 119,70 EUR`, co nazwą terminala (`Vaanta`) i
      datą wymeldowania pokrywa się z **`#651 Clarion Hotel Helsinki Airport`**
      (`Taivastie 3, Vantaa`, Booking `2025-07-27 -> 2025-07-28`, nr
      `4614411429`, `€156.60`, ten sam wyjazd `#2 Helsinki, Tallin i Tartu`).
      Prawdopodobnie do scalenia do `#651` (dopisanie linii Revolut, usunięcie
      duplikatu wizyty z `#2`, soft-delete `#597`), chyba że była też wizyta w
      hotelu w Jätkäsaari.
    - `#634` (`Mamaokami`, Szwecja, `parent=Nacka Strand #633`, brak GPS, wyjazd
      `#16 Jarek i Olga w Sztokholmie`): Revolut `2024-07-28: Mamaokami Ab /
      Mamaokami Ab, Nacka Strand / 460,00 SEK`. `Fabrikörvägen 6, Nacka Strand`
      to wyłącznie adres rejestrowy spółki `MamaOkami AB`, prowadzącej japońską
      restaurację **MamaWolf** na Södermalm w Sztokholmie (`Timmermansgatan 15`,
      GPS `59.31888, 18.05993`, dawniej `Krukmakargatan`); jednocześnie
      niedziela `2024-07-28` była ostatnim dniem `Streetfood Festival Stockholm`
      (GPS `59.30920, 18.09901` — jak przy `#624 Kanto STHLM`). Do rozstrzygnięcia
      w przyszłości: restauracja `MamaWolf` na Södermalm czy stoisko na
      festiwalu street food (w obu wariantach przepięcie pod `Sztokholm #617`).
  - Stan aktywnych lokalizacji (`1 151`) po obu losowych partiach z 2026-12-24
    (łącznie przejrzano `100` miejsc: **96 zaktualizowanych**, **4 wątpliwe
    odłożone**):
    - **Partia 2 (kolejne 50 losowych miejsc — 48 zaktualizowanych, 2 wątpliwe
      odłożone)**:
      - **6 nowych zweryfikowanych WGS-84 GPS**: `#458` (`Terpsi N Oia`,
        Nikolaou Nomikou, Oia `36.46166, 25.37606`), `#663` (`UROCZY APARTAMENT
        GDAŃSK 5 Wzgórz`, rejon ul. K. Porębskiego `54.31874, 18.58022`), `#668`
        (`Le Camere di Mariú`, Via Damiani 39, Castellammare del Golfo
        `38.02427, 12.88336`), `#675` (`Matriz Guest House`, Rua de Medeiros
        Corrêa 10, Ribeira Grande `37.82410, -25.51784`), `#680` (`Hospedaje Los
        Rosales`, Av. de Logroño 130, Barajas, Madryt `40.47653, -3.58215`) oraz
        `#685` (`Villa Italiana`, ul. Morska 20, Gdynia `54.52350, 18.52114`).
      - **6 istotnych korekt istniejącego GPS**: `#200` (`Kanchanaburi` miasto —
        korekta o **54,5 km** z centroidu prowincji na miasto `14.02271,
        99.53232`), `#130` (`Benedict` Berlin — korekta o **8,27 km** z
        Prenzlauer Berg na `Uhlandstraße 49` w Wilmersdorf `52.49685,
        13.32393`), `#141` (`Kraków` — korekta o **4,58 km** na Rynek Główny
        `50.06150, 19.93711`), `#53` (`Marathokampos` — korekta o **2,7 km** z
        górskiej wsi na nadmorską `Votsalakia / Kampos Marathokampou` `37.70803,
        26.67107`, gdzie mieszkała Hania), `#237` (`Bydgoszcz` — korekta o
        **2,13 km** na Stary Rynek `53.12196, 18.00027`, z zachowaniem `Miasto
        rodzinne`) oraz `#179` (`Piazza dell'Esquilino` — korekta o **636 m** na
        właściwy plac przy Santa Maria Maggiore `41.89829, 12.49757` + poprawka
        literówki nazwy z `Piazza del'Esquilino`).
      - **2 naprawione hierarchie**: `#170` (`Schody Hiszpańskie`) podpięte pod
        `Rzym #161`, `#296` (`Kościół św. Mikołaja` / Chiesa Madre San Nicolò)
        podpięte pod `Avola #286`.
      - **2 miejsca wątpliwe z partii 2 pozostawione bez zmian do późniejszej
        naprawy (z zapisanymi ustaleniami)**:
        - `#633` (`Nacka Strand`, Szwecja, `dzielnica`, `parent=None`, GPS
          `59.31655, 18.15826`): brak własnych wizyt — jedyne podpięte dziecko
          to wątpliwe `#634 Mamaokami` (adres rejestrowy spółki `MamaOkami AB`).
          Jeśli w przyszłości `#634` zostanie przepięte pod `Sztokholm #617`,
          `#633 Nacka Strand` będzie pustym artefaktem do usunięcia/archiwizacji.
        - `#690` (`Casa Pedrada El Coso`, Saragossa, Hiszpania, Booking
          `2018-05-26 -> 2018-05-28`, nr `1092450811`, `€130`, brak podpiętej
          podróży i brak GPS): nazwa rezerwacji z 2018 r. wskazuje na centralną
          ulicę `Calle del Coso`, natomiast jedyny obecnie widoczny na
          Booking.com apartament `Casa Pedrada` mieści się po drugiej stronie
          Ebro przy `Calle Sobrarbe 9` (dzielnica `El Arrabal`, ~700–900 m
          dalej). Wymaga w przyszłości weryfikacji w mailu z rezerwacją z 2018 r.
    - **Bilans bazy po obu partiach (`1 151` aktywnych miejsc)**: **900** w
      pełni zgodnych ze schematem (`78,2%`, wzrost z `804` / `69,9%`), braki
      per pole: `GPS` `53` (z `70`), `address` `147` (z `198`), `notes` `91`
      (z `136`), łącznie z dowolnym brakiem `205` (z `289`). Backupy przed
      zmianą i raporty w katalogu scratch sesji
      (`backup_random50_20261224.json`, `backup_random50_batch2_20261224.json`).
      Brak zmian kodu aplikacji.

- 2026-12-23: domknięto pełny szkielet 16-dniowej podróży `#67` (**Pastuszaki na
  Bali**, `2016-10-27`–`2016-11-11`, **74 wpisy / 61 unikalnych miejsc**,
  **16/16 dni**, `0` braków GPS; przeniesiona w `TRAVELS_BACKLOG.md` z sekcji
  3B do **2A. Gotowy szkielet — czekają na osobiste opisy i wspomnienia Jarka**;
  backupy w scratch sesji: `bali67_snapshot.json`,
  `bali67_before_nov02.json`..`bali67_before_nov10.json`):
  - `2016-11-01`: podpięto dwie ponowne wizyty w istniejących miejscach w `Ubud`
    (`#909`, pobyt bazowy w `Villa Ubud Sunshine` `#910` `28.10–03.11` bez
    powielania): `Fair Warung Balé` (`#933`, `tl_id=1135`, `visit_order=1` —
    lunch) oraz `Inggrith Spa` (`#925`, `tl_id=1136`, `visit_order=2` — masaż).
  - `2016-11-02`: dodano 9 kompletnych lokalizacji (`#1147`–`#1155`) z
    dwuakapitowymi opisami, metryczkami `notes` i zweryfikowanym WGS-84 GPS
    oraz podpięto 10 wizyt dnia (`tl_id=1137`–`1146`, `visit_order` 1–10):
    `Setia Darma House of Masks and Puppets` (`#1147`, `muzeum`, pod `Ubud`),
    `Tampaksiring` (`#1148`, `wieś`, pod `Bali`), `Pura Tirta Empul` (`#1149`,
    `świątynia`, pod `#1148`), `Pura Gunung Kawi` (`#1150`, `świątynia`, pod
    `#1148`, ze szczegółowym opisem `Candi Prasada Ukir`, `Tirta Kaman Sakti`
    i `Tirta Surya`), `Tegallalang` (`#1151`, `wieś`, pod `Bali`), `Galeria i
    Muzeum I Made Ada (Ada Garuda Gallery)` (`#1152`, `muzeum`, pod `#1151`,
    Pakudui), `Tarasy ryżowe Tegallalang (Ceking Rice Terrace)` (`#1153`,
    `atrakcja turystyczna`, pod `#1151`), `Melting Wok Warung` (`#1154`,
    `restauracja`, pod `Ubud`, Jl. Gootama 13), `Warung Biah Biah` (`#1155`,
    `restauracja`, pod `Ubud`, Jl. Gootama) oraz ponowną wizytę w `Inggrith
    Spa` (`#925`).
  - `2016-11-03`: dodano 3 kompletne lokalizacje (`#1156`–`#1158`) i ustawiono
    kolejność dnia (`visit_order` 1–5): `Padangbai` (`#1156`, `wieś`, pod
    `Bali`, `tl_id=1147`, `-8.53154, 115.50656`), `Gili Trawangan` (`#1157`,
    `wyspa`, `tl_id=1148`, `-8.35034, 116.03626`), istniejące `Gili Meno`
    (`#911`, `tl_id=835`, `03.11–06.11`, order `3`), istniejący `Seri Resort
    Gili Meno` (`#912`, `tl_id=836`, `03.11–06.11`, order `4`) oraz `Yaya
    Warung` (`#1158`, `restauracja`, pod `Gili Meno`, `tl_id=1149`, `-8.34875,
    116.06148`).
  - `2016-11-04`: dodano 3 kompletne lokalizacje pod `Gili Meno` (`#911`) i
    podpięto do `#67` (`visit_order` 1–3): `Kura Kura (Kura Kura Resort &
    Restaurant)` (`#1159`, `restauracja`, `tl_id=1150`, `-8.35290, 116.06157`),
    `Atta's Travel` (`#1160`, `atrakcja turystyczna`, `tl_id=1151`, `-8.35251,
    116.06168`) oraz `Pojok No 5 Star` (`#1161`, `restauracja`, `tl_id=1152`,
    `-8.34851, 116.05862`).
  - `2016-11-05`: podpięto 3 ponowne wizyty na `Gili Meno` (`visit_order` 1–3,
    bez powielania bazowego pobytu `Seri Resort Gili Meno` `03.11–06.11`):
    `Atta's Travel` (`#1160`, `tl_id=1153` — poranny rejs dookoła wyspy i
    pływanie z żółwiami morskimi), `Kura Kura` (`#1159`, `tl_id=1154`) oraz
    `Pojok No 5 Star` (`#1161`, `tl_id=1155` — lunch); wieczorna uroczysta
    kolacja na plaży w `Seri Resort Gili Meno` zapisana w `travels.notes`.
  - `2016-11-06`: po bazowych wpisach powrotu na `Bali` (`#907`), `Sanur`
    (`#913`) i `Abian Harmony Hotel` (`#697`, `06.11–11.11`, `visit_order` 1–3)
    dodano 3 kompletne lokalizacje pod `Sanur` (`#913`) i podpięto do `#67`
    (`visit_order` 4–6): `Warung Kecil` (`#1162`, `restauracja`, Jl. Duyung 1,
    `tl_id=1156`, `-8.70329, 115.26292`), `Plaża w Sanur (Pantai Sanur)`
    (`#1163`, `plaża`, `tl_id=1157`, `-8.70402, 115.26454`) oraz `Canang
    Kitchen & Bar` (`#1164`, `restauracja`, Jl. Danau Tamblingan 212,
    `tl_id=1158`, `-8.70484, 115.26062`).
  - `2016-11-07`: dodano 3 kompletne lokalizacje dla wieczornego wyjazdu na
    zachód słońca (`visit_order` 1–3; spacer po Sanur i nienazwany masaż w
    centrum Sanur zapisane w `travels.notes`, bez powielania bazowego pobytu
    w `Sanur` / `Abian Harmony Hotel`): `Jimbaran` (`#1165`, `miasto`, pod
    `Bali` `#907`, `tl_id=1159`, `-8.78968, 115.16250`), `Plaża w Jimbaran
    (Pantai Jimbaran)` (`#1166`, `plaża`, pod `#1165`, `tl_id=1160`,
    `-8.78089, 115.16392`) oraz `Lia Cafe` (`#1167`, `restauracja`, Jl.
    Pemelisan Agung, pod `#1165`, `tl_id=1161`, `-8.77034, 115.16909`).
  - `2016-11-08`: ostatnia wycieczka z Mesti Orienta (Grażyna Ograbek) — dodano
    6 kompletnych lokalizacji (`visit_order` 1–6; sąsiednie świątynie kompleksu
    Tanah Lot oraz DTW Ulun Danu Beratan ujęte w opisach i `travels.notes`):
    `Pura Tanah Lot` (`#1168`, `świątynia`, pod `Bali` `#907`, `tl_id=1162`,
    `-8.62122, 115.08688`), `Jezioro Beratan (Danau Beratan)` (`#1169`,
    `jezioro`, pod `Bali`, `tl_id=1163`, `-8.27336, 115.17538`), `Pura Ulun
    Danu Beratan` (`#1170`, `świątynia`, pod `Bali`, `tl_id=1164`, `-8.27551,
    115.16626`), `Pura Taman Ayun` (`#1171`, `świątynia`, pod `Bali`,
    `tl_id=1165`, `-8.54185, 115.17249`), `Warung Little Bird` (`#1172`,
    `restauracja`, Jl. Danau Tamblingan 34, pod `Sanur` `#913`, `tl_id=1166`,
    `-8.68599, 115.26233`) oraz `Sindhu Night Market (Pasar Sindhu)` (`#1173`,
    `targ`, pod `Sanur` `#913`, `tl_id=1167`, `-8.68527, 115.26017`).
  - `2016-11-09`: dodano 2 kompletne lokalizacje i podpięto ponowną wizytę w
    `Warung Little Bird` (`visit_order` 1–3): `Bali Safari & Marine Park`
    (`#1174`, `atrakcja turystyczna`, Gianyar, pod `Bali` `#907`, `tl_id=1168`,
    `-8.58050, 115.34389`, wraz z opisem parkowego `Water Play Zone`),
    `Tsavo Lion Restaurant` (`#1175`, `restauracja`, pod `#1174`, `tl_id=1169`,
    `-8.58180, 115.34520` — rozpoznana restauracja z panoramiczną szybą na
    wybieg lwów) oraz `Warung Little Bird` (`#1172`, `tl_id=1170`).
  - `2016-11-10`–`2016-11-11`: dodano 2 kompletne lokalizacje pod `Sanur`
    (`#913`) i podpięto 4 wizyty dnia `10.11` (`visit_order` 1–4): ponowna
    `Plaża w Sanur (Pantai Sanur)` (`#1163`, `tl_id=1171`), `Warung Sanur
    Segar` (`#1176`, `restauracja`, Jl. Pantai Sindhu 2A, `tl_id=1172`,
    `-8.68442, 115.26086`), ponowny `Warung Little Bird` (`#1172`,
    `tl_id=1173`) oraz `Massimo Italian Restaurant` (`#1177`, `restauracja`,
    Jl. Danau Tamblingan 228, `tl_id=1174`, `-8.70476, 115.26071` — uroczysta
    pożegnalna kolacja; długi spacer po Sanur, masaż i kultowe lody zapisane w
    `travels.notes`); doprecyzowano poranny wylot `11.11` o 9:00 z `Ngurah Rai`
    na `Okęcie`.
  - Zaktualizowano pełny spis dni w `travels.notes` (`2016-10-27`–`2016-11-11`)
    oraz `TRAVELS_BACKLOG.md` (58 aktywnych podróży: 28 kompletnych, 5 gotowych
    szkieletów, 25 niegotowych w bazie). Brak zmian kodu aplikacji.

- 2026-12-22: utworzono w bazie Neon pełny szkielet podróży `#70` (**Grosseto
  po raz trzeci**, `2026-11-09`–`2026-11-16`, 8 dni / 7 nocy, `Project ITALY`,
  ocena `4.0`, loty `2`, `is_description_complete = false`, `reflections = NULL`
  i puste `travel_locations.notes` we wzorcu `#66 Wietnam, Kambodża i Tajlandia`
  do uzupełnienia przez Jarka):
  - Dodano nową relację `bratanek / syn chrzestny` (`#17`) i uczestnika
    **Mateusz Hekiert** (`#28`); uczestnicy `#70`: Jarek (`#1`), Hania (`#2`),
    Mateusz Hekiert (`#28`, obecny 13.11 wieczór – 15.11 po lunchu).
  - Ustalono z Gmaila i Google Photos (zdjęcia Hani z Xiaomi 17T Pro z pełnym
    GPS): loty Wizz Air `ZKUI8F` (`2 097,84 PLN`) **WAW ↔ PSA** (`09.11` W6 1467,
    `16.11` W6 1468; parking `NextPark / Dominik Parking` ul. Modularna 3,
    `NP906361841`, `149 PLN`; w `notes` także wzmianka o niewykorzystanym
    bilecie `LQZNST` na 13.11), noclegi w `Corso Italia Pisa Smart Rooms`
    (`5328625178`, pokój *Pacinotti*, 09–10.11) oraz `Appartamento Letterario e
    Musicale - Art & Design` (`Via Fulcieri Paulucci di Calboli 15`, Grosseto,
    10–16.11), wieczorne zwiedzanie Pizy (09.11), całodniowe wycieczki do
    **Sieny** (11.11) oraz nad morze do **Folloniki** (14.11, m.in. *Ristorante
    Abissinia*, *Plaża w Follonice*, *Bar e Gelateria Ipanema*), codzienne
    poranne śniadania w **Caffè Carducci** (6×: 11–16.11), 3 wizyty w **Loft -
    Enoteca Urbana** (11.11, 12.11, 16.11) oraz lokale *Trattoria Da Maria*,
    *Iru Ramen* (tylko Hania), *El Barrio Bistrot*, *Alibi Bistrot*, *Gelateria
    Il Tropico*, *Vineria da Romolo* i *Ristorante Al Numero Nove*.
  - Dodano 44 nowe kompletne lokalizacje (`#1103`–`#1146`) z dwuakapitowymi
    opisami, metryczkami `notes` i zweryfikowanym WGS-84 GPS oraz wzbogacono i
    poprawiono błędny prowincyjny GPS istniejących `Pisa` (`#69`), `Siena`
    (`#64`) i `Toskania` (`#34`) — łącznie **61 wpisów / 48 unikalnych miejsc,
    8/8 dni, 0 braków GPS** (backup przed zmianą w `scratch/backup_grosseto3_before.json`).
  - Zaktualizowano `TRAVELS_BACKLOG.md` (58 aktywnych podróży: 28 kompletnych,
    30 niekompletnych — przeniesiono `Grosseto #3 i Siena` z D1 do C1 jako
    `#70`, 51 spoza bazy). Brak zmian kodu aplikacji.

- 2026-12-21: utworzono w bazie Neon i domknięto nową podróż `#69` (**Hania w
  Umbrii: joga, konie i Monachium**, `2025-10-18`–`2025-10-26`, 9 dni,
  `Wakacje`, uczestnicy: Hania `#2`, Mariolka `#25`, ocena `4.5`, loty `4`
  Lufthansa / Air Dolomiti `ZYLH7J` POZ↔MUC↔AOI, `is_description_complete =
  true`, koszt `NULL` i wspomnienia `NULL` do dopisania przez Jarka):
  - Ustalono z Gmaila (rezerwacje Booking, karty pokładowe Lufthansa/Air
    Dolomiti, bilet parkingowy Flowbird z Jeżyc / ul. Polna, paragon Ubera z
    `3 Maja 47` pod `Bukowską 350`) oraz pełnego skanu Google Photos (18–26.10):
    nocleg przedwylotowy w `Comm Hotel Poznań Airport` (`6804103408`,
    `278,64 PLN`) po obiedzie w `Owcy Całej` na Jeżycach (`ul. Szamarzewskiego 1`)
    i koktajlach w `Iluzja Cocktail Bar`,
    tygodniowy obóz „Joga i Konie w Umbrii” w `Agriturismo Casa del Vento`
    (`Località Porziano 84`, koło Asyżu) z wycieczkami do `Spello` (`Torri di
    Properzio`, `Bar Giardino Bonci`), `Asyżu` (`Il Baccanale Hosteria Nova`,
    `Rocca Maggiore`, `Bazylika św. Franciszka`), na `Monte Subasio` (`Fossa
    Cieca`, szlak `350 CAI`) i do `Eremo delle Carceri`, a na powrocie nocleg w
    istniejącym `Novotel München Airport` (`#649`, `6955617681`, `158 EUR`) i
    wieczorne centrum `Monachium` (`Marienplatz`, `Nowy Ratusz`, `Frauenkirche`,
    `Andechser am Dom`, `Stary Ratusz`, `Viktualienmarkt`).
  - Dodano 22 nowe kompletne lokalizacje ze zweryfikowanym WGS-84 GPS,
    wzbogacono istniejące `Poznań` (`#244`) i osierocony `Novotel München
    Airport` (`#649`) — łącznie **31 wpisów / 27 unikalnych miejsc, 0 braków
    GPS** (model pojedynczego pobytu `19–25.10` w `Agriturismo Casa del Vento`,
    bez powielania bazy w dniach stacjonarnych; backupy w `scratch/`).
  - Zaktualizowano `TRAVELS_BACKLOG.md` (57 podróży w bazie: 28 kompletnych, 29
    niekompletnych, 52 spoza bazy — usunięto `Perugia — obóz jogi (Hania)` z
    sekcji D1 i dodano `#69` do archiwum F). Brak zmian kodu aplikacji.

- 2026-12-21: wykonano pełną weryfikację Gmail dla wszystkich 4 ostatnich
  wyjazdów Hani i Baśki (`#19`, `#11`, `#60`, `#68`) oraz zsynchronizowano
  `TRAVELS_BACKLOG.md` z żywą bazą Neon (56 aktywnych podróży: 27 kompletnych,
  29 niekompletnych po odhaczeniu `#4 Workation w Trapani` w C3; wszystkie 4
  wyjazdy Hani usunięte z otwartego backlogu i zebrane w archiwalnej sekcji F):
  - `#19` (Ryga) i `#11` (Lizbona): 100% zgodne z Gmailem (`SPHHWT` 803,70 PLN,
    `AMEL9M` 1 367,48 PLN, polisa PZU z 11.01.2025; noclegi poza skrzynką Jarka).
  - `#60` (Dublin): dopisano w `travels.notes` numer rezerwacji Ryanair `NPPV9L`
    i cenę lotów `1 177,27 PLN` (reszta 100% zgodna z aktualizacją `Motel One
    Dublin` `5543946672`, `1 081 EUR`).
  - `#68` (Praga): znaleziono w Gmailu nocleg przedwylotowy z 16 na 17.06.2026
    w **Hi Hotel Gdansk Airport** (Booking `5350579422`, ul. Spadochroniarzy 32,
    2 pokoje 1-os., `593,56 PLN`) — dodano pełną lokalizację `#1080` (GPS
    `54.38970, 18.47398`), podpięto do `#68`, rozszerzono `start_date` na
    `2026-06-16` (**48 wpisów / 46 miejsc, 5/5 dni, 0 braków GPS**), dopisano
    `apt 44` i gospodarzy w `Prague Roof Apartments` (`#971`) oraz usunięto
    nieaktualną uwagę o brakującym koszcie/wspomnieniach (Jarek już je wpisał:
    `3 967,72 PLN`). Backup w `scratch/backup_dublin_prague_refine.json`.
  - **Zasada pracy (ustalona przez użytkownika):** dla wyjazdów Hani bez udziału
    Jarka powyższy poziom opisów z Gmail + Google Photos + OSM jest w pełni
    wystarczający do zamknięcia podróży; natomiast w wyjazdach, w których brał
    udział Jarek (jak `Cesarskie Chiny`), opisy pobytów/miejsc Jarek uzupełnia
    osobno.

- 2026-12-21: analogicznym przepływem (**Gmail + wizualny skan Google Photos z
  udostępniania partnerowi Hani + OpenStreetMap Nominatim**) w pełni
  uzupełniono i poprawiono w bazie Neon dwa wcześniejsze wyjazdy Hani i Baśki:
  - `#11` (`Hania z Baśką w Lizbonie`, `2025-01-13`–`2025-01-17`, loty Ryanair
    `AMEL9M` `FR9575`/`FR9574` POZ ↔ LIS, `1 367,48 PLN`, nocleg `Be Poet Baixa
    Hotel` przy `Rua Augusta 220` z salą śniadaniową `Al Dante`): dodano 34 nowe
    kompletne lokalizacje (w tym `Port Lotniczy Poznań-Ławica`, `Port lotniczy
    Lizbona`, zabytki Baixy/Alfamy/Mourarii/Graçy/Bairro Alto/Chiado, `Cascais`
    z `Praia da Rainha`, `Farol de Santa Marta`, `Boca do Inferno` i `O Pescador`,
    `Time Out Market`, `Museu Nacional do Azulejo`, `Martinho da Arcada`, `Café
    A Brasileira`, `Cervejaria O Trevo`, `The Folks Blue Street`, `Tasca
    Zebras`), wzbogacono i poprawiono typy/opisy 10 istniejących miejsc (m.in.
    `Lizbona`, `Cascais`, `Kościół św. Dominika`, `Targ Złodziei`, `Casa do
    Alentejo`, `Cmentarz Prazeres`) wraz z przypisaniem ich właściwych dat ze
    zdjęć zamiast zbiorczego `2025-01-15`, dopisano pełny spis dni w
    `travels.notes` (**46 wpisów / 44 unikalne miejsca, 5/5 dni, 0 braków GPS**).
  - `#19` (`Hania i Baśka w Rydze`, `2024-05-28`–`2024-06-01`, loty Ryanair
    `SPHHWT` `FR6370`/`FR6371` GDN ↔ RIX, `803,70 PLN`, nocleg `Apartament przy
    Laipu iela 5` w zabytkowej kamienicy z 1760 r. `ANNO MDCCLX` w Vecrīdze):
    dodano 34 nowe kompletne lokalizacje (w tym `Port lotniczy Ryga`, `Vecrīga`,
    `Dom Bractwa Czarnogłowych`, `Park Bastejkalns`, `Park Esplanāde`, `Park
    Kronvalda`, `Łotewska Akademia Nauk / Panorama Riga`, `Hala Targowa / ryski
    food court`, `Katedra Ryska`, `Kościół św. Piotra`, `Trzej Bracia`, `Alberta
    iela`, rejs po `Kanale Miejskim i Dźwinie`, oba wyjazdy do `Jurmały` 30–31.05
    z `Majori`, `Jomas iela`, `Plażą w Jurmale`, `Dukāts`, `Dubulti`, `Willą
    Morberga` i `Dzintari`, a także lokale `Molberts`, `Rozengrāls`, `Cruffins`,
    `The Good Father`, `Neiburgs`, `Rocket Bean`), podpięto istniejące lotnisko
    w Gdańsku (`#776`), wzbogacono `Rygę` (`#39`) i `Jurmałę` (`#40`) oraz
    zapisano spis dni w `travels.notes` (**41 wpisów / 37 unikalnych miejsc,
    5/5 dni, 0 braków GPS**).
  - Backup przed zmianą w `scratch/backup_lisbon_riga_before.json`; zaktualizowano
    `TRAVELS_BACKLOG.md` (usunięto `#19` z lekkiej sekcji E). Brak zmian kodu
    aplikacji.

- 2026-12-20: przetestowano i wdrożono nowy, szybki przepływ uzupełniania bazy
  z **Gmail + wizualny skan Google Photos (Udostępnianie partnerowi Hani) +
  OpenStreetMap Nominatim** na dwóch wyjazdach Hani i Baśki:
  - Domknięto `#60` (`Dublin i Klify Moheru`, `2026-01-12`–`2026-01-17`):
    dodano 34 nowe kompletne lokalizacje z dwuakapitowymi opisami, metryczkami
    `notes` i zweryfikowanymi WGS-84 GPS (w tym `Port Lotniczy Bydgoszcz`,
    `Dublin Airport`, zabytki Dublina, Howth, Klify Moheru/Burren/Galway oraz
    lokale gastronomiczne), podpięto 5 istniejących niepodpiętych miejsc z
    Irlandii (`#324`–`#328`), wzbogacono `Motel One Dublin` (`#329`), zapisano
    spis dni w `travels.notes` i oznaczono jako kompletną (**42 wpisy / 40
    unikalnych miejsc, 6/6 dni, 0 braków GPS**; backup JSON w scratch).
  - Utworzono nową podróż `#68` (`Hania i Baśka w Pradze`,
    `2026-06-17`–`2026-06-20`, `Wakacje`, uczestnicy: Hania `#2`, Barbara
    Szychulska `#5`, ocena `5.0`, loty `2` Ryanair GDN ↔ PRG / powrót `FR1921`,
    nocleg `Prague Roof Apartments` Booking `6936520353`, `is_description_complete
    = true`, koszt `NULL` i wspomnienia do dołożenia przez użytkownika): dodano
    44 nowe kompletne lokalizacje w Pradze z WGS-84 GPS i podpięto istniejący
    `Port Lotniczy Gdańsk im. Lecha Wałęsy` (`#776`) (**47 wpisów / 45
    unikalnych miejsc, 4/4 dni, 0 braków GPS**).
  - Zaktualizowano `TRAVELS_BACKLOG.md` (56 podróży w bazie, 28 kompletnych,
    28 niekompletnych, 53 spoza bazy). Brak zmian kodu aplikacji.

- 2026-12-20: w bazie Neon uzupelniono dni `2016-10-28`–`2016-10-31` podrozy
  `#67` (`Pastuszaki na Bali`, obecnie 34 wpisy / 30 unikalnych miejsc, 8/16
  dni; 0 brakow GPS; w `travels.notes` dodano sekcje organizatora `Grażyna
  Ograbek — Mesti Orienta Tours & Travel`):
  - `2016-10-28`: dodano 4 kompletne lokalizacje z dwuakapitowymi opisami,
    metryczkami `notes` i WGS-84 GPS — `Denpasar` (`914`, `miasto`, pod `Bali`
    `907`, `-8.6563, 115.2221`), `Umah Pizza` (`915`, `restauracja`, pod `Ubud`
    `909`, `-8.50696, 115.2592`), `Jalan Raya Ubud` (`916`, `ulica`, pod `Ubud`
    `909`, `-8.5069, 115.2615`) oraz `Pałac Królewski w Ubud (Puri Saren Agung)`
    (`917`, `atrakcja turystyczna`, pod `Ubud` `909`, `-8.50648, 115.26265`).
    Przepieto `Ngurah Rai International Airport` (`908`) z `Bali` (`907`) pod
    `Denpasar` (`914`), ustawiono kolejnosc dnia (`1. Bali -> 2. Denpasar ->
    3. Ngurah Rai -> 4. Ubud -> 5. Villa Ubud Sunshine -> 6. Umah Pizza ->
    7. Jalan Raya Ubud -> 8. Pałac Królewski w Ubud`).
  - `2016-10-29`: dodano 3 kompletne lokalizacje pod `Ubud` (`909`) i podpieto
    do `#67` (`visit_order` 1–3) — `Targ w Ubud (Pasar Ubud)` (`918`, `targ`,
    Ubud Morning Market, `-8.50738, 115.26327`), `Paon Bali Cooking Class`
    (`919`, `atrakcja turystyczna`, Laplapan / Puspa & Wayan Subawa, `-8.50402,
    115.27864`) oraz `Sanktuarium Świętego Małpiego Lasu (Sacred Monkey Forest)`
    (`920`, `rezerwat przyrody`, Mandala Suci Wenara Wana / Padangtegal,
    `-8.5188, 115.2584`).
  - `2016-10-30`: dodano 5 kompletnych lokalizacji i podpieto do `#67`
    (`visit_order` 1–5) — `Lemukih` (`921`, `wieś`, pod `Bali` `907`, `-8.19054,
    115.18734`), `Wodospady Sekumpul (Air Terjun Sekumpul)` (`922`, `wodospad`,
    pod `Lemukih` `921`, `-8.1776, 115.18255`), `Labhagga Restaurant Pacung`
    (`923`, `restauracja`, pod `Bali` `907`, tarasy ryzowe Pacung, `-8.3357,
    115.1871`), `Pundi-Pundi Grill & Asian Cuisine` (`924`, `restauracja`, pod
    `Ubud` `909`, `-8.518, 115.263`) oraz `Inggrith Spa` (`925`, `uzdrowisko`,
    pod `Ubud` `909`, Jalan Raya Pengosekan, `-8.52316, 115.26345`).
  - `2016-10-31`: dodano 8 kompletnych lokalizacji i podpieto do `#67`
    (`visit_order` 1–8) — `Klungkung (Semarapura)` (`926`, `miasto`, pod `Bali`
    `907`, `-8.5345, 115.4025`, w `travel_locations.notes` zapisano postoj w
    przydroznym `Warung Sweden Nasi Jinggo`), `Pałac Królewski Taman Wisata
    Kertha Gosa` (`927`, `atrakcja turystyczna`, pod `926`, `-8.53542,
    115.40359`), `Pura Besakih` (`928`, `świątynia`, pod `Bali` `907`,
    `-8.37536, 115.45071`), `Wulkan Agung (Gunung Agung)` (`929`, `góra`, pod
    `Bali` `907`, `-8.3415, 115.5033`), `Restauracja Mahagiri` (`930`,
    `restauracja`, pod `Bali` `907`, Rendang, `-8.42321, 115.42823`), `Ujung`
    (`931`, `wieś`, pod `Bali` `907`, `-8.4628, 115.63`), `Pałac Królewski na
    Wodzie w Ujung (Taman Ujung)` (`932`, `atrakcja turystyczna`, pod `931`,
    `-8.46455, 115.6305`) oraz `Fair Warung Balé` (`933`, `restauracja`, pod
    `Ubud` `909`, `-8.50737, 115.26516`).
  Zaktualizowano spis dni w `travels.notes` (backupy JSON w katalogu scratch
  sesji). Brak zmian kodu aplikacji.

- 2026-12-20: uzupelniono `TRAVELS_BACKLOG.md` (sekcja D1) o 5 dodatkowych
  wycieczek spoza bazy (lacznie 54 w sekcji D): Malta — oboz jezykowy Hani
  (ok. luty 2018), Malta i Gozo (ok. pazdziernik 2018), Perugia — oboz jogi
  Hani (ok. pazdziernik 2025), Grosseto #3 i Siena (listopad 2026) oraz Praga
  Hani z Baska (ok. kwiecien 2026; pozostale 3 wskazane wyjazdy Hani z Baska
  sa juz w bazie Neon: Ryga `#19`, Lizbona `#11`, Dublin `#60`). Brak zmian
  kodu aplikacji.

- 2026-12-19: wdrożono na produkcję **Etap C** (domknięcie całego pakietu
  przebudowy UI `Miejsca` + `Statystyki`) w commicie `d66b7b9` (`Redesign
  Countries, Participants, Quality and Costs stats sections`):
  - `Kraje i miejsca`: jeden interaktywny ranking `Top krajów` z przełącznikiem
    `Dni` / `Podróże` / `Miejsca` i klikalnymi wierszami do `Miejsc`, klikalne
    `Top miast i wysp`, nowa karta `Kategorie miejsc` z kolorowymi paskami
    kategorii, klikalne chipsy w `Kraje w [rok]` oraz odchudzona `Historia
    krajów` bez duplikatów (ciekawostki/przerwy zwinięte w `country-history-more`).
  - `Uczestnicy`: nowe karty `Styl podróżowania` (donut Solo / We dwoje /
    Grupowe + średnia i klikalna największa ekipa), `Według relacji` oraz
    wzbogacony ranking osób z awatarem inicjałów, relacją, średnią oceną
    wspólnych podróży i datą ostatniej wspólnej podróży.
  - `Jakość danych`: dwuczęściowe „Zdrowie bazy” — obok `Podróży` dodano kartę
    `Miejsca` (`_location_data_quality()` z % kompletności, kolorowymi paskami
    braków linkującymi bezpośrednio do przefiltrowanego `#/locations/todo` i
    przyciskiem `Lista miejsc`).
  - `Koszty`: badge pokrycia kosztami (`X z Y podróży`), kompaktowe etykiety na
    osi słupków (`12,5k`) z podglądem pełnej kwoty po dotknięciu słupka oraz
    nowa karta `Koszty według celu` (per waluta, ze średnią i kosztem/dzień).
  - Weryfikacja: `node --check`, `node tools/smoke_js.mjs` (z asercjami Etapu C),
    `ruff check`, `unittest` 88/88 (11 skipów), `git diff --check`. GitHub
    Actions zielone (`runs/50520628759`), `/healthz` potwierdziło build
    `d66b7b9`, `smoke_prod.py` przeszedł 12/12 OK, a serwowane `stats.js` i
    `app.css` zawierają nowy kod.

- 2026-12-19: wdrożono na produkcję **Etap B** przebudowy Dashboardu
  (`Statystyki -> Podsumowanie` i `Rocznik`) w commicie `e16601d` (`Enhance
  stats overview and yearbook with trends, seasonality and covers`):
  - `Podsumowanie`: nowy wykres słupkowy `Podróże w latach` (przełącznik `Dni`
    / `Podróże`, wyróżnienie rekordu i klikalne słupki filtrujące rok),
    histogram `Rozkład ocen`, interaktywna heatmapa (tapnięcie miesiąca
    pokazuje szczegóły i skrót do roku) z panelem sezonowości (ulubione
    miesiące + 4 pory roku), klikalna karta `Kompletność opisów` z paskiem %,
    oraz filtrowanie `Hall of Fame` po wybranym roku ze zwinięciem 2 pobocznych
    rekordów ciągłości (`hof-more`).
  - `Rocznik`: zdjęty limit 12 lat (widoczne wszystkie lata historii, w tym
    2011/2013), zwijane okładki starszych roczników (najnowszy otwarty) z
    przyciskami `Rozwiń wszystkie`/`Zwiń starsze`, dodatkowe metryki (miejsca,
    loty, wydatki roku), sekcja `Towarzysze roku`, klikalne chipsy krajów
    otwierające dany kraj w `Miejscach` oraz rozwijana pełna lista podróży
    powyżej 6.
  - Weryfikacja: `node --check`, `node tools/smoke_js.mjs` (z asercjami Etapu B),
    `ruff check`, `unittest` 88/88 (11 skipów), `git diff --check`. GitHub
    Actions zielone (`runs/50519358788`), `/healthz` potwierdziło build
    `e16601d`, `smoke_prod.py` przeszedł 12/12 OK, a serwowane `stats.js`,
    `stats_yearbook.js` i `app.css` zawierają nowy kod. Kolejny zatwierdzony
    etap: Etap C (`Kraje i miejsca`, `Uczestnicy`, `Jakość danych`, `Koszty`).

- 2026-12-19: wdrożono na produkcję **Etap A** przebudowy wyglądu zakładki
  `Miejsca` w commicie `af124b3` (`Redesign Locations tab with country Atlas,
  grouping and category hero`): odchudzony sticky nagłówek z licznikiem miejsc
  i rozwijanym panelem filtrów (`Filtry`), przełącznik trybu `Kraje` (Atlas
  krajów z sortowaniem `Wg liczby`/`A–Z`, ikonami typów, głównymi miastami i
  paskiem odwiedzeń) vs `Lista`, widok wybranego kraju z grupowaniem po
  miastach/regionach nadrzędnych (`Wg miast`/`Lista A–Z`), wyszukiwanie także
  po `parent_name`, kolorystyka ikon 5 rodzin kategorii (`locationCategory` /
  `locationTypeGradient`), 2-kolumnowa siatka kart na desktopie oraz gradientowy
  hero profilu miejsca z opisem na górze, przyciskiem `Mapa` (przy GPS) i bez
  duplikowania nazwy oraz zerowych metryk podrzędnych. Weryfikacja: `node
  --check`, `node tools/smoke_js.mjs` (z nowymi asercjami Etapu A), `ruff check`,
  `unittest` 88/88 (11 skipów), `git diff --check`. GitHub Actions zielone
  (`runs/50517536917`), produkcja `/healthz` potwierdziła build `af124b3`,
  `smoke_prod.py` przeszedł 12/12 OK, a serwowane `locations.js`, `utils.js` i
  `app.css` zawierają zmiany. Kolejne zatwierdzone etapy: Etap B (`Podsumowanie`
  + `Rocznik` w Statystykach) i Etap C (pozostałe zakładki Statystyk).

- 2026-12-19: utworzono roboczy backlog wycieczek w `TRAVELS_BACKLOG.md` do
  sledzenia postepu uzupelniania podrozy w bazie Neon (29 niekompletnych
  podrozy juz obecnych w bazie: 10 z 0 miejsc, 9 z 1-5 miejscami, 10 w trakcie
  + 49 podrozy podyktowanych z pamieci spoza bazy, uporzadkowanych wg regionow
  i delegacji). W bazie Neon odhaczono podroz `#9` (`Z Pudelkami u dziewczyn w
  Hiszpanii i nie tylko`, `2013-07-20`–`2013-08-02`) jako niekompletna
  (`is_description_complete = FALSE`; backup w katalogu scratch sesji). Brak
  zmian kodu aplikacji; `TRAVELS_BACKLOG.md` i `CURRENT_STATE.md` lokalnie bez
  commita.

- 2026-12-18: wykonano druga runde poprawy jakosci danych miejsc w bazie Neon
  (pula 50 miejsc o najwiekszej liczbie brakow — wszystkie 18 rekordow z 3
  brakami w aplikacji + 32 z brakami `GPS + address`, z akceptacja kazdej z 5
  paczek po 10 przez uzytkownika): zaktualizowano 44 rekordy (dwuakapitowe opisy
  w `address`, ustrukturyzowane metryczki w `notes` z zachowaniem wpisow
  Revolut/Booking, 36 nowych zweryfikowanych WGS-84 GPS) oraz dodano nowe miasto
  `St. Julian's` (`906`, Malta):
  - Porzadki hierarchii, scalenia, nazwy i typy: scalono duplikat `MEININGER
    Hotel Berlin` (`518`, soft-delete) z `MEININGER Hotel Berlin Tiergarten`
    (`686`, zachowana nazwa, scalone notatki Booking + Revolut, pelny opis i GPS
    `52.52677, 13.34361`); przepieto `Gululu Restaurant` (`505`) pod nowe
    `St. Julian's` (`906`), `Nostra Cucina` (`642`) pod `Marina Bay Sands`
    (`643`), `Reval Café` (`595`) z `Tallin` pod `Tartu` (`241`) oraz `Laie
    Llibreria (Museo Picasso Málaga)` (`571`, doprecyzowana nazwa) pod `Museo
    Picasso Malaga` (`755`); skrocono nazwy `Vfi Goodcaf Oy Cafe Java` -> `Cafe
    Java` (`590`) i `Budare Venezuelan Food .s` -> `Budare Venezuelan Food`
    (`568`); zmieniono typy dla `Kanuti Ramen Bar` (`596`), `Bar Recreo` (`543`)
    i `Agustín & Company Bar de Tapas` (`573`) na `restauracja` oraz `Heladería
    Vitin` (`529`) na `kawiarnia`; `Kanto STHLM` (`624`) zapisano z GPS
    festiwalu `Streetfoodfestivalen Stockholm` (`59.30920, 18.09901`).
  - Swiadomie pominieto nietkniete 6 niejednoznacznych rekordow do pozniejszej
    weryfikacji: `Cala Venezia` (`420`), `Portopizza` (`600`), `Wine Art
    Gallery` (`548`), `Cafe Bar Madrid Barajas` (`546`), `Restaurante Madina`
    (`566`) i `Alphabet City Food S.` (`580`).
  - Stan aktywnych lokalizacji (880) po akcji: 579 w pelni kompletnych
    merytorycznie (65,8%, wzrost z 534 / 60,7%), juz tylko 2 rekordy z 3 brakami
    w aplikacji (`420`, `600`; spadek z 18), 1 z 3 brakami merytorycznymi
    (`420`), 120 z 2 brakami, 180 z 1 brakiem; braki per pole: `GPS` 72 (spadek
    ze 108), `address` 208 (z 252), `notes` 143 (ze 152). Backupy 5 paczek
    zapisane jako JSON w katalogu scratch sesji; `CURRENT_STATE.md`
    zaktualizowany lokalnie bez commita (brak zmian kodu aplikacji).

- 2026-12-18: w bazie Neon domknieto weryfikacje i uzupelnianie calej podrozy
  `Cesarskie Chiny z Eco Travel` (`#32`) — dni 27.04–02.05.2011 (Nankin, Wuxi,
  Suzhou, Luzhi, Szanghaj; lacznie w `#32`: 76/76 miejsc z kompletnym WGS-84
  GPS, `address` i `notes` — 0 brakow) wraz z identyfikacja hoteli, restauracji
  i deptaku ze zdjec wyslanych na Gmail (3 wykorzystane maile przeniesiono do
  Kosza na prosbe uzytkownika):
  - 27.04 (Nankin): zaktualizowano 4 istniejace miejsca: `Nanjing` (`102`,
    wzbogacony opis i pelne `notes` z `GPS`), `Most na rzece Jangcy` (`103`,
    dwuakapitowy opis, pelne `notes` zamiast `NULL`, WGS-84 OSM `32.11561,
    118.73852`), `Stare Miasto w Nankinie` (`105`, zmiana nazwy z `Stare Miasto`,
    zmiana typu na `dzielnica` `13`, dwuakapitowy opis Fuzimiao–Qinhuai, pelne
    `notes`, WGS-84 OSM `32.02164, 118.78378`) oraz `Swiatynia Konfucjusza`
    (`104`, przepiecie hierarchii pod `105`, dwuakapitowy opis i pelne `notes`,
    WGS-84 OSM `32.02282, 118.78354`). Dodano 3 nowe miejsca pod `Nanjing` (`102`)
    i podpieto je do podrozy `#32` (`visit_order` 1–8): `Nanjing Railway Station`
    (`897`, `南京站`, `dworzec kolejowy` `45`, WGS-84 `32.08906, 118.79141`,
    `tl_id=820`, `2011-04-27`), `Jiangsu New Century Hotel` (`898`,
    `江苏新世纪大酒店`, `hotel` `5`, Longpan Road 133, WGS-84 `32.085, 118.796`,
    `tl_id=821`, `2011-04-27`–`2011-04-28`) oraz `Fuyixiang Restaurant` (`899`,
    `香港福亿祥酒楼 · 风雅秦淮店`, `restauracja` `4`, Wudingmen Park North Park,
    WGS-84 `32.01812, 118.7917`, `tl_id=822`, `2011-04-27`).
  - 28.04 (Nankin -> Wuxi -> Suzhou): zaktualizowano 5 istniejacych miejsc:
    `Mauzoleum Dr. Sun Jat-Sena` (`106`, korekta GPS ~620 m na WGS-84 OSM
    `32.06018, 118.84854`, dwuakapitowy opis i pelne `notes` zamiast `NULL`),
    `Wuxi` (`107`, wzbogacony opis i pelne `notes`, GPS bez zmian), `Jezioro Tai`
    (`108`, dwuakapitowy opis i pelne `notes` zamiast `NULL`), `Ogrod Li` (`109`,
    dwuakapitowy opis i pelne `notes` zamiast `NULL`, GPS OSM bez zmian) oraz
    `Suzhou` (`110`, wzbogacony opis i pelne `notes`, GPS bez zmian). Ze zdjecia
    z Gmaila zidentyfikowano i dodano `Suzhou Central Hotel` (`900`,
    `苏州中心大酒店`, `hotel` `5`, pod `Suzhou` `110`, No. 100 Daoqian Street,
    WGS-84 OSM `31.30433, 120.61394`, podpiety do `#32` `tl_id=823` na
    `2011-04-28`–`2011-04-30`), a takze uporzadkowano `visit_order` 1–6 dnia
    28.04 (`Mauzoleum -> Wuxi -> Jezioro Tai -> Ogrod Li -> Suzhou -> hotel`).
  - 29.04 (Suzhou): zaktualizowano `Ogrod Mistrza Sieci` (`111`, wzbogacony opis
    i pelne `notes`, GPS OSM bez zmian) oraz `Ogrod Pokornego Zarzadcy` (`112`,
    dwuakapitowy opis i pelne `notes` zamiast `NULL`, GPS OSM bez zmian). Dodano
    4 nowe miejsca pod `Suzhou` (`110`) i podpieto je do `#32` na `2011-04-29`
    (`visit_order` 3–6): `Instytut Haftu w Suzhou` (`901`, `苏州刺绣研究所`,
    `muzeum` `23`, Jingde Road 272 / Huanxiu Villa, WGS-84 `31.31312,
    120.60901`, `tl_id=824`), `Suzhou No. 1 Silk Factory` (`902`, `苏州第一丝厂`,
    `atrakcja turystyczna` `6`, Nanmen Road 94, WGS-84 `31.28831, 120.62511`,
    `tl_id=825`), `Deyuelou Restaurant` (`903`, `得月楼`, `restauracja` `4`,
    Taijian Lane 43 — urodzinowa kolacja Hani ze zdjec, WGS-84 `31.31257,
    120.62084`, `tl_id=826`) oraz `Guanqian Street` (`904`, `观前街`, `ulica`
    `41`, z Taijian Lane i Matro, WGS-84 `31.31322, 120.62054`, `tl_id=827`).
  - 30.04 (Luzhi -> Szanghaj): zaktualizowano 6 istniejacych miejsc: `Luzhi`
    (`113`, korekta GPS ~850 m na stare wodne miasteczko OSM `31.27078,
    120.8671`, dwuakapitowy opis i pelne `notes` zamiast `NULL`), `Kanaly Luzhi`
    (`114`, korekta GPS na serce kanalow/mostow OSM `31.27181, 120.87078`,
    dwuakapitowy opis i pelne `notes` zamiast `NULL`), `Szanghaj` (`115`,
    dwuakapitowy opis i uzupelnienie `Region:`/`GPS:` w `notes`, GPS OSM bez
    zmian), `Plac Miejski` (`116`, korekta GCJ-02 -> WGS-84 OSM `31.23031,
    121.47101`, dwuakapitowy opis z Muzeum Szanghajskim i Teatrem Wielkim oraz
    pelne `notes`), `Bund` (`117`, dwuakapitowy opis i pelne `notes`, GPS OSM
    bez zmian) oraz `Nanjing Road` (`118`, zmiana typu z `atrakcja turystyczna`
    na `ulica` `41`, korekta blednego GPS znad rzeki Huangpu na deptak East
    Nanjing Road OSM `31.23767, 121.47453`, dwuakapitowy opis i pelne `notes`).
    Kolejnosc dnia 30.04 (`1–6`) byla juz poprawna chronologicznie.
  - 01–02.05 (Szanghaj -> wylot): zaktualizowano `Perla Orientu` (`119`,
    korekta GCJ-02 -> WGS-84 OSM `31.24195, 121.49526`, dwuakapitowy opis i
    pelne `notes` zamiast pustego stringa), `Stare Miasto w Szanghaju` (`120`,
    zmiana nazwy z `Stare Miasto`, dwuakapitowy opis i pelne `notes` zamiast
    `NULL`, GPS OSM bez zmian) oraz `Maglev` (`121`, rozbudowany opis z
    `431 km/h` i pelne `notes`). Dodano i podpieto do `#32` `Shanghai Pudong
    International Airport` (`905`, `上海浦东国际机场`, IATA `PVG`, `lotnisko`
    `39`, pod `Szanghaj` `115`, WGS-84 OSM `31.14274, 121.80411`, `tl_id=828`,
    `2011-05-02`, `visit_order=2`). Tranzytowego Szeremietiewa (Moskwa/Rosja)
    celowo nie dodawano, zeby nie znieksztalcac statystyk odwiedzonych krajow;
    pomysl flagi `is_transit` dla przesiadek zapisano w `BACKLOG.md` (PARKING).
    Backupy i raporty JSON w katalogu scratch sesji.

- 2026-12-17: domknieto dodawanie brakujacych miejsc i utworzono szablon
  podrozy `Wietnam, Kambodża i Tajlandia` (`#66`) w bazie Neon:
  - Dodano 12 brakujacych miejsc (`#885`–`#896`) dla koncowych dni 24–26.01.2013:
    24.01 (rejs Phi Phi + kolacja w Ao Nang): `Park Narodowy Hat Noppharat
    Thara–Mu Ko Phi Phi` (`885`, pod `Krabi` `853`), `Wyspy Phi Phi (Koh Phi
    Phi)` (`886`), `Koh Phai (Bamboo Island)` (`887`), `Koh Phi Phi Leh`
    (`888`), `Zatoka Pileh (Pileh Lagoon)` (`889`), `Grota Wikinga (Viking
    Cave)` (`890`), `Plaża Maya (Maya Bay)` (`891`, z wpisem o `Protection Unit
    5 / PP.5`), `Koh Phi Phi Don` (`892`), `Zatoka Małp (Monkey Beach)` (`893`),
    `Tandoori Nights Bar & Dining` (`894`, pod `Ao Nang` `854`); 25–26.01 (bez
    tranzytowego Frankfurtu): `Ao Railay West (Railay West Beach)` (`895`, pod
    `Półwysep Railay` `872`) oraz `Lotnisko Chopina w Warszawie` (`896`, pod
    `Warszawa` `265`).
  - Utworzono podroz `#66` (`Wietnam, Kambodża i Tajlandia`, `2013-01-10`–`2013-01-26`,
    `purpose=Wakacje`, `rating=4.5`, `number_of_flights=8`, `has_photo_album=true`,
    `is_description_complete=false`, `reflections=NULL`, spis dni w `notes`),
    uczestnicy: `Jarek Pastuszak` (`#1`), `Hania Pastuszak` (`#2`), `102` wpisy
    w `travel_locations` (`98` unikalnych miejsc, `17/17` dni, `0` brakow GPS,
    puste `travel_locations.notes` do uzupelnienia przez uzytkownika, 4 kraje:
    `Kambodża`, `Polska`, `Tajlandia`, `Wietnam`). Backupy i logi JSON w
    katalogu scratch sesji.

- 2026-12-15: w bazie Neon zweryfikowano i uzupelniono wpisy dla `Cesarskich
  Chin` z dni 25–26.04.2011 (Luoyang, Shaolin, Zhengzhou):
  - 25.04 (Luoyang): zaktualizowano `Groty Longmen` (`97`, korekta WGS-84 na
    klify Zachodniego Wzgorza `34.55614, 112.47065`, dwuakapitowy opis i pelne
    `notes` zamiast `NULL`) oraz `Swiatynia Bialego Konia` (`98`, WGS-84
    `34.72433, 112.59814` bez zmian — zgodne z OSM, dwuakapitowy opis i pelne
    `notes`); dodano 4 nowe niepodpiete miejsca: `Stare Miasto w Luoyang`
    (`879`, typ `dzielnica` `13`, pod `Luoyang` `96`, WGS-84 `34.68256,
    112.4684`), `Brama Lijingmen` (`881`, typ `atrakcja turystyczna` `6`, pod
    `879`, WGS-84 `34.6821, 112.46523`), `Swiatynia Fengxian` (`882`, typ
    `swiatynia` `17`, pod `97`, WGS-84 `34.55273, 112.47018`) oraz `Macau Food
    Street` (`883`, `兴记·澳门食街`, typ `restauracja` `4`, pod `96`, Xiyuan
    Road 6 / Jianxi, WGS-84 `34.65764, 112.39415`).
  - 26.04 (Shaolin -> Zhengzhou): zaktualizowano `Swiatynia Shaolin` (`99`,
    uzupelniono linie `GPS: 34.5084, 112.93521` w `notes`, opis i WGS-84 bez
    zmian), `Las Pagod w swiatyni Shaolin` (`100`, korekta blednego GPS z
    `34.51218, 112.93502` na WGS-84 OSM `34.50479, 112.93142`, dwuakapitowy
    opis i pelne `notes` zamiast `NULL`) oraz `Zhengzhou` (`101`, rozbudowany
    dwuakapitowy opis i pelne `notes`, WGS-84 `34.74725, 113.61932` bez zmian);
    dodano nowe niepodpiete miejsce `Zhengzhou Railway Station` (`884`, `郑州站`,
    typ `dworzec kolejowy` `45`, pod `Zhengzhou` `101`, WGS-84 `34.74751,
    113.65367` — w 2011 r. glowny dworzec z nowym terminalem zachodnim z I 2010,
    przed otwarciem `Zhengzhou East` we IX 2012). Backupy i logi JSON w scratch
    sesji.

- 2026-12-14: dodano w bazie Neon 11 nowych niepodpietych miejsc w Tajlandii
  dla kolejnych dwoch dni wycieczki `Wietnam, Kambodza i Tajlandia`:
  - Krabi Town: `Krabi Town` (`868`, typ `miasto`, pod `Krabi` `853`, WGS-84
    `8.0630, 98.9155`) oraz pod `868`: `The Mud Crabs Sculpture` (`869`, typ
    `pomnik`, WGS-84 `8.06725, 98.91712`), `Wat Kaew Korawaram` (`870`, typ
    `swiatynia`, WGS-84 `8.06321, 98.91408`) i `Maharaj Market` (`871`, typ
    `targ`, WGS-84 `8.06657, 98.91316`).
  - Wybrzeze Krabi / rejs 4 Islands: `Polwysep Railay` (`872`, typ `polwysep`,
    pod `Krabi` `853`, WGS-84 `8.01068, 98.83966`) oraz pod `872`: `Plaza Phra
    Nang (Zatoka Ksiezniczki)` (`873`, typ `plaza`, WGS-84 `8.00594, 98.83766`)
    i `Jaskinia Phra Nang (Jaskinia Ksiezniczki)` (`874`, typ `atrakcja
    turystyczna`, WGS-84 `8.00366, 98.84017`); pod `Krabi` `853`: `Koh Kai
    (Chicken Island)` (`875`, typ `wyspa`, WGS-84 `7.95348, 98.80632`), `Koh
    Tup` (`876`, typ `wyspa`, WGS-84 `7.96096, 98.81003`) i `Koh Poda` (`877`,
    typ `wyspa`, WGS-84 `7.97139, 98.80861`); pod `Ao Nang` `854`: `Nopparat
    Thara Beach` (`878`, typ `plaza`, WGS-84 `8.04329, 98.80878`).
  Wszystkie z dwuakapitowymi opisami, metryczkami `notes` i backupami JSON w
  scratch sesji.

- 2026-12-14: w bazie Neon zweryfikowano i uzupelniono wpisy dla `Cesarskich
  Chin` z dnia 24.04.2011 (Xi'an -> Luoyang): `Wielka Pagoda Dzikiej Gesi`
  (`93`, rozszerzony dwuakapitowy opis i pelne `notes`, WGS-84 `34.2198,
  108.95943` bez zmian), `Wielki Meczet w Xi'an` (`94`, przepiecie hierarchii
  pod `Dzielnica islamska` `95`, korekta WGS-84 na `34.26339, 108.93653`,
  dwuakapitowy opis i pelne `notes`), `Dzielnica islamska` (`95`, dwuakapitowy
  opis i pelne `notes`, WGS-84 bez zmian) oraz `Luoyang` (`96`, rozbudowany
  dwuakapitowy opis i pelne `notes`, WGS-84 bez zmian). Dodano 4 nowe
  niepodpiete miejsca: `Xi'an North Railway Station` (`864`, typ `dworzec
  kolejowy` `45`, pod `Xi'an` `90`, WGS-84 `34.37756, 108.93393`), `Luoyang
  Grand Hotel` (`865`, typ `hotel` `5`, pod `Luoyang` `96`, WGS-84 `34.63976,
  112.40074`), `Klasztor Da Ci'en` (`866`, typ `swiatynia` `17`, pod `Xi'an`
  `90`, WGS-84 `34.2194, 108.95944`, z przepieciem `Wielkiej Pagody Dzikiej
  Gesi` `93` pod `866`) oraz `Luoyang Longmen Railway Station` (`867`, typ
  `dworzec kolejowy` `45`, pod `Luoyang` `96`, WGS-84 `34.59428, 112.45269`).
  Backupy zapisane w scratch sesji.

- 2026-12-14: w bazie Neon zweryfikowano i uzupelniono wpisy dla `Cesarskich
  Chin` z dnia 23.04.2011 (Xi'an): `Xi'an` (`90`, uzupelniono linie `GPS:` w
  `notes`, opis i WGS-84 GPS juz kompletne), `Mury miejskie Xi’an` (`91`,
  korekta WGS-84 na Brame Poludniowa Yongningmen `34.2531, 108.94232`,
  dwuakapitowy opis i pelne `notes` zamiast `NULL`) oraz `Muzeum Armii
  Terakotowej` (`92`, korekta GCJ-02 -> WGS-84 Hala nr 1 `34.3851, 109.27316`,
  rozszerzony opis i pelne `notes`). Dodano 2 nowe niepodpiete miejsca pod
  `Xi'an` (`90`): `Stare Miasto w Xi'an` (`862`, typ `dzielnica`, WGS-84
  `34.2615, 108.9412`) i `Xi'an Daqin Terracotta and Lacquer Furniture Art
  Factory` (`863`, typ `atrakcja turystyczna`, dystrykt Lintong / Qinling North
  Road, WGS-84 `34.37458, 109.19577`). Backup zapisany w scratch sesji.

- 2026-12-13: dodano w bazie Neon 16 nowych niepodpietych miejsc w Tajlandii:
  pod `Park Narodowy Khao Sok` (`839`) zapisano `Win Elephant Tour Khao Sok`
  (`846`), `Lokalny targ w Khlong Sok` (`847`), `Rzeka Sok (Khlong Sok)`
  (`848`), `Wat Tham Phanthurat` (`849`), `Wat Tham Wararam` (`850`),
  `Khlong Sok` (`851`) oraz `Jezioro Cheow Lan (Rajjaprabha)` (`852`), a dla
  prowincji Krabi dodano `Krabi` (`853`), `Ao Nang` (`854`, pod `853`),
  `Vogue Resort & Spa Krabi` (`855`, pod `854`), `Ao Nang Beach Road` (`856`,
  pod `854`), `I'm Tak Krabi Beauty Center` (`857`, typ `uzdrowisko`, pod
  `854`), `Ban Laem Pho` (`858`, pod `853`), `Susan Hoi (Plaza Skamienialych
  Muszli)` (`859`, pod `858`), `Ao Nang Beach` (`860`, pod `854`) i `Ao Nang
  Photo Travel` (`861`, pod `854`), z dwuakapitowymi opisami, metryczkami
  `notes` i WGS-84 GPS (backupy w scratch sesji).

- 2026-12-13: domknieto i wypchnieto na `main` commit `333a11e`
  (`Add railway station icon for dworzec kolejowy`): dodano ikone `🚉` dla typu
  `dworzec kolejowy` w `static/js/utils.js` oraz asercje w `tools/smoke_js.mjs`.
  Lokalnie przeszly: `node --check`, `node tools/smoke_js.mjs`, Ruff,
  `unittest` 88/88 (11 skipow) i `git diff --check`. GitHub Actions zielone
  (`runs/49106051109`), produkcja `/healthz` potwierdzila build `333a11e`, a
  `python tools/smoke_prod.py` przeszedl 12/12 OK (prywatny widok z nowa ikona
  po zalogowaniu do krotkiej kontroli recznej przez uzytkownika).
  W bazie Neon zweryfikowano i uzupelniono wpisy dla `Cesarskich Chin` z dnia
  22.04.2011 (Pekin): zaktualizowano `Hutongi` (`87`, zmiana typu na
  `dzielnica`, korekta GCJ-02 -> WGS-84 `39.93711, 116.3969`, pelny opis i
  `notes`), `Letni Palac` (`88`, korekta GCJ-02 -> WGS-84 `39.99783, 116.26798`,
  dwuakapitowy opis i pelne `notes`) oraz `Kunming Lake` (`89`, przepiecie
  hierarchii pod `Letni Palac` `88`, rozszerzony opis i pelne `notes`, GPS
  WGS-84 bez zmian). Dodano 5 nowych niepodpietych miejsc: `Dluga Galeria`
  (`841`, pod `Letni Palac` `88`, WGS-84 `39.99702, 116.27006`), `Beijing West
  Railway Station` (`842`, pod `Pekin` `77`, nowy typ `dworzec kolejowy` `45`,
  WGS-84 `39.89367, 116.3151`), `Pagoda Buddyjskiego Kadzidla` (`843`, typ
  `swiatynia`, pod `Letni Palac` `88`, WGS-84 `39.99806, 116.26794`),
  `Marmurowa Lodz` (`844`, pod `Letni Palac` `88`, WGS-84 `39.99674, 116.26368`)
  oraz `Silk Market` (`845`, typ `targ`, pod `Pekin` `77`, WGS-84
  `39.90812, 116.4435`). Backupy przed zmianami zapisane w scratch sesji.

- 2026-12-13: wykonano przeglad kompletnosci bazy Neon i uzupelniono 5 partii
  losowo dobranych niekompletnych lokalizacji (z priorytetem na 3 braki, z
  akceptacja kazdej dziesiatki przez uzytkownika): zapisano 48/50 rekordow
  (dwuakapitowe opisy w `address`, ustrukturyzowane metadane w `notes` z
  zachowaniem istniejacych wpisow, 31 nowych WGS-84 GPS oraz korekta blednego
  GPS dla `Borgo Parrini` ID `443` z okolic Marsali na Partinico). Na prosbe
  uzytkownika pominieto nietkniete 2 niejednoznaczne rekordy do pozniejszej
  weryfikacji: `Cala Venezia` (`420`) i `Portopizza` (`600`). Stan aktywnych
  lokalizacji (816) po zmianie: 455 w pelni kompletnych merytorycznie (55,8%,
  wzrost z 407), tylko 1 z 3 brakami (`420`), 170 z 2 brakami, 190 z 1 brakiem;
  braki per pole: `address` 258 (400 bogatych opisow >=400 zn.), `notes` 167,
  GPS 108. Kazda partia zapisana z osobnym backupem JSON w katalogu scratch
  sesji; `CURRENT_STATE.md` zaktualizowany lokalnie (bez commita ze wzgledu na
  wczesniejszy dirty state pliku i brak zmian kodu aplikacji).

- 2026-12-12: domknieto i wypchnieto na `main` commit `8532940`
  (`Expand and refine location type icons and map popup icons`): pelna mapa 40
  ikon typow miejsc w `static/js/utils.js` (`LOCATION_TYPE_ICONS` + normalizacja
  wielkosci liter), uzycie `locationIcon()` w dymkach mapy w `static/js/map.js`
  oraz testy w `tools/smoke_js.mjs`. Lokalnie przeszly: `node --check`,
  `node tools/smoke_js.mjs`, Ruff, `unittest` 88/88 (11 skipow) i `git diff --check`.
  GitHub Actions zielone (`runs/48970486265`), produkcja `/healthz` potwierdzila
  build `8532940`, `python tools/smoke_prod.py` przeszedl 12/12 OK, a wdrozone
  `utils.js` i `map.js` serwuja nowe ikony (prywatny widok po zalogowaniu do
  krotkiej kontroli recznej przez uzytkownika). W bazie Neon uzupelniono tez
  wpisy i WGS-84 GPS dla `Cesarskich Chin` (20-21.04.2011) oraz dodano nowe
  miejsca (niepodpiete): `Wieza Bebnow` (`814`), `Park Jingshan` (`815`),
  `Stacja metra Shaoyaoju` (`816`, nowy typ `stacja metra`) i
  `Grobowce dynastii Ming` (`817`). Dodano takze 12 nowych niepodpietych miejsc
  dla Kambodzy / Angkoru (`818`–`829`): `Park Archeologiczny Angkor` (`818`,
  pod `Siem Reap` `809`), `Angkor Thom` (`819`, pod `818`) wraz z 5 zabytkami
  w jego murach (`820`–`824`) oraz `Angkor Wat` (`825`), `Ta Prohm` (`826`),
  `Khmer Family Restaurant` (`827`, strefa Srah Srang / Banteay Kdei),
  `Swiatynia Ta Nei` (`828`) i `Prasat Banteay Kdei` (`829`, wszystkie pod `818`),
  oraz 5 nowych niepodpietych miejsc w Tajlandii (`830`–`834`): `Phuket` (`830`),
  `Phuket Town` (`831`, pod `830`), `Bangkok Don Mueang International Airport`
  (`832`, pod `Bangkok` `192`), `Phuket International Airport` (`833`, pod `830`)
  i `Phuket Merlin Hotel` (`834`, pod `831`), oraz 6 kolejnych miejsc w Tajlandii
  (`835`–`840`): `Zatoka Phang Nga (Park Narodowy Ao Phang Nga)` (`835`),
  `Khao Phing Kan (Wyspa Jamesa Bonda)` (`836`, pod `835`), `Koh Panyee` (`837`,
  pod `835`), `Panyee Restaurant` (`838`, pod `837`), `Park Narodowy Khao Sok`
  (`839`) i `Khao Sok River Lodge` (`840`, pod `839`).

- 2026-12-11: domknieto i wypchnieto na `main` pakiet 5 atomowych, latwo
  odwracalnych commitow (`0b96416`..`5c77ff0`, punkt powrotu `001cbb2`):
  1. `0b96416` — TCP keepalives i bezpieczne odzyskiwanie polaczen puli DB w
     `core.py` (brak wycieku slotow po `rollback()` + jednokrotny retry
     `query()` na zerwanym polaczeniu z puli) oraz ukrycie szczegolow wyjatku
     w publicznym `/healthz`.
  2. `e2db4a1` — spojne obiekty bledow z `api()` przy `503`/bledzie sieci
     (koniec falszywych ekranow "wszystko kompletne"), globalna obsluga
     wygaslej sesji `401` oraz guardy bledow w modalach i widokach.
  3. `2ae75f7` — rozdzielenie walut w rankingach `top_expensive`,
     `cost_per_day`, Hall of Fame `priciest` i sortowaniu kosztow podrozy,
     klikalne wiersze rankingow kosztow oraz wieloletni cache statystyk bez
     `cache.clear()` przy przelaczaniu lat.
  4. `6725126` — pelne polskie znaki w Inspiracjach i menu, kontekstowy
     przycisk Wstecz (`navigateBackOr` + `previousRouteBackLabel`), zamykanie
     gornego modala/confirm/kreatora klawiszem `Escape` oraz wyszukiwarka
     podrozy w pickerze `Miejsca do uzupelnienia`.
  5. `5c77ff0` — wydzielenie `static/js/location_todo.js` i
     `static/js/trash.js` z `locations.js`, wspolne helpery
     `createLocationWithDuplicateCheck` i `mountSheetModal`, odfiltrowanie
     usunietych miejsc w `stats_quality.py` i `parent_name` w `locations.py`
     oraz blokada cykli `parent_location_id`.
  Weryfikacja: Ruff OK, `py_compile` OK, `unittest` 88/88 (11 skipow bez
  `TEST_DATABASE_URL`), realny PostgreSQL fixture 11/11 OK, `node --check` na
  wszystkich 14 plikach JS OK, `node tools/smoke_js.mjs` OK. GitHub Actions
  dla `5c77ff0` zielone (`runs/48835381014`), produkcja `/healthz` potwierdzila
  build `5c77ff0`, `python tools/smoke_prod.py` przeszedl 12/12 OK, nowe pliki
  statyczne zwracaja HTTP 200, a browser smoke potwierdzil ekran logowania bez
  bledow konsoli i bez overflow (prywatny flow po zalogowaniu do kontroli
  recznej przez uzytkownika).

- Projekt: prywatna PWA `Moje Podroze` do zarzadzania podrozami, miejscami,
  uczestnikami, mapa i statystykami.
- Backend: Flask + PostgreSQL Neon, deploy na Render przez `gunicorn app:app`.
- Frontend: vanilla JS SPA bez frameworka, globalne skrypty w `templates/index.html`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `84fa828 Improve
  location quality workflow`: pierwszy przyrost `Centrum jakosci danych 2.0`.
  Z listy `Miejsca do uzupelnienia` mozna teraz przypisac miejsce bez wizyt
  bezposrednio do wybranej podrozy, uzupelnic daty pobytu i opcjonalnie dodac
  miejsce nadrzedne. Szybka edycja GPS/adresu/notatek oraz przypisanie do
  podrozy wracaja po zapisie do listy brakow, zachowujac jej aktywne filtry i
  grupowanie. API listy dolacza nazwe miejsca nadrzednego w istniejacym
  zapytaniu, bez dodatkowego requestu. Pozostale cztery inicjatywy maturity
  oraz dalsze przyrosty centrum jakosci sa zapisane w `BACKLOG.md`. Lokalnie
  przeszly: skladnia JS, smoke JS, Ruff, kompilacja Pythona, 79 testow
  (10 skipow) i `git diff --check`. GitHub Actions zakonczyl sie sukcesem,
  produkcja `/healthz` potwierdzila build `84fa828`, bezsekretowy smoke
  produkcji przeszedl 12/12, a produkcyjny `locations.js` zawiera nowy picker
  i kontekst powrotu. Browser potwierdzil ekran logowania bez bledow konsoli;
  prywatny flow wymaga jeszcze krotkiej kontroli po zalogowaniu.
- Ostatnio domkniete lokalnie: karty w `Miejsca do uzupelnienia` pokazuja
  teraz konkretne powiazane podroze jako przyciski otwierajace ich szczegoly.
  Miejsce bez wizyt ma czytelna akcje `Brak podrozy · otworz miejsce` zamiast
  martwego przejscia. `/api/locations/todo` dolacza uporzadkowana liste
  unikalnych podrozy w istniejacej preagregacji SQL, bez dodatkowych requestow
  z frontendu i bez duplikatow z wizyt przez miejsca podrzedne. Lokalnie
  przeszly: skladnia JS, smoke JS, Ruff, kompilacja Pythona, 79 testow
  (10 skipow) i `git diff --check`.
- Ostatnio domkniete lokalnie: pierwszy kontrolowany podzial najwiekszego
  modulu frontendu. Caly obszar `Inspiracje i kolekcje` zostal przeniesiony z
  `static/js/locations.js` do `static/js/location_inspirations.js`, bez zmiany
  globalnego API i zachowania widokow. `locations.js` zmniejszyl sie z 2728 do
  1791 linii, a shell laduje nowy modul bezposrednio po nim. Smoke JS pilnuje
  granicy odpowiedzialnosci, funkcji glownego widoku i szczegolow kolekcji, a
  test shella sprawdza kolejnosc skryptow. Korzysc: dalsze zmiany miejsc nie
  musza przechodzic przez prawie 3-tysieczny plik, a obszar inspiracji mozna
  rozwijac i testowac osobno. Lokalnie przeszly: skladnia obu plikow JS, smoke
  JS, Ruff, kompilacja Pythona, 79 testow (10 skipow) i `git diff --check`.
- Ostatnio domkniete lokalnie: pakiet stabilizacji backendu i bezpieczenstwa.
  Blad migracji schematu zatrzymuje teraz start procesu zamiast uruchamiac
  aplikacje na potencjalnie niezgodnej bazie. Nieoczekiwane bledy DB sa
  logowane po stronie serwera, ale odpowiedz HTTP nie ujawnia tresci wyjatku.
  Mutacje przegladarkowe z obcego `Origin` sa odrzucane 403; dodatkowe legalne
  originy mozna podac przez `TRUSTED_ORIGINS`. CI kompiluje tez
  `stats_yearbook.py` i `schema_migrations.py`, a `ruff.toml` stabilizuje
  dotychczasowy zestaw regul niezaleznie od wersji Ruffa. Lokalnie przeszly:
  Ruff, kompilacja Pythona, 79 testow (10 skipow), smoke JS i
  `git diff --check`.
- Aktualny glowny kierunek: po domknieciu efektownego Rocznika 2.0 najlepsze
  kolejne prace to male domkniecia UX/statystyk albo dalsze centrum brakow
  miejsc, bez otwierania duzego nowego obszaru.
- Ostatnio domkniete i wypchniete na GitHub w commicie `af45d1f Show
  inspirations on location detail`: profil miejsca pokazuje teraz stan
  `Inspiracji`, kolekcje przypiete do miejsca oraz szybkie akcje dodania do
  listy marzen, zmiany statusu, edycji metadanych i dodania do kolekcji.
  Backendowy detal `/api/locations/<id>` zwraca `inspiration` i `collections`,
  wiec profil czyta stan z jednego kontraktu zamiast zgadywac po cache'u listy.
  Lokalnie przeszly: kompilacja Pythona, Ruff, `python -m unittest discover -s
  tests` (76 testow, 10 skipow), `git diff --check` i `tools/smoke_js.mjs`
  przez Node REPL MCP. Zwykly `node` nadal nie jest w PATH. GitHub Actions byly
  zielone, produkcja `/healthz` potwierdzila build `af45d1f`, `python
  tools/smoke_prod.py` przeszedl 12/12 OK, a pobrane produkcyjne `locations.js`
  i `app.css` zawieraly nowy panel profilu. Browser control nie byl wystawiony
  przez `tool_search`, wiec prywatny flow wymaga recznego smoke po zalogowaniu.
- Ostatnio domkniete i wypchniete na GitHub w commicie `0ef5f87 Add location
  inspirations`: dodano pierwszy przyrost `Inspiracji` dla miejsc. Backend ma
  wersjonowana migracje `location_inspirations`, `location_collections` i
  `location_collection_items`, walidacje Pydantic, API listy marzen oraz
  kolekcji, a backup JSON obejmuje nowe tabele. Frontend ma trase
  `#/locations/wishlist`, wejscie `Miejsca -> Narzedzia -> Inspiracje`, widok
  listy marzen z filtrami statusu/sortowania, szybka zmiana statusu,
  dodawanie nowego lub istniejacego miejsca do marzen oraz panel kolekcji z
  przypinaniem miejsc. Lokalnie przeszly: kompilacja Pythona, Ruff,
  `python -m unittest discover -s tests` (76 testow, 10 skipow),
  `git diff --check` i `tools/smoke_js.mjs` przez Node REPL MCP. Zwykly
  `node` nadal nie jest dostepny w PATH. GitHub Actions byly zielone, produkcja
  `/healthz` potwierdzila build `0ef5f87`, `python tools/smoke_prod.py`
  przeszedl 12/12 OK, a pobrany produkcyjny `locations.js` zawieral nowe API
  i wejscie `Inspiracje`. Browser control nie byl wystawiony w tej sesji, wiec
  prywatny flow wymaga recznego smoke po zalogowaniu.
- Ostatnio domkniete i wypchniete na GitHub w commicie `9143483 Show missing
  GPS stops on travel maps`: panel numerowanej mapy podrozy pokazuje teraz
  konkretna, zwijana liste etapow pominietych z powodu braku GPS. Nazwa
  miejsca otwiera jego profil, a `Uzupelnij GPS` otwiera edycje od razu na
  wspolrzednych. Wejscie w profil daje przycisk `Trasa na mapie`; udany zapis
  GPS automatycznie odswieza cache mapy i wraca do tej samej podrozy oraz
  wybranego dnia. Anulowanie edycji z mapy sprzata kontekst powrotu.
  Korzysc: brakujace markery sa teraz konkretna lista pracy, a nie tylko
  anonimowy licznik, i mozna uzupelniac trase bez gubienia miejsca w aplikacji.
  Lokalnie przeszly smoke JS, Ruff, 74 testy (9 skipow) i `git diff --check`.
  GitHub Actions byly zielone, produkcyjny `python tools/smoke_prod.py`
  przeszedl 12/12 OK, `/healthz` potwierdzil build `9143483`, a produkcyjne
  JS/CSS potwierdzily liste brakow, szybka akcje GPS, zachowanie dnia i powrot
  po zapisie. Browser pokazal ekran logowania bez bledow konsoli; prywatny
  flow nadal wymaga krotkiego smoke po zalogowaniu.
- Ostatnio domkniete i wypchniete na GitHub w commicie `0e5aed9 Harden inline
  map handlers`: pakiet stabilizacyjny po poprawce apostrofow. Przycisk
  `Trasa na mapie` przekazuje przez HTML tylko ID podrozy, a aktualny obiekt
  trasy jest budowany dopiero po kliknieciu z `window._currentTravel`.
  Upraszcza to przeplyw, usuwa serializowany JSON z `onclick` i gwarantuje, ze
  mapa bierze aktualna kolejnosc, daty oraz liste miejsc po edycji lub
  usunieciu wpisu. Audyt wszystkich `static/js/*.js` ujednolicil dynamiczne
  tekstowe argumenty handlerow na `jsStringArg()` oraz zabezpieczyl cale
  atrybuty kodu przez `escapeAttr()`. Smoke JS ma straznik blokujacy powrot
  surowej interpolacji albo HTML-owego escapowania w argumencie JavaScript i
  sprawdza apostrofy, cudzyslowy, backslash, nowa linie i markup. Lokalnie
  przeszly smoke JS, Ruff, 74 testy (9 skipow) i `git diff --check`. GitHub
  Actions byly zielone, produkcyjny `python tools/smoke_prod.py` przeszedl
  12/12 OK, `/healthz` potwierdzil build `0e5aed9`, a pobrane produkcyjne
  `travels.js`/`map.js` potwierdzily handler tylko z ID i obiektowy stan
  trasy. Browser pokazal ekran logowania bez bledow konsoli, ale bez sesji
  administratora nie mozna bylo kliknac prywatnych `Cesarskich Chin`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `ea5c8b8 Fix travel
  map links with apostrophes`: poprawka przycisku `Trasa na mapie` dla
  podrozy, ktorych nazwa albo nazwa miejsca zawiera apostrof, np. `Xi'an` w
  `Cesarskich Chinach`. Zakodowany payload trasy byl wstawiany do inline
  `onclick` bez escapowania dla kontekstu JavaScript, przez co przegladarka
  widziala bledny handler. `travels.js` uzywa teraz `jsStringArg()`, a smoke JS
  wykonuje klik dla takiej trasy i sprawdza pelny odkodowany payload.
  `AGENTS.md` zapisuje tez domyslny pelny proces domkniecia zmian:
  testy -> commit -> push -> CI/deploy -> smoke produkcji. Lokalnie przeszly
  smoke JS, 74 testy (9 skipow) i `git diff --check`. GitHub Actions byly
  zielone, produkcyjny `python tools/smoke_prod.py` przeszedl 12/12 OK,
  `/healthz` potwierdzil build `ea5c8b8`, a wdrozony `travels.js` zawiera
  poprawke. Browser dotarl do ekranu logowania bez sesji administratora, wiec
  prywatny klik `Cesarskich Chin` pozostaje krotkim smoke recznym.
- Ostatnio domkniete i wypchniete na GitHub w commicie `6c9dad1 Harden cache
  and async view state`: pakiet stabilizacyjny po optymalizacji duzych widokow.
  Frontend wersjonuje cache, wiec odpowiedz rozpoczeta przed zapisem nie moze
  po zapisie ponownie zapamietac starych danych. Spoznione odpowiedzi listy
  podrozy, miejsc, mapy, statystyk, list brakow i szczegolow sa ignorowane po
  zmianie ekranu albo rozpoczeciu nowszego renderu. Udane POST/PUT/DELETE
  czyszcza cache, a bledne mutacje go zachowuja. `Procfile` jawnie wymusza
  jeden worker Gunicorna, zgodnie z procesowym cache backendu. Realny
  PostgreSQL fixture potwierdzil zmiane ETag i odswiezenie `/api/locations`
  po dodaniu, edycji, soft delete i restore. Browser smoke wykonal szybkie
  sekwencje `Miejsca -> Mapa -> Podroze` oraz
  `Mapa -> Statystyki -> Miejsca` na desktopie i 390x844 bez bledow konsoli,
  nadpisania widoku ani overflow. Lokalnie przeszly kompilacja Pythona, Ruff,
  74 testy (9 skipow), smoke JS, `git diff --check` i realny PostgreSQL 9/9.
  Kontrolny pomiar zachowal cieple czasy ok. 4-10 ms. GitHub Actions byly
  zielone, a produkcyjny `python tools/smoke_prod.py` przeszedl 12/12 OK i
  potwierdzil build `6c9dad1`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `d771c2a Speed up
  large data views`: pakiet wydajnosciowy oparty na pomiarach rzeczywistej
  bazy. `/api/locations`, `/api/locations/todo` i `/api/map-locations` maja
  teraz krotki cache procesu uniewazniany wersja zapisow DB, a `etag_json()`
  serializuje odpowiedz tylko raz. Powtorne czasy test clienta spadly
  medianowo z ok. 138-161 ms do 5-14 ms, czyli 10-26 razy. Frontend
  wspoldzieli zaladowane miejsca, podroze, liste brakow i dane mapy, usuwa
  cache po zapisie albo pull-to-refresh, wyszukuje miejsca lokalnie oraz
  wykorzystuje ponownie markery Leafleta. Lista 711 miejsc renderuje sie
  partiami po 60 kart, pomija koszt ukladu poza ekranem i animuje tylko
  pierwsza partie. Browser smoke na prawdziwej bazie potwierdzil 711 kart,
  29 krajow, lokalne wyszukiwanie `Helsinki` do 3 wynikow, 504 karty brakow,
  530 miejsc mapy oraz brak poziomego overflow na 390x844. Lokalnie przeszly
  kompilacja Pythona, Ruff, 72 testy (9 skipow), smoke JS i
  `git diff --check`. GitHub Actions byly zielone, a produkcyjny
  `python tools/smoke_prod.py` przeszedl 12/12 OK i potwierdzil build
  `d771c2a`. Render potwierdzil kompresje Brotli, wiec nie dodawano osobnej
  biblioteki kompresujacej.
- Ostatnio domkniete i wypchniete na GitHub w commitach `f09a511 Show travel
  routes on the map` i korekcie `1efe328 Remove misleading travel route
  lines`: przycisk w sekcji "Trasa i miejsca" otwiera teraz mape podrozy z
  numerowanymi markerami zgodnymi z kolejnoscia wizyt, popupami z numerem i
  data oraz panelem nazwy, zakresu dat i liczby etapow. Proste linie miedzy
  markerami zostaly usuniete, poniewaz mogly sugerowac nieprawdziwy przebieg
  przejazdu. Miejsca bez GPS sa pomijane na mapie i liczone w panelu;
  "Wszystkie miejsca" przywraca zwykle markery i klastry.
  Browser smoke na prawdziwej podrozy Tirana/Kosowo potwierdzil 25 markerow,
  poprawny popup etapu 25, brak overflow na 390x844 oraz bezbledny
  powrot do 528 miejsc. Lokalnie przeszly Ruff, 60 testow (7 skipow), smoke
  JS i `git diff --check`. GitHub Actions byly zielone, a produkcyjny
  `python tools/smoke_prod.py` przeszedl 12/12 OK i potwierdzil build
  `1efe328`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `9e2c1db Add manual
  ordering for travel stops`: miejsca z ta sama data wizyty mozna teraz
  porzadkowac strzalkami gora/dol w trybie `Kolejnosc` sekcji "Trasa i
  miejsca". Kolejnosc jest trwale zapisywana w `travel_locations.visit_order`
  przez wersjonowana migracje, obowiazuje jednoczesnie na liscie i numerowanych
  markerach mapy, a nowe miejsce lub wpis przeniesiony na inny dzien trafia na
  koniec tego dnia. Soft-deleted miejsca nie blokuja porzadkowania widocznych
  wpisow. Lokalnie przeszly kompilacja Pythona, Ruff, 67 testow (8 skipow),
  smoke JS i `git diff --check`. GitHub Actions byly zielone, a produkcyjny
  `python tools/smoke_prod.py` przeszedl 12/12 OK i potwierdzil build
  `9e2c1db`. In-app Browser nadal nie widzi lokalnego `127.0.0.1`, wiec po
  deployu pozostaje krotki reczny smoke na telefonie.
- Ostatnio domkniete i wypchniete na GitHub w commicie `85bbe7c Filter travel
  map by day`: numerowana mapa podrozy ma teraz poziomo przewijany filtr
  `Wszystkie` oraz dni, w ktorych zapisano miejsca, np. `Dzien 1`, `Dzien 2`,
  `Dzien 5`. Wybranie dnia pokazuje tylko jego markery i dopasowuje widok
  mapy, ale zachowuje globalne numery etapow calej podrozy. Miejsca sa
  przypisywane do dnia wedlug `arrival_date`; osobno obslugiwane sa wpisy bez
  daty. Lokalnie przeszly Ruff, 67 testow (8 skipow), smoke JS i
  `git diff --check`. Smoke JS sprawdza filtrowanie dnia, globalny numer
  markera i powrot do wszystkich dni. GitHub Actions byly zielone, a
  produkcyjny `python tools/smoke_prod.py` przeszedl 12/12 OK i potwierdzil
  build `85bbe7c`. In-app Browser otworzyl produkcyjny login na 390x844, ale
  swieza sesja nie byla uwierzytelniona, wiec interakcyjnego smoke prywatnej
  mapy nie wykonywano.
- Ostatnio domkniete i wypchniete na GitHub w commicie `5405553 Harden
  validation migrations and route state`: pakiet stabilizacyjny po mapie
  tras. Wspolna odpowiedz walidacji Pydantic usuwa nieserializowalny kontekst
  `ValueError`, dzieki czemu bledna ocena, pusta nazwa miejsca lub osoby
  zwracaja teraz JSON HTTP 400 zamiast awarii 500. Migracje startowe sa
  serializowane transakcyjna blokada advisory PostgreSQL, wiec rownolegle
  startujace workery Gunicorna nie wykonuja tej samej migracji jednoczesnie.
  Mapa korzysta ze wspolnej obslugi bledow API i poprawnego helpera `toast`.
  Smoke JS sprawdza tez spojnosc payloadu mapy po zmianie dnia i usunieciu
  miejsca z trasy oraz awaryjna sciezke blednego payloadu mapy. Lokalnie
  przeszly kompilacja Pythona, Ruff, 70 testow (9 skipow), smoke JS i
  `git diff --check`; realny PostgreSQL fixture przeszedl 9/9, w tym ochrone
  FK dla slownikow, osoby i miejsca uzywanego w podrozy. GitHub Actions byly
  zielone, a produkcyjny `python tools/smoke_prod.py` przeszedl 12/12 OK i
  potwierdzil build `5405553`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `def76ae Compact
  location descriptions on mobile`: dlugie opisy na kartach listy miejsc sa
  ograniczone do 2 linii, a w profilu miejsca do 3 linii z natywnym
  `Pokaz wiecej`/`Zwin opis`; krotkie opisy pozostaja w pelni widoczne.
  Dymki mapy maja skrocony opis i liste podrozy, limit wysokosci, przewijanie
  oraz `keepInView`, dzieki czemu nie wypadaja poza ekran iPhone'a. Browser
  smoke na viewportcie 390x844 potwierdzil brak poziomego overflow, poprawne
  rozwijanie oraz popup 177 px mieszczacy sie w obszarze mapy. Lokalnie
  przeszly Ruff, 60 testow (7 skipow), smoke JS i `git diff --check`.
  GitHub Actions byly zielone, a produkcyjny `python tools/smoke_prod.py`
  przeszedl 12/12 OK i potwierdzil build `def76ae`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `c30d196 Add cost
  timeline and stats deep links`: sekcja Koszty pokazuje teraz koszty wedlug
  lat dla widoku "Wszystkie" oraz wedlug miesiecy dla wybranego roku, z
  najdrozszym okresem i porownaniem rok do roku. Statystyki zachowuja sekcje i
  rok w URL, np. `#/stats?section=costs&year=2025`, takze po odswiezeniu.
  Lokalnie przeszly kompilacja Pythona, Ruff, 60 testow (7 skipow), smoke JS
  i `git diff --check`. Browser smoke potwierdzil desktop, mobile, deep link i
  odswiezenie bez bledow konsoli. GitHub Actions byly zielone, a produkcyjny
  `python tools/smoke_prod.py` przeszedl 12/12 OK i potwierdzil build
  `c30d196`.
- Ostatnio domkniete w bazie Neon 2026-06-17: kolejna ostrozna partia jakosci
  danych miejsc. Z losowej puli niepelnych miejsc wybrano 40 jednoznacznych
  rekordow i uzupelniono tylko pewne pola: 35 opisow w `address`, 39 notatek
  `Typ:`/`Region:` oraz 3 brakujace GPS. Istniejace opisy/notatki zostaly
  zachowane; przy braku precyzyjnego GPS dla portu Mazara del Vallo
  wspolrzedne zostaly pominiete. Po zmianie aktywne miejsca: 339 z adresem,
  430 z notatkami, 528 z GPS, 484 nadal z co najmniej jednym brakiem.
  Backup i finalny raport:
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_data_quality\locations_fill_backup_20260617_182151.json`
  oraz
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_data_quality\locations_fill_final_report_20260617_182541.json`.
  Weryfikacja procesu: `git diff --check -- CURRENT_STATE.md` przeszedl,
  dokumentacyjny commit zostal wypchniety, GitHub Actions byly zielone, a
  produkcyjny `python tools/smoke_prod.py` przeszedl 12/12 OK.
- Ostatnio domkniete w bazie Neon 2026-06-17 po uwadze o zbyt ubogich opisach:
  rozszerzono pierwsza zaakceptowana partie 12 miejsc do bogatszego,
  dwuakapitowego wzorca w `address` (ok. 490-565 znakow na opis). Dotyczylo:
  Porto, Przelecz Jugowska, Santiago de Compostela, Lago di Piana degli
  Albanesi, Plac Tiananmen, Avola, Nalaguraidhoo, San Bartolome de
  Tirajana, Glossa, Plac sw. Piotra, Palermo i Sukothai. `notes`, GPS i nazwy
  miejsc nie byly ruszane. Backup i raport:
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_data_quality\rich_descriptions_batch1_backup_20260617_184150.json`
  oraz
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_data_quality\rich_descriptions_batch1_applied_20260617_184150.json`.
  Weryfikacja procesu: commit `a02bf1e` zostal wypchniety, GitHub Actions byly
  zielone, a produkcyjny `python tools/smoke_prod.py` przeszedl 12/12 OK i
  potwierdzil build `a02bf1e`.
- Ostatnio domkniete w bazie Neon 2026-06-17: druga zaakceptowana partia
  bogatszych opisow miejsc. Rozszerzono `address` dla 8 rekordow: Klima,
  Kosciol sw. Wenery w Avoli, Porto di Mazara del Vallo, Cattedrale di San
  Demetrio Megalomartire, Maribor, Wat Mahathat, Levanzo i Castellina in
  Chianti. Zakres opisow po zmianie: ok. 467-540 znakow, `notes`, GPS i nazwy
  miejsc nie byly ruszane. Backup i raport:
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_data_quality\rich_descriptions_batch2_backup_20260617_185017.json`
  oraz
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_data_quality\rich_descriptions_batch2_applied_20260617_185017.json`.
  Weryfikacja procesu: commit `9bb56d1` zostal wypchniety, GitHub Actions byly
  zielone, a produkcyjny `python tools/smoke_prod.py` przeszedl 12/12 OK i
  potwierdzil build `9bb56d1`.
- Ostatnio domkniete w bazie Neon 2026-06-17: finalna zatwierdzona partia
  poprawianej kolekcji opisow miejsc. Rozszerzono `address` dla 17 rekordow:
  Chiesa del Collegio dei Gesuiti, Colosseum, Berliner Dom, Red Beach,
  Kreuzberg, Palazzo dei Normanni, Cala Minnola, Maglev, Sferro, Baixa, Gory
  Sowie, Oia, Wignacourt Museum, Museo Carmen Thyssen Malaga, Kasbah di Mazara
  del Vallo, Orebic i Broumov. Zakres opisow po zmianie: 486-591 znakow; zapis
  kontrolny potwierdzil 17/17 rekordow i brak problemow kodowania. `notes`, GPS
  i nazwy miejsc nie byly ruszane. Backup i raport:
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_data_quality\rich_descriptions_final_backup_20260617_190216.json`
  oraz
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_data_quality\rich_descriptions_final_applied_20260617_190216.json`.
  Weryfikacja procesu: commit `dffaf5a` zostal wypchniety, GitHub Actions byly
  zielone, pierwszy produkcyjny smoke trafil chwilowe `503` na `/healthz`
  podczas deployu, a ponowiony `python tools/smoke_prod.py` przeszedl 12/12 OK
  i potwierdzil build `dffaf5a`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `22ba2d0 Refresh
  backlog priorities`: porzadkowy audyt `BACKLOG.md`. Dodano na gorze aktualny
  indeks backlogu z podzialem wg potencjalnej korzysci, wskazano aktywne
  tematy, parking i korekty statusow. Zaktualizowano m.in. status sekcyjnych
  endpointow statystyk, realnego PostgreSQL fixture, centrum brakow miejsc,
  faz UI cleanupu, wydajnosci miejsc oraz Rocznika. GitHub Actions dla
  `22ba2d0` byly zielone, a produkcyjny `python tools/smoke_prod.py` przeszedl
  12/12 OK i potwierdzil build `22ba2d0`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `17bd7c1 Cache map
  markers for faster filtering`: kolejny maly performance pass frontendu.
  Mapa buduje teraz markery Leafleta raz po pobraniu `/api/map-locations`, a
  filtrowanie typu/kraju przepina cache'owane markery w klastrze zamiast
  tworzyc je od nowa. Selecty mapy sortuja wartosci wspolnym polskim
  `Intl.Collator`, pickery miejsc w kreatorze i w dodawaniu miejsca licza
  tekst zapytania tylko raz na zmiane, a lata na liscie podrozy sortuja sie
  numerycznie.
- Weryfikacja tej zmiany: lokalnie `tools/smoke_js.mjs` przeszedl przez Node
  REPL MCP, `git diff --check` przeszedl, smoke JS sprawdza cache markerow
  mapy i normalizacje wyszukiwania pickerow. GitHub Actions dla `17bd7c1`
  byly zielone, a produkcyjny `python tools/smoke_prod.py` przeszedl 12/12 OK
  i potwierdzil build `17bd7c1`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `45f26d7 Split stats
  sections and group location worklist`: pakiet `wydajnosc statystyk + UX
  brakow miejsc`. Backend dodal sekcyjne endpointy
  `/api/stats/section/<section>` dla zakladek `yearbook`, `countries`,
  `costs`, `participants` i `quality`, a `static/js/stats.js` przestal
  pobierac pelny `/api/stats` przy przelaczaniu tych sekcji. Pelny
  `/api/stats` zostaje jako kompatybilny kontrakt. Widok `#/locations/todo` ma
  teraz zapamietywane i deep-linkowane grupowanie kart po kraju albo typie
  braku, obok dotychczasowego filtra i sortowania.
- Weryfikacja lokalna tego pakietu: `python -m py_compile ...` dla glownych
  modulow przeszedl, `python -m ruff check .` przeszedl,
  `python -m unittest discover -s tests` przeszedl (59 testow, 7 skipow),
  `tools/smoke_js.mjs` przeszedl przez Node REPL MCP, a `git diff --check`
  przeszedl z samymi ostrzezeniami CRLF. Zwykly `node` w PATH w tej sesji byl
  niedostepny (`CommandNotFoundException`), wiec JS nadal sprawdzac przez Node
  REPL MCP albo po naprawie Node LTS w PATH. GitHub Actions dla `45f26d7` byly
  zielone, a produkcyjny `python tools/smoke_prod.py` przeszedl 12/12 OK po
  deployu i potwierdzil build `efccbea`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `fc66b78 Speed up
  location list sorting`: maly performance pass dla glownej listy miejsc.
  Sortowanie po kraju/nazwie oraz opcje filtrow kraju/typu uzywaja teraz
  wspolnego `Intl.Collator('pl')` zamiast tworzyc kosztowne porownania
  `localeCompare(..., { sensitivity: 'base' })` w kazdym porownaniu. Sortowanie
  po ostatniej wizycie porownuje daty ISO bez lokalizacji, a centrum brakow
  miejsc wspoldzieli ten sam komparator tekstowy.
- Weryfikacja tej zmiany: `tools/smoke_js.mjs` przeszedl przez Node REPL MCP,
  `git diff --check` przeszedl, syntetyczny benchmark 1200 miejsc spadl
  medianowo z ok. 362 ms do ok. 21 ms, GitHub Actions dla `fc66b78` byly
  zielone, a produkcyjny `python tools/smoke_prod.py` przeszedl 12/12 OK i
  potwierdzil build `fc66b78`.
- Ostatnio domkniete lokalnie: maly cleanup stabilizacyjny po profilu miejsca.
  Usunieto nieuzywany `renderLocationDetailProfileLegacy` z
  `static/js/locations.js`, zeby szczegol miejsca mial jedna aktywna sciezke
  renderowania. Weryfikacja lokalna: `tools/smoke_js.mjs` przez Node REPL MCP
  oraz `git diff --check` przeszly.
- Ostatnio domkniete i wypchniete na GitHub w commicie `67288d7 Enhance
  location detail profile`: profil miejsca jako mini-historia. Endpoint
  `/api/locations/<id>` zwraca teraz `first_visit`, osobne liczniki wizyt
  bezposrednich i przez miejsca podrzedne, liste `children` oraz obiekt
  `quality` z brakami danych. Frontend szczegolu miejsca pokazuje "Paszport
  miejsca", status kompletnosci, szybkie akcje uzupelniania GPS/adresu/notatek,
  metryki pierwszej/ostatniej wizyty, miejsca podrzedne i jedna historie wizyt.
- Weryfikacja profilu miejsca: lokalnie przeszly `python -m py_compile ...`,
  `python -m ruff check .`, `python -m unittest discover -s tests` (58 testow,
  7 skipow), `tools/smoke_js.mjs` przez Node REPL MCP oraz `git diff --check`.
  GitHub Actions dla `67288d7` byly zielone. Pierwszy produkcyjny smoke mial
  timeout na `/healthz`, ale pozostale endpointy byly OK; ponowienie
  `python tools/smoke_prod.py` przeszlo 12/12 OK i potwierdzilo build
  `67288d7`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `64ad250 Enhance travel
  yearbook`: `Rocznik podrozy 2.0` w statystykach. Backend `_yearbook()` zwraca
  teraz krotka narracje roku (`story`), `featured_trip`, pelny rytm miesiecy
  (`months`) oraz liczniki nowych/powrotnych krajow przed przycieciem chipow.
  Frontend pokazuje na poczatku kazdego rozdzialu charakter roku, metryki,
  "Podroz roku" i miniwykres miesiecy, a dopiero potem dotychczasowe highlighty,
  kraje i wybrane podroze.
- Weryfikacja Rocznika 2.0: lokalnie przeszly `python -m py_compile ...`,
  `python -m ruff check .`, `python -m unittest discover -s tests` (58 testow,
  7 skipow), `tools/smoke_js.mjs` przez Node REPL MCP oraz `git diff --check`.
  GitHub Actions dla `64ad250` byly zielone, a produkcyjny
  `python tools/smoke_prod.py` przeszedl 12/12 OK i potwierdzil build
  `64ad250`. Proba wizualnego fixture w in-app Browser zostala zablokowana
  przez polityke przegladarki dla `data:` i lokalnego `file://`, wiec browser
  E2E nadal nie jest wykonany lokalnie.
- Ostatnio domkniete lokalnie: pakiet `1+2` dla centrum brakow miejsc. Backend
  `/api/locations/todo` uzywa teraz preagregowanego `visit_count` z CTE
  `location_visit_counts`, bez szerokiego `GROUP BY` po miejscach i bez
  liczenia usunietych podrozy jako aktywnych wizyt. Frontend dodal szybkie
  akcje na kartach brakow: `GPS`, `Adres`, `Notatki` otwieraja edycje miejsca
  z fokusem na odpowiednim polu, a `Wizyty` otwiera szczegol miejsca.
- Weryfikacja lokalna pakietu `1+2`: `python -m py_compile ...`,
  `python -m ruff check .`, `python -m unittest discover -s tests` (58 testow,
  7 skipow), `tools/smoke_js.mjs` przez Node REPL MCP oraz `git diff --check`
  przeszly. Nowy `/api/locations/todo` przeszedl na realnym `DATABASE_URL`:
  709 miejsc, 542 wymagajace uwagi. Porownanie SQL na Neon: stary wariant
  medianowo ok. 68.05 ms, nowy ok. 67.39 ms.
- Ostatnio domkniete i wypchniete na GitHub w commicie `a5645be Improve
  location data quality worklist`: UX centrum brakow danych miejsc
  `#/locations/todo`. Widok pamieta filtr i sortowanie, obsluguje deep linki z
  query stringiem (`missing`, `sort`), sortuje po priorytecie albo wybranym
  trybie, pokazuje licznik wysokiego priorytetu oraz kolorowe etykiety typow
  brakow na kartach.
- Weryfikacja tej zmiany: zwykly `node` w PATH nadal zwraca `Odmowa dostepu`,
  wiec `tools/smoke_js.mjs` uruchomiono przez Node REPL MCP; test przeszedl.
  Przeszly tez `python -m py_compile ...`, `python -m ruff check .`,
  `python -m unittest discover -s tests` (57 testow, 7 skipow) oraz
  `git diff --check`. Po pushu GitHub Actions dla `a5645be` byly zielone, a
  produkcyjny `python tools/smoke_prod.py` przeszedl 12/12 OK i potwierdzil
  build `a5645be`.
- Ostatnia poprawka po uwadze o wolniejszym ladowaniu danych: commit `6916fa2
  Speed up location worklist sorting` zoptymalizowal klientowe sortowanie
  `#/locations/todo`. Przyczyna byla w komparatorze priorytetu, ktory dla
  kilkuset miejsc wielokrotnie tworzyl `Set` i odpalal `localeCompare`. Teraz
  rekord sortowania jest przygotowywany raz, a polskie porownania tekstu
  uzywaja jednego `Intl.Collator`. Syntetyczny benchmark 543 rekordow spadl ok.
  z 81 ms mediany do ok. 1 ms. GitHub Actions dla `6916fa2` byly zielone, a
  produkcyjny smoke po redeployu przeszedl 12/12 OK i potwierdzil build
  `6916fa2`.
- Lokalny Flask dla tej zmiany wystartowal i `/healthz` zwrocil 200, ale
  in-app Browser ponownie zablokowal `http://127.0.0.1:5000`
  (`ERR_BLOCKED_BY_CLIENT`), wiec browser E2E lokalnie nadal jest blokerem.
- Ostatnio zweryfikowane: najnowsza seria zmian aplikacyjnych nie dotyczy juz
  importerow, tylko UX i stabilizacji produkcji. `e6862c9` dodal undo po
  miekkim usunieciu, zapamietywanie filtrow/sortowania, pull-to-refresh i
  odtwarzanie scrolla list. `d974a21` naprawil pusta mape po utwardzeniu CSP:
  `connect-src` dopuszcza teraz `https://unpkg.com`, bo service worker pobiera
  Leaflet przez `fetch()`. Pull-to-refresh jest tez wylaczony w widoku mapy,
  zeby nie kolidowal z przesuwaniem mapy.
- Weryfikacja 2026-06-12: GitHub Actions dla ostatnich 5 commitow sa zielone,
  produkcyjny CSP zawiera `connect-src 'self' https://unpkg.com
  https://nominatim.openstreetmap.org`, a `python tools/smoke_prod.py` przeszedl
  11/11 OK dla `https://moje-podroze.onrender.com`. Pierwszy probe `/healthz`
  mial timeout, ale ponowienie zwrocilo `db=ok`, a pelny smoke pozniej przeszedl.
- Ostatnio domkniete i wypchniete na GitHub w commicie `09c1f03 Optimize
  location visit aggregation`: maly performance pass dla `/api/locations` i
  `/api/map-locations`. Stary szeroki join `locations -> child ->
  travel_locations -> travels` z `COUNT(DISTINCT t.id)` i `GROUP BY` po
  kolumnach miejsca zostal zastapiony wspolnym CTE `location_visit_stats`,
  ktory najpierw preagreguje wizyty bezposrednie i wizyty przez bezposrednie
  dzieci miejsc. Kontrakt JSON zostal zachowany (`visit_count`, `last_visit`,
  `first_visit`, `travel_names`).
- Weryfikacja lokalnego performance passu: `python -m unittest discover -s
  tests` przeszedl 46/46, `python -m py_compile ...` dla glownych modulow
  backendu przeszedl, `python -m ruff check .` przeszedl, `git diff --check`
  przeszedl. Dodatkowo test client na prawdziwym `DATABASE_URL` zwrocil
  `/api/locations` 200 z 707 rekordami i `/api/map-locations` 200 z 520
  rekordami, wiec SQL przeszedl na PostgreSQL.
- Po pushu `09c1f03` GitHub Actions przeszly na zielono, a produkcyjny smoke
  `python tools/smoke_prod.py` przeszedl 11/11 OK dla
  `https://moje-podroze.onrender.com`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `ef39e44 Expose build
  info in production smoke`: `/healthz` zwraca teraz publiczny blok `build`
  z wersja aplikacji i SHA commita wykrytym ze zmiennych Render/GitHub albo
  lokalnego `.git`. `tools/smoke_prod.py` sprawdza teraz zgodnosc
  produkcyjnego `build.source_revision` z lokalnym HEAD oraz naglowki
  bezpieczenstwa/CSP, w tym `connect-src` z `https://unpkg.com` dla mapy.
- Weryfikacja po deployu `ef39e44`: GitHub Actions przeszly na zielono, a nowy
  `python tools/smoke_prod.py` przeszedl 12/12 OK i potwierdzil produkcyjny
  build `ef39e44`.
- Ostatnio domkniete i wypchniete na GitHub w commicie `9ce436d Add
  PostgreSQL integration smoke`: dodano opcjonalny test integracyjny PostgreSQL
  na tymczasowym schemacie `TEST_DATABASE_URL`. Fixture sprawdza podroze,
  miejsca nadrzedne/podrzedne, uczestnika, kosz, statystyki i realne zapytania
  `/api/locations`, `/api/map-locations`, `/api/locations/<id>`,
  `/api/stats?year=2025` oraz `/api/trash`. Przy okazji naprawiono agregacje
  mapy miejsc: `first_visit` liczy teraz start wizyty, a `last_visit` koniec
  wizyty, zamiast uzywac jednej daty preferujacej wyjazd.
- Weryfikacja po `9ce436d`: lokalnie przeszly `py_compile` glownych modulow i
  nowego testu, `python -m ruff check .`, `python -m unittest discover -s
  tests` 54/54 OK z 4 skipami bez `TEST_DATABASE_URL`, realny
  `TEST_DATABASE_URL` test integracyjny 4/4 OK, `git diff --check`, GitHub
  Actions zielone oraz produkcyjny `python tools/smoke_prod.py` 12/12 OK dla
  buildu `9ce436d` na Renderze.
- Ostatnio domkniete: rozszerzono realny PostgreSQL fixture o zapisy bez
  asysty uzytkownika. Test integracyjny sprawdza teraz takze tworzenie podrozy
  przez `/api/travels/wizard` wraz z miejscami i uczestnikiem oraz edycje
  podrozy: konflikt dat wizyt przy zwezaniu zakresu i skuteczne `on_conflict:
  clip`, ktore przycina daty w `travel_locations`.
- Weryfikacja rozszerzonego fixture: `python -m py_compile ...` dla glownych
  modulow i testu przeszedl, `python -m ruff check .` przeszedl,
  `python -m unittest discover -s tests` przeszedl 56/56 OK z 6 skipami bez
  `TEST_DATABASE_URL`, realny `TEST_DATABASE_URL` test integracyjny przeszedl
  6/6 OK, a `git diff --check` przeszedl.
- Ostatnio domkniete: rozszerzono realny PostgreSQL fixture o CRUD miejsc bez
  asysty uzytkownika. Test tworzy miejsce przez `/api/locations`, sprawdza
  blokade duplikatu, odczyt szczegolu, edycje danych i parenta, soft delete,
  obecnosc w `/api/trash`, restore oraz hard delete miejsca bez wizyt.
- Weryfikacja CRUD miejsc w fixture: `python -m py_compile ...` dla glownych
  modulow i testu przeszedl, `python -m ruff check .` przeszedl,
  `python -m unittest discover -s tests` przeszedl 57/57 OK z 7 skipami bez
  `TEST_DATABASE_URL`, realny `TEST_DATABASE_URL` test integracyjny przeszedl
  7/7 OK, a `git diff --check` przeszedl.
- Ostatnio domkniete: zweryfikowano 56 historycznych rezerwacji Booking.com
  wzgledem bazy Neon. Przed zmianami 4 noclegi byly juz potwierdzone jako
  miejsca podrozy z datami. Dopisano 50 nowych miejsc, 23 wizyty z datami do
  pasujacych wycieczek i uzupelniono notatki istniejacego `Hotel IOR` dla 2
  starszych pobytow bez pasujacej wycieczki. Po kontroli 27 rezerwacji ma
  miejsce i wizyte w `travel_locations`, a 29 zostaje jako samo miejsce z
  notatka `UWAGA: Booking.com...` do pozniejszego powiazania. Backup i raport:
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_booking\booking_reconcile_backup_20260606_122132.json`
  oraz
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_booking\booking_reconcile_applied_20260606_122135.json`.
- Ostatnio domkniete: dodano `ARCHITECTURE_BLUEPRINT.md`, czyli przekrojowy
  opis aktualnej architektury aplikacji: frontend SPA/PWA, backend Flask,
  Neon PostgreSQL, Render deploy, CI, smoke testy, model danych, glowne flow i
  obecne ograniczenia. Dokument ma sluzyc jako mapa dla uzytkownika i kolejnych
  agentow.
- Ostatnio domkniete: maly refaktor wspolnego helpera odmiany liczebnikow w
  frontendzie. Dodano `polishPlural()` w `static/js/utils.js` i podpieto go w
  licznikach podrozy, wynikow, wizyt, lat oraz list "Do uzupelnienia" w
  `stats.js`, `locations.js` i `travels.js`. Korzysc: jedna regule odmiany
  `1 / 2-4 / reszta` utrzymuje sie w jednym miejscu zamiast powielac ja w
  kilku widokach. Weryfikacja: skladnia zmienionych JS przez Node REPL MCP,
  `tools/smoke_js.mjs` przez Node REPL MCP oraz `git diff --check` przeszly.
  Zwykly `node` w PATH nadal zwraca `Odmowa dostepu`.
- Ostatnio domkniete: refaktor SPA do hash-routera. `startRouter()` zastapil
  startowe `renderTravels()`, a `showTab()`, `openTravel()` i `openLocation()`
  przechodza przez trasy typu `#/travels`, `#/travels/:id`, `#/locations/:id`,
  `#/stats/todo` i `#/locations/todo`. Zaktualizowano tez shell smoke test,
  zeby oczekiwal startu routera.
- Weryfikacja po refaktorze SPA: skladnia zmienionych JS sprawdzona przez Node
  REPL MCP, `tools/smoke_js.mjs` przeszedl przez Node REPL MCP, a
  `python -m unittest discover -s tests` przeszedl lokalnie po aktualizacji testu
  shella. Zwykly `node` w PATH nadal zwraca `Odmowa dostepu`. Lokalny Flask
  wystartowal i `/healthz` zwrocil `db=ok`, ale in-app Browser zablokowal
  `localhost`/`127.0.0.1` (`ERR_BLOCKED_BY_CLIENT`), wiec nie wykonano browser
  E2E.
- Ostatnio domkniete: uzupelniono kolejna losowa partie 30 konkretnych
  `address`/`notes` zgodnie z zaakceptowanym wzorcem: opis miejsca w
  `address`, a w `notes` krotkie `Typ:`/`Region:`. Dla wazniejszych miejsc
  opisy sa dwuakapitowe, istniejace notatki zostaly zachowane z dopiskiem na
  koncu, a GPS nie byl ruszany. Po tej partii 480 aktywnych miejsc ma brakujacy
  `address` albo `notes`. Raport i backup:
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_notes\notes_address_30_applied_20260605_133850.json`
  i
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_notes\notes_address_30_backup_20260605_133850.json`.
- Poprzednio domkniete: po wycofaniu blednej masowej partii uzupelniono mala,
  zaakceptowana probke `address`/`notes` dla 20 konkretnych miejsc. Dla
  wazniejszych miejsc przyjeto opis dwuakapitowy, a istniejace notatki zostaly
  zachowane z dopiskiem `Typ:`/`Region:` na koncu. GPS nie byl ruszany.
  Raport i backup:
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_notes\notes_address_20_applied_20260604_125334.json`
  i
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_notes\notes_address_20_backup_20260604_125334.json`.
  Po tej probce 510 aktywnych miejsc ma brakujacy `address` albo `notes`.
- Poprzednio domkniete: wycofano bledna partie automatycznych uzupelnien
  `address`/`notes` dla 442 miejsc, poniewaz opisy byly zbyt generyczne i
  nie opisywaly konkretnych miejsc. Przywrocono wartosci z backupu:
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_notes\notes_address_backup_20260604_121124.json`.
  Raport wycofania:
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_notes\notes_address_revert_20260604_124115.json`.
  Po wycofaniu bylo 530 aktywnych miejsc z brakujacym `address` albo `notes`.
  Wniosek operacyjny: nie robic masowych generycznych opisow; kolejne podejscie
  musi byc konkretne dla miejsca, male partiami, z akceptacja probek.
- Poprzednio domkniete: uzupelniono GPS dla 151 aktywnych miejsc w bazie Neon.
  Przed praca bylo 293 aktywnych miejsc bez GPS, po pracy zostalo 142.
  Szczegoly sa w lokalnych raportach:
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_geocode\db_geocode_applied_20260603_135807.json`
  i
  `C:\Users\admin\AppData\Local\Temp\moje_podroze_geocode\db_geocode_remaining_20260603_135807.csv`.
- GitHub Actions dla najnowszego pushu na `main` byly zielone.
- Produkcyjny smoke po najnowszym deployu przeszedl: `python tools/smoke_prod.py`,
  12/12 OK.

## Maintenance Rule

- Po zakonczonej pracy, commicie, pushu, deployu albo zmianie priorytetow agent
  ma przed finalna odpowiedzia sprawdzic, czy ten plik wymaga aktualizacji.
- Aktualizowac tylko stan operacyjny: ostatnia praca, CI/deploy/smoke,
  istotny dirty state, kolejne tematy i znane blokery.
- Nie dopisywac dlugiej historii. Szczegoly i roadmapa zostaja w `BACKLOG.md`.

## Current Dirty State

- W repo sa lokalne, niecommitowane pliki importowe:
  - `tools/import_travel_descriptions.py`
  - `tools/import_revolut_places.py`
- Nie ruszac ich przy niezaleznych pracach, chyba ze uzytkownik wprost wraca do importow.

## Smoke Coverage

- Funkcjonalne pokrycie smoke'ami glownego produktu: ok. 70%.
- Dobrze pokryte: auth, prywatne API, shell, PWA smoke produkcji, podstawowe
  read/write API, kreator transakcyjny, statystyki, rocznik, mapa, kosz,
  soft delete/restore, podstawowe helpery UI, kontrakt startowego shella SPA
  oraz smoke renderowania kluczowych ekranow UI, w tym deep linki hash-routera
  i parametry centrum brakow miejsc. Produkcyjny smoke sprawdza tez build SHA
  i CSP wymagany przez mape. Jest tez opcjonalny realny
  PostgreSQL fixture na tymczasowym schemacie, obejmujacy odczyty, kosz,
  statystyki, kreator zapisu, edycje zakresu dat podrozy oraz CRUD miejsc.
- Slabiej pokryte: prawdziwe E2E w przegladarce, importy danych i mniej typowe
  warianty zapisu/edycji w realnym PostgreSQL fixture.
- `node` w normalnym PATH jest obecnie problematyczny: w poprzednich sesjach
  alias WindowsApps zwracal `Odmowa dostepu`, a w tej sesji komenda byla
  niedostepna (`CommandNotFoundException`). JS smoke da sie uruchomic przez
  Node REPL MCP, ale docelowo warto zainstalowac zwykly Node LTS w PATH.

## Best Next Topics

1. Recznie sprawdzic na produkcji po zalogowaniu nowe spiecie `Inspiracji` z
   profilem miejsca: miejsce spoza listy marzen dodac do inspiracji, zmienic
   status, edytowac metadane, dodac do kolekcji, otworzyc kolekcje z chipa oraz
   potwierdzic, ze karta inspiracji nadal otwiera profil miejsca.
2. Recznie sprawdzic na produkcji dluzsza podroz w `Trasa na mapie`: przewijanie
   filtrow dni na telefonie, wybranie kilku dni z rzedu, zachowanie globalnych
   numerow etapow i powrot przez `Wszystkie`.
3. Recznie porownac na produkcji pierwsze i kolejne wejscie w `Miejsca`,
   `Miejsca do uzupelnienia` i `Mape`; kolejne optymalizacje robic tylko,
   jesli po pakietach `d771c2a` i `6c9dad1` nadal widac konkretne opoznienie.
4. Jakosc danych miejsc: kontynuowac konkretne `address`/`notes` malymi
   partiami i recznie przejrzec 142 pozostale miejsca bez GPS z raportu
   `db_geocode_remaining_20260603_135807.csv`.
5. Prawdziwe browser E2E po naprawie Node/Playwright:
   login, interakcje na liscie podrozy, undo po miekkim usunieciu, odtwarzanie
   scrolla, pull-to-refresh, szczegoly podrozy, Statystyki, Rocznik, Mapa.
6. Male domkniecie Rocznika 2.0 po obejrzeniu produkcji: ewentualny tryb
   wydruku/eksportu jednego roku albo deep link do konkretnego roku, jesli widok
   ma stac sie "pamiatkowy", a nie tylko analityczny.
7. Role admin/viewer i cache po rolach, jesli aplikacja ma byc pokazywana
   komus poza adminem.
8. Dalsze male domkniecie profilu miejsca: po recznym obejrzeniu produkcji
   dopracowac teksty/spacing albo dodac drobne deep linki z miejsc podrzednych,
   jesli bedzie to faktycznie przydatne w pracy.
9. Mala analityka kosztow: miesiace/lata z najwyzszymi kosztami albo wybrana
   waluta bazowa, jesli kosztowy obraz podrozy ma byc wazniejszy.
10. Rozszerzyc realny PostgreSQL fixture o kolejne rzadziej uzywane flow, np.
   slowniki, osoby albo przypadki FK typu hard delete miejsca uzywanego w
   `travel_locations`, gdy kolejne prace dotkna tych endpointow.
11. Alternatywnie: wrocic do importow Revolut/opisow, jesli uzytkownik chce
   domknac lokalne pliki importowe.

## Important Product Decisions

- Daty i czas trwania liczone inkluzywnie: ten sam dzien to 1 dzien.
- Oceny podrozy: 0.5-5.0 co 0.5, render przez `stars()` w `static/js/utils.js`.
- Usuwanie podrozy i miejsc jest miekkie (`deleted_at`), restore przez endpointy.
- Kreator zapisuje podroz atomowo przez `POST /api/travels/wizard`.
- Statystyki uczestnikow nie moga zakladac hardkodowanych `person_id`.
- Endpointy prywatne wymagaja admin session; koszty i statystyki sa `no-store`.

## Verification Shortlist

Przy zmianach backend/test:

```powershell
python -m py_compile app.py core.py travels.py locations.py dicts.py stats.py schemas.py migrate.py schema_migrations.py
python -m py_compile stats_common.py stats_countries.py stats_quality.py stats_hall_of_fame.py stats_yearbook.py
python -m ruff check .
python -m unittest discover -s tests
git diff --check
```

Przy zmianach JS:

```powershell
node tools/smoke_js.mjs
```

Jesli `node` nadal zwraca `Odmowa dostepu`, sprawdzic smoke przez Node REPL MCP
albo naprawic Node LTS w PATH.

Po deployu:

```powershell
python tools/smoke_prod.py
```

import type { LocalizedCampaign } from '../types';

/**
 * Traductions françaises complètes des 121 campagnes ottomanes :
 * - Fondation (25)
 * - Apogée / Expansion (43)
 * - Stagnation (18)
 * - Déclin (14)
 * - Dissolution (21)
 */
export const frCampaigns: Record<string, LocalizedCampaign> = {
  // =========================================================================
  // PÉRIODE DE FONDATION (1299–1452) — 25 campagnes
  // =========================================================================
  'karacahisar-bilecik-1299': {
    title: 'Campagne de Karacahisar, Yarhisar et Bilecik',
    commander: 'Osman Ier',
    targets: 'Karacahisar, Yarhisar, Bilecik, İnegöl',
    reasonOrResult: 'L’indépendance du beylik ottoman fut proclamée et Bilecik devint le centre administratif.',
  },
  'koyunhisar-bafeus-1302': {
    title: 'Victoire de Bapheus (Koyunhisar)',
    commander: 'Osman Ier',
    targets: 'Bapheus (axe Yalova / Nicomédie)',
    reasonOrResult: 'Première grande bataille rangée remportée contre l’armée byzantine, marquant la naissance de l’État ottoman.',
  },
  'dimbos-marmara-1308': {
    title: 'Avancée de Dimbos et de Marmara',
    commander: 'Osman Ier',
    targets: 'Dimbos, Kestel, Ulubat, côtes de Marmara',
    reasonOrResult: 'Les gouverneurs byzantins locaux furent vaincus et le blocus de Brousse fut engagé.',
  },
  'bursa-seferi': {
    title: 'Conquête de Brousse (Bursa)',
    commander: 'Orhan Ier',
    targets: 'Brousse (Pruse)',
    reasonOrResult: 'Après un long blocus, Brousse fut conquise et devint la première grande capitale ottomane.',
  },
  'pelekanon-maltepe-1329': {
    title: 'Bataille de Pélékanon (Maltepe)',
    commander: 'Orhan Ier',
    targets: 'Pélékanon / Maltepe (péninsule de Kocaeli)',
    reasonOrResult: 'L’empereur Andronic III fut vaincu, brisant définitivement la résistance byzantine en Anatolie.',
  },
  'iznik-izmit-seferi': {
    title: 'Conquête de Nicée (İznik)',
    commander: 'Orhan Ier',
    targets: 'Nicée (İznik)',
    reasonOrResult: 'L’ancienne capitale byzantine de Nicée fut prise et accueillit la première médersa ottomane.',
  },
  'izmit-fethi-1337': {
    title: 'Conquête de Nicomédie (İzmit)',
    commander: 'Orhan Ier',
    targets: 'Nicomédie (İzmit), Kocaeli',
    reasonOrResult: 'La Bithynie passa entièrement sous domination ottomane, ouvrant l’accès au détroit du Bosphore.',
  },
  'karesi-ilhaki-1345': {
    title: 'Annexion du beylik de Karesi',
    commander: 'Orhan Ier',
    targets: 'Balıkesir, Çanakkale, Pergame (Karesi)',
    reasonOrResult: 'Annexé pacifiquement à la faveur d’une querelle dynastique, offrant aux Ottomans leur première flotte.',
  },
  'cimpe-gelibolu': {
    title: 'Cession diplomatique de la forteresse de Tzympé',
    commander: 'Orhan Ier et Süleyman Pacha',
    targets: 'Forteresse de Tzympé (péninsule de Gallipoli)',
    reasonOrResult: 'Obtenue sans combat en échange d’un soutien militaire à Byzance ; première base permanente en Roumélie.',
  },
  'gelibolu-rumeli-1354': {
    title: 'Conquêtes de Gallipoli et de Roumélie',
    commander: 'Prince Süleyman Pacha',
    targets: 'Gallipoli, Bolayır, Malkara, Tekirdağ',
    reasonOrResult: 'Après un séisme, Gallipoli fut transformée en base militaire et la conquête de la Thrace débuta.',
  },
  'edirne-balkan-seferi': {
    title: 'Conquête d’Andrinople (Edirne)',
    commander: 'Mourad Ier et Lala Chahin Pacha',
    targets: 'Andrinople, Didymotique, Philippopolis',
    reasonOrResult: 'Victorieux à Sazlıdere, les Ottomans prirent Andrinople et en firent leur capitale en Roumélie.',
  },
  'sirpsindigi-1364': {
    title: 'Victoire de Sırpsındığı',
    commander: 'Hadji İlbeyi',
    targets: 'Vallée de la Maritsa (ouest d’Andrinople)',
    reasonOrResult: 'L’armée croisée fut dispersée lors d’une attaque nocturne, assurant durablement la sécurité d’Andrinople.',
  },
  'cirmen-meric-1371': {
    title: 'Victoire de la Maritsa (Tchernomen)',
    commander: 'Lala Chahin Pacha',
    targets: 'Tchernomen, axe de Macédoine',
    reasonOrResult: 'Les principautés serbes furent vaincues, ouvrant la voie vers la Macédoine et le cœur des Balkans.',
  },
  'germiyan-hamit-diplomasi': {
    title: 'Dot de Germiyan et acquisition des terres hamidides',
    commander: 'Mourad Ier',
    targets: 'Kütahya, Tavşanlı (dot) · Isparta, Akşehir (80 000 pièces d’or)',
    reasonOrResult: 'Expansion pacifique en Anatolie grâce à la dot du mariage avec Devlet Hatun et à un achat territorial.',
  },
  'sofya-nis-1385': {
    title: 'Campagne de Sofia et de Niš',
    commander: 'Lala Chahin Pacha',
    targets: 'Sofia, Niš, Monastir (Bitola)',
    reasonOrResult: 'La prise de forteresses clés de Bulgarie et de Serbie approfondit l’emprise ottomane sur les Balkans.',
  },
  'kosova-seferi': {
    title: 'Première bataille du Kosovo',
    commander: 'Mourad Ier',
    targets: 'Plaine du Kosovo (Pristina)',
    reasonOrResult: 'La coalition balkanique subit une défaite décisive ; Mourad Ier trouva la mort sur le champ de bataille.',
  },
  'anadolu-birlik-yildirim': {
    title: 'Campagne des beyliks d’Anatolie',
    commander: 'Bayezid Ier (le Foudre)',
    targets: 'Philadelphie (Alaşehir), Manisa, Aydın, Antalya, Amasya, Sivas',
    reasonOrResult: 'L’unification des beyliks d’Anatolie occidentale et centrale établit une première unité politique anatolienne.',
  },
  'istanbul-1394-basarisiz': {
    title: 'Siège de Constantinople par Bayezid Ier et forteresse d’Anadolu Hisarı',
    commander: 'Bayezid Ier (le Foudre)',
    targets: 'Constantinople (non prise), Anadolu Hisarı',
    reasonOrResult: 'Anadolu Hisarı fut bâtie et la ville soumise à un blocus, levé face aux menaces de Nicopolis et de Tamerlan.',
  },
  'nigbolu-1396': {
    title: 'Victoire de Nicopolis',
    commander: 'Bayezid Ier (le Foudre)',
    targets: 'Nicopolis (ligne du Danube), Vidin',
    reasonOrResult: 'La plus grande armée croisée d’Europe fut anéantie, consolidant la domination ottomane au sud du Danube.',
  },
  'ankara-1402-basarisiz': {
    title: 'Bataille d’Ankara (Interrègne ottoman)',
    commander: 'Bayezid Ier (le Foudre)',
    targets: 'Plaine de Çubuk / Ankara (défaite)',
    reasonOrResult: 'Vaincu par Tamerlan, Bayezid Ier fut capturé, ouvrant une période d’interrègne de onze ans.',
  },
  'istanbul-1422-basarisiz': {
    title: 'Siège de Constantinople par Mourad II',
    commander: 'Mourad II',
    targets: 'Constantinople (non prise)',
    reasonOrResult: 'La capitale byzantine fut assiégée, mais le siège dut être levé en raison de la révolte du prince Mustafa en Anatolie.',
  },
  'germiyan-vasiyeti-1429': {
    title: 'Testament de Germiyan (rattachement par héritage)',
    commander: 'Mourad II',
    targets: 'Kütahya, Afyon, Uşak (terres de Germiyan)',
    reasonOrResult: 'Conformément au testament de Yakub Bey II, le beylik de Germiyan rejoignit pacifiquement l’Empire ottoman.',
  },
  'selanik-seferi': {
    title: 'Conquête de Thessalonique',
    commander: 'Mourad II',
    targets: 'Thessalonique, Ioannina',
    reasonOrResult: 'Thessalonique fut arrachée à Venise, assurant le contrôle ottoman sur le nord de la mer Égée et l’Épire.',
  },
  'varna-1444': {
    title: 'Victoire de Varna',
    commander: 'Mourad II',
    targets: 'Varna (côte de la mer Noire)',
    reasonOrResult: 'L’armée croisée qui avait rompu la paix de Szeged fut anéantie, consacrant la suprématie ottomane dans les Balkans.',
  },
  'ikinci-kosova-1448': {
    title: 'Seconde bataille du Kosovo',
    commander: 'Mourad II',
    targets: 'Plaine du Kosovo (Pristina)',
    reasonOrResult: 'La coalition menée par Jean Hunyadi fut mise en déroute, scellant durablement la présence ottomane dans les Balkans.',
  },

  // =========================================================================
  // PÉRIODE D’APOGÉE ET D’EXPANSION (1453–1579) — 43 campagnes
  // =========================================================================
  'istanbul-fethi': {
    title: 'Conquête de Constantinople',
    commander: 'Mehmed II le Conquérant',
    targets: 'Constantinople (Istanbul)',
    reasonOrResult: 'L’Empire byzantin prit fin et Constantinople devint la capitale de l’Empire ottoman.',
  },
  'belgrad-1456-basarisiz': {
    title: 'Premier siège de Belgrade (échec)',
    commander: 'Mehmed II le Conquérant et Zaganos Pacha',
    targets: 'Belgrade (échec — prise en 1521)',
    reasonOrResult: 'La défense de Jean Hunyadi et la rupture du blocus danubien contraignirent l’armée ottomane à lever le siège.',
  },
  'sirbistan-semendire-1459': {
    title: 'Campagne de Serbie (Smederevo)',
    commander: 'Mehmed II le Conquérant',
    targets: 'Smederevo, despotat de Serbie',
    reasonOrResult: 'Smederevo capitula et la Serbie, à l’exception de Belgrade, devint directement un sandjak ottoman.',
  },
  'mora-seferi-1460': {
    title: 'Campagne de Morée',
    commander: 'Mehmed II le Conquérant',
    targets: 'Corinthe, Mistra, despotat de Morée',
    reasonOrResult: 'Le dernier vestige byzantin en Morée fut supprimé et rattaché à l’Empire.',
  },
  'trabzon-seferi': {
    title: 'Campagne d’Amasra, Sinope et Trébizonde',
    commander: 'Mehmed II le Conquérant',
    targets: 'Amasra (pacifique), Sinope (pacifique), Trébizonde (conquête)',
    reasonOrResult: 'L’Empire de Trébizonde prit fin et tout le littoral anatolien de la mer Noire passa sous contrôle ottoman.',
  },
  'eflak-seferi-1462': {
    title: 'Campagne de Valachie',
    commander: 'Mehmed II le Conquérant',
    targets: 'Târgoviște, voïvodat de Valachie',
    reasonOrResult: 'Vlad III l’Empaleur fut écarté du pouvoir et la Valachie replacée sous suzeraineté ottomane.',
  },
  'bosna-seferi': {
    title: 'Conquête de la Bosnie',
    commander: 'Mehmed II le Conquérant',
    targets: 'Sarajevo, Jajce, royaume de Bosnie',
    reasonOrResult: 'Le royaume de Bosnie fut conquis et l’Ahdname garantissant la liberté de culte fut promulgué.',
  },
  'agriboz-seferi-1470': {
    title: 'Campagne de Négrepont (Eubée)',
    commander: 'Mehmed II le Conquérant et Mahmud Pacha',
    targets: 'Île d’Eubée / Négrepont (base vénitienne)',
    reasonOrResult: 'La plus puissante forteresse vénitienne de mer Égée fut conquise par un siège combiné terrestre et naval.',
  },
  'otlukbeli-1473': {
    title: 'Bataille d’Otlukbeli',
    commander: 'Mehmed II le Conquérant',
    targets: 'Erzincan, Otlukbeli (armée des Aq Qoyunlu)',
    reasonOrResult: 'Ouzoun Hassan subit une lourde défaite, mettant fin à la menace aq qoyunlu en Anatolie orientale.',
  },
  'kirim-seferi': {
    title: 'Campagne de Crimée (Caffa) et protectorat',
    commander: 'Grand Vizir Gedik Ahmed Pacha',
    targets: 'Caffa (Gênes), Azov, khanat de Crimée (vassalité)',
    reasonOrResult: 'Les comptoirs génois furent pris et le khanat de Crimée devint vassal, faisant de la mer Noire un lac ottoman.',
  },
  'iskodra-arnavutluk-1478': {
    title: 'Campagne de Shkodër et d’Albanie',
    commander: 'Mehmed II le Conquérant',
    targets: 'Krujë, Shkodër (Venise)',
    reasonOrResult: 'Krujë fut conquise et le traité vénéto-ottoman de 1479 céda Shkodër et l’Albanie aux Ottomans.',
  },
  'rodos-1480-basarisiz': {
    title: 'Premier siège de Rhodes (échec)',
    commander: 'Mesih Pacha',
    targets: 'Île de Rhodes (Chevaliers hospitaliers)',
    reasonOrResult: 'Les puissantes fortifications et la résistance acharnée des Hospitaliers forcèrent la levée du siège.',
  },
  'otranto-1480-basarisiz': {
    title: 'Expédition d’Otrante (débarquement en Italie)',
    commander: 'Gedik Ahmed Pacha',
    targets: 'Otrante (Italie méridionale)',
    reasonOrResult: 'Otrante fut prise afin d’établir une tête de pont en Italie, puis évacuée en 1481 après la mort de Mehmed II.',
  },
  'kili-akkerman-1484': {
    title: 'Campagne de Kilia et d’Akkerman',
    commander: 'Bayezid II',
    targets: 'Kilia, Akkerman (littoral moldave de la mer Noire)',
    reasonOrResult: 'La liaison terrestre avec la Crimée fut établie et les routes commerciales de la mer Noire entièrement sécurisées.',
  },
  'inebahti-modon-koron-1499': {
    title: 'Campagne navale de Lépante, Modon et Coron',
    commander: 'Bayezid II et Kemal Reis',
    targets: 'Lépante, Modon, Coron, Navarin',
    reasonOrResult: 'Après la victoire de Zonchio (Sapienza), les principales bases navales vénitiennes de Morée furent conquises.',
  },
  'caldiran-seferi': {
    title: 'Campagne de Tchaldiran et Anatolie orientale',
    commander: 'Sélim Ier',
    targets: 'Erzurum, Tchaldiran, Tabriz, Diyarbakır',
    reasonOrResult: 'Chah Ismaïl fut vaincu et la diplomatie d’Idris-i Bitlisi rattacha l’Anatolie orientale à l’Empire ottoman.',
  },
  'misir-kudus-seferi': {
    title: 'Bataille de Marj Dabiq et campagne de Syrie-Palestine',
    commander: 'Sélim Ier',
    targets: 'Marj Dabiq, Alep, Damas, Jérusalem (sans combat)',
    reasonOrResult: 'L’armée mamelouke fut mise en déroute à Marj Dabiq, livrant la Syrie et Jérusalem aux Ottomans.',
  },
  'ridaniye-misir-hicaz-1517': {
    title: 'Ridaniya, Égypte et campagne du Hedjaz',
    commander: 'Sélim Ier',
    targets: 'Gaza, Ridaniya, Le Caire, Hedjaz (La Mecque et Médine)',
    reasonOrResult: 'Après la traversée du Sinaï, le sultanat mamelouk fut renversé ; les Reliques sacrées et le Hedjaz passèrent aux Ottomans.',
  },
  'belgrad-mohac-seferi': {
    title: '1re campagne impériale de Soliman : conquête de Belgrade',
    commander: 'Soliman le Magnifique',
    targets: 'Šabac, Belgrade',
    reasonOrResult: 'Belgrade, clé de l’Europe centrale, fut conquise, ouvrant la route vers le royaume de Hongrie.',
  },
  'rodos-fethi-1522': {
    title: '2e campagne impériale de Soliman : conquête de Rhodes',
    commander: 'Soliman le Magnifique',
    targets: 'Marmaris, île de Rhodes, Dodécanèse',
    reasonOrResult: 'Après six mois de siège, les Chevaliers capitulèrent, sécurisant la route maritime vers l’Égypte.',
  },
  'mohac-seferi-1526': {
    title: '3e campagne impériale de Soliman : bataille de Mohács',
    commander: 'Soliman le Magnifique',
    targets: 'Petrovaradin, Mohács, Bude',
    reasonOrResult: 'L’armée hongroise fut anéantie en deux heures et la Hongrie entra dans la sphère d’influence ottomane.',
  },
  'viyana-1529-basarisiz': {
    title: '4e campagne impériale de Soliman : premier siège de Vienne (échec)',
    commander: 'Soliman le Magnifique et Ibrahim Pacha de Parga',
    targets: 'Bude, Vienne (Autriche — échec)',
    reasonOrResult: 'Un hiver précoce, l’enlisement de l’artillerie lourde et l’allongement du ravitaillement imposèrent la levée du siège.',
  },
  'alman-guns-seferi-1532': {
    title: '5e campagne impériale de Soliman : campagne d’Allemagne (Güns)',
    commander: 'Soliman le Magnifique',
    targets: 'Güns (Kőszeg), Styrie, Autriche',
    reasonOrResult: 'Charles Quint refusa la bataille rangée ; le traité de Constantinople de 1533 reconnut la prééminence diplomatique ottomane.',
  },
  'cezayir-katilim-1533': {
    title: 'Rattachement d’Alger à l’Empire ottoman',
    commander: 'Khayr ad-Din Barberousse',
    targets: 'Régence d’Alger (Méditerranée occidentale)',
    reasonOrResult: 'Nommé capitan pacha, Khayr ad-Din Barberousse intégra officiellement Alger comme province ottomane.',
  },
  'irakeyn-bagdat-seferi': {
    title: '6e campagne impériale de Soliman : campagne des Deux Iraks (Tabriz et Bagdad)',
    commander: 'Soliman le Magnifique et Ibrahim Pacha de Parga',
    targets: 'Tabriz, Mossoul, Bagdad',
    reasonOrResult: 'Tabriz et Bagdad furent prises, transformant durablement l’Irak et la Mésopotamie en provinces ottomanes.',
  },
  'korfu-1537-basarisiz': {
    title: '7e campagne impériale de Soliman : expédition de Corfou et des Pouilles (échec)',
    commander: 'Soliman le Magnifique, Lütfi Pacha et Barberousse',
    targets: 'Vlora, Pouilles, île de Corfou (échec)',
    reasonOrResult: 'Les fortifications vénitiennes, les tempêtes et la fin de saison entraînèrent la levée du siège de Corfou.',
  },
  'karabogdan-seferi-1538': {
    title: '8e campagne impériale de Soliman : campagne de Moldavie',
    commander: 'Soliman le Magnifique',
    targets: 'Iași, Suceava, Bender (Moldavie)',
    reasonOrResult: 'Le voïvode Petru Rareș prit la fuite ; Bender fut conquise et la Moldavie soumise à une stricte obéissance.',
  },
  'preveze-deniz-zaferi-1538': {
    title: 'Victoire navale de Prévéza',
    commander: 'Khayr ad-Din Barberousse',
    targets: 'Large de Prévéza (flotte de la Sainte Ligue d’Andrea Doria)',
    reasonOrResult: 'La flotte alliée d’Andrea Doria fut vaincue, établissant la suprématie navale ottomane en Méditerranée.',
  },
  'hint-diu-1538-basarisiz': {
    title: 'Expédition de l’océan Indien et siège de Diu (échec)',
    commander: 'Hadım Süleyman Pacha',
    targets: 'Aden (conquête), forteresse de Diu (Inde — échec)',
    reasonOrResult: 'Aden et le Yémen furent rattachés à l’Empire, mais la défection du Gujarat contraignit à lever le siège de Diu.',
  },
  'budin-1541-seferi': {
    title: '9e campagne impériale de Soliman : création du pachalik de Bude',
    commander: 'Soliman le Magnifique',
    targets: 'Bude, Hongrie centrale',
    reasonOrResult: 'Le siège autrichien fut repoussé et la Hongrie centrale devint directement la province ottomane de Bude.',
  },
  'estergon-istolni-belgrad-1543': {
    title: '10e campagne impériale de Soliman : Esztergom et Székesfehérvár',
    commander: 'Soliman le Magnifique',
    targets: 'Pécs, Esztergom, Székesfehérvár',
    reasonOrResult: 'La ligne défensive à l’ouest de Bude fut renforcée et la ville du couronnement des rois de Hongrie conquise.',
  },
  'ikinci-iran-van-1548': {
    title: '11e campagne impériale de Soliman : deuxième campagne de Perse (Van et Tabriz)',
    commander: 'Soliman le Magnifique',
    targets: 'Tabriz, forteresse de Van, frontière d’Anatolie orientale',
    reasonOrResult: 'Tabriz fut reprise et la conquête de Van permit la fondation du beylerbeylik de Van.',
  },
  'trablusgarp-fethi-1551': {
    title: 'Conquête de Tripoli (Tripolitaine)',
    commander: 'Sinan Pacha et Dragut (Turgut Reis)',
    targets: 'Tripoli (Chevaliers de Malte)',
    reasonOrResult: 'Tripoli fut prise aux Chevaliers, fondant une nouvelle province ottomane en Afrique du Nord.',
  },
  'nahcivan-seferi-1553': {
    title: '12e campagne impériale de Soliman : campagne du Nakhitchevan',
    commander: 'Soliman le Magnifique',
    targets: 'Erzurum, Kars, Erevan, Nakhitchevan',
    reasonOrResult: 'Les Safavides furent contraints à la paix ; le traité d’Amasya (1555) fixa la première frontière officielle.',
  },
  'cerbe-deniz-zaferi-1560': {
    title: 'Victoire navale de Djerba',
    commander: 'Piyale Pacha et Dragut (Turgut Reis)',
    targets: 'Île de Djerba (flotte hispano-chrétienne)',
    reasonOrResult: 'L’armada dominée par l’Espagne fut détruite, portant la maîtrise ottomane en Méditerranée occidentale à son apogée.',
  },
  'malta-1565-basarisiz': {
    title: 'Grand siège de Malte (échec)',
    commander: 'Lala Mustafa Pacha, Piyale Pacha et Dragut',
    targets: 'Malte (échec — mort de Dragut)',
    reasonOrResult: 'Le fort Saint-Elme fut pris, mais la mort de Dragut et les renforts venus de Sicile forcèrent la levée du siège.',
  },
  'zigetvar-seferi-1566': {
    title: '13e campagne impériale de Soliman : siège de Szigetvár',
    commander: 'Soliman le Magnifique et Sokollu Mehmed Pacha',
    targets: 'Forteresse de Szigetvár (sud-ouest de la Hongrie)',
    reasonOrResult: 'Dernière campagne de Soliman : Szigetvár tomba peu après la mort du sultan dans sa tente impériale.',
  },
  'astarhan-1569-basarisiz': {
    title: 'Expédition et projet de canal d’Astrakhan (échec)',
    commander: 'Kasım Pacha le Circassien (plan de Sokollu Mehmed Pacha)',
    targets: 'Canal Don-Volga, Astrakhan (échec)',
    reasonOrResult: 'Le canal Don-Volga resta inachevé ; le manque de ravitaillement et la rigueur de l’hiver stoppèrent la campagne.',
  },
  'kibris-seferi': {
    title: 'Conquête de Chypre',
    commander: 'Lala Mustafa Pacha et Piyale Pacha',
    targets: 'Nicosie (1570), Famagouste (1571)',
    reasonOrResult: 'Dernière grande base vénitienne de Méditerranée orientale, l’île fut conquise et érigée en province ottomane.',
  },
  'inebahti-lepanto-1571-basarisiz': {
    title: 'Bataille navale de Lépante',
    commander: 'Müezzinzade Ali Pacha et Uludj Ali Pacha',
    targets: 'Golfe de Lépante (flotte de la Sainte Ligue)',
    reasonOrResult: 'La flotte ottomane subit de lourdes pertes, mais fut reconstruite en un hiver et Chypre resta ottomane.',
  },
  'tunus-fethi-1574': {
    title: 'Conquête de Tunis',
    commander: 'Uludj Ali Pacha et Koca Sinan Pacha',
    targets: 'La Goulette, Tunis',
    reasonOrResult: 'La garnison espagnole fut chassée et Tunis devint définitivement une province ottomane.',
  },
  'cildir-tiflis-sirvan-1578': {
    title: 'Victoire de Tchildir, campagne de Tbilissi et du Chirvan',
    commander: 'Lala Mustafa Pacha',
    targets: 'Tchildir, Tbilissi, Chamakhi (Chirvan)',
    reasonOrResult: 'La victoire de Tchildir ouvrit la Géorgie et le Chirvan, portant les armées ottomanes jusqu’à la mer Caspienne.',
  },
  'vadisseyl-fas-1578': {
    title: 'Bataille des Trois Rois (Ksar El Kébir) et protectorat sur le Maroc',
    commander: 'Ramazan Pacha (beylerbey d’Alger)',
    targets: 'Ksar El Kébir (Oued el-Makhazine), sultanat du Maroc',
    reasonOrResult: 'Le roi Sébastien Ier du Portugal fut vaincu et le sultanat du Maroc reconnut la protection ottomane.',
  },

  // =========================================================================
  // PÉRIODE DE STAGNATION (1580–1699) — 18 campagnes
  // =========================================================================
  'tebriz-azerbaycan-1585': {
    title: 'Campagne de Tabriz et d’Azerbaïdjan',
    commander: 'Grand Vizir Özdemiroğlu Osman Pacha',
    targets: 'Erzurum, Van, Tabriz (Azerbaïdjan)',
    reasonOrResult: 'La capitale safavide Tabriz fut prise ; le traité de Ferhat Pacha (1590) donna à l’Empire ses plus vastes frontières orientales.',
  },
  'egri-hacova-1596': {
    title: 'Conquête d’Eger et bataille de Keresztes',
    commander: 'Mehmed III',
    targets: 'Forteresse d’Eger, plaine de Mezőkeresztes',
    reasonOrResult: 'Eger fut conquise et l’armée habsbourgeoise et transylvaine défaite à Keresztes, assurant l’avantage en Haute-Hongrie.',
  },
  'kanije-1600': {
    title: 'Conquête de Kanizsa et défense de Tiryaki Hasan Pacha',
    commander: 'Damat Ibrahim Pacha et Tiryaki Hasan Pacha',
    targets: 'Forteresse de Kanizsa / Nagykanizsa (sud-ouest de la Hongrie)',
    reasonOrResult: 'Kanizsa fut prise puis sauvée l’année suivante par la défense légendaire de Tiryaki Hasan Pacha face aux Habsbourg.',
  },
  'hotin-1621-basarisiz': {
    title: 'Campagne de Khotyn contre la Pologne (échec)',
    commander: 'Osman II (le Jeune)',
    targets: 'Forteresse de Khotyn (Pologne-Lituanie / Ukraine — échec)',
    reasonOrResult: 'L’indiscipline des janissaires et l’hiver empêchèrent la prise de la place ; le traité de Khotyn fut signé.',
  },
  'revan-1635': {
    title: 'Campagne d’Erevan',
    commander: 'Mourad IV',
    targets: 'Erzurum, Kars, forteresse d’Erevan',
    reasonOrResult: 'Commandée personnellement par Mourad IV, la campagne permit la prise d’Erevan et reprit l’initiative sur le front oriental.',
  },
  'bagdat-1638': {
    title: 'Reprise de Bagdad',
    commander: 'Mourad IV',
    targets: 'Diyarbakır, Mossoul, Bagdad',
    reasonOrResult: 'Bagdad fut reprise après 39 jours de siège ; le traité de Qasr-e Chirin (1639) traça la frontière durable entre Turquie et Iran.',
  },
  'girit-hanya-1645': {
    title: 'Début de la guerre de Crète — Conquête de La Canée',
    commander: 'Silahdar Yusuf Pacha',
    targets: 'La Canée (Chania) et Crète occidentale',
    reasonOrResult: 'La guerre de Crète, longue de 24 ans, débuta par la prise de La Canée, établissant une solide tête de pont sur l’île.',
  },
  'bozcaada-limni-1657': {
    title: 'Reprise de Ténédos et de Lemnos',
    commander: 'Grand Vizir Köprülü Mehmed Pacha',
    targets: 'Détroit des Dardanelles, Ténédos (Bozcaada), Lemnos',
    reasonOrResult: 'Le blocus vénitien des Dardanelles fut brisé et la reprise des deux îles rouvrit la ligne de ravitaillement vers la Crète.',
  },
  'yanova-erdel-1658': {
    title: 'Campagne d’Ineu et de Transylvanie',
    commander: 'Grand Vizir Köprülü Mehmed Pacha',
    targets: 'Forteresse d’Ineu et Transylvanie',
    reasonOrResult: 'Le prince rebelle Georges II Rákóczi fut sanctionné et la prise d’Ineu rétablit l’autorité ottomane en Transylvanie.',
  },
  'uyvar-1663': {
    title: 'Conquête de Neuhäusel (Nové Zámky)',
    commander: 'Grand Vizir Köprülü Fazıl Ahmed Pacha',
    targets: 'Neuhäusel (Nové Zámky) et Haute-Hongrie',
    reasonOrResult: 'L’une des forteresses les plus solides d’Europe tomba en 38 jours, inspirant l’expression « fort comme un Turc devant Uyvar ».',
  },
  'st-gotthard-1664-basarisiz': {
    title: 'Bataille de Saint-Gothard (échec)',
    commander: 'Grand Vizir Köprülü Fazıl Ahmed Pacha',
    targets: 'Rivière Raab / Saint-Gothard (route de Vienne — échec)',
    reasonOrResult: 'Défaite au passage de la Raab face à Montecuccoli, mais la paix de Vasvár laissa Neuhäusel aux Ottomans.',
  },
  'girit-kamanice-seferi': {
    title: 'Prise de Candie — Achèvement de la conquête de la Crète',
    commander: 'Grand Vizir Köprülü Fazıl Ahmed Pacha',
    targets: 'Forteresse de Candie (Héraklion) et île de Crète',
    reasonOrResult: 'Après 24 ans de lutte, Candie capitula, achevant la conquête de la Crète et sécurisant la Méditerranée orientale.',
  },
  'kamanice-podolya-1672': {
    title: 'Campagne de Kamianets-Podilskyï (Podolie)',
    commander: 'Mehmed IV et Köprülü Fazıl Ahmed Pacha',
    targets: 'Kamianets-Podilskyï et Podolie',
    reasonOrResult: 'La forteresse fut conquise et le traité de Boutchatch porta l’Empire ottoman à son extension maximale à l’Ouest.',
  },
  'cehrin-1678': {
    title: 'Campagne de Tchyhyryne (Ukraine)',
    commander: 'Grand Vizir Kara Mustafa Pacha',
    targets: 'Forteresse de Tchyhyryne et Ukraine de la rive droite',
    reasonOrResult: 'Tchyhyryne fut arrachée à sa garnison russo-cosaque, menant au traité de Bakhtchissaraï (1681), premier accord russo-ottoman.',
  },
  'viyana-1683-basarisiz': {
    title: 'Second siège de Vienne (déroute / échec)',
    commander: 'Grand Vizir Kara Mustafa Pacha',
    targets: 'Vienne (Autriche — déroute du Kahlenberg)',
    reasonOrResult: 'L’intervention du roi de Pologne Jean III Sobieski provoqua la déroute, ouvrant la voie à la Sainte Ligue et à Karlowitz.',
  },
  'ikinci-mohac-1687-basarisiz': {
    title: 'Seconde bataille de Mohács (défaite)',
    commander: 'Grand Vizir Sarı Süleyman Pacha',
    targets: 'Mohács / Nagyharsány (Hongrie méridionale — échec)',
    reasonOrResult: 'Lourde défaite face à Charles de Lorraine ; la Hongrie méridionale fut perdue et Mehmed IV déposé.',
  },
  'belgrad-nis-1690': {
    title: 'Reprise de Belgrade et de Niš',
    commander: 'Grand Vizir Köprülü Fazıl Mustafa Pacha',
    targets: 'Pirot, Niš, Smederevo, Belgrade',
    reasonOrResult: 'Une brillante contre-offensive contre la Sainte Ligue permit de reprendre Niš et Belgrade, rétablissant la ligne du Danube.',
  },
  'zenta-1697-basarisiz': {
    title: 'Bataille de Zenta (déroute de la Tisza)',
    commander: 'Moustafa II et Grand Vizir Elmas Mehmed Pacha',
    targets: 'Zenta (Senta) / rivière Tisza (échec)',
    reasonOrResult: 'L’attaque surprise du prince Eugène lors du franchissement de la Tisza infligea de lourdes pertes et mena au traité de Karlowitz (1699).',
  },

  // =========================================================================
  // PÉRIODE DE DÉCLIN (1700–1792) — 14 campagnes
  // =========================================================================
  'prut-1711': {
    title: 'Campagne du Prout et reprise d’Azov',
    commander: 'Grand Vizir Baltacı Mehmed Pacha',
    targets: 'Rivière Prout (Stănilești), forteresse d’Azov',
    reasonOrResult: 'L’armée du tsar Pierre Ier fut encerclée sur le Prout ; le traité du Prout restitua Azov à l’Empire ottoman.',
  },
  'mora-1715': {
    title: 'Reconquête de la Morée sur Venise',
    commander: 'Grand Vizir Silahdar Damat Ali Pacha',
    targets: 'Corinthe, Nauplie, Modon, péninsule de Morée',
    reasonOrResult: 'Perdue à Karlowitz, la Morée fut reconquise sur Venise en une campagne éclair de 101 jours.',
  },
  'petrovaradin-1716-basarisiz': {
    title: 'Bataille de Peterwardein (déroute)',
    commander: 'Grand Vizir Silahdar Damat Ali Pacha',
    targets: 'Peterwardein (Novi Sad / ligne du Danube — échec)',
    reasonOrResult: 'Lourde défaite face au prince Eugène où périt le Grand Vizir, entraînant la perte de Temesvár et de Belgrade.',
  },
  'korfu-1716-basarisiz': {
    title: 'Siège de Corfou (échec)',
    commander: 'Capitan Pacha Canım Hoca Mehmed Pacha',
    targets: 'Île de Corfou (mer Ionienne — échec)',
    reasonOrResult: 'La défense du maréchal Schulenburg, une violente tempête et la nouvelle de Peterwardein imposèrent la levée du siège.',
  },
  'hemedan-revan-tebriz-1724': {
    title: 'Campagne caucaso-persane de Hamadan, Erevan et Tabriz',
    commander: 'Köprülü Abdullah Pacha',
    targets: 'Erevan, Hamadan, Tabriz, Gandja',
    reasonOrResult: 'À la faveur de l’affaiblissement safavide, de vastes territoires de Perse occidentale et du Caucase du Sud passèrent sous contrôle ottoman.',
  },
  'nis-vidin-1737': {
    title: 'Reprise de Niš et défense de Vidin',
    commander: 'İvaz Mehmed Pacha et Hekimoğlu Ali Pacha',
    targets: 'Vidin, Niš, Banja Luka (Bosnie)',
    reasonOrResult: 'L’offensive autrichienne fut brisée à Banja Luka, Vidin sécurisée et la forteresse de Niš reconquise.',
  },
  'belgrad-1739': {
    title: 'Victoire de Grocka et reprise de Belgrade',
    commander: 'Grand Vizir İvaz Mehmed Pacha',
    targets: 'Grocka (Hisarcık), Belgrade et Serbie septentrionale',
    reasonOrResult: 'L’armée autrichienne fut battue à Grocka ; le traité de Belgrade rendit Belgrade et le nord de la Serbie aux Ottomans.',
  },
  'kars-revan-1745-basarisiz': {
    title: 'Campagne de Kars et d’Erevan (Nadir Chah)',
    commander: 'Yegen Mehmed Pacha',
    targets: 'Kars, Erevan / Baghavard (échec)',
    reasonOrResult: 'Défaite devant Erevan face à Nadir Chah ; le traité de Kerden (1746) rétablit les frontières de Qasr-e Chirin.',
  },
  'cesme-1770-basarisiz': {
    title: 'Bataille navale de Tchesmé (désastre de la flotte)',
    commander: 'Hüsameddin Pacha et Cezayirli Gazi Hasan Pacha',
    targets: 'Détroit de Chios, rade de Tchesmé (échec)',
    reasonOrResult: 'La flotte russe venue de la Baltique incendia l’escadre ottomane dans le port de Tchesmé à l’aide de brûlots.',
  },
  'kartal-kagul-1770-basarisiz': {
    title: 'Bataille de la plaine de Kagoul',
    commander: 'Grand Vizir İvazzade Halil Pacha',
    targets: 'Plaine de Kagoul (Bessarabie — échec)',
    reasonOrResult: 'L’attaque soudaine du maréchal russe Roumiantsev contraignit l’armée ottomane à se replier au sud du Danube.',
  },
  'ruscuk-silistre-1773': {
    title: 'Défense de Roussé et de Silistra',
    commander: 'Grand Vizir Muhsinzade Mehmed Pacha',
    targets: 'Roussé, Silistra, Choumen (ligne défensive du Danube)',
    reasonOrResult: 'L’armée russe qui avait franchi le Danube fut repoussée devant Silistra et Roussé, protégeant temporairement les cols des Balkans.',
  },
  'sebes-1788': {
    title: 'Victoire de Karánsebes',
    commander: 'Grand Vizir Koca Yusuf Pacha',
    targets: 'Mehadia, Karánsebes (Banat)',
    reasonOrResult: 'L’armée autrichienne, désorganisée par un incident nocturne, fut mise en déroute à Karánsebes et les forces ottomanes entrèrent dans le Banat.',
  },
  'ozi-1788-basarisiz': {
    title: 'Défense de la forteresse d’Otchakov (chute)',
    commander: 'Cezayirli Gazi Hasan Pacha',
    targets: 'Forteresse d’Otchakov (mer Noire — échec)',
    reasonOrResult: 'Après six mois de siège, la place fut prise par les Russes ; le sultan Abdülhamid Ier mourut de chagrin à cette nouvelle.',
  },
  'ismail-1790-basarisiz': {
    title: 'Siège de la forteresse d’Izmaïl (chute)',
    commander: 'Aydoslu Mehmed Pacha',
    targets: 'Forteresse d’Izmaïl (delta du Danube — échec)',
    reasonOrResult: 'L’assaut sanglant du général Souvorov fit tomber la plus puissante forteresse du Danube, ouvrant la voie au traité de Iași (1792).',
  },

  // =========================================================================
  // PÉRIODE DE DISSOLUTION (1793–1922) — 21 campagnes
  // =========================================================================
  'akka-1799': {
    title: 'Défense de Saint-Jean-d’Acre — Coup d’arrêt à Napoléon',
    commander: 'Djezzar Ahmed Pacha',
    targets: 'Forteresse de Saint-Jean-d’Acre (Palestine / Syrie)',
    reasonOrResult: 'Djezzar Ahmed Pacha et les troupes du Nizam-ı Cedid arrêtèrent Napoléon Bonaparte devant Acre, lui infligeant son premier grand revers.',
  },
  'misir-1801-geri-alinmasi': {
    title: 'Reprise de l’Égypte aux Français',
    commander: 'Grand Vizir Kör Yusuf Ziyaüddin Pacha',
    targets: 'El-Arich, Le Caire, Alexandrie (Égypte)',
    reasonOrResult: 'Le corps expéditionnaire français fut contraint à la capitulation et l’Égypte revint sous souveraineté ottomane.',
  },
  'ruscuk-1811-basarisiz': {
    title: 'Campagne de Roussé et du Danube',
    commander: 'Grand Vizir Laz Aziz Ahmed Pacha',
    targets: 'Roussé, Slobozia et ligne du Danube (échec)',
    reasonOrResult: 'L’armée fut encerclée par Koutouzov à Slobozia ; le traité de Bucarest (1812) céda la Bessarabie à la Russie.',
  },
  'navarin-1827-basarisiz': {
    title: 'Bataille navale de Navarin',
    commander: 'Tahir Pacha et Muharrem Bey',
    targets: 'Rade de Navarin / Morée (flotte détruite)',
    reasonOrResult: 'La flotte combinée franco-anglo-russe anéantit l’armada ottomano-égyptienne, ouvrant la voie à l’indépendance grecque.',
  },
  'edirne-1828-basarisiz': {
    title: 'Guerre russo-ottomane de 1828–1829 (Andrinople)',
    commander: 'Grand Vizir Reşid Mehmed Pacha',
    targets: 'Varna, Choumen, Andrinople (échec)',
    reasonOrResult: 'L’arrivée de l’armée russe à Andrinople imposa le traité d’Andrinople (1829) et l’indépendance de la Grèce.',
  },
  'nizip-1839-basarisiz': {
    title: 'Bataille de Nézib',
    commander: 'Hafız Mehmed Pacha',
    targets: 'Birecik, Nézib et Syrie du Nord (échec)',
    reasonOrResult: 'Lourde défaite face à Ibrahim Pacha d’Égypte ; la question égyptienne fut réglée par la convention de Londres (1840).',
  },
  'sinop-1853-basarisiz': {
    title: 'Bataille navale de Sinope',
    commander: 'Patrona Osman Pacha',
    targets: 'Port de Sinope (destruction de la flotte de mer Noire)',
    reasonOrResult: 'L’escadre ottomane fut incendiée par l’amiral Nakhimov, précipitant l’entrée de la France et du Royaume-Uni dans la guerre de Crimée.',
  },
  'kirim-1853-savasi': {
    title: 'Guerre de Crimée — Danube, Silistra et Sébastopol',
    commander: 'Commandant en chef Ömer Lütfi Pacha',
    targets: 'Silistra, Eupatoria, Sébastopol (Crimée)',
    reasonOrResult: 'Après la défense de Silistra et la victoire alliée à Sébastopol, le traité de Paris (1856) contint l’expansion russe.',
  },
  'plevne-1877-basarisiz': {
    title: 'Défense de Plevna (guerre russo-ottomane de 1877–1878)',
    commander: 'Gazi Osman Pacha',
    targets: 'Vidin, Plevna (Bulgarie — échec)',
    reasonOrResult: 'Une défense héroïque de 145 jours bloqua l’avancée russe pendant des mois, mais la chute de la place mena au traité de Berlin.',
  },
  'aziziye-erzurum-1877': {
    title: 'Défense du fort d’Aziziye et d’Erzurum',
    commander: 'Gazi Ahmed Muhtar Pacha',
    targets: 'Deveboynu, fort d’Aziziye, Erzurum',
    reasonOrResult: 'Avec le soutien de Nene Hatun et de la population, le fort d’Aziziye fut repris et Erzurum résista toute la guerre.',
  },
  'domeke-1897': {
    title: 'Victoire de Domokos et campagne de Thessalie',
    commander: 'Gazi Edhem Pacha',
    targets: 'Elassona, Larissa, Domokos (Thessalie)',
    reasonOrResult: 'L’armée grecque subit une lourde défaite en Thessalie, mais l’intervention des grandes puissances accorda l’autonomie à la Crète.',
  },
  'trablus-balkan-1911-basarisiz': {
    title: 'Résistance de Tripolitaine, Derna et Tobrouk',
    commander: 'Enver Bey et Mustafa Kemal',
    targets: 'Benghazi, Derna, Tobrouk (Libye — échec)',
    reasonOrResult: 'L’avancée italienne fut contenue sur la côte, mais la guerre des Balkans imposa la cession de la Tripolitaine au traité d’Ouchy (1912).',
  },
  'birinci-balkan-1912-basarisiz': {
    title: 'Première guerre balkanique',
    commander: 'Nazım Pacha et Abdullah Pacha',
    targets: 'Kırklareli, Lüleburgaz, Andrinople, Çatalca (échec)',
    reasonOrResult: 'La Roumélie fut perdue face à la Ligue balkanique ; le front ne fut stabilisé qu’à Çatalca, menant au traité de Londres.',
  },
  'ikinci-balkan-edirne-1913': {
    title: 'Deuxième guerre balkanique — Libération d’Andrinople',
    commander: 'Enver Bey et Hurşit Pacha',
    targets: 'Lüleburgaz, Kırklareli, Andrinople (Edirne)',
    reasonOrResult: 'Profitant du conflit entre États balkaniques, l’armée ottomane reprit Andrinople et la Thrace orientale.',
  },
  'sarikamis-1914-basarisiz': {
    title: 'Offensive de Sarıkamış (front du Caucase)',
    commander: 'Enver Pacha',
    targets: 'Köprüköy, monts Allahuekber, Sarıkamış (échec)',
    reasonOrResult: 'Le froid extrême, les gelures et l’insuffisance du ravitaillement transformèrent la manœuvre d’encerclement en désastre humain.',
  },
  'kanal-suveys-1915-basarisiz': {
    title: 'Première offensive du canal de Suez',
    commander: 'Djemal Pacha',
    targets: 'Beer-Sheva, désert du Sinaï, canal de Suez (échec)',
    reasonOrResult: 'L’armée traversa le Sinaï jusqu’au canal, mais la puissance de feu britannique et les problèmes logistiques imposèrent la retraite.',
  },
  'canakkale-1915': {
    title: 'Victoire navale et terrestre des Dardanelles (Gallipoli)',
    commander: 'Mustafa Kemal, Cevat Pacha et Esat Pacha',
    targets: 'Détroit des Dardanelles, Arıburnu, Anafartalar, Seddülbahir',
    reasonOrResult: 'La victoire navale du 18 mars et les batailles de Gallipoli repoussèrent les flottes et armées de l’Entente hors des Détroits.',
  },
  'kutul-amare-1916': {
    title: 'Victoire de Kut-el-Amara',
    commander: 'Halil Kut Pacha',
    targets: 'Ctésiphon (Selman-ı Pak), Kut-el-Amara (Irak)',
    reasonOrResult: 'Après 147 jours de siège, la division britannique du général Townshend, forte de 13 000 hommes, fut contrainte de se rendre.',
  },
  'medine-mudafaasi-1916-basarisiz': {
    title: 'Défense de Médine (front du Hedjaz)',
    commander: 'Fahreddin Pacha',
    targets: 'Chemin de fer du Hedjaz, Médine (évacuation après Moudros)',
    reasonOrResult: 'Surnommé le « Tigre du désert », Fahreddin Pacha défendit Médine 2 ans et 7 mois avant de capituler en janvier 1919 sur ordre après Moudros.',
  },
  'kafkas-suriye-1917-basarisiz': {
    title: 'Front de Gaza et de Palestine',
    commander: 'Mustafa Kemal Pacha et Djemal Pacha',
    targets: 'Gaza, Jérusalem, Damas, Alep (échec)',
    reasonOrResult: 'Malgré les succès aux deux premières batailles de Gaza, l’offensive britannique fit tomber Jérusalem et Damas ; le front tint au nord d’Alep.',
  },
  'baku-kafkas-islam-ordusu-1918': {
    title: 'Armée islamique du Caucase — Libération de Bakou',
    commander: 'Nuri Killigil Pacha',
    targets: 'Gandja, Göyçay, Bakou (Azerbaïdjan)',
    reasonOrResult: 'Le 15 septembre 1918, Bakou fut libérée, assurant la capitale de la République démocratique d’Azerbaïdjan.',
  },
};

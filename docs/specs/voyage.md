# Spec — Le voyage (carte du monde)

**Date** : 2026-11-09
**Statut** : spec validée sur maquettes (Battiste, 09/11). Décision technique : [ADR 040](../adr/040-voyage-world-map.md).
**Maquettes** : canvas « HabitQuest — parcours », section « Le monde seul, en pixel art » (écrans 1 à 6).

## En une phrase

Ta progression de niveau devient un voyage. Au début, il n'y a que ton île au milieu du brouillard. Chaque niveau te fait avancer, puis tu prends la mer et découvres de nouvelles îles. Au bout de chaque île, tu gagnes un décor ou un objet et une page d'histoire.

## Ce que le voyage n'est pas

- **Pas de nouvelle monnaie, ni d'XP en plus, ni de grade ou de titre** : le voyage *montre* le niveau, il ne crée pas de nouvelle progression.
- **Pas de retour en arrière** : on ne recule jamais, même après des jours manqués.
- **Pas de classement** : les amis servent de repères, pas d'adversaires.
- **Pas de texte imposé** : l'histoire se lit si on veut (bouteilles) ou tient en une page par chapitre.

## Les écrans

### 1. Le monde (écran principal du voyage)

- La vue est plein écran, en pixel art : la mer, les îles découvertes et le brouillard tout autour.
- Au départ, seule **ton île** est visible. On devine des silhouettes « ? » dans le brouillard.
- Les îles déjà visitées restent découvertes, et une route en pointillés relie les îles déjà traversées.
- Les marqueurs :
  - ton **bateau**, en mer pendant une traversée et au ponton sinon ;
  - une **bouteille « ! »** quand un bout d'histoire n'a pas été lu ;
  - les **drapeaux des amis** ;
  - le **boss de la semaine** ;
  - l'**île de saison** pendant un arc.
- En bas, une barre fine indique le niveau actuel → le niveau suivant (XP). Rien d'autre.
- **Toucher une île** l'ouvre en grand (écran 2). **Toucher le bateau** ouvre la vue en mer (écran 3). **Toucher la bouteille** l'ouvre (écran 5).

### 2. Une île en grand

- L'île est vue de près, avec un chemin de 4 étapes (0, 25, 50 et 75 % de l'XP du niveau) marquées par des drapeaux plantés :
  - les étapes passées ont un drapeau bleu coché ;
  - l'étape en cours a un drapeau doré ;
  - les étapes à venir n'ont qu'un piquet.
- Le coffre est au sommet, le ponton et le bateau sont en bas.
- On y voit le héros et Pip, plus **le dragon pour les joueurs Premium** (voir « Personnages »).
- Chaque île a son biome et ses détails. Ton île a ta maison.
- Bouton « ← Monde ».

### 3. La vue en mer (pendant une traversée)

- Une vue de côté : le bateau, et sur le pont le héros, Pip et le dragon (Premium).
- La prochaine île se devine dans le brouillard sur l'horizon.
- Un encart en bas indique « Cap sur l'inconnu », avec la jauge île de départ → « ? » et le nombre de niveaux restants avant de toucher terre.

### 4. Terre en vue (moment de découverte)

- **Quand** : au passage du niveau qui fait toucher une nouvelle île.
- **Ce qui se passe** : le brouillard se lève sur l'île, son nom s'affiche, puis le bouton « Accoster ». Le tout dure 2 à 3 s et peut être passé.
- **Avec l'animation de niveau** : ce moment s'enchaîne après celle qui existe déjà (ADR 037), sans la remplacer.

### 5. La bouteille à la mer (histoire, discrète)

- Il y a une bouteille par île. Elle apparaît sur la carte quand on arrive sur l'île.
- La toucher ouvre un parchemin sur la plage, avec 2 ou 3 phrases d'un « marin inconnu » et un bouton « Garder ».
- La lire est facultatif. Une bouteille non lue reste sur la carte sans jamais interrompre.
- Une fois lue, elle se range dans le **livre de Pip** (une liste simple des textes lus, accessible depuis le monde).

### 6. La fin de chapitre (histoire, une page)

- **Quand** : on atteint le sommet d'une île, c'est-à-dire son dernier niveau.
- **Contenu** :
  - une vignette illustrée dans un cadre doré (héros en pose de victoire, Pip, dragon pour les Premium, coffre ouvert) ;
  - 2 phrases ;
  - la récompense de l'île ;
  - le bouton « Prendre la mer ».
- **Fréquence** : une seule fois par île. La page se range ensuite dans le livre de Pip.

## Personnages

- **Héros** : le rendu actuel (`compose-hero` / `poses`), avec le look et l'équipement du joueur.
- **Pip** : présent pour tout le monde, comme compagnon de voyage.
- **Dragon** : présent seulement pour les **joueurs Premium**, partout où l'on voit le héros (île en grand, vue en mer, page de fin de chapitre).
  - Il est au stade où il en est dans le reste de l'app (œuf → légende, selon la meilleure série, `companionStage`).
  - Les joueurs gratuits ne voient **pas** d'œuf verrouillé dans le voyage : l'appel au Premium reste sur l'onglet Moi (D11). Le voyage reste léger.

## Les îles, les sagas et les mondes

### Une saga = 12 îles = le voyage du héros (Battiste, 09/11)

Chaque saga suit les 12 étapes du voyage du héros (Vogler, d'après Campbell). Ce récit archétypal sert à écrire les îles et leurs textes.
- **L'app ne nomme jamais les étapes** : on les sent dans les bouteilles et les pages de chapitre.
- La fin d'une saga ne donne ni badge ni titre.

| # | Étape (interne, jamais affichée) | Île du monde 1 | Biome / idée | Récompense |
|---|---|---|---|---|
| 1 | Le monde ordinaire | Ton île | prairie, ta maison | décor « Mon île » |
| 2 | L'appel de l'aventure | L'île aux pins | forêt ; la première bouteille t'appelle | décor « Forêt de pins » |
| 3 | Le refus de l'appel | L'île des brumes | brume, doute ; texte bienveillant sur les jours sans | objet (lanterne de brume) |
| 4 | La rencontre du mentor | Le port | quais, vieux gardien de phare | objet (longue-vue) |
| 5 | Le passage du seuil | Le récif | corail, sortie des eaux connues | décor « Récif » |
| 6 | Épreuves, alliés, ennemis | L'archipel des alliés | petites îles reliées par des ponts | décor « Archipel » |
| 7 | L'approche | L'île aux lanternes | nuit, lanternes | décor « Lanternes » |
| 8 | L'épreuve suprême | L'île du volcan | volcan | décor « Volcan » |
| 9 | La récompense | Le désert de sel | désert blanc, le trésor | objet (boussole) |
| 10 | Le chemin du retour | Les courants | mer agitée, tourbillons | décor « Courants » |
| 11 | La résurrection | Les cimes | montagne enneigée | décor « Cimes » |
| 12 | Le retour avec l'élixir | Ton île, transformée | ton île de départ, parée de ce que tu as gagné | décor « Mon île, transformée » |

### Les mondes, en boucle

- **Le passage à un nouveau monde** : après l'île 12, une nouvelle bouteille appelle au-delà du bord de la carte. Le bateau quitte l'archipel et entre dans un **nouveau monde**, avec sa propre mer, sa palette, son ambiance et ses 12 îles, qui reprennent les 12 étapes. Cela se répète sans fin : à la longue, le héros aura traversé plusieurs mondes.
- **D'un monde à l'autre**, on fait varier le **biome**, le **thème**, les **couleurs** et l'**ambiance** (heure, météo, saison), de façon créative et jamais redondante. Le script de rendu ne reprend jamais un couple biome + thème déjà vu.
- **Pistes de mondes** :
  - les mers du Nord (glaciers, aurores) ;
  - la mer de nuages (îles du ciel) ;
  - l'archipel englouti (cités sous l'eau, pluie) ;
  - les jardins flottants (cerisiers, fête des lanternes) ;
  - la mer de cendres (volcans, crépuscule) ;
  - le grand récif de cristal.
- **Exemples d'îles** : une forêt de champignons géants au crépuscule, un cimetière de navires dans la brume, une oasis de cristaux à midi.
- **Qui dessine quoi** : le monde 1 a ses îles dessinées à la main (le tableau ci-dessus). Les mondes suivants sont produits par le script à partir des 4 axes, puis relus et retouchés avant chaque mise en ligne.
- **Le livre de Pip a un tome par monde** (Tome I, II…), avec une page par île.

### Le rythme

Les niveaux restent ceux du serveur (`level_for_xp`, ADR 010) : **une île = un niveau**. Seule exception : ton île couvre les niveaux 1 et 2, pour que la première traversée arrive vite, en quelques jours.

- **Sur l'île** (de 0 à 75 % de l'XP du niveau) : le héros avance de pierre en pierre. Il y a 4 étapes, à 0, 25, 50 et 75 %, et la dernière est le sommet avec le coffre. Le héros bouge donc toutes les quelques séances, même quand un niveau coûte 2 000 XP.
- **Au sommet** (75 %) : la page de fin de chapitre s'ouvre et le serveur donne la récompense. Ensuite, on « prend la mer ».
- **En mer** (de 75 à 100 %) : c'est la traversée vers l'île suivante. Le passage de niveau est le moment « Terre en vue ».
- **Ordre de grandeur**, pour un joueur régulier (environ 50 XP par jour) :
  - les 5 premières îles prennent 5 à 12 jours chacune ;
  - les suivantes, 2 à 6 semaines ;
  - le monde 1 dure environ 9 mois ;
  - les mondes suivants comptent une île par niveau de 2 000 XP.
- **Les récompenses** : ce sont des décors (scènes derrière le héros sur Moi, comme ceux de la boutique) ou des objets, toujours nouveaux. Le serveur les donne au passage des 75 % de l'île ; l'app ne les écrit jamais.
- **Les joueurs déjà avancés** : à l'arrivée du voyage, ils reçoivent les récompenses des îles déjà passées. Leur carte s'ouvre avec ces îles découvertes, sans rejouer les animations, et un seul message de Pip les accueille.

### Le livre de Pip : animation et sons (Battiste, 09/11)

- **Ouverture** : le livre fermé (couverture de cuir en pixel art) monte du bas de l'écran, puis la couverture s'ouvre en 4 images (environ 400 ms). Son de couverture et de papier.
- **Changer de page** : la page tourne en 3 images, avec un son de papier. Les onglets de la tranche mènent directement à une île.
- **Fermeture** : la même animation à l'envers, puis un petit son sourd.
- **Pour tous les sons** :
  - ils suivent le réglage « Sons » de l'app ;
  - ils sont faits dans la même chaîne que les sons v2 (ADR 037) ;
  - l'animation respecte « Réduire les animations » : avec ce réglage, un simple fondu remplace l'ouverture.

## Ce qui s'emboîte (validé le 09/11)

- **Arc saisonnier** : pendant un arc, une **île de la saison** sort du brouillard près de ta route.
  - On y voit la rune et la progression de l'arc (les bonnes semaines).
  - Si l'arc est réussi (la rune est gagnée, `user_runes`), l'île reste sur ta carte pour toujours.
  - S'il est raté, elle repart sans rien te retirer.
  - Elle ne compte pas dans les niveaux.
- **Boss de la semaine** : il est posé sur l'île en cours, ou sur la mer pendant une traversée, avec sa barre de PV. Le toucher ouvre l'écran du boss qui existe déjà. Il **ne bloque jamais** l'avancée.
- **Amis** :
  - le drapeau de chaque ami est planté à l'endroit où il en est (son niveau) ;
  - si son île est encore dans ton brouillard, le drapeau est au bord du brouillard, dans sa direction ;
  - au plus 3 drapeaux, ceux des amis les plus proches de ton niveau ;
  - toucher un drapeau montre le nom, le niveau et le bouton d'encouragement (kudos, qui existe déjà).

## Intégration dans l'app (Battiste, 10/11, validée sur le prototype `proto/voyage-integration`)

Il n'y a pas de nouvel onglet : le voyage devient le fil rouge de Moi et de Quêtes.

- **Moi : ton héros sur ton île (1A)**
  - **La scène** : le fond de la scène du héros est l'île où il se trouve, dessinée pixel par pixel comme les décors actuels. On y voit le héros, Pip, et le dragon pour les Premium (l'œuf verrouillé reste pour les joueurs gratuits, comme aujourd'hui).
  - **Sur la scène** : l'étiquette « nom de l'île · étape n/4 » et un bouton « Carte », qui ouvre le monde.
  - **Les décors de la boutique** restent au choix et remplacent l'île si le joueur en équipe un.
  - **L'humeur du jour quitte Quêtes pour Moi** : une bulle de Pip accrochée sous la scène (M1, Battiste 10/11), avec la question, les 5 visages et à quoi ça sert. Elle disparaît une fois l'humeur donnée, et Pip prend alors la tête de ton humeur. Rien n'est posé sur l'île, et la bulle explique à quoi sert l'humeur (Pip adapte ses messages, Stats montre le lien entre les quêtes et le moral). Comme aujourd'hui, l'humeur n'est proposée qu'à partir du 7e jour.
  - **La carte de rang devient claire (R1)** : une carte blanche à bord marine, comme les autres cartes de Moi. La couleur du rang reste sur le titre, le cadre du niveau et la route des rangs. Le jaune du titre est foncé pour rester lisible sur le blanc.
  - **Le bas de Moi** (I2, Battiste 10/11) : Identités, Succès et Récaps sur une seule rangée de trois tuiles (icône, nombre, nom, sous-titre ; « 1 en chemin » sous Identités). Chaque tuile ouvre sa page. Le carrousel des identités et la liste « En chemin » passent dans la page Identités.
- **Quêtes : le bandeau de traversée (2A), sans la bulle du héros (B1)**
  - **Le bandeau** : un bandeau vu de dessus sous l'en-tête, avec ton île, la route, le bateau et l'île inconnue dans le brouillard.
  - **Le bateau** avance avec l'XP du niveau. Chaque quête cochée le fait avancer, avec une bulle « +n XP ».
  - **L'étiquette** affiche « nom de l'île · étape n/4 », ou « En mer » pendant la traversée.
  - **Toucher le bandeau** ouvre la carte.
  - **La bulle du héros disparaît** : le portrait, la phrase du jour et l'humeur s'en vont. L'humeur passe sur Pip dans Moi, et l'étape du tutoriel passe sur le bandeau.
- **Passage de niveau (3)**
  - **L'animation actuelle reste** (ADR 037).
  - **Le tampon de fin** dit « Terre en vue ! » quand le niveau fait toucher une nouvelle île, comme le tampon de rang.
  - **Le fondu en damier** final s'ouvre sur la carte, où la nouvelle île apparaît. Il n'y a pas d'écran en plus.
- **Tutoriel**
  - **T1 · Accueil** : le premier écran après l'inscription montre ton île seule dans le brouillard, avec Pip (« C'est ici que tout commence… ») et le bouton « Commencer l'aventure ». Il remplace l'écran « Ta quête commence ».
  - **T2 · Tuto de Quêtes** : l'étape « Ton héros » devient « Ton voyage » et pointe le bandeau. Le tuto garde ses 7 étapes.
  - **T3 · Première visite de la carte** : Pip explique la carte en 3 bulles, une touche par bulle.
    1. Ton île et le brouillard.
    2. Quêtes, puis héros, puis bateau, puis nouvelle île.
    3. Toucher une île, lire les bouteilles.

    Ensuite, Pip ne revient plus.
- **Notifications (5A)** : les rappels actuels restent. S'y ajoutent deux messages, sans dépasser la fréquence maximale actuelle :
  - « Terre en vue ! », quand le joueur est à une quête d'une nouvelle île ;
  - « Une bouteille à la mer », quand une bouteille n'a pas été lue.
- **Widget (5B)**, avec les couleurs et la police du widget actuel ; l'apparence finale sera retravaillée :
  - **le petit** montre le bateau en mer, les quêtes restantes et la série ;
  - **le moyen** reste le widget actuel, mais sa ligne « niveau » devient le bandeau de traversée.
- **Pas d'île sur le profil des amis (pas de 5C)** : les amis ne se voient que sur ta carte (lot 2).

## Textes

- Tous les textes (noms d'îles, bouteilles, pages de chapitre) sont traduits dans les 5 langues de l'app (FR, EN, JA, KO, ZH), jamais en dur.
- Ce sont des textes courts : 2 à 3 phrases par bouteille, 2 phrases par page.
- Ton : léger, aventure, sans culpabiliser.

## Découpage en lots

1. **Lot 1, le cœur** :
   - le monde ;
   - l'île en grand ;
   - la vue en mer ;
   - « Terre en vue » ;
   - la fin de chapitre et ses récompenses ;
   - les bouteilles et le livre de Pip ;
   - Pip et le dragon ;
   - les îles 1 à 12 du monde 1 ;
   - Moi sur ton île, le bandeau de Quêtes, le tampon « Terre en vue », le tutoriel (T1 à T3) ;
   - les notifications et le widget.
2. **Lot 2, les liens** : les drapeaux des amis, l'île de saison et le boss sur la carte.
3. **Lot 3** : le passage au monde 2, puis les mondes suivants.

## Mesure

Événements (ADR 036) :
- `voyage_open` (source : `me` ou `level_up`) ;
- `voyage_island_open` ;
- `voyage_bottle_read` ;
- `voyage_chapter_seen`.

On compare la rétention à 7 et 30 jours avant et après le lot 1.

## Questions réglées (09/11)

- **Après l'île 8** : on fait varier les couleurs, les thèmes, les biomes et les ambiances, de façon créative et jamais redondante. Remplacé ensuite par les sagas de 12 îles et les mondes en boucle (voir plus haut).
- **Les noms et les biomes des îles 1 à 8** : validés.
- **L'île en grand** : un vrai coffre est dessiné au sommet (pas le mot « coffre »). Les repères de niveau sont des drapeaux plantés à la place des dalles grises :
  - bleu coché pour les niveaux passés ;
  - doré pour le niveau en cours ;
  - un simple piquet pour les niveaux à venir.
- **Le livre de Pip** : un livre ouvert, avec une page par île (la vignette, la page de chapitre et la bouteille trouvée) et, sur la tranche, des onglets aux couleurs des îles découvertes.

## Décisions avant le lot 1 (Battiste, 10/11)

- **Décor de la boutique** : sur Moi, la scène montre l'île par défaut. Le décor de la boutique ne s'affiche que si le joueur le choisit dans l'éditeur (« afficher mon décor »).
- **Joueurs déjà avancés** : leur carte s'ouvre avec les îles de leurs niveaux passés, et ils reçoivent les récompenses correspondantes en une fois. Une seule bulle de Pip les accueille.
- **Mise en ligne** : chaque PR du lot 1 est fusionnée derrière un interrupteur éteint (`voyage_enabled`). On l'allume quand tout le lot 1 est prêt et que Battiste l'a testé sur le web.
- **Textes** : les textes français (12 bouteilles, 12 pages de chapitre, bulles de Pip) sont relus par Battiste avant leur traduction dans les 4 autres langues.
- **Hypothèses retenues sans question** :
  - **Récompenses** : celles des îles sont exclusives au voyage et ne sont pas vendues en boutique.
  - **Widget** : il demande un build natif, il partira donc avec le prochain lot de builds (pas de build dédié).
  - **Dessins des îles** : les 12 îles du monde 1 sont montrées à Battiste sur une planche avant la mise en ligne.

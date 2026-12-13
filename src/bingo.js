// Row-major order of Le bingo boomer. The four visual jokes are written
// in the characters’ own words. Optional second fields are for speech only.
const grid = [
  ["Vous voulez tuer les vieux, c’est ça ?"],
  ["J’ai cotisé toute ma vie !"],
  ["Génération ingrate !"],
  ["J’aide mes deux enfants !"],
  ["Moi, j’abuse de la ponctuation ???!!!", "Moi, j’abuse de la ponctuation ?"],

  ["J’ai commencé à travailler à 8 ans !", "J’ai commencé à travailler à huit ans !"],
  ["Vous dites n’importe quoi !"],
  ["Pourquoi êtes-vous obsédés par nos retraites ? Vous êtes fâché avec vos parents ?"],
  ["Petit con…", "Petit con !"],
  ["Respecte tes aînés !"],

  ["Tu n’as qu’à bosser, feignasse !"],
  ["Mes photos de profil ? Mes résidences secondaires et mes croisières Costa !"],
  ["J’ai plus d’arguments, je te bloque !"],
  ["C’est facile de taper sur les plus faibles !"],
  ["Nous, on n’a pas connu les RTT, les 35 h, les congés payés !",
    "Nous, on n’a pas connu les R T T, les trente-cinq heures, les congés payés !"],

  ["Il est pas drôle, mon GIF de Louis de Funès sur Facebook ?",
    "Il est pas drôle, mon guif de Louis de Funès sur Facebook ?"],
  ["Tu ne me connais pas, OK ?"],
  ["On peut trouver de l’argent ailleurs !"],
  ["Comment vivre avec 2 500 € par mois ?", "Comment vivre avec deux mille cinq cents euros par mois ?"],
  ["Ils veulent dresser les actifs contre les retraités, c’est un complot !"],

  ["J’avais dû payer 12 % de crédit pour acheter ma maison (que j’ai revendue 4 fois plus cher) !",
    "J’avais dû payer douze pour cent de crédit pour acheter ma maison, que j’ai revendue quatre fois plus cher !"],
  ["Voleurs !"],
  ["On contribue par le bénévolat !"],
  ["On porte toute la société sur notre dos !"],
  ["Foutez-nous la paix !!", "Foutez-nous la paix !"]
]

export const lines = grid.map(([caption]) => caption)
export const spoken = grid.map(([caption, speech]) => speech ?? caption)

// Contrôle la réponse de l'IA avant tout enregistrement.
// En cas d'erreur, la demande est conservée avec le statut « À vérifier ».
const src = $('Préparer la requête IA').item.json;
const r = $json;
const CATEGORIES = ['Transaction', 'Gestion', 'Location', 'À qualifier'];

let erreur = null;
let ia = null;

// 1. L'appel a-t-il réussi ?
if (r.error) {
  erreur = `appel IA en échec (${r.error.description ?? r.error.message ?? r.error.code ?? 'erreur inconnue'})`;
} else {
  // 2. La réponse est-elle un JSON valide ?
  const texte = (r.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? '').join('').trim();
  try {
    ia = JSON.parse(texte.replace(/^```(?:json)?\s*|\s*```$/g, ''));
  } catch (e) {
    erreur = 'réponse IA non conforme (JSON invalide)';
  }
  // 3. Le contenu respecte-t-il le schéma et les catégories autorisées ?
  if (!erreur) {
    if (!ia || typeof ia !== 'object') erreur = 'réponse IA vide';
    else if (!CATEGORIES.includes(ia.categorie)) erreur = `catégorie non autorisée (${ia.categorie})`;
    else if (typeof ia.resume !== 'string' || !ia.resume.trim()) erreur = 'résumé manquant';
    else if (typeof ia.brouillon !== 'string' || !ia.brouillon.trim()) erreur = 'brouillon manquant';
    else if (ia.informations_manquantes != null && !Array.isArray(ia.informations_manquantes))
      erreur = 'informations_manquantes mal formées';
  }
}

// 4. Anti-invention : on ne garde une coordonnée que si elle figure dans l'e-mail
const original = `${src.nom_expediteur ?? ''} ${src.email_expediteur ?? ''} ${src.objet} ${src.corps}`.toLowerCase();
const chiffres = (v) => String(v ?? '').replace(/\D/g, '');
const present = (v) => v && original.includes(String(v).toLowerCase().trim());
const nom = (present(ia?.nom) ? ia.nom : null) ?? src.nom_expediteur ?? null;
const email = (present(ia?.email) ? ia.email.toLowerCase() : null) ?? src.email_expediteur ?? null;
const telephone =
  ia?.telephone && chiffres(ia.telephone).length >= 6 && chiffres(original).includes(chiffres(ia.telephone))
    ? ia.telephone
    : null;

// 5. Garde-fou sur le brouillon : pas de prix, de numéro ni de lien
let alerte = null;
if (!erreur && /€|\beuros?\b|\d{2}[ .]?\d{2}[ .]?\d{2}[ .]?\d{2}[ .]?\d{2}|https?:\/\//i.test(ia.brouillon)) {
  alerte = 'le brouillon contient un prix, un numéro ou un lien : à relire';
}

return {
  json: {
    message_id: src.message_id,
    date: src.date,
    nom,
    email,
    'téléphone': telephone,
    objet: src.objet || null,
    'catégorie': erreur ? 'À qualifier' : ia.categorie,
    'résumé': erreur
      ? `Contrôle manuel requis : ${erreur}.`
      : ia.resume + (alerte ? ` [Alerte : ${alerte}]` : ''),
    informations_manquantes: erreur || !ia.informations_manquantes?.length ? null : ia.informations_manquantes.join(' ; '),
    brouillon: erreur ? null : ia.brouillon,
    statut: erreur || alerte ? 'À vérifier' : 'À valider',
  },
};

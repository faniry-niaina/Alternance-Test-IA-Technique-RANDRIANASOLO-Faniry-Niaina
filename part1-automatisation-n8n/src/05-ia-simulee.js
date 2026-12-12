// ⚠ MODE TEST LOCAL : aucune IA n'est appelée ici.
// Ce nœud applique des règles simples par mots-clés pour tester le workflow
// sans clé API. Ses résultats sont SIMULÉS et ne reflètent pas la qualité d'un vrai modèle.
const m = $json;
const reponse = (texte) => ({
  json: { candidates: [{ content: { parts: [{ text: texte }] } }], source_ia: 'simulation locale' },
});

if (m.test_forcer_erreur_ia) return reponse('Réponse volontairement invalide (test).');

const t = `${m.objet} ${m.corps}`.toLowerCase();
let categorie = 'À qualifier';
if (/quittance|loyer|charges|travaux|fuite|sinistre/.test(t)) categorie = 'Gestion';
else if (/vendre|vente|acheter|achat|estimation/.test(t)) categorie = 'Transaction';
else if (/louer|location|\bt\d\b|studio/.test(t)) categorie = 'Location';

const manquantes = {
  Location: ['budget', "date d'entrée souhaitée"],
  Transaction: ['adresse du bien', 'type et surface du bien'],
  Gestion: ['adresse du logement', 'période concernée'],
  'À qualifier': ['objet de la demande'],
}[categorie];

const salutation = m.nom_expediteur ? `Bonjour ${m.nom_expediteur},` : 'Bonjour,';
const brouillon =
  categorie === 'À qualifier'
    ? `${salutation}\n\nMerci pour votre message. Pourriez-vous nous préciser l'objet de votre demande afin que nous puissions vous orienter vers la bonne personne ?\n\nL'équipe AVI KORSSIA IMMOBILIER`
    : `${salutation}\n\nMerci pour votre message concernant votre demande (${categorie.toLowerCase()}). Afin de vous répondre au mieux, pourriez-vous nous indiquer : ${manquantes.join(', ')} ?\n\nL'équipe AVI KORSSIA IMMOBILIER`;

const telephone = m.corps.match(/0\d(?:[ .]?\d{2}){4}/)?.[0] ?? null;

return reponse(
  JSON.stringify({
    categorie,
    nom: m.nom_expediteur,
    email: m.email_expediteur,
    telephone,
    resume: `Demande classée ${categorie} par règles de test (simulation).`,
    informations_manquantes: manquantes,
    brouillon,
  }),
);

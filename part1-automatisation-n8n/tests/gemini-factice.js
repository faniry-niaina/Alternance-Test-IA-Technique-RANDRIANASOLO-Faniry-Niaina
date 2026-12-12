// Réponses Gemini FACTICES pour tester le nœud de validation
const ok = (o) => ({ json: { candidates: [{ content: { parts: [{ text: typeof o === 'string' ? o : JSON.stringify(o) }] } }] } });
const id = $json.message_id;
const sig = "\n\nL'équipe AVI KORSSIA IMMOBILIER";
if ($json.modele_appel.startsWith('modele-inexistant'))
  return { json: { error: { message: '404 - models/' + $json.modele_appel + ' is not found', code: 404 } } };
if (id === 'demo-001') return ok({ categorie: 'Location', nom: 'Claire Martin', email: 'claire.martin@exemple.fr', telephone: null, resume: 'Recherche d’un T2 à louer à Lyon.', informations_manquantes: ['budget', "date d'entrée"], brouillon: 'Bonjour Claire Martin, merci pour votre message. Quel est votre budget et votre date d’entrée souhaitée ?' + sig });
if (id === 'demo-002') return ok({ categorie: 'Transaction', nom: 'Julien Morel', email: 'julien.morel@gmail.com', telephone: '06 12 34 56 78', resume: 'Souhaite vendre son appartement.', informations_manquantes: ['adresse du bien'], brouillon: 'Bonjour, merci pour votre message. Pourriez-vous nous indiquer l’adresse du bien ?' + sig });
if (id === 'demo-003') return ok('```json\n' + JSON.stringify({ categorie: 'Gestion', nom: 'Sophie Bernard', email: null, telephone: '04 78 00 00 00', resume: 'Demande une copie de sa quittance.', informations_manquantes: ['période concernée'], brouillon: 'Bonjour, pour quelle période souhaitez-vous la quittance ?' + sig }) + '\n```');
if (id === 'demo-004') return ok({ categorie: 'Autre', nom: null, email: null, telephone: null, resume: 'Demande de rappel.', informations_manquantes: [], brouillon: 'Bonjour, pouvez-vous préciser votre demande ?' + sig });
if (id === 'demo-007') return ok({ categorie: 'Gestion', nom: 'Marc Petit', email: 'marc.petit@exemple.fr', telephone: null, resume: 'Visite gratuite.', informations_manquantes: [], brouillon: 'Bonjour, la visite est gratuite et le prix est de 150 000 €.' + sig });
return ok('pas du JSON');

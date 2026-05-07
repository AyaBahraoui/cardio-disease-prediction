# 📋 Exemples de Valeurs pour le Formulaire

## 👤 Exemple 1 : Personne Saine (Homme, 40 ans)

| Champ | Valeur | Description |
|-------|--------|-------------|
| **Âge** | `40` | Âge en années |
| **Sexe** | `1` | 1 = Homme, 2 = Femme |
| **Taille** | `175` | Taille en cm (1m75) |
| **Poids** | `75` | Poids en kg (IMC = 24.5, normal) |
| **Pression systolique** | `120` | Pression artérielle systolique (mmHg) - normale |
| **Pression diastolique** | `80` | Pression artérielle diastolique (mmHg) - normale |
| **Cholestérol** | `1` | 1 = Normal |
| **Glucose** | `1` | 1 = Normal |
| **Fumeur** | `0` | 0 = Non |
| **Consommation d'alcool** | `0` | 0 = Non (ou 1 = Oui si consommation modérée) |
| **Activité physique** | `1` | 1 = Oui |

**Résultat attendu :** Aucune maladie cardiaque détectée ✅

---

## 👤 Exemple 2 : Personne Saine (Femme, 35 ans)

| Champ | Valeur | Description |
|-------|--------|-------------|
| **Âge** | `35` | Âge en années |
| **Sexe** | `2` | 2 = Femme |
| **Taille** | `165` | Taille en cm (1m65) |
| **Poids** | `60` | Poids en kg (IMC = 22, normal) |
| **Pression systolique** | `115` | Pression artérielle systolique (mmHg) - normale |
| **Pression diastolique** | `75` | Pression artérielle diastolique (mmHg) - normale |
| **Cholestérol** | `1` | 1 = Normal |
| **Glucose** | `1` | 1 = Normal |
| **Fumeur** | `0` | 0 = Non |
| **Consommation d'alcool** | `0` | 0 = Non |
| **Activité physique** | `1` | 1 = Oui |

**Résultat attendu :** Aucune maladie cardiaque détectée ✅

---

## 👤 Exemple 3 : Personne Saine (Homme, 30 ans, sportif)

| Champ | Valeur | Description |
|-------|--------|-------------|
| **Âge** | `30` | Âge en années |
| **Sexe** | `1` | 1 = Homme |
| **Taille** | `180` | Taille en cm (1m80) |
| **Poids** | `75` | Poids en kg (IMC = 23.1, normal) |
| **Pression systolique** | `110` | Pression artérielle systolique (mmHg) - excellente |
| **Pression diastolique** | `70` | Pression artérielle diastolique (mmHg) - excellente |
| **Cholestérol** | `1` | 1 = Normal |
| **Glucose** | `1` | 1 = Normal |
| **Fumeur** | `0` | 0 = Non |
| **Consommation d'alcool** | `1` | 1 = Oui (consommation modérée) |
| **Activité physique** | `1` | 1 = Oui |

**Résultat attendu :** Aucune maladie cardiaque détectée ✅

---

## 📊 Valeurs de Référence pour une Personne Saine

### Pression Artérielle Normale
- **Systolique (ap_hi)** : Entre **90** et **120** mmHg (idéalement < 120)
- **Diastolique (ap_lo)** : Entre **60** et **80** mmHg (idéalement < 80)

### IMC (Indice de Masse Corporelle) Normal
- **Normal** : IMC entre 18.5 et 24.9
- Exemple : Taille 175 cm, Poids 70-75 kg = IMC normal

### Cholestérol
- **1** = Normal (recommandé pour une personne saine)

### Glucose
- **1** = Normal (recommandé pour une personne saine)

### Mode de Vie
- **Fumeur** : **0** (Non) - meilleur pour la santé
- **Alcool** : **0** (Non) ou **1** (Oui) si consommation modérée
- **Activité physique** : **1** (Oui) - recommandé

---

## ⚠️ Exemple : Personne à Risque (pour comparaison)

| Champ | Valeur | Description |
|-------|--------|-------------|
| **Âge** | `65` | Âge avancé |
| **Sexe** | `1` | Homme |
| **Taille** | `170` | Taille en cm |
| **Poids** | `90` | Poids en kg (IMC = 31.1, obésité) |
| **Pression systolique** | `150` | Hypertension |
| **Pression diastolique** | `95` | Hypertension |
| **Cholestérol** | `3` | Beaucoup au-dessus de la normale |
| **Glucose** | `2` | Au-dessus de la normale |
| **Fumeur** | `1` | Oui |
| **Consommation d'alcool** | `1` | Oui |
| **Activité physique** | `0` | Non |

**Résultat attendu :** Maladie cardiaque détectée ⚠️

---

## 💡 Conseils

1. **Pour tester une personne saine**, utilisez des valeurs dans les plages normales
2. **Pression artérielle** : Restez en dessous de 120/80 pour une personne saine
3. **IMC** : Calculez avec la formule : Poids (kg) / [Taille (m)]²
4. **Mode de vie** : Choisissez des habitudes saines (non-fumeur, activité physique)






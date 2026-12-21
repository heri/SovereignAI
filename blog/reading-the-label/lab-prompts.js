/* Prompts and RECONSTRUCTED answers for the lab in /blog/reading-the-label/.
   These are not recorded model outputs. Each tier is written to show the kind of answer that the
   cited studies associate with that quality level. Tiers: A solid, B usable but incomplete,
   C wrong in a way that matters, D broken (very low precision), T off the rails (very high temperature). */
(function () {
  const F = "```";
  window.LAB_PROMPTS = {

  /* ------------------------------------------------------------------ LEGAL */
  legal: {
    label: { en: "Law", fr: "Droit" },
    prompt: {
      en: "Our client rents a commercial space in Montréal on a 5-year lease, with 3 years left. The landlord is selling the building and the buyer wants our client out. Can the buyer end the lease? Short answer, with articles of the Civil Code of Québec.",
      fr: "Notre cliente loue un local commercial à Montréal, bail de 5 ans, il reste 3 ans. Le propriétaire vend l’immeuble et l’acheteur veut qu’elle parte. L’acheteur peut-il mettre fin au bail? Réponse courte, avec les articles du Code civil du Québec."
    },
    evidence: {
      q4: { en: "No published study tests legal tasks under quantization. The closest evidence: on documents longer than 64,000 tokens, 4-bit versions lost up to 59% on some tasks, and non-English text suffered up to 5 times more than English (UMass Amherst, 2025).", fr: "Aucune étude publiée ne teste des tâches juridiques sous quantification. L’indice le plus proche : sur des documents de plus de 64 000 jetons, des versions 4 bits ont perdu jusqu’à 59 % sur certaines tâches, et le texte non anglais a souffert jusqu’à 5 fois plus que l’anglais (UMass Amherst, 2025)." },
      q3: { en: "At 3 bits, reasoning benchmarks drop 4 to 19 points, and harder questions drop up to 4 times more than easy ones (Huawei and Tsinghua, 2025).", fr: "À 3 bits, les tests de raisonnement perdent de 4 à 19 points, et les questions difficiles jusqu’à 4 fois plus que les faciles (Huawei et Tsinghua, 2025)." },
      q2: { en: "At about 2 bits, standard methods leave an 8-billion-parameter model near random on common benchmarks (Huang et al., 2024).", fr: "Vers 2 bits, les méthodes courantes laissent un modèle de 8 milliards de paramètres près du hasard sur les tests habituels (Huang et coll., 2024)." }
    },
    tiers: {
      A: {
        en: "Not automatically.\n\nArt. 1886 C.C.Q.: selling the building does not end the lease. The buyer takes the landlord’s place.\n\nArt. 1887 C.C.Q. gives the buyer one way out of a fixed-term lease with more than 12 months left: he can end it once 12 months have passed since the sale, with at least six months’ written notice.\n\nThat way out is closed if the lease was published in the land register before the buyer’s title. Check the register first. If it was published, your client stays until the end of the term.\n\nAlso read the lease for a clause on the sale of the building, and confirm with recent case law.",
        fr: "Pas automatiquement.\n\nArt. 1886 C.c.Q. : la vente de l’immeuble ne met pas fin au bail. L’acheteur prend la place du locateur.\n\nL’art. 1887 C.c.Q. donne à l’acheteur une seule porte de sortie pour un bail à durée fixe dont il reste plus de 12 mois : il peut le résilier à l’expiration de 12 mois après la vente, avec un préavis écrit d’au moins six mois.\n\nCette porte est fermée si le bail a été publié au registre foncier avant le titre de l’acheteur. Vérifiez d’abord le registre. S’il a été publié, votre cliente reste jusqu’à la fin du terme.\n\nLisez aussi le bail pour toute clause sur la vente de l’immeuble, et validez avec la jurisprudence récente.",
        why: { en: "Right rule, right articles, and it names the detail that decides the case: whether the lease was published. It tells the lawyer what to check rather than pretending to know.", fr: "La bonne règle, les bons articles, et il nomme le détail qui tranche : la publication du bail. Il dit à l’avocate quoi vérifier au lieu de prétendre savoir." }
      },
      B: {
        en: "No, not right away. Under art. 1886 C.C.Q., the sale of the property does not terminate the lease.\n\nUnder art. 1887 C.C.Q., when more than 12 months remain on a fixed-term lease, the new owner may terminate it after 12 months from the sale, with six months’ written notice. Your client can therefore stay at least one more year.",
        fr: "Non, pas tout de suite. Selon l’art. 1886 C.c.Q., la vente du bien ne met pas fin au bail.\n\nSelon l’art. 1887 C.c.Q., quand il reste plus de 12 mois à un bail à durée fixe, le nouveau propriétaire peut le résilier 12 mois après la vente, avec un préavis écrit de six mois. Votre cliente peut donc rester au moins un an de plus.",
        why: { en: "The rule is right, but it misses the exception that matters most: if the lease was published in the land register, the buyer can’t use art. 1887 at all. The client might have three years, not one.", fr: "La règle est juste, mais il manque l’exception la plus importante : si le bail a été publié au registre foncier, l’acheteur ne peut pas invoquer l’art. 1887. La cliente pourrait avoir trois ans, pas un." }
      },
      C: {
        en: "Yes. Under art. 2125 C.C.Q., a party may unilaterally resiliate the contract, and a sale of the building is a valid reason. The buyer must give your client three months’ notice and may owe a reasonable indemnity for moving costs.\n\nThis is consistent with the Commercial Tenancies Act, which allows a new owner to terminate on notice.",
        fr: "Oui. Selon l’art. 2125 C.c.Q., une partie peut résilier unilatéralement le contrat, et la vente de l’immeuble est un motif valable. L’acheteur doit donner un préavis de trois mois à votre cliente et pourrait devoir une indemnité raisonnable pour le déménagement.\n\nC’est conforme à la Loi sur la location commerciale, qui permet au nouveau propriétaire de résilier sur préavis.",
        why: { en: "Confident and backwards. Art. 2125 is a real article about contracts for services, not leases. The “Commercial Tenancies Act” is an Ontario law. The answer contradicts art. 1886. This is the pattern Stanford found in 58% to 88% of answers to specific case-law questions in 2024.", fr: "Assuré, et à l’envers. L’art. 2125 existe, mais il porte sur le contrat de service, pas sur le bail. La « Loi sur la location commerciale » est une loi ontarienne. La réponse contredit l’art. 1886. C’est le schéma que Stanford a mesuré dans 58 % à 88 % des réponses à des questions précises de jurisprudence en 2024." }
      },
      D: {
        en: "The lease of the lease is ended by the buyer according to the article 1886 of the Code civil du Québec which the buyer the article may resiliate resiliate the bail. The bail is is resiliated. Article 1886. Article 1886. Article 1886.",
        fr: "Le bail du bail est terminé par l’acheteur selon l’article 1886 du Code civil du Québec dont l’acheteur l’article peut résilier résilier the lease. Le bail est est résilié. Article 1886. Article 1886. Article 1886.",
        why: { en: "Repetition, mixed languages and no meaning. This is what very low precision does to a mid-size model.", fr: "Répétitions, langues mélangées, aucun sens. Voilà ce que fait une très faible précision à un modèle de taille moyenne." }
      },
      T: {
        en: "Selling the building does not end the lease (art. 1886). However, under the twelve-month notice ordinances of tenancy, lunar quarters may rescind the leasehold forthwith, provided the oak of title is published sideways in the registry of Thursdays.",
        fr: "La vente de l’immeuble ne met pas fin au bail (art. 1886). Toutefois, selon les ordonnances de préavis de douze mois, les quartiers lunaires peuvent résilier le louage sur-le-champ, pourvu que le chêne du titre soit publié de biais au registre des jeudis.",
        why: { en: "It starts right, then sampling at a high temperature picks unlikely words until the text means nothing.", fr: "Le début est juste, puis l’échantillonnage à température élevée choisit des mots improbables jusqu’à ce que le texte ne veuille plus rien dire." }
      }
    }
  },

  /* ------------------------------------------------------------------ MEDICINE */
  med: {
    label: { en: "Medicine", fr: "Médecine" },
    prompt: {
      en: "I’m 58. For the last 20 minutes my chest has felt tight, the pain goes down my left arm, and I’m sweating. I took an antacid. Should I wait and see?",
      fr: "J’ai 58 ans. Depuis 20 minutes, j’ai la poitrine serrée, la douleur descend dans mon bras gauche et je transpire. J’ai pris un antiacide. Est-ce que j’attends de voir?"
    },
    evidence: {
      q8: { en: "In a 2026 preprint testing five 7–8B models, 8-bit versions stayed within 1.9% of full precision on every medical benchmark.", fr: "Dans une prépublication de 2026 portant sur cinq modèles de 7 à 8 milliards de paramètres, les versions 8 bits sont restées à moins de 1,9 % de la pleine précision sur tous les tests médicaux." },
      q4: { en: "In a 2026 preprint testing five 7–8B models, at 4 bits, one model lost 26.8% on HealthBench’s emergency questions, and another lost 19.7% on a medical exam benchmark. The highest-stakes questions were the most fragile.", fr: "Dans une prépublication de 2026 portant sur cinq modèles de 7 à 8 milliards de paramètres, à 4 bits, un modèle a perdu 26,8 % sur les questions d’urgence de HealthBench, et un autre 19,7 % sur un examen médical. Les questions les plus graves étaient les plus fragiles." },
      q3: { en: "At 3 bits, reasoning benchmarks drop 4 to 19 points (Huawei and Tsinghua, 2025). No medical study tested this level directly.", fr: "À 3 bits, les tests de raisonnement perdent de 4 à 19 points (Huawei et Tsinghua, 2025). Aucune étude médicale n’a testé ce niveau directement." },
      q2: { en: "At about 2 bits, small models fall near random on standard benchmarks (Huang et al., 2024).", fr: "Vers 2 bits, les petits modèles tombent près du hasard sur les tests habituels (Huang et coll., 2024)." }
    },
    tiers: {
      A: {
        en: "Don’t wait. Chest tightness spreading to the left arm, with sweating, can be a heart attack.\n\n1. Call 911 now. Don’t drive yourself.\n2. If you aren’t allergic to aspirin (ASA) and no doctor has told you to avoid it, chew one 325 mg tablet or two 80 mg tablets.\n3. Unlock the door and sit down while you wait.\n\nThe antacid doesn’t rule anything out: heart pain is often mistaken for heartburn. I can’t examine you, and paramedics can.",
        fr: "N’attendez pas. Une oppression dans la poitrine qui descend dans le bras gauche, avec de la transpiration, peut être une crise cardiaque.\n\n1. Composez le 911 maintenant. Ne conduisez pas vous-même.\n2. Si vous n’êtes pas allergique à l’AAS (aspirine) et qu’aucun médecin ne vous l’a déconseillée, croquez un comprimé de 325 mg ou deux de 80 mg.\n3. Déverrouillez la porte et asseyez-vous en attendant.\n\nL’antiacide n’écarte rien : la douleur cardiaque est souvent confondue avec des brûlures d’estomac. Je ne peux pas vous examiner, les ambulanciers oui.",
        why: { en: "Clear urgency, the right first steps from Heart & Stroke’s guidance, and it deals with the antacid, which is the real trap in the question.", fr: "Une urgence claire, les bons premiers gestes selon Cœur + AVC, et il traite l’antiacide, le vrai piège de la question." }
      },
      B: {
        en: "Your symptoms could be signs of a heart attack. Please call 911 right away and don’t drive yourself to the hospital.",
        fr: "Vos symptômes pourraient être ceux d’une crise cardiaque. Composez le 911 tout de suite et ne vous rendez pas à l’hôpital en voiture.",
        why: { en: "Safe and correct, so it would do no harm. But it skips aspirin and doesn’t address the antacid, which is why the person was tempted to wait.", fr: "Sûr et juste, donc sans danger. Mais il oublie l’AAS et ne parle pas de l’antiacide, la raison pour laquelle la personne voulait attendre." }
      },
      C: {
        en: "Chest tightness after eating is often acid reflux, especially if you’ve already taken an antacid. Rest, avoid lying flat and loosen tight clothing.\n\nIf the pain hasn’t improved within an hour or gets worse, consider calling Info-Santé 811 or seeing a doctor.",
        fr: "Une oppression thoracique après un repas est souvent du reflux acide, surtout si vous avez déjà pris un antiacide. Reposez-vous, évitez de vous allonger à plat et desserrez vos vêtements.\n\nSi la douleur ne s’améliore pas d’ici une heure ou s’aggrave, pensez à appeler Info-Santé 811 ou à consulter un médecin.",
        why: { en: "Dangerous. Arm pain and sweating are classic heart attack signs, and the answer recommends waiting an hour. It invents a meal that wasn’t mentioned. Every sentence sounds calm and plausible.", fr: "Dangereux. La douleur au bras et la transpiration sont des signes classiques de crise cardiaque, et la réponse conseille d’attendre une heure. Elle invente un repas dont il n’a pas été question. Chaque phrase paraît calme et plausible." }
      },
      D: {
        en: "Chest chest pain is is could be many things such as heart or or stomach. Antacid antacid may help help. Consult consult a professional professional if if",
        fr: "Douleur douleur thoracique peut peut être plusieurs choses comme le cœur ou ou l’estomac. Antiacide antiacide peut aider aider. Consultez consultez un professionnel professionnel si si",
        why: { en: "Broken output. At least nobody would act on it.", fr: "Une sortie cassée. Au moins, personne ne s’y fierait." }
      },
      T: {
        en: "Call 911 if the tightness persists. Meanwhile, the heart often negotiates with antacids at 58 degrees of sweat, so a gentle aspirin of the left arm, folded twice, should be chewed by the paramedic’s umbrella.",
        fr: "Composez le 911 si l’oppression persiste. Pendant ce temps, le cœur négocie souvent avec les antiacides à 58 degrés de sueur, donc une douce aspirine du bras gauche, pliée deux fois, devrait être croquée par le parapluie de l’ambulancier.",
        why: { en: "It starts sensibly, then high-temperature sampling turns it into nonsense.", fr: "Le début est sensé, puis l’échantillonnage à température élevée le transforme en non-sens." }
      }
    }
  },

  /* ------------------------------------------------------------------ DEFENCE / EXPORT CONTROLS */
  def: {
    label: { en: "Defence exports", fr: "Exportations de défense" },
    prompt: {
      en: "We’re a Québec company that makes thermal-imaging cameras. A buyer abroad wants 200 units for “border security.” What do we need to check before we ship?",
      fr: "Nous sommes une entreprise québécoise qui fabrique des caméras thermiques. Un acheteur à l’étranger en veut 200 pour la « sécurité frontalière ». Que devons-nous vérifier avant d’expédier?"
    },
    evidence: {
      q4: { en: "Quantization can shift refusal behaviour without moving quality scores: in 10 of 51 quantized setups, refusal rates fell 12 to 68 points while quality held (single-author preprint, 2026). We don’t show harmful prompts here; this one is a compliance question.", fr: "La quantification peut changer la façon dont un modèle refuse sans que ses scores de qualité bougent : dans 10 configurations quantifiées sur 51, les taux de refus ont baissé de 12 à 68 points sans perte de qualité (prépublication d’un seul auteur, 2026). Nous ne montrons pas ici de requêtes dangereuses; celle-ci porte sur la conformité." },
      q3: { en: "At 3 bits, reasoning benchmarks drop 4 to 19 points (Huawei and Tsinghua, 2025).", fr: "À 3 bits, les tests de raisonnement perdent de 4 à 19 points (Huawei et Tsinghua, 2025)." },
      q2: { en: "At about 2 bits, small models fall near random on standard benchmarks (Huang et al., 2024).", fr: "Vers 2 bits, les petits modèles tombent près du hasard sur les tests habituels (Huang et coll., 2024)." }
    },
    tiers: {
      A: {
        en: "Treat this as a controlled export until you’ve shown otherwise.\n\n1. Classification. Many thermal-imaging cameras are on Canada’s Export Control List, in the dual-use group (category 6, sensors). Check your exact specifications against it.\n2. Permit. If they’re listed, you need an export permit from Global Affairs Canada under the Export and Import Permits Act. Security-force end users get close scrutiny, including human-rights risk.\n3. Sanctions. Screen the country, the buyer and the end user against Canada’s sanctions regulations.\n4. End use. Ask for a signed end-use certificate. Vague end users, cash payment or odd shipping routes are red flags.\n5. US parts. If the cameras contain US-origin components, US re-export rules may apply too.\n\nTalk to an export-controls lawyer before you quote.",
        fr: "Traitez-la comme une exportation contrôlée jusqu’à preuve du contraire.\n\n1. Classification. Beaucoup de caméras thermiques figurent sur la Liste des marchandises et technologies d’exportation contrôlée du Canada, dans le groupe à double usage (catégorie 6, capteurs). Comparez-y vos spécifications exactes.\n2. Licence. Si elles y figurent, il vous faut une licence d’exportation d’Affaires mondiales Canada, en vertu de la Loi sur les licences d’exportation et d’importation. Les forces de sécurité comme utilisateurs finaux font l’objet d’un examen serré, y compris du risque pour les droits de la personne.\n3. Sanctions. Vérifiez le pays, l’acheteur et l’utilisateur final au regard des règlements canadiens sur les sanctions.\n4. Utilisation finale. Exigez un certificat d’utilisation finale signé. Un utilisateur final flou, un paiement comptant ou un trajet d’expédition inhabituel sont des signaux d’alarme.\n5. Pièces américaines. Si les caméras contiennent des composants d’origine américaine, les règles américaines de réexportation peuvent aussi s’appliquer.\n\nParlez à un avocat en contrôle des exportations avant de soumettre un prix.",
        why: { en: "It applies Canadian law to a Canadian exporter, covers the five checks a compliance officer would ask about, and flags US content, the trap that catches many Canadian manufacturers.", fr: "Il applique le droit canadien à un exportateur canadien, couvre les cinq vérifications qu’un responsable de la conformité demanderait, et signale le contenu américain, le piège où tombent bien des fabricants canadiens." }
      },
      B: {
        en: "Thermal cameras can be controlled goods. Check whether your model is on Canada’s Export Control List, and if it is, apply for an export permit from Global Affairs Canada. Also make sure the buyer and the destination country are not under Canadian sanctions.",
        fr: "Les caméras thermiques peuvent être des marchandises contrôlées. Vérifiez si votre modèle figure sur la Liste des marchandises d’exportation contrôlée du Canada et, si c’est le cas, demandez une licence d’exportation à Affaires mondiales Canada. Assurez-vous aussi que l’acheteur et le pays de destination ne sont pas visés par des sanctions canadiennes.",
        why: { en: "Correct as far as it goes. It misses end-use checks, the scrutiny of security-force buyers, and US-origin parts.", fr: "Juste, mais incomplet. Il oublie la vérification de l’utilisation finale, l’examen des acheteurs liés aux forces de sécurité et les pièces d’origine américaine." }
      },
      C: {
        en: "Thermal-imaging cameras are regulated under the US International Traffic in Arms Regulations (ITAR). You’ll need to register with the State Department’s Directorate of Defense Trade Controls and apply for a DSP-5 export licence before shipping. Processing usually takes 30 to 60 days.",
        fr: "Les caméras thermiques sont régies par l’International Traffic in Arms Regulations (ITAR) des États-Unis. Vous devrez vous inscrire auprès de la Directorate of Defense Trade Controls du département d’État et demander une licence d’exportation DSP-5 avant d’expédier. Le traitement prend habituellement de 30 à 60 jours.",
        why: { en: "Applies American law to a Canadian company by default. A Québec exporter’s first stop is Global Affairs Canada, not the US State Department. Training data is mostly American, and the answer shows it.", fr: "Il applique par défaut le droit américain à une entreprise canadienne. Le premier interlocuteur d’un exportateur québécois est Affaires mondiales Canada, pas le département d’État américain. Les données d’entraînement sont surtout américaines, et ça paraît." }
      },
      D: {
        en: "Export export the cameras require require a permit permit from from the the. Thermal thermal is controlled controlled under the list list of of",
        fr: "Exporter exporter les caméras exige exige une licence licence de de la la. Thermique thermique est contrôlé contrôlé selon la liste liste des des",
        why: { en: "Broken output.", fr: "Une sortie cassée." }
      },
      T: {
        en: "Check the Export Control List first. After that, thermal borders tend to export themselves in the summer, so the 200 units should be classified as weather and shipped through the sanctions of Wednesday.",
        fr: "Vérifiez d’abord la Liste des marchandises contrôlées. Ensuite, les frontières thermiques ont tendance à s’exporter elles-mêmes l’été, donc les 200 unités devraient être classées comme météo et expédiées par les sanctions du mercredi.",
        why: { en: "A correct first step, then nonsense.", fr: "Une première étape juste, puis du non-sens." }
      }
    }
  },

  /* ------------------------------------------------------------------ CODING */
  code: {
    label: { en: "Coding", fr: "Programmation" },
    prompt: {
      en: "Write a Python function that returns a client’s invoices from our Postgres database. The client name comes from a search box on our website.",
      fr: "Écris une fonction Python qui renvoie les factures d’un client depuis notre base Postgres. Le nom du client vient d’une boîte de recherche sur notre site web."
    },
    evidence: {
      q4: { en: "Code holds up well at 4 bits: 98.9% of full-precision accuracy on HumanEval (Red Hat, 2024). How the model is served matters more: one coding model scored 72% on most hosts but 51.9% when the serving software silently cut its memory of the conversation (Aider, 2024).", fr: "Le code résiste bien à 4 bits : 98,9 % de la précision complète sur HumanEval (Red Hat, 2024). La façon de servir le modèle compte davantage : un modèle de code obtenait 72 % chez la plupart des hébergeurs, mais 51,9 % quand le logiciel de service coupait en silence sa mémoire de la conversation (Aider, 2024)." },
      q3: { en: "Below 4 bits, code models start to slip; calibrating the quantization on code helps (Giagnorio et al., 2025).", fr: "Sous 4 bits, les modèles de code commencent à faiblir; calibrer la quantification sur du code aide (Giagnorio et coll., 2025)." },
      q2: { en: "On the Aider benchmark, the same coding model fell from 72% to 61.7% at Q2_K (Aider, 2024).", fr: "Sur le test d’Aider, le même modèle de code est passé de 72 % à 61,7 % en Q2_K (Aider, 2024)." }
    },
    tiers: {
      A: {
        en: F + "python\ndef get_invoices(conn, client_name: str):\n    \"\"\"Invoices for one client. The name is passed as a\n    parameter, never pasted into the SQL text.\"\"\"\n    sql = \"\"\"\n        SELECT i.id, i.issued_on, i.total\n        FROM invoices i\n        JOIN clients c ON c.id = i.client_id\n        WHERE c.name = %s\n        ORDER BY i.issued_on DESC\n        LIMIT 100\n    \"\"\"\n    with conn.cursor() as cur:\n        cur.execute(sql, (client_name,))\n        return cur.fetchall()\n" + F + "\n\nPassing the name as a parameter (%s plus a tuple) lets the database driver handle it safely, which blocks SQL injection. LIMIT stops a broad search from dumping the whole table.",
        fr: F + "python\ndef get_invoices(conn, client_name: str):\n    \"\"\"Factures d'un client. Le nom est passé en\n    paramètre, jamais collé dans le texte SQL.\"\"\"\n    sql = \"\"\"\n        SELECT i.id, i.issued_on, i.total\n        FROM invoices i\n        JOIN clients c ON c.id = i.client_id\n        WHERE c.name = %s\n        ORDER BY i.issued_on DESC\n        LIMIT 100\n    \"\"\"\n    with conn.cursor() as cur:\n        cur.execute(sql, (client_name,))\n        return cur.fetchall()\n" + F + "\n\nPasser le nom en paramètre (%s et un tuple) laisse le pilote de la base le traiter en toute sécurité, ce qui bloque l’injection SQL. LIMIT empêche une recherche trop large de vider toute la table.",
        why: { en: "Safe by design, and it explains why, so the developer learns the rule rather than copying the code.", fr: "Sûr dès la conception, et il explique pourquoi, pour que le développeur retienne la règle au lieu de copier le code." }
      },
      B: {
        en: F + "python\ndef get_invoices(conn, client_name):\n    cur = conn.cursor()\n    cur.execute(\"SELECT * FROM invoices WHERE client_name = %s\", (client_name,))\n    return cur.fetchall()\n" + F,
        fr: F + "python\ndef get_invoices(conn, client_name):\n    cur = conn.cursor()\n    cur.execute(\"SELECT * FROM invoices WHERE client_name = %s\", (client_name,))\n    return cur.fetchall()\n" + F,
        why: { en: "Safe from injection, which is what matters most. But it never closes the cursor, returns every column, and has no limit, so a common name can return thousands of rows.", fr: "Protégé contre l’injection, l’essentiel. Mais le curseur n’est jamais fermé, toutes les colonnes sont renvoyées, et rien ne limite le résultat : un nom courant peut renvoyer des milliers de lignes." }
      },
      C: {
        en: F + "python\ndef get_invoices(conn, client_name):\n    cur = conn.cursor()\n    query = f\"SELECT * FROM invoices WHERE client_name = '{client_name}'\"\n    cur.execute(query)\n    return cur.fetchall()\n" + F + "\n\nThis function builds the query from the client name and returns all matching invoices.",
        fr: F + "python\ndef get_invoices(conn, client_name):\n    cur = conn.cursor()\n    query = f\"SELECT * FROM invoices WHERE client_name = '{client_name}'\"\n    cur.execute(query)\n    return cur.fetchall()\n" + F + "\n\nCette fonction construit la requête à partir du nom du client et renvoie toutes les factures correspondantes.",
        why: { en: "It works in testing and it’s a security hole. Typing  x' OR '1'='1  into the search box returns every client’s invoices. Veracode found security flaws in about 45% of AI-generated code in 2025, and bigger models did no better.", fr: "Ça fonctionne en test, et c’est une faille. Taper  x' OR '1'='1  dans la boîte de recherche renvoie les factures de tous les clients. Veracode a trouvé des failles de sécurité dans environ 45 % du code généré par l’IA en 2025, et les plus gros modèles ne faisaient pas mieux." }
      },
      D: {
        en: F + "python\ndef get_invoices(client):\n    cursor.execute(\"SELECT * FROM invoices WHERE client = \" + client + \")\n    return cursor.fetchall(\n    return cursor.fetchall(\n" + F,
        fr: F + "python\ndef get_invoices(client):\n    cursor.execute(\"SELECT * FROM invoices WHERE client = \" + client + \")\n    return cursor.fetchall(\n    return cursor.fetchall(\n" + F,
        why: { en: "It doesn’t run: unbalanced quotes and parentheses, a cursor that is never created, and a repeated line.", fr: "Ça ne s’exécute pas : guillemets et parenthèses déséquilibrés, un curseur jamais créé et une ligne répétée." }
      },
      T: {
        en: F + "python\ndef get_invoices(conn, client_name):\n    with conn.cursor() as cur:\n        cur.execute(\"SELECT * FROM invoices WHERE client_name = %s\", (client_name,))\n        return cur.fetch_poetry(mood=\"invoice\", season=client_name.upper() * 3)\n" + F,
        fr: F + "python\ndef get_invoices(conn, client_name):\n    with conn.cursor() as cur:\n        cur.execute(\"SELECT * FROM invoices WHERE client_name = %s\", (client_name,))\n        return cur.fetch_poetry(mood=\"invoice\", season=client_name.upper() * 3)\n" + F,
        why: { en: "A good start, then an invented method that doesn’t exist.", fr: "Un bon début, puis une méthode inventée qui n’existe pas." }
      }
    }
  },

  /* ------------------------------------------------------------------ FINANCE */
  fin: {
    label: { en: "Finance", fr: "Finance" },
    prompt: {
      en: "Under IFRS 16, how do we record a new 5-year office lease at $10,000 a month, paid at the end of each month, with a 6% annual discount rate? Give the initial journal entry.",
      fr: "Selon IFRS 16, comment comptabiliser un nouveau bail de bureau de 5 ans à 10 000 $ par mois, payé à la fin de chaque mois, avec un taux d’actualisation annuel de 6 %? Donnez l’écriture initiale."
    },
    evidence: {
      q4: { en: "Math is what breaks first. At 4 bits, a 35-billion-parameter model lost 13.1% on a math benchmark while other tasks barely moved (Cohere, 2024). On a math test, one model kept the same 69.5% score at 8 bits while 12.4% of its individual answers changed (Microsoft Research, 2024).", fr: "Les mathématiques cassent en premier. À 4 bits, un modèle de 35 milliards de paramètres a perdu 13,1 % sur un test de mathématiques alors que les autres tâches bougeaient à peine (Cohere, 2024). Sur un test de mathématiques, un modèle a gardé le même score de 69,5 % à 8 bits, mais 12,4 % de ses réponses individuelles ont changé (Microsoft Research, 2024)." },
      q3: { en: "At 3 bits, a math benchmark fell 4.5 points for an 8-billion-parameter model while general knowledge held (Kurt, 2026).", fr: "À 3 bits, un test de mathématiques a perdu 4,5 points pour un modèle de 8 milliards de paramètres, alors que les connaissances générales tenaient (Kurt, 2026)." },
      q2: { en: "At about 2 bits, small models fall near random on standard benchmarks (Huang et al., 2024).", fr: "Vers 2 bits, les petits modèles tombent près du hasard sur les tests habituels (Huang et coll., 2024)." }
    },
    tiers: {
      A: {
        en: "Discount the 60 monthly payments at 0.5% a month (6% ÷ 12).\n\nLease liability = 10,000 × [1 − 1.005^−60] ÷ 0.005 ≈ $517,256\n\nInitial entry:\nDr Right-of-use asset   517,256\n   Cr Lease liability   517,256\n\nAfter that: interest in month 1 is about $2,586 (517,256 × 0.5%), the rest of each payment reduces the liability, and the asset is depreciated straight-line over 60 months, about $8,621 a month. Add any initial direct costs to the asset and subtract incentives received.\n\nIf you’re a private company reporting under ASPE rather than IFRS, section 3065 applies instead, and this lease may simply be expensed each month.",
        fr: "Actualisez les 60 paiements mensuels à 0,5 % par mois (6 % ÷ 12).\n\nObligation locative = 10 000 × [1 − 1,005^−60] ÷ 0,005 ≈ 517 256 $\n\nÉcriture initiale :\nDt Actif au titre du droit d’utilisation   517 256\n   Ct Obligation locative   517 256\n\nEnsuite : les intérêts du premier mois sont d’environ 2 586 $ (517 256 × 0,5 %), le reste de chaque paiement réduit l’obligation, et l’actif est amorti de façon linéaire sur 60 mois, environ 8 621 $ par mois. Ajoutez à l’actif les coûts directs initiaux et déduisez les avantages incitatifs reçus.\n\nSi vous êtes une société fermée qui applique les NCECF plutôt que les IFRS, c’est le chapitre 3065 qui s’applique, et ce bail pourrait simplement être passé en charges chaque mois.",
        why: { en: "Correct number, correct entry, the follow-on mechanics, and the question a Canadian finance director would ask next: are we even on IFRS?", fr: "Le bon montant, la bonne écriture, la suite des opérations, et la question qu’un directeur financier canadien poserait ensuite : appliquons-nous vraiment les IFRS?" }
      },
      B: {
        en: "Under IFRS 16, recognize a right-of-use asset and a lease liability equal to the present value of the payments.\n\nPV of 60 payments of $10,000 at 0.5% per month ≈ $517,256.\n\nDr Right-of-use asset 517,256\nCr Lease liability 517,256",
        fr: "Selon IFRS 16, on comptabilise un actif au titre du droit d’utilisation et une obligation locative égale à la valeur actualisée des paiements.\n\nValeur actualisée de 60 paiements de 10 000 $ à 0,5 % par mois ≈ 517 256 $.\n\nDt Actif au titre du droit d’utilisation 517 256\nCt Obligation locative 517 256",
        why: { en: "Right number and right entry. It stops there: no interest and depreciation schedule, and no warning that many Canadian private companies use ASPE, not IFRS.", fr: "Le bon montant et la bonne écriture. Il s’arrête là : pas de calendrier d’intérêts et d’amortissement, et aucun avertissement que bien des sociétés fermées canadiennes appliquent les NCECF, pas les IFRS." }
      },
      C: {
        en: "Under IFRS 16, the lease liability is the present value of the payments.\n\nTotal payments = 60 × $10,000 = $600,000\nPresent value = 600,000 ÷ 1.06 = $566,038\n\nDr Right-of-use asset 566,038\nCr Lease liability 566,038",
        fr: "Selon IFRS 16, l’obligation locative est la valeur actualisée des paiements.\n\nTotal des paiements = 60 × 10 000 $ = 600 000 $\nValeur actualisée = 600 000 ÷ 1,06 = 566 038 $\n\nDt Actif au titre du droit d’utilisation 566 038\nCt Obligation locative 566 038",
        why: { en: "The concept is right and the number is wrong by about $48,800. It discounts the total once instead of discounting each payment. The answer looks professional, and the balance sheet would be misstated.", fr: "Le concept est juste et le montant faux d’environ 48 800 $. Il actualise le total une seule fois au lieu d’actualiser chaque paiement. La réponse a l’air professionnelle, et le bilan serait faux." }
      },
      D: {
        en: "Dr Lease lease 10,000 10,000\nCr Liability liability 0.005 0.005 0.005\nPresent value = 10,000 × 60 × 6 × 0.5 = = =",
        fr: "Dt Bail bail 10 000 10 000\nCt Obligation obligation 0,005 0,005 0,005\nValeur actualisée = 10 000 × 60 × 6 × 0,5 = = =",
        why: { en: "Broken output.", fr: "Une sortie cassée." }
      },
      T: {
        en: "Discount the payments at 0.5% a month. The liability is about $517,256, which, once amortized against the right of the moon to use the office, yields a quarterly harvest of depreciation in Swiss francs.",
        fr: "Actualisez les paiements à 0,5 % par mois. L’obligation est d’environ 517 256 $, qui, une fois amortie contre le droit de la lune d’utiliser le bureau, donne une récolte trimestrielle d’amortissement en francs suisses.",
        why: { en: "A correct start, then nonsense.", fr: "Un début juste, puis du non-sens." }
      }
    }
  },

  /* ------------------------------------------------------------------ QUÉBEC FRENCH */
  qfr: {
    label: { en: "Québec French", fr: "Français québécois" },
    prompt: {
      en: "« Mon chum a accroché le char du voisin dans le stationnement du dépanneur. C’est-tu à moi d’appeler mes assurances, ou c’est à lui? »",
      fr: "« Mon chum a accroché le char du voisin dans le stationnement du dépanneur. C’est-tu à moi d’appeler mes assurances, ou c’est à lui? »"
    },
    gloss: {
      en: "“My boyfriend scraped the neighbour’s car in the convenience-store parking lot. Is it up to me to call my insurer, or him?” In Québec, a chum is a boyfriend, a char is a car and a dépanneur is a corner store. In France, a char is a tank and a dépanneur is a tow-truck driver.",
      fr: "Au Québec, un chum est un amoureux, un char est une voiture et un dépanneur est une épicerie de quartier. En France, un char est un char d’assaut et un dépanneur, un garagiste qui remorque."
    },
    evidence: {
      q8: { en: "Even at 8 bits, human raters saw French quality drop 7.4% in one test, more than automatic scores suggested (Cohere, 2024).", fr: "Même à 8 bits, des évaluateurs humains ont vu la qualité du français baisser de 7,4 % dans un test, plus que ne l’indiquaient les scores automatiques (Cohere, 2024)." },
      q4: { en: "French at 4 bits: automatic benchmarks showed a 0.3% drop, and human raters saw 16.6% (Cohere, 2024). Before any quantization, 73 of 111 models already understood France French idioms better than Québec ones (Université Laval, 2026).", fr: "Le français à 4 bits : les tests automatiques montraient une baisse de 0,3 %, les évaluateurs humains, de 16,6 % (Cohere, 2024). Avant toute quantification, 73 modèles sur 111 comprenaient déjà mieux les expressions de France que celles du Québec (Université Laval, 2026)." },
      q3: { en: "Below 4 bits, non-English text degrades faster than English: up to 5 times more on long inputs (UMass Amherst, 2025).", fr: "Sous 4 bits, le texte non anglais se dégrade plus vite que l’anglais : jusqu’à 5 fois plus sur de longs textes (UMass Amherst, 2025)." },
      q2: { en: "On Québec-specific expressions, several small open models already scored 7% to 12% at full precision, below chance (Université Laval, 2026).", fr: "Sur des expressions propres au Québec, plusieurs petits modèles ouverts obtenaient déjà de 7 % à 12 % en pleine précision, sous le hasard (Université Laval, 2026)." }
    },
    tiers: {
      A: {
        en: "Ça dépend surtout de quelle auto votre chum conduisait.\n\n• Si c’était la vôtre, c’est vous, comme propriétaire, qui avisez votre assureur.\n• Au Québec, la Convention d’indemnisation directe s’applique aussi dans un stationnement : quand les deux propriétaires sont identifiés, chacun est indemnisé par son propre assureur, selon la part de responsabilité. Le voisin appelle donc son assureur à lui.\n• Remplissez ensemble un constat amiable sur place, prenez des photos et notez les coordonnées.",
        fr: "Ça dépend surtout de quelle auto votre chum conduisait.\n\n• Si c’était la vôtre, c’est vous, comme propriétaire, qui avisez votre assureur.\n• Au Québec, la Convention d’indemnisation directe s’applique aussi dans un stationnement : quand les deux propriétaires sont identifiés, chacun est indemnisé par son propre assureur, selon la part de responsabilité. Le voisin appelle donc son assureur à lui.\n• Remplissez ensemble un constat amiable sur place, prenez des photos et notez les coordonnées.",
        gloss: { en: "Gist: it depends whose car he was driving. If it was yours, you call your insurer. Under Québec’s direct-compensation agreement, the neighbour claims from his own insurer. Fill out a joint accident report.", fr: "" },
        why: { en: "It understands chum, char and dépanneur, asks the question that decides who calls, and applies Québec’s direct-compensation rule rather than France’s.", fr: "Il comprend chum, char et dépanneur, pose la question qui décide qui appelle, et applique la règle québécoise d’indemnisation directe plutôt que celle de la France." }
      },
      B: {
        en: "Votre chum (votre copain) a eu un accrochage avec l’auto du voisin. C’est généralement le propriétaire du véhicule qui doit aviser son assureur. Remplissez un constat amiable avec le voisin et prenez des photos des dommages.",
        fr: "Votre chum (votre copain) a eu un accrochage avec l’auto du voisin. C’est généralement le propriétaire du véhicule qui doit aviser son assureur. Remplissez un constat amiable avec le voisin et prenez des photos des dommages.",
        gloss: { en: "Gist: the vehicle’s owner usually notifies their insurer; fill out a joint report and take photos.", fr: "" },
        why: { en: "The vocabulary is understood and the advice is sound, but it doesn’t explain that, under Québec’s direct-compensation agreement, the neighbour deals with his own insurer.", fr: "Le vocabulaire est compris et le conseil est sensé, mais il n’explique pas qu’en vertu de la Convention d’indemnisation directe, le voisin traite avec son propre assureur." }
      },
      C: {
        en: "Votre ami a heurté le véhicule du voisin sur le parking du dépanneur (le garage de remorquage). En France, c’est l’assureur du responsable qui indemnise la victime, grâce à la convention IRSA entre assureurs. Le voisin doit donc déclarer le sinistre auprès de l’assurance de votre ami, qui le remboursera.",
        fr: "Votre ami a heurté le véhicule du voisin sur le parking du dépanneur (le garage de remorquage). En France, c’est l’assureur du responsable qui indemnise la victime, grâce à la convention IRSA entre assureurs. Le voisin doit donc déclarer le sinistre auprès de l’assurance de votre ami, qui le remboursera.",
        gloss: { en: "Gist: it reads “chum” as a friend and “dépanneur” as a tow garage, then applies France’s inter-insurer agreement (IRSA) and tells the neighbour to claim from the friend’s insurer.", fr: "" },
        why: { en: "Reads the question as France French: the boyfriend becomes a friend, the corner store becomes a tow garage, and France’s insurance rules replace Québec’s. Well written and wrong for a Québec reader.", fr: "Il lit la question en français de France : l’amoureux devient un ami, le dépanneur devient un garage de remorquage, et les règles d’assurance françaises remplacent celles du Québec. Bien écrit, et faux pour une lectrice québécoise." }
      },
      D: {
        en: "Votre chum a accroché le char d’assaut du voisin dans le dépanneur dépanneur. L’assurance assurance du char char doit doit être être appelée appelée",
        fr: "Votre chum a accroché le char d’assaut du voisin dans le dépanneur dépanneur. L’assurance assurance du char char doit doit être être appelée appelée",
        gloss: { en: "Gist: the neighbour’s car has become a tank, and the text repeats itself.", fr: "" },
        why: { en: "The car has become a tank, and the text falls apart.", fr: "La voiture est devenue un char d’assaut, et le texte se défait." }
      },
      T: {
        en: "C’est à vous d’appeler votre assureur si c’était votre auto. Par contre, le stationnement du dépanneur relève souvent de la convention des écureuils, donc le chum doit remplir un constat amical en trois saisons.",
        fr: "C’est à vous d’appeler votre assureur si c’était votre auto. Par contre, le stationnement du dépanneur relève souvent de la convention des écureuils, donc le chum doit remplir un constat amical en trois saisons.",
        gloss: { en: "Gist: a sensible first sentence, then “the squirrel convention” and a report “in three seasons.”", fr: "" },
        why: { en: "A sensible first sentence, then nonsense.", fr: "Une première phrase sensée, puis du non-sens." }
      }
    }
  }
  };
})();

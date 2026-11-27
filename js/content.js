export const COURSE = {
  title: 'MaisonLingo',
  units: [
    {
      id: 'u1',
      title: 'Para empezar',
      subtitle: 'Las palabras que abren puertas',
      icon: '🌱',
      lessons: [
        {
          id: 'u1-l1',
          title: 'Saludos',
          subtitle: 'Bonjour, salut, ça va ?',
          icon: '👋',
          exercises: [
            {
              id: 'u1-l1-e1',
              type: 'choice',
              prompt: '¿Cómo se dice "Hola / buen día" en francés?',
              options: ['Bonjour', 'Merci', 'Au revoir', "S'il vous plaît"],
              answer: 0,
              hint: 'Se usa de día, como nuestro "buen día".',
              explanation: 'Bonjour es el saludo estándar. Entre amigos, en lugar de bonjour se dice "Salut".'
            },
            {
              id: 'u1-l1-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Buen día"',
              answer: 'Bonjour',
              alternatives: ['Bonjour !'],
              hint: 'Empieza con B y suena como "bonyúr".',
              explanation: 'Bonjour se usa hasta el mediodía. Después pasa a "Bonsoir".'
            },
            {
              id: 'u1-l1-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Bonsoir',
              options: ['Bonsoir', 'Bonjour', 'Au revoir', 'Salut'],
              answer: 0,
              hint: 'Es el saludo de la tarde y la noche.',
              explanation: 'Bonsoir = buenas tardes / buenas noches. Si llegás a una cena, esta es la palabra.'
            },
            {
              id: 'u1-l1-e4',
              type: 'bank',
              prompt: 'Armá el saludo: "Buen día, señor"',
              tokens: ['Bonjour', 'monsieur', 'merci', 'salut'],
              answer: 'Bonjour, monsieur',
              hint: 'Primero el saludo, después el tratamiento.',
              explanation: 'Monsieur es "señor"; madame, "señora". En Francia se saluda al entrar a cualquier comercio.'
            },
            {
              id: 'u1-l1-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['Bonjour', 'Hola / buen día'],
                ['Salut', 'Hola / chau (confianzudo)'],
                ['Bonsoir', 'Buenas tardes o noches'],
                ['Au revoir', 'Hasta luego']
              ],
              hint: 'Salut sirve para entrar y para salir, como nuestro "chau".'
            },
            {
              id: 'u1-l1-e6',
              type: 'choice',
              prompt: '¿Qué significa "À bientôt"?',
              options: ['Hasta pronto', 'Mucho gusto', 'Por favor', 'Gracias'],
              answer: 0,
              hint: 'Se dice cuando te vas a ver pronto.',
              explanation: 'À bientôt = hasta pronto. Es más cálido que un "au revoir" formal.'
            }
          ]
        },
        {
          id: 'u1-l2',
          title: 'Presentarse',
          subtitle: '¿Quién sos?',
          icon: '🪪',
          exercises: [
            {
              id: 'u1-l2-e1',
              type: 'choice',
              prompt: '¿Cómo se dice "Me llamo" en francés?',
              options: ["Je m'appelle", 'Je dis', 'Je suis nommé', 'Moi je nomme'],
              answer: 0,
              hint: 'Es el verbo "s\'appeler" (llamarse).',
              explanation: "Je m'appelle + nombre: \"Je m'appelle Lucía\". Si preguntás: \"Comment tu t'appelles ?\""
            },
            {
              id: 'u1-l2-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Soy argentino"',
              answer: 'Je suis argentien',
              alternatives: ['Je suis argentienne', 'Je suis Argentin'],
              hint: 'El verbo être en primera persona es suis.',
              explanation: 'Si habla una mujer: "Je suis argentienne". El gentilicio concuerda, como en español.'
            },
            {
              id: 'u1-l2-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Yo soy Mariana"',
              tokens: ['Je', 'suis', 'Mariana', 'merci', 'avec'],
              answer: 'Je suis Mariana',
              hint: 'Yo + soy + nombre.',
              explanation: 'En francés el "je" casi nunca se omite, a diferencia del "yo" nuestro.'
            },
            {
              id: 'u1-l2-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: "Je m'appelle Camille",
              options: ["Je m'appelle Camille", "Je m'appelle Charles", 'Je suis Camille', 'Bonjour Camille'],
              answer: 0,
              hint: 'Escuchá bien "je ma-PEL".',
              explanation: "S'appeler = llamarse. Camille puede ser masculino o femenino; Charles, masculino."
            },
            {
              id: 'u1-l2-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['Je', 'Yo'],
                ['Tu', 'Vos'],
                ['Vous', 'Usted / ustedes'],
                ['Il', 'Él'],
                ['Elle', 'Ella']
              ],
              hint: 'Vous es el trato respetuoso, como nuestro "usted".'
            },
            {
              id: 'u1-l2-e6',
              type: 'choice',
              prompt: '¿Qué significa "Enchanté"?',
              options: ['Mucho gusto', 'Hasta luego', 'Gracias', 'Perdón'],
              answer: 0,
              hint: 'Se dice cuando te presentan a alguien.',
              explanation: '"Enchanté, Lucía" es nuestro "mucho gusto, Lucía". Si lo dice una mujer: "Enchantée".'
            }
          ]
        },
        {
          id: 'u1-l3',
          title: '¿Cómo estás?',
          subtitle: 'Para sentirte bien',
          icon: '😊',
          exercises: [
            {
              id: 'u1-l3-e1',
              type: 'choice',
              prompt: '¿Qué significa "Comment ça va ?"',
              options: ['¿Cómo estás?', '¿Cómo te llamás?', '¿De dónde sos?', '¿Cuánto cuesta?'],
              answer: 0,
              hint: 'Es la forma cotidiana de preguntar.',
              explanation: '"Comment ça va ?" es el "¿todo bien?" de todos los días. Más formal: "Comment allez-vous ?"'
            },
            {
              id: 'u1-l3-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Bien, gracias"',
              answer: 'Bien, merci',
              alternatives: ['Bien merci', 'Très bien, merci'],
              hint: 'La palabra para "gracias" empieza con M.',
              explanation: 'También podés decir "Ça va, merci". Agregar "très" es como decir "muy bien".'
            },
            {
              id: 'u1-l3-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Ça va bien, merci',
              options: ['Ça va bien, merci', 'Je vais mal, merci', 'Bonsoir, monsieur', "Je m'appelle Léa"],
              answer: 0,
              hint: 'Escuchá "sa va BYEN".',
              explanation: 'Esta respuesta es como decir "estoy bien, gracias". "Mal" sería lo contrario.'
            },
            {
              id: 'u1-l3-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Estoy bien, gracias"',
              tokens: ['Je', 'vais', 'bien', 'merci', 'mal'],
              answer: 'Je vais bien, merci',
              hint: 'En francés se dice "yo voy bien".',
              explanation: '"Je vais bien" es la forma natural de decir "estoy bien". El verbo aller (ir) se usa para el estado.'
            },
            {
              id: 'u1-l3-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['Oui', 'Sí'],
                ['Non', 'No'],
                ['Peut-être', 'Quizá'],
                ['Bien', 'Bien'],
                ['Mal', 'Mal']
              ],
              hint: 'Con "oui", "non" y "peut-être" ya podés responder casi cualquier cosa.'
            },
            {
              id: 'u1-l3-e6',
              type: 'choice',
              prompt: '¿Cuál es una respuesta natural a "Comment ça va ?"',
              options: ['Ça va, merci', "Je m'appelle Léa", 'Au revoir', 'Il est midi'],
              answer: 0,
              hint: 'Algo corto y con gracias.',
              explanation: '"Ça va, merci" y listo. Pasar de largo sin saludar en Francia sí se nota.'
            }
          ]
        },
        {
          id: 'u1-l4',
          title: 'Números y días',
          subtitle: 'Un, deux, trois...',
          icon: '🔢',
          exercises: [
            {
              id: 'u1-l4-e1',
              type: 'choice',
              prompt: '¿Cómo se dice "uno" en francés?',
              options: ['un', 'deux', 'trois', 'quatre'],
              answer: 0,
              hint: 'Es bien cortito.',
              explanation: 'Un (masculino) / une (femenino): "un café", "une pomme".'
            },
            {
              id: 'u1-l4-e2',
              type: 'write',
              prompt: 'Escribí en francés: "dos"',
              answer: 'deux',
              hint: 'Suena como "dö".',
              explanation: 'Deux se pronuncia sin la x final. Igual que en español, muchos números se escriben distinto de como suenan.'
            },
            {
              id: 'u1-l4-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'trois',
              options: ['deux', 'trois', 'quatre', 'cinq'],
              answer: 1,
              hint: 'Es el número después del dos.',
              explanation: 'Trois = tres. Cinq = cinco, y se pronuncia sin la q ni la e final.'
            },
            {
              id: 'u1-l4-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Tengo tres años"',
              tokens: ["J'ai", 'trois', 'ans', 'merci', 'et'],
              answer: "J'ai trois ans",
              hint: 'En francés se dice "tengo tres años", igual que acá.',
              explanation: "J'ai trois ans es literalmente 'tengo tres años'. Ojo: en francés se dice avoir (tener) años, no être."
            },
            {
              id: 'u1-l4-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['lundi', 'lunes'],
                ['mardi', 'martes'],
                ['mercredi', 'miércoles'],
                ['jeudi', 'jueves'],
                ['vendredi', 'viernes']
              ],
              hint: 'Los días empiezan con lundi, como en "luna".'
            },
            {
              id: 'u1-l4-e6',
              type: 'choice',
              prompt: '¿Qué significa "Quel jour est-ce aujourd\'hui ?"',
              options: ['¿Qué día es hoy?', '¿Qué hora es?', '¿Cuánto cuesta?', '¿Cómo te llamás?'],
              answer: 0,
              hint: "Aujourd'hui aparece en la pregunta.",
              explanation: "Aujourd'hui = hoy. Si querés decir 'hoy es lunes': \"Aujourd'hui, c'est lundi\"."
            }
          ]
        }
      ]
    },
    {
      id: 'u2',
      title: 'Comer y beber',
      subtitle: 'La mesa es la mejor aula',
      icon: '☕',
      lessons: [
        {
          id: 'u2-l1',
          title: 'Ser y tener',
          subtitle: 'être y avoir',
          icon: '🧩',
          exercises: [
            {
              id: 'u2-l1-e1',
              type: 'choice',
              prompt: '¿Qué significa "Je suis"?',
              options: ['Yo soy / estoy', 'Yo tengo', 'Yo quiero', 'Yo voy'],
              answer: 0,
              hint: 'Viene del verbo être.',
              explanation: 'En francés un solo verbo, être, cubre "ser" y "estar": "Je suis content" = estoy contento.'
            },
            {
              id: 'u2-l1-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Yo tengo un libro"',
              answer: "J'ai un livre",
              alternatives: ['J’ai un livre'],
              hint: 'El verbo avoir se conjuga "j\'ai".',
              explanation: "J'ai = yo tengo. Se escribe con apóstrofo porque la e de 'je' se elide delante de una vocal."
            },
            {
              id: 'u2-l1-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Nous sommes français',
              options: ['Nous sommes français', 'Je suis français', 'Vous êtes français', 'Ils sont français'],
              answer: 0,
              hint: 'El sujeto es "nosotros".',
              explanation: 'Nous sommes = nosotros somos. La terminación -ons es la marca de "nous" en casi todos los verbos.'
            },
            {
              id: 'u2-l1-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Ella es mi amiga"',
              tokens: ['Elle', 'est', 'mon', 'amie', 'ai', 'un'],
              answer: 'Elle est mon amie',
              hint: 'Ella + es + mi amiga.',
              explanation: 'Aunque "amie" es femenino, el posesivo es "mon" porque empieza con vocal: "mon amie".'
            },
            {
              id: 'u2-l1-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['je suis', 'yo soy / estoy'],
                ['tu es', 'vos sos / estás'],
                ['il est', 'él es / está'],
                ['nous sommes', 'nosotros somos'],
                ['ils sont', 'ellos son']
              ],
              hint: 'Aprendé être en orden y se te hace mucho más fácil.'
            },
            {
              id: 'u2-l1-e6',
              type: 'choice',
              prompt: '¿Cómo se dice "nosotros tenemos"?',
              options: ['Nous avons', 'Nous sommes', 'Ils ont', "J'ai"],
              answer: 0,
              hint: 'Es el verbo avoir en primera persona del plural.',
              explanation: 'Nous avons = tenemos. "J\'ai" = tengo; "ils ont" = ellos tienen.'
            }
          ]
        },
        {
          id: 'u2-l2',
          title: 'El, la, los, las',
          subtitle: 'Los artículos',
          icon: '🎨',
          exercises: [
            {
              id: 'u2-l2-e1',
              type: 'choice',
              prompt: '¿Qué artículo usás para decir "la casa"?',
              options: ['le', 'la', 'les', 'un'],
              answer: 1,
              hint: '"Maison" es femenino.',
              explanation: 'La maison = la casa. Los artículos concuerdan en género y número, como en español.'
            },
            {
              id: 'u2-l2-e2',
              type: 'write',
              prompt: 'Escribí en francés: "El pan"',
              answer: 'Le pain',
              hint: 'Pain es masculino.',
              explanation: 'Le pain, la baguette, les croissants: el artículo cambia con el sustantivo.'
            },
            {
              id: 'u2-l2-e3',
              type: 'bank',
              prompt: 'Armá la frase: "La casa es pequeña"',
              tokens: ['La', 'maison', 'est', 'petite', 'pain'],
              answer: 'La maison est petite',
              hint: 'La + casa + es + pequeña.',
              explanation: 'Petite es femenino; para masculino sería "petit".'
            },
            {
              id: 'u2-l2-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Le café est bon',
              options: ['Le café est bon', 'La café est bonne', 'Le pain est bon', 'Le café est mauvais'],
              answer: 0,
              hint: 'Escuchá "bon", no "mauvais".',
              explanation: 'Café es masculino: "Le café est bon". "Mauvais" sería malo.'
            },
            {
              id: 'u2-l2-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['le livre', 'el libro'],
                ['la maison', 'la casa'],
                ['les amis', 'los amigos'],
                ['une pomme', 'una manzana']
              ],
              hint: 'Les es el plural, tanto para masculino como para femenino.'
            },
            {
              id: 'u2-l2-e6',
              type: 'choice',
              prompt: '¿Qué significan "les" y "un / une"?',
              options: ['Los / las y un / una', 'Solo "los" y "una"', 'Este y ese', 'Nada y mucho'],
              answer: 0,
              hint: 'Uno es definido y el otro es indefinido.',
              explanation: '"Les livres" = los libros; "un livre" = un libro. Igual que acá, pero con más vocales.'
            }
          ]
        },
        {
          id: 'u2-l3',
          title: 'Comida y café',
          subtitle: 'Un café, s\'il vous plaît',
          icon: '🥐',
          exercises: [
            {
              id: 'u2-l3-e1',
              type: 'choice',
              prompt: '¿Qué significa "Je voudrais un café"?',
              options: ['Quisiera un café', 'Tengo un café', 'Compré un café', 'No quiero café'],
              answer: 0,
              hint: 'Es la forma amable de pedir.',
              explanation: 'Je voudrais es el condicional de vouloir (querer): "quisiera". En un bar francés, va de maravilla.'
            },
            {
              id: 'u2-l3-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Un café, por favor"',
              answer: "Un café, s'il vous plaît",
              alternatives: ['Un café, sil vous plait', 'Un café, s’il vous plaît'],
              hint: 'La frase clave de la cortesía.',
              explanation: "S'il vous plaît = por favor. Con amigos: \"s'il te plaît\"."
            },
            {
              id: 'u2-l3-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Je voudrais un croissant',
              options: ['Je voudrais un croissant', 'Je voudrais un café', 'J’ai un croissant', 'Le croissant est bon'],
              answer: 0,
              hint: 'Escuchá "kresán".',
              explanation: 'Croissant es masculine en francés: "un croissant". Sí, como el de la esquina.'
            },
            {
              id: 'u2-l3-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Quiero un café con leche"',
              tokens: ['Je', 'veux', 'un', 'café', 'au', 'lait', 'merci'],
              answer: 'Je veux un café au lait',
              hint: 'Quiero + un café + con leche.',
              explanation: '"Café au lait" es café con leche. Si lo pedís por la mañana, nadie te mira raro.'
            },
            {
              id: 'u2-l3-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['le pain', 'el pan'],
                ['le café', 'el café'],
                ['la pomme', 'la manzana'],
                ['le fromage', 'el queso'],
                ["l'eau", 'el agua']
              ],
              hint: 'Ojo: "l\'eau" es femenino aunque en español "el agua" se use con el.'
            },
            {
              id: 'u2-l3-e6',
              type: 'choice',
              prompt: '¿Qué significa "à emporter"?',
              options: ['Para llevar', 'Para comer acá', 'Muy caro', 'Sin azúcar'],
              answer: 0,
              hint: 'Lo vas a ver en las cafeterías.',
              explanation: '"À emporter" es para llevar; "sur place" es para consumir en el local.'
            }
          ]
        },
        {
          id: 'u2-l4',
          title: 'En el restaurant',
          subtitle: 'La carte, s\'il vous plaît',
          icon: '🍽️',
          exercises: [
            {
              id: 'u2-l4-e1',
              type: 'choice',
              prompt: '¿Qué significa "La carte, s\'il vous plaît"?',
              options: ['El menú, por favor', 'La cuenta, por favor', 'La mesa, por favor', 'El agua, por favor'],
              answer: 0,
              hint: 'En Francia la carta es lo que pedís para elegir.',
              explanation: 'La carte = el menú. La cuenta es "l\'addition", así que cuidado con la confusión.'
            },
            {
              id: 'u2-l4-e2',
              type: 'write',
              prompt: 'Escribí en francés: "La cuenta, por favor"',
              answer: "L'addition, s'il vous plaît",
              alternatives: ['L’addition, s’il vous plaît', "L'addition s'il vous plaît"],
              hint: 'La palabra empieza con A y lleva apóstrofo.',
              explanation: "L'addition es la cuenta. Pedirla es como decir 'la cuenta, por favor' en versión francesa."
            },
            {
              id: 'u2-l4-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Je voudrais réserver une table',
              options: ['Je voudrais réserver une table', 'Je voudrais payer la carte', 'La table est petite', 'Nous voulons un café'],
              answer: 0,
              hint: 'Escuchá "re-zer-VER".',
              explanation: 'Réserver = reservar. "Une table pour deux" = una mesa para dos.'
            },
            {
              id: 'u2-l4-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Quiero pedir un vino"',
              tokens: ['Je', 'veux', 'commander', 'un', 'vin', 'table'],
              answer: 'Je veux commander un vin',
              hint: 'Quiero + pedir + un vino.',
              explanation: 'Commander = pedir (en un restaurant). También significa "ordenar", pero acá es pedir comida.'
            },
            {
              id: 'u2-l4-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['la carte', 'el menú'],
                ["l'addition", 'la cuenta'],
                ['réserver', 'reservar'],
                ['le serveur', 'el mozo']
              ],
              hint: 'Una mesa reservada se dice "une table réservée".'
            },
            {
              id: 'u2-l4-e6',
              type: 'choice',
              prompt: '¿Qué significa "Vous payez par carte ?"',
              options: ['¿Pagás con tarjeta?', '¿Querés una mesa?', '¿Traigo la cuenta?', '¿Pedís café?'],
              answer: 0,
              hint: 'Payer es pagar y carte aparece de nuevo.',
              explanation: 'Par carte = con tarjeta. "En espèces" es en efectivo, algo así como "en cash".'
            }
          ]
        }
      ]
    },
    {
      id: 'u3',
      title: 'Familia y casa',
      subtitle: 'Lo más cercano',
      icon: '🏠',
      lessons: [
        {
          id: 'u3-l1',
          title: 'La familia',
          subtitle: 'Mon frère, ma sœur',
          icon: '👨‍👩‍👧',
          exercises: [
            {
              id: 'u3-l1-e1',
              type: 'choice',
              prompt: '¿Qué significa "mon frère"?',
              options: ['Mi hermano', 'Mi hermana', 'Mi madre', 'Mi amigo'],
              answer: 0,
              hint: 'Frère suena como "frér".',
              explanation: 'Mon frère = mi hermano. "Ma sœur" = mi hermana.'
            },
            {
              id: 'u3-l1-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Mi madre"',
              answer: 'Ma mère',
              hint: 'Es femenino, así que no es "mon".',
              explanation: 'Ma mère = mi madre. Se pronuncia "ma mer".'
            },
            {
              id: 'u3-l1-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: "J'ai une sœur",
              options: ["J'ai une sœur", "J'ai un frère", "J'ai une amie", 'Je suis une sœur'],
              answer: 0,
              hint: 'Escuchá "sör".',
              explanation: "J'ai une sœur = tengo una hermana. Acá también se usa avoir para 'tener' familia."
            },
            {
              id: 'u3-l1-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Mi hermana es pequeña"',
              tokens: ['Ma', 'sœur', 'est', 'petite', 'frère'],
              answer: 'Ma sœur est petite',
              hint: 'Mi hermana + es + pequeña.',
              explanation: 'Petite concuerda con sœur (femenino). Si fuera hermano: "Mon frère est petit".'
            },
            {
              id: 'u3-l1-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['la mère', 'la madre'],
                ['le père', 'el padre'],
                ['le frère', 'el hermano'],
                ['la sœur', 'la hermana'],
                ['les parents', 'los padres']
              ],
              hint: 'Les parents reúne a madre y padre, como nostro "los viejos".'
            },
            {
              id: 'u3-l1-e6',
              type: 'choice',
              prompt: '¿Qué significa "mes parents"?',
              options: ['Mis padres', 'Mis hijos', 'Mis hermanos', 'Mis amigos'],
              answer: 0,
              hint: 'Mes es el plural de mi.',
              explanation: 'Mes parents = mis padres. Mes amis = mis amigos.'
            }
          ]
        },
        {
          id: 'u3-l2',
          title: 'Los posesivos',
          subtitle: 'Mon, ma, mes...',
          icon: '🔗',
          exercises: [
            {
              id: 'u3-l2-e1',
              type: 'choice',
              prompt: '¿Cómo se dice "tu casa" (de vos)?',
              options: ['ta maison', 'ton maison', 'votre maison', 'mon maison'],
              answer: 0,
              hint: 'Maison es femenino.',
              explanation: 'Ta maison = tu casa. "Votre maison" es "su casa" (de usted).'
            },
            {
              id: 'u3-l2-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Mi casa"',
              answer: 'Ma maison',
              hint: 'Mi + casa femenina.',
              explanation: 'Ma maison. Ojo con "mon amie": se dice "mon" aunque sea mujer, porque amie empieza con vocal.'
            },
            {
              id: 'u3-l2-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Nuestro amigo"',
              tokens: ['Notre', 'ami', 'maison', 'petit'],
              answer: 'Notre ami',
              hint: 'Nuestro + amigo.',
              explanation: 'Notre es "nuestro / nuestra" singular; "nos amis" es "nuestros amigos".'
            },
            {
              id: 'u3-l2-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: "C'est mon chat",
              options: ["C'est mon chat", "C'est ma chat", "C'est mon chien", 'Je suis mon chat'],
              answer: 0,
              hint: 'Chat es masculino.',
              explanation: '"C\'est mon chat" = este es mi gato. "Chien" es perro.'
            },
            {
              id: 'u3-l2-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['mon', 'mi (masculino)'],
                ['ma', 'mi (femenino)'],
                ['mes', 'mis (plural)'],
                ['notre', 'nuestro / nuestra']
              ],
              hint: 'Las formas cambian según el sustantivo, no según quien habla.'
            },
            {
              id: 'u3-l2-e6',
              type: 'choice',
              prompt: '¿Cuándo usás "votre"?',
              options: ['Para "su / de usted"', 'Para "mi"', 'Para "su" (de él)', 'Para "nuestro"'],
              answer: 0,
              hint: 'Es el posesivo de vous.',
              explanation: 'Tu = vos; votre = usted. En Francia alternar entre tu y vous es todo un ritual.'
            }
          ]
        },
        {
          id: 'u3-l3',
          title: 'La casa',
          subtitle: 'La cuisine, le salon...',
          icon: '🛋️',
          exercises: [
            {
              id: 'u3-l3-e1',
              type: 'choice',
              prompt: '¿Qué significa "la cuisine"?',
              options: ['La cocina', 'El baño', 'El dormitorio', 'El jardín'],
              answer: 0,
              hint: 'También significa "cocina" como arte culinario.',
              explanation: 'La cuisine es la cocina. "Faire la cuisine" es cocinar.'
            },
            {
              id: 'u3-l3-e2',
              type: 'write',
              prompt: 'Escribí en francés: "El baño"',
              answer: 'La salle de bains',
              alternatives: ['les toilettes'],
              hint: 'empieza con "la" aunque en español sea "el".',
              explanation: 'La salle de bains es el baño. "Les toilettes" también se usa, pero para el inodoro.'
            },
            {
              id: 'u3-l3-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'La maison est grande',
              options: ['La maison est grande', 'La maison est petite', 'La cuisine est grande', 'Le jardin est grand'],
              answer: 0,
              hint: 'Escuchá "grand" con e muda al final.',
              explanation: 'Grande es grande para femenino; "grand" para masculino.'
            },
            {
              id: 'u3-l3-e4',
              type: 'bank',
              prompt: 'Armá la frase: "La cocina es grande"',
              tokens: ['La', 'cuisine', 'est', 'grande', 'petite'],
              answer: 'La cuisine est grande',
              hint: 'La + cocina + es + grande.',
              explanation: 'Frase completa: sujeto, verbo y adjetivo. Igual que en español.'
            },
            {
              id: 'u3-l3-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['la cuisine', 'la cocina'],
                ['la chambre', 'el dormitorio'],
                ['le salon', 'la sala'],
                ['la salle de bains', 'el baño'],
                ['le jardin', 'el jardín']
              ],
              hint: 'Chambre suena parecido a "cámara", pero es el dormitorio.'
            },
            {
              id: 'u3-l3-e6',
              type: 'choice',
              prompt: '¿Qué significa "Il y a"?',
              options: ['Hay', 'Está bien', 'Hay que ir', 'No hay'],
              answer: 0,
              hint: 'Se usa muchísimo, como nuestro "hay".',
              explanation: '"Il y a un jardin" = hay un jardín. "Il n\'y a pas" = no hay.'
            }
          ]
        },
        {
          id: 'u3-l4',
          title: 'La rutina',
          subtitle: 'Je me lève tôt',
          icon: '⏰',
          exercises: [
            {
              id: 'u3-l4-e1',
              type: 'choice',
              prompt: '¿Qué significa "Je me lève à sept heures"?',
              options: ['Me levanto a las siete', 'Me acuesto a las siete', 'Como a las siete', 'Trabajo a las siete'],
              answer: 0,
              hint: 'Se lever es levantarse.',
              explanation: 'Los verbos reflexivos llevan "me": je me lève, tu te lèves, il se lève.'
            },
            {
              id: 'u3-l4-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Trabajo todos los días"',
              answer: 'Je travaille tous les jours',
              alternatives: ['Je travaille tous les jours !'],
              hint: 'Travailler es trabajar.',
              explanation: 'Todos los días = "tous les jours". La forma correcta es "tous", con s.'
            },
            {
              id: 'u3-l4-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Je mange à midi',
              options: ['Je mange à midi', 'Je dors à midi', 'Je travaille à midi', 'Je me lève à midi'],
              answer: 0,
              hint: 'Manger es comer.',
              explanation: '"À midi" es al mediodía, como nuestro "al mediodía".'
            },
            {
              id: 'u3-l4-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Me levanto temprano"',
              tokens: ['Je', 'me', 'lève', 'tôt', 'tard'],
              answer: 'Je me lève tôt',
              hint: 'Temprano es "tôt"; tarde, "tard".',
              explanation: '"Tôt" se pronuncia como "tó". Si decís "tard", es que te levantaste tarde.'
            },
            {
              id: 'u3-l4-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['je travaille', 'yo trabajo'],
                ['je mange', 'yo como'],
                ['je dors', 'yo duermo'],
                ['je lis', 'yo leo']
              ],
              hint: 'Los verbos en -er de esta lista siguen el mismo patrón.'
            },
            {
              id: 'u3-l4-e6',
              type: 'choice',
              prompt: '¿Qué significa "tous les jours"?',
              options: ['Todos los días', 'Algunos días', 'Ningún día', 'Solo hoy'],
              answer: 0,
              hint: 'Es una expresión de frecuencia.',
              explanation: 'Todos los días: "tous les jours". Una vez por semana: "une fois par semaine".'
            }
          ]
        }
      ]
    },
    {
      id: 'u4',
      title: 'En la ciudad',
      subtitle: 'Movete como local',
      icon: '🏙️',
      lessons: [
        {
          id: 'u4-l1',
          title: 'Direcciones',
          subtitle: 'À gauche, à droite',
          icon: '🧭',
          exercises: [
            {
              id: 'u4-l1-e1',
              type: 'choice',
              prompt: '¿Qué significa "Où est la gare ?"',
              options: ['¿Dónde está la estación?', '¿Dónde está el hotel?', '¿Cuánto cuesta el boleto?', '¿A qué hora sale el tren?'],
              answer: 0,
              hint: 'Où es dónde y gare es estación.',
              explanation: 'La gare es la estación de tren. Preguntar "où est...?" te saca de casi cualquier apuro.'
            },
            {
              id: 'u4-l1-e2',
              type: 'write',
              prompt: 'Escribí en francés: "A la derecha"',
              answer: 'À droite',
              hint: 'Empieza con la misma preposición que "à bientôt".',
              explanation: 'À droite = a la derecha; à gauche = a la izquierda; tout droit = recto.'
            },
            {
              id: 'u4-l1-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Tournez à gauche',
              options: ['Tournez à gauche', 'Tournez à droite', 'Allez tout droit', 'C’est loin d’ici'],
              answer: 0,
              hint: 'Escuchá "tur-NÉ a GOSH".',
              explanation: 'Tournez = doble / girá (en imperativo). Es lo que te va a decir el GPS.'
            },
            {
              id: 'u4-l1-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Está cerca de acá"',
              tokens: ["C'est", 'près', "d'ici", 'loin'],
              answer: "C'est près d'ici",
              hint: 'Cerca es "près" y acá es "ici".',
              explanation: '"C\'est près d\'ici" = está cerca de acá. Lo opuesto: "c\'est loin d\'ici".'
            },
            {
              id: 'u4-l1-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['à gauche', 'a la izquierda'],
                ['à droite', 'a la derecha'],
                ['tout droit', 'recto'],
                ['près', 'cerca'],
                ['loin', 'lejos']
              ],
              hint: 'Con estas cinco palabras ya podés seguir indicaciones.'
            },
            {
              id: 'u4-l1-e6',
              type: 'choice',
              prompt: '¿Qué significa "Où est... ?"',
              options: ['¿Dónde está...?', '¿Cómo estás?', '¿Quién es?', '¿Cuándo es?'],
              answer: 0,
              hint: 'Es la pregunta para pedir indicaciones.',
              explanation: 'También podés decir "Où se trouve... ?". Los dos significan lo mismo.'
            }
          ]
        },
        {
          id: 'u4-l2',
          title: 'Transporte',
          subtitle: 'Métro, bus, train',
          icon: '🚇',
          exercises: [
            {
              id: 'u4-l2-e1',
              type: 'choice',
              prompt: '¿Qué es "le métro"?',
              options: ['El subte / metro', 'El colectivo', 'El tren', 'El avión'],
              answer: 0,
              hint: 'En Buenos Aires le decimos subte.',
              explanation: 'Le métro es el subte parisino. "Le métro boulot dodo" es la frase famosa: metro, trabajo, dormir.'
            },
            {
              id: 'u4-l2-e2',
              type: 'write',
              prompt: 'Escribí en francés: "El tren"',
              answer: 'Le train',
              hint: 'Suena como "tran".',
              explanation: 'Le train, la gare, le billet: tres palabras para viajar.'
            },
            {
              id: 'u4-l2-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Je prends le bus',
              options: ['Je prends le bus', 'Je prends le train', 'Je prends le métro', 'Je vais en bus'],
              answer: 0,
              hint: 'Bus se pronuncia como en español.',
              explanation: 'Prendre es tomar: "je prends le bus" = tomo el colectivo.'
            },
            {
              id: 'u4-l2-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Voy en metro"',
              tokens: ['Je', 'vais', 'en', 'métro', 'bus'],
              answer: 'Je vais en métro',
              hint: 'Voy + en + metro.',
              explanation: 'En francés se dice "en métro", sin artículo. "En bus" también funciona.'
            },
            {
              id: 'u4-l2-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['le métro', 'el subte / metro'],
                ['le bus', 'el colectivo'],
                ['le train', 'el tren'],
                ['la station', 'la estación']
              ],
              hint: 'Station se usa para el metro; gare, para el tren.'
            },
            {
              id: 'u4-l2-e6',
              type: 'choice',
              prompt: '¿Qué significa "Je vais à pied"?',
              options: ['Voy caminando', 'Voy en auto', 'Voy en bici', 'Voy en tren'],
              answer: 0,
              hint: 'À pied usa la palabra para "pie".',
              explanation: '"À pied" = a pie / caminando. "À vélo" = en bici.'
            }
          ]
        },
        {
          id: 'u4-l3',
          title: 'De compras',
          subtitle: 'Combien ça coûte ?',
          icon: '🛍️',
          exercises: [
            {
              id: 'u4-l3-e1',
              type: 'choice',
              prompt: '¿Qué significa "Combien ça coûte ?"',
              options: ['¿Cuánto cuesta?', '¿Dónde está?', '¿Qué hora es?', '¿Quién vendés?'],
              answer: 0,
              hint: 'Combien es cuánto y coûter es costar.',
              explanation: 'La pregunta infaltable en cualquier comercio. También: "C\'est combien ?"'
            },
            {
              id: 'u4-l3-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Es demasiado caro"',
              answer: "C'est trop cher",
              alternatives: ['C est trop cher', 'C’est trop cher'],
              hint: 'Cher es caro.',
              explanation: '"Cher" se pronuncia "sher". Lo opuesto es "bon marché" (barato).'
            },
            {
              id: 'u4-l3-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Ça coûte dix euros',
              options: ['Ça coûte dix euros', 'Ça coûte deux euros', 'Ça coûte trois euros', 'C’est trop cher'],
              answer: 0,
              hint: 'Escuchá "dis öros".',
              explanation: 'Dix = diez. Los precios en Francia se dicen con euros, como acá con pesos.'
            },
            {
              id: 'u4-l3-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Quiero comprar dos camisas"',
              tokens: ['Je', 'veux', 'acheter', 'deux', 'chemises', 'chères'],
              answer: 'Je veux acheter deux chemises',
              hint: 'Quiero + comprar + dos camisas.',
              explanation: 'Acheter = comprar. Ojo: "deux chemises" lleva plural.'
            },
            {
              id: 'u4-l3-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['combien', 'cuánto'],
                ['cher', 'caro'],
                ['bon marché', 'barato'],
                ['la caisse', 'la caja']
              ],
              hint: 'La caisse es donde pagás, como la caja del supermercado.'
            },
            {
              id: 'u4-l3-e6',
              type: 'choice',
              prompt: '¿Qué significa "Vous acceptez la carte ?"',
              options: ['¿Aceptan tarjeta?', '¿Tenés cambio?', '¿Cuánto cuesta?', '¿Me das una bolsa?'],
              answer: 0,
              hint: 'Carte aparece otra vez.',
              explanation: 'En Francia casi siempre se puede pagar con tarjeta, pero preguntar no hace daño.'
            }
          ]
        },
        {
          id: 'u4-l4',
          title: 'La ropa',
          subtitle: 'Une chemise blanche',
          icon: '👕',
          exercises: [
            {
              id: 'u4-l4-e1',
              type: 'choice',
              prompt: '¿Qué significa "la chemise"?',
              options: ['La camisa', 'El abrigo', 'El vestido', 'Los zapatos'],
              answer: 0,
              hint: 'Se parece a "camisa".',
              explanation: 'La chemise = la camisa. "Les chemises" = las camisas.'
            },
            {
              id: 'u4-l4-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Un vestido"',
              answer: 'Une robe',
              hint: 'Robe empieza con R.',
              explanation: 'Une robe = un vestido. "Robe" también significa "bata" o "toga", según el contexto.'
            },
            {
              id: 'u4-l4-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Je porte un manteau noir',
              options: ['Je porte un manteau noir', 'Je porte une robe noire', 'Je porte un manteau blanc', 'J’ai un manteau noir'],
              answer: 0,
              hint: 'Escuchá "man-TÓ".',
              explanation: 'Porter es usar / llevar puesto. "Un manteau noir" = un abrigo negro.'
            },
            {
              id: 'u4-l4-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Quiero una camisa blanca"',
              tokens: ['Je', 'veux', 'une', 'chemise', 'blanche', 'noire'],
              answer: 'Je veux une chemise blanche',
              hint: 'Blanco es "blanc" y blanca, "blanche".',
              explanation: 'El adjetivo va después del sustantivo, al revés que en español.'
            },
            {
              id: 'u4-l4-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['la chemise', 'la camisa'],
                ['la robe', 'el vestido'],
                ['les chaussures', 'los zapatos'],
                ['le manteau', 'el abrigo']
              ],
              hint: 'Las prendas también tienen género: une chemise, une robe, un manteau.'
            },
            {
              id: 'u4-l4-e6',
              type: 'choice',
              prompt: '¿Cómo se dice "negro" en francés?',
              options: ['noir', 'blanc', 'rouge', 'bleu'],
              answer: 0,
              hint: 'Es la palabra que aparece en "manteau noir".',
              explanation: 'Noir / noire = negro / negra. Blanc / blanche = blanco / blanca.'
            }
          ]
        }
      ]
    },
    {
      id: 'u5',
      title: 'Tiempo y pasado',
      subtitle: 'Contar lo que ya viviste',
      icon: '🕰️',
      lessons: [
        {
          id: 'u5-l1',
          title: 'El clima',
          subtitle: 'Il fait beau',
          icon: '☀️',
          exercises: [
            {
              id: 'u5-l1-e1',
              type: 'choice',
              prompt: '¿Qué significa "Il pleut"?',
              options: ['Llueve', 'Nieva', 'Hace frío', 'Hace sol'],
              answer: 0,
              hint: 'Se parece a "llover".',
              explanation: 'En francés el clima va con "il": il pleut (llueve), il neige (nieva).'
            },
            {
              id: 'u5-l1-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Hace frío"',
              answer: 'Il fait froid',
              hint: 'Se usa "il fait" + adjetivo.',
              explanation: '"Il fait froid" es literalmente "hace frío", igual que en español.'
            },
            {
              id: 'u5-l1-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: "Il fait beau aujourd'hui",
              options: ["Il fait beau aujourd'hui", 'Il fait froid aujourd’hui', 'Il pleut aujourd’hui', 'Il est midi'],
              answer: 0,
              hint: 'Escuchá "il fe BÓ".',
              explanation: '"Il fait beau" = hace buen tiempo. Es lo que más se dice en Francia.'
            },
            {
              id: 'u5-l1-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Hoy hace calor"',
              tokens: ['Il', 'fait', 'chaud', "aujourd'hui", 'froid'],
              answer: "Il fait chaud aujourd'hui",
              hint: 'Calor es "chaud".',
              explanation: 'Chaud / chaude = caloroso. "J\'ai chaud" es "tengo calor" (yo, no el clima).'
            },
            {
              id: 'u5-l1-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['il pleut', 'llueve'],
                ['il neige', 'nieva'],
                ['il fait froid', 'hace frío'],
                ['il fait beau', 'hace buen tiempo']
              ],
              hint: 'Con "il fait" podés armar muchas frases del clima.'
            },
            {
              id: 'u5-l1-e6',
              type: 'choice',
              prompt: '¿Qué significa "Quel temps fait-il ?"',
              options: ['¿Qué tiempo hace?', '¿Qué hora es?', '¿Qué día es?', '¿Cómo estás?'],
              answer: 0,
              hint: 'Temps es tiempo (clima).',
              explanation: 'La respuesta puede ser "il fait beau", "il pleut", "il fait froid"...'
            }
          ]
        },
        {
          id: 'u5-l2',
          title: 'El pasado',
          subtitle: 'J\'ai mangé',
          icon: '⏳',
          exercises: [
            {
              id: 'u5-l2-e1',
              type: 'choice',
              prompt: '¿Qué significa "J\'ai mangé"?',
              options: ['Comí / he comido', 'Como', 'Voy a comer', 'Quiero comer'],
              answer: 0,
              hint: 'Es el passé composé, el pasado más usado.',
              explanation: 'Se arma con avoir + participio: "j\'ai mangé" = comí. Igual que nuestro "he comido".'
            },
            {
              id: 'u5-l2-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Ayer comí"',
              answer: "J'ai mangé hier",
              alternatives: ["Hier, j'ai mangé", "Hier j'ai mangé"],
              hint: 'Ayer se dice "hier".',
              explanation: 'El orden también puede ser "Hier, j\'ai mangé". Los dos suenan bien.'
            },
            {
              id: 'u5-l2-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: "J'ai vu un film",
              options: ["J'ai vu un film", "J'ai mangé un film", 'Je vois un film', 'Je vais voir un film'],
              answer: 0,
              hint: 'Escuchá "jé vü".',
              explanation: 'Voir (ver) tiene participio irregular: "vu". "J\'ai vu" = vi.'
            },
            {
              id: 'u5-l2-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Ayer compré el pan"',
              tokens: ['Hier', "j'ai", 'acheté', 'le', 'pain', 'mangé'],
              answer: "Hier j'ai acheté le pain",
              hint: 'Ayer + compré + el pan.',
              explanation: 'Acheter es regular: "acheté" = comprado. Con "j\'ai" ya tenés el pasado.'
            },
            {
              id: 'u5-l2-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ["j'ai mangé", 'comí'],
                ["j'ai vu", 'vi'],
                ["j'ai acheté", 'compré'],
                ["j'ai pris", 'tomé']
              ],
              hint: "Todos empiezan con j'ai, menos el significado."
            },
            {
              id: 'u5-l2-e6',
              type: 'choice',
              prompt: '¿Cómo se dice "yo fui" en francés?',
              options: ['Je suis allé', 'Je vais', "J'ai allé", 'Je viens'],
              answer: 0,
              hint: 'Aller cambia de auxiliar en el pasado.',
              explanation: 'Es "je suis allé" (o "allée" si habla una mujer). Con ir se usa être, no avoir.'
            }
          ]
        },
        {
          id: 'u5-l3',
          title: 'Contar tu día',
          subtitle: 'Hier, ce matin, ce soir',
          icon: '📖',
          exercises: [
            {
              id: 'u5-l3-e1',
              type: 'choice',
              prompt: '¿Qué significa "hier"?',
              options: ['Ayer', 'Hoy', 'Mañana', 'Tarde'],
              answer: 0,
              hint: 'Suena como "yer".',
              explanation: 'Hier = ayer. Se escribe sin acento, pero se pronuncia como "yér".'
            },
            {
              id: 'u5-l3-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Anoche"',
              answer: 'Hier soir',
              alternatives: ['hier soir'],
              hint: 'Literalmente "ayer por la noche".',
              explanation: 'Hier soir = anoche. Cette nuit es "esta noche" ya pasada o en curso.'
            },
            {
              id: 'u5-l3-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Ce matin, j\'ai bu un café',
              options: ['Ce matin, j\'ai bu un café', 'Ce soir, j\'ai bu un café', 'Hier soir, j\'ai bu un café', 'Je bois un café'],
              answer: 0,
              hint: 'Escuchá "se ma-TAN".',
              explanation: 'Ce matin = esta mañana. "J\'ai bu" es el pasado de boire (beber).'
            },
            {
              id: 'u5-l3-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Ayer vi a mi amiga"',
              tokens: ['Hier', "j'ai", 'vu', 'mon', 'amie', 'ai'],
              answer: "Hier j'ai vu mon amie",
              hint: 'Ayer + vi + a mi amiga.',
              explanation: 'Otra vez "mon amie": el posesivo va en masculino porque amie empieza con vocal.'
            },
            {
              id: 'u5-l3-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['hier', 'ayer'],
                ["aujourd'hui", 'hoy'],
                ['demain', 'mañana'],
                ['ce matin', 'esta mañana'],
                ['hier soir', 'anoche']
              ],
              hint: 'Estas cinco palabras ordenan cualquier relato.'
            },
            {
              id: 'u5-l3-e6',
              type: 'choice',
              prompt: '¿Qué significa "J\'ai passé une bonne journée"?',
              options: ['Pasé un buen día', 'Pasé un mal día', 'Voy a pasar el día', 'No hice nada'],
              answer: 0,
              hint: 'Bonne es "buena".',
              explanation: '"Bonne journée" también se usa para desearle a alguien un buen día al despedirse.'
            }
          ]
        },
        {
          id: 'u5-l4',
          title: 'Las horas',
          subtitle: 'Il est sept heures',
          icon: '🕐',
          exercises: [
            {
              id: 'u5-l4-e1',
              type: 'choice',
              prompt: '¿Qué significa "Il est midi"?',
              options: ['Es mediodía', 'Es medianoche', 'Es la una', 'Son las dos'],
              answer: 0,
              hint: 'Midi es medio día.',
              explanation: 'Minuit es medianoche. Si es tarde, se dice "il est minuit".'
            },
            {
              id: 'u5-l4-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Son las tres"',
              answer: 'Il est trois heures',
              hint: 'En francés el verbo va en singular: "il est".',
              explanation: 'A diferencia del español, se dice "il est trois heures" (literalmente "es tres horas").'
            },
            {
              id: 'u5-l4-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Il est huit heures et demie',
              options: ['Il est huit heures et demie', 'Il est huit heures', 'Il est neuf heures et demie', 'Il est midi'],
              answer: 0,
              hint: 'Escuchá "eT de-MI".',
              explanation: 'Et demie = y media. "Et quart" es y cuarto.'
            },
            {
              id: 'u5-l4-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Son las siete y media"',
              tokens: ['Il', 'est', 'sept', 'heures', 'et', 'demie', 'huit'],
              answer: 'Il est sept heures et demie',
              hint: 'Sept es siete.',
              explanation: 'Sept heures et demie = siete y media. Igual que en español, pero con "il est".'
            },
            {
              id: 'u5-l4-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['midi', 'mediodía'],
                ['minuit', 'medianoche'],
                ['une heure', 'la una'],
                ['et demie', 'y media']
              ],
              hint: 'La una es singular: "il est une heure".'
            },
            {
              id: 'u5-l4-e6',
              type: 'choice',
              prompt: '¿Qué significa "Quelle heure est-il ?"',
              options: ['¿Qué hora es?', '¿Qué día es?', '¿Cuántos años tenés?', '¿Dónde está?'],
              answer: 0,
              hint: 'Heure es hora.',
              explanation: 'También se dice "Il est quelle heure ?". Las dos son correctas.'
            }
          ]
        }
      ]
    },
    {
      id: 'u6',
      title: 'Sigamos',
      subtitle: 'Ya estás en camino',
      icon: '🚀',
      lessons: [
        {
          id: 'u6-l1',
          title: 'El futuro cercano',
          subtitle: 'Je vais...',
          icon: '🌤️',
          exercises: [
            {
              id: 'u6-l1-e1',
              type: 'choice',
              prompt: '¿Qué significa "Je vais étudier"?',
              options: ['Voy a estudiar', 'Estudié', 'Estudio', 'Quiero estudiar'],
              answer: 0,
              hint: 'Es el futuro más usado en el habla diaria.',
              explanation: 'Je vais + infinitivo = voy a + verbo. En Francia se usa más que el futuro simple.'
            },
            {
              id: 'u6-l1-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Mañana voy a viajar"',
              answer: 'Demain je vais voyager',
              alternatives: ['Je vais voyager demain'],
              hint: 'Demain es mañana.',
              explanation: 'Los dos órdenes son naturales: "Demain je vais voyager" o "Je vais voyager demain".'
            },
            {
              id: 'u6-l1-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Je vais faire du café',
              options: ['Je vais faire du café', 'J’ai fait du café', 'Je fais du café', 'Je vais prendre un café'],
              answer: 0,
              hint: 'Escuchá "jé vé fér".',
              explanation: 'Faire es hacer. "Faire du café" es hacer café, como decimos acá.'
            },
            {
              id: 'u6-l1-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Voy a verte mañana"',
              tokens: ['Je', 'vais', 'te', 'voir', 'demain', 'hier'],
              answer: 'Je vais te voir demain',
              hint: 'Voy a + verte + mañana.',
              explanation: '"Te voir" es verte. El "te" va antes del verbo, como en "te quiero".'
            },
            {
              id: 'u6-l1-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['demain', 'mañana'],
                ['je vais', 'yo voy a'],
                ['ce soir', 'esta noche'],
                ['la semaine prochaine', 'la semana que viene']
              ],
              hint: 'Con esto ya podés armar planes para toda la semana.'
            },
            {
              id: 'u6-l1-e6',
              type: 'choice',
              prompt: '¿Qué significa "Allez !"',
              options: ['¡Vamos! / ¡Dale!', '¡No!', '¡Gracias!', '¡Hola!'],
              answer: 0,
              hint: 'Es el imperativo de aller.',
              explanation: '"Allez !" es el "¡vamo!" argentino. Se usa para animar, apurar o celebrar.'
            }
          ]
        },
        {
          id: 'u6-l2',
          title: 'Dar tu opinión',
          subtitle: 'À mon avis',
          icon: '💬',
          exercises: [
            {
              id: 'u6-l2-e1',
              type: 'choice',
              prompt: '¿Qué significa "À mon avis"?',
              options: ['En mi opinión', 'En mi casa', 'A mi lado', 'Sin embargo'],
              answer: 0,
              hint: 'Avis es opinión.',
              explanation: '"À mon avis" es el equivalente a "para mí / en mi opinión".'
            },
            {
              id: 'u6-l2-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Creo que sí"',
              answer: 'Je crois que oui',
              hint: 'Croire es creer.',
              explanation: 'Lo opuesto es "je crois que non" (creo que no).'
            },
            {
              id: 'u6-l2-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: "Je pense que c'est bon",
              options: ["Je pense que c'est bon", "Je crois que c'est bon", "Je pense que c'est mauvais", "À mon avis, c'est bon"],
              answer: 0,
              hint: 'Escuchá "jé PANS".',
              explanation: 'Penser es pensar; croire es creer. Los dos se usan para opinar.'
            },
            {
              id: 'u6-l2-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Para mí es importante"',
              tokens: ['Pour', 'moi', "c'est", 'important', 'petit'],
              answer: "Pour moi c'est important",
              hint: 'Para mí + es + importante.',
              explanation: '"Pour moi" es "para mí". El adjetivo importante va después del verbo.'
            },
            {
              id: 'u6-l2-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['je pense', 'yo pienso'],
                ['je crois', 'yo creo'],
                ['à mon avis', 'en mi opinión'],
                ['peut-être', 'quizá']
              ],
              hint: 'Con cuatro formas de opinar ya podés entrar en cualquier conversación.'
            },
            {
              id: 'u6-l2-e6',
              type: 'choice',
              prompt: '¿Qué significa "D\'accord"?',
              options: ['De acuerdo', 'No estoy de acuerdo', 'Quizá', 'Gracias'],
              answer: 0,
              hint: 'Es el "dale" francés.',
              explanation: '"D\'accord" sirve para decir "está bien / de acuerdo". "Pas d\'accord" es lo contrario.'
            }
          ]
        },
        {
          id: 'u6-l3',
          title: 'Viajar',
          subtitle: 'Je vais en France',
          icon: '✈️',
          exercises: [
            {
              id: 'u6-l3-e1',
              type: 'choice',
              prompt: '¿Qué significa "Je vais en France"?',
              options: ['Voy a Francia', 'Vivo en Francia', 'Vine de Francia', 'Conozco Francia'],
              answer: 0,
              hint: 'Vais es la forma de "ir" con vos... eh, con tu.',
              explanation: 'En francés, los países femeninos llevan "en": "en France", "en Espagne".'
            },
            {
              id: 'u6-l3-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Quiero visitar París"',
              answer: 'Je veux visiter Paris',
              hint: 'Visiter es visitar.',
              explanation: 'Las ciudades no llevan artículo: "visiter Paris", no "visiter le Paris".'
            },
            {
              id: 'u6-l3-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Le train part à huit heures',
              options: ['Le train part à huit heures', 'Le train part à sept heures', 'Le train arrive à huit heures', 'Je prends le train à huit heures'],
              answer: 0,
              hint: 'Partir es salir / partir.',
              explanation: '"Le train part à huit heures" = el tren sale a las ocho.'
            },
            {
              id: 'u6-l3-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Voy a París con mi hermana"',
              tokens: ['Je', 'vais', 'à', 'Paris', 'avec', 'ma', 'sœur', 'mon'],
              answer: 'Je vais à Paris avec ma sœur',
              hint: 'Voy a + París + con mi hermana.',
              explanation: 'Con ciudades se usa "à": "à Paris", "à Lyon", "à Marseille".'
            },
            {
              id: 'u6-l3-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['la gare', 'la estación'],
                ['le billet', 'el boleto'],
                ['la valise', 'la valija'],
                ['voyager', 'viajar']
              ],
              hint: 'Valija se dice casi igual: "valise".'
            },
            {
              id: 'u6-l3-e6',
              type: 'choice',
              prompt: '¿Qué significa "Où est l\'hôtel ?"',
              options: ['¿Dónde está el hotel?', '¿Cuánto cuesta el hotel?', '¿Hay un hotel?', '¿A qué hora es el hotel?'],
              answer: 0,
              hint: 'La pregunta de siempre cuando llegás a una ciudad.',
              explanation: '"Où est l\'hôtel ?" también podés decirlo con "Où se trouve l\'hôtel ?"'
            }
          ]
        },
        {
          id: 'u6-l4',
          title: 'Hasta pronto',
          subtitle: 'Bonne journée !',
          icon: '👋',
          exercises: [
            {
              id: 'u6-l4-e1',
              type: 'choice',
              prompt: '¿Qué significa "À bientôt"?',
              options: ['Hasta pronto', 'Buen día', 'Gracias', 'De nada'],
              answer: 0,
              hint: 'Apareció en la primera lección y vuelve para quedarse.',
              explanation: 'À bientôt es una despedida cálida y cotidiana.'
            },
            {
              id: 'u6-l4-e2',
              type: 'write',
              prompt: 'Escribí en francés: "Hasta mañana"',
              answer: 'À demain',
              alternatives: ['A demain', 'à demain'],
              hint: 'À + mañana.',
              explanation: '"À demain" es lo que se dice al terminar el día con alguien.'
            },
            {
              id: 'u6-l4-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Bonjour, au revoir, à bientôt',
              options: ['Bonjour, au revoir, à bientôt', 'Bonsoir, à demain, merci', 'Salut, bonjour, au revoir', 'Au revoir, merci, bonjour'],
              answer: 0,
              hint: 'Tres saludos y despedidas en una frase.',
              explanation: 'Si reconocés estos tres, ya podés entrar y salir de casi cualquier conversación.'
            },
            {
              id: 'u6-l4-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Gracias, hasta luego"',
              tokens: ['Merci', 'au', 'revoir', 'bonjour'],
              answer: 'Merci, au revoir',
              hint: 'Gracias + hasta luego.',
              explanation: 'La combinación infaltable al salir de un comercio en Francia.'
            },
            {
              id: 'u6-l4-e5',
              type: 'match',
              prompt: 'Emparejá francés y español',
              pairs: [
                ['bonjour', 'hola / buen día'],
                ['merci', 'gracias'],
                ["s'il vous plaît", 'por favor'],
                ['au revoir', 'hasta luego'],
                ['à bientôt', 'hasta pronto']
              ],
              hint: 'Las cinco palabras que más vas a usar cuando viajes.'
            },
            {
              id: 'u6-l4-e6',
              type: 'choice',
              prompt: '¿Qué significa "Bonne journée !"',
              options: ['¡Que tengas un buen día!', '¡Buenas noches!', '¡Hasta luego!', '¡Mucho gusto!'],
              answer: 0,
              hint: 'Bonne es bueno y journée es día.',
              explanation: '"Bonne journée !" es la forma perfecta de cerrar una charla. Vos ya podés decirla.'
            }
          ]
        }
      ]
    }
  ]
};

export const TIPS = [
  'Un minuto por día también cuenta. ¡Vamo!',
  'Hoy aprendé una palabra nueva y usala tres veces.',
  'Errar es parte del camino, no una boludez que te frena.',
  '¿Viste? Ya sabés más que ayer, aunque no lo parezca.',
  'En Francia pedí con "s\'il vous plaît": la cortesía también se aprende.',
  'No busques la perfección, buscá la costumbre.',
  'Cinco minutos de francés hoy valen más que una hora de mañana.',
  '¡Allez! Que vos podés, un croissant a la vez.'
];

export const LEVEL_NAMES = ['Principiante', 'Aprendiz', 'Intermedio', 'Avanzado', 'Maestro'];

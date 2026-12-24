// Conteúdo próprio dos concelhos prioritários (Lisboa, Cascais, Oeiras), em PT e EN.
// Só entra aqui informação verdadeira e específica do concelho: nada de trabalhos,
// clientes ou testemunhos inventados. Os restantes concelhos usam zonaData/zonasEn.

interface Cartao { titulo: string; texto: string; href?: string; ancora?: string }

export interface ZonaPrioritaria {
  description: string;
  intro: string;
  h2: string;
  paragrafos: string[];
  casosH2: string;
  casos: Cartao[];
  faq: { question: string; answer: string }[];
}

const pt: Record<string, ZonaPrioritaria> = {
  lisboa: {
    description: 'Estores em Lisboa: reparação desde 80€, estores elétricos desde 250€ e motorização desde 280€. Orçamento grátis, sem taxa de deslocação. Ligue já.',
    intro: 'Reparamos, instalamos e motorizamos estores em todos os bairros de Lisboa, de Belém ao Parque das Nações. Respondemos no mesmo dia e não cobramos deslocação na cidade.',
    h2: 'Estores para cada tipo de casa em Lisboa',
    paragrafos: [
      'Em Lisboa, a solução certa depende muito do prédio. Nos bairros antigos, como Alfama, Mouraria ou Bairro Alto, há janelas estreitas, paredes irregulares e muitas casas sem caixa de estore. Aí, um estore de rolo interior costuma ser mais simples do que uma persiana exterior.',
      'Em Alvalade, Benfica, Olivais ou Lumiar é mais comum encontrar persianas de enrolar com fita. Muitas ainda podem ser reparadas ou receber um motor. No Parque das Nações, as janelas grandes e o sol da frente de rio pedem estores que controlem a luz e o calor.',
    ],
    casosH2: 'O que costuma ser preciso em Lisboa',
    casos: [
      { titulo: 'Fita partida ou persiana presa', texto: 'Frequente em prédios com persianas de origem e muitos anos de uso.', href: '/servicos/reparacao-estores/', ancora: 'Reparação de estores em Lisboa' },
      { titulo: 'Persianas pesadas', texto: 'Se a persiana está em bom estado, pode levar um motor sem ser trocada.', href: '/servicos/motorizacao-estores/', ancora: 'Motorizar persianas em Lisboa' },
      { titulo: 'Casa sem caixa de estore', texto: 'Um estore de rolo ou veneziano fica no interior e não mexe na fachada.', href: '/zonas/lisboa/estores-manuais/', ancora: 'Estores manuais em Lisboa' },
      { titulo: 'Janelas grandes ao sol', texto: 'Os estores elétricos podem fechar sozinhos nas horas de mais calor.', href: '/zonas/lisboa/estores-eletricos/', ancora: 'Estores elétricos em Lisboa' },
    ],
    faq: [
      { question: 'Cobram deslocação em Lisboa?', answer: 'Não. A deslocação é gratuita em toda a cidade de Lisboa, e o diagnóstico e o orçamento também.' },
      { question: 'Vivo num prédio. Preciso de autorização para trocar os estores?', answer: 'Para estores interiores, em geral não. Se a mudança se vir da rua, como a cor ou o tipo de persiana, confirme primeiro com o condomínio. Podemos indicar-lhe o modelo e a cor para apresentar ao administrador.' },
      { question: 'O que devo dizer quando pedir o orçamento?', answer: 'Diga-nos o bairro, o andar, se há elevador e se é fácil estacionar. Com uma foto do estore pelo WhatsApp, conseguimos ir mais bem preparados.' },
    ],
  },
  cascais: {
    description: 'Estores em Cascais, Estoril, Parede e Carcavelos: reparação desde 80€ e estores elétricos desde 250€. Deslocação e orçamento grátis. Ligue já.',
    intro: 'Reparamos, instalamos e motorizamos estores em todo o concelho de Cascais, do Estoril a Carcavelos e da Malveira da Serra a Tires. Respondemos no mesmo dia e não cobramos deslocação.',
    h2: 'Estores que aguentam o mar e o vento',
    paragrafos: [
      'Perto da costa, o ar salgado vai desgastando as peças de metal: calhas, molas, parafusos e eixos. Nas casas de Cascais, Estoril, Parede e Carcavelos, as calhas também acumulam sal e areia, e o estore começa a prender ou a fazer barulho.',
      'Nas zonas mais expostas, como a Areia e a Malveira da Serra, junto ao Guincho, o vento é outro problema. Uma persiana com folga nas calhas bate e acaba por se estragar. Na visita, vemos a exposição da janela antes de recomendar o tipo de estore.',
    ],
    casosH2: 'O que costuma ser preciso em Cascais',
    casos: [
      { titulo: 'Estores presos pelo sal e pela areia', texto: 'Limpamos as calhas, vemos o desgaste e trocamos só as peças que for preciso.', href: '/zonas/cascais/reparacao-estores/', ancora: 'Reparação de estores em Cascais' },
      { titulo: 'Moradias com muitas janelas', texto: 'Com estores elétricos, fecha a casa toda com um só comando.', href: '/zonas/cascais/estores-eletricos/', ancora: 'Estores elétricos em Cascais' },
      { titulo: 'Casas de férias', texto: 'Pode programar os estores ou controlá-los pelo telemóvel quando não está.', href: '/servicos/casa-inteligente/', ancora: 'Controlar os estores à distância' },
      { titulo: 'Persianas manuais em bom estado', texto: 'Podem levar um motor e deixar de precisar da fita.', href: '/servicos/motorizacao-estores/', ancora: 'Motorizar persianas em Cascais' },
    ],
    faq: [
      { question: 'Cobram deslocação em Cascais?', answer: 'Não. A deslocação é gratuita em todo o concelho de Cascais, tal como o diagnóstico e o orçamento.' },
      { question: 'Como cuidar dos estores numa casa perto do mar?', answer: 'Passe as lâminas e as calhas com um pano húmido em água doce com alguma frequência, sobretudo depois de dias de vento, e deixe secar antes de enrolar. Se o estore começar a prender, não force: peça uma verificação.' },
      { question: 'Os estores exteriores aguentam o vento?', answer: 'Depende do modelo, do tamanho da janela e da exposição. Em dias de vento forte, não os deixe a meio: recolha-os ou feche-os até ao fim, conforme o tipo de estore. Na visita, indicamos o mais adequado para a sua casa.' },
    ],
  },
  oeiras: {
    description: 'Estores em Oeiras, Algés, Carnaxide e Porto Salvo, para casas e escritórios. Reparação desde 80€, elétricos desde 250€. Deslocação e orçamento grátis.',
    intro: 'Reparamos, instalamos e motorizamos estores em casas e escritórios de todo o concelho de Oeiras, de Algés a Porto Salvo. Respondemos no mesmo dia e não cobramos deslocação.',
    h2: 'Estores para casas e escritórios em Oeiras',
    paragrafos: [
      'Em Algés, Linda-a-Velha, Carnaxide e Queijas há muitos prédios de habitação com persianas de enrolar. Com os anos, a fita gasta-se, as lâminas saem do sítio e o estore fica pesado. Quase sempre se começa por ver se compensa reparar.',
      'Já em Porto Salvo e Barcarena, onde ficam o Taguspark e o Lagoas Park, o pedido costuma ser outro: tirar o reflexo dos ecrãs e controlar o calor em janelas grandes. Para isso, os estores de rolo com tela solar deixam entrar luz sem encandear.',
    ],
    casosH2: 'O que costuma ser preciso em Oeiras',
    casos: [
      { titulo: 'Fita gasta ou lâminas soltas', texto: 'Trocamos a peça que falhou e afinamos o estore para voltar a correr bem.', href: '/zonas/oeiras/reparacao-estores/', ancora: 'Reparação de estores em Oeiras' },
      { titulo: 'Reflexos nos ecrãs', texto: 'Uma tela solar corta o encandeamento sem deixar a sala às escuras.', href: '/zonas/oeiras/estores-manuais/', ancora: 'Estores de rolo em Oeiras' },
      { titulo: 'Escritórios com muitas janelas', texto: 'Com estores elétricos, pode controlar uma sala inteira de uma vez.', href: '/zonas/oeiras/estores-eletricos/', ancora: 'Estores elétricos em Oeiras' },
      { titulo: 'Persianas pesadas em apartamentos', texto: 'Se estiverem em bom estado, podemos pôr-lhes um motor.', href: '/servicos/motorizacao-estores/', ancora: 'Motorizar persianas em Oeiras' },
    ],
    faq: [
      { question: 'Cobram deslocação em Oeiras?', answer: 'Não. A deslocação é gratuita em todo o concelho de Oeiras, tal como o diagnóstico e o orçamento.' },
      { question: 'Trabalham em escritórios e empresas em Oeiras?', answer: 'Sim. Instalamos e reparamos estores em casas, lojas e escritórios. Diga-nos quantas janelas são e qual é o melhor horário, para combinarmos a visita. Trabalhamos de segunda a sábado, das 8h às 20h.' },
      { question: 'Que estore é melhor para uma sala com computadores?', answer: 'Em geral, um estore de rolo com tela solar: reduz o reflexo nos ecrãs e deixa ver para fora. Para salas de reunião com projetor, compensa um tecido opaco.' },
    ],
  },
};

const en: Record<string, ZonaPrioritaria> = {
  lisboa: {
    description: 'Blinds and shutters in Lisbon: repairs from €80, electric blinds from €250, motorisation from €280. Free quote and no call-out fee. Call us today.',
    intro: 'We repair, install and motorise blinds and shutters in every Lisbon neighbourhood, from Belém to Parque das Nações. We reply the same day and do not charge for travel within the city.',
    h2: 'Blinds for every type of home in Lisbon',
    paragrafos: [
      'In Lisbon, the right blind depends a lot on the building. Older neighbourhoods such as Alfama, Mouraria and Bairro Alto have narrow windows, uneven walls and many homes with no shutter box. There, an indoor roller blind is usually simpler than an exterior shutter.',
      'In Alvalade, Benfica, Olivais and Lumiar you are more likely to find strap-operated roller shutters. Many can still be repaired or fitted with a motor. In Parque das Nações, large windows and riverside sun call for blinds that control light and heat.',
    ],
    casosH2: 'What Lisbon homes usually need',
    casos: [
      { titulo: 'Broken strap or stuck shutter', texto: 'Common in buildings with original shutters that have seen years of use.', href: '/en/services/blind-repair/', ancora: 'Blind repair in Lisbon' },
      { titulo: 'Heavy shutters', texto: 'If the shutter is in good condition, we can add a motor without replacing it.', href: '/en/services/blind-motorisation/', ancora: 'Motorise shutters in Lisbon' },
      { titulo: 'No shutter box', texto: 'A roller or venetian blind fits indoors and leaves the façade untouched.', href: '/en/coverage-areas/lisboa/manual-blinds/', ancora: 'Manual blinds in Lisbon' },
      { titulo: 'Large sunny windows', texto: 'Electric blinds can close by themselves during the hottest hours.', href: '/en/coverage-areas/lisboa/electric-blinds/', ancora: 'Electric blinds in Lisbon' },
    ],
    faq: [
      { question: 'Do you charge a call-out fee in Lisbon?', answer: 'No. Travel is free throughout the city of Lisbon, and so are the diagnosis and the quote.' },
      { question: 'I live in an apartment building. Do I need permission to change my blinds?', answer: 'For indoor blinds, usually not. If the change can be seen from the street, such as the colour or type of shutter, check with your building management first. We can give you the model and colour to show them.' },
      { question: 'What should I tell you when I ask for a quote?', answer: 'Tell us the neighbourhood, the floor, whether there is a lift and whether parking is easy. A photo of the blind on WhatsApp helps us come better prepared.' },
    ],
  },
  cascais: {
    description: 'Blinds and shutters in Cascais, Estoril, Parede and Carcavelos: repairs from €80, electric blinds from €250. Free quote and no call-out fee.',
    intro: 'We repair, install and motorise blinds and shutters across the whole of Cascais, from Estoril to Carcavelos and from Malveira da Serra to Tires. We reply the same day and do not charge for travel.',
    h2: 'Blinds that stand up to sea air and wind',
    paragrafos: [
      'Near the coast, salty air wears away metal parts: guide rails, springs, screws and axles. In homes in Cascais, Estoril, Parede and Carcavelos, the rails also collect salt and sand, and the blind starts to stick or make noise.',
      'In more exposed places such as Areia and Malveira da Serra, close to Guincho, wind is the other problem. A shutter that is loose in its rails rattles and eventually breaks. During the visit, we check how exposed the window is before recommending a type of blind.',
    ],
    casosH2: 'What Cascais homes usually need',
    casos: [
      { titulo: 'Blinds stuck with salt and sand', texto: 'We clean the rails, check the wear and replace only the parts that need it.', href: '/en/coverage-areas/cascais/blind-repair/', ancora: 'Blind repair in Cascais' },
      { titulo: 'Houses with lots of windows', texto: 'With electric blinds, you can close the whole house with one remote.', href: '/en/coverage-areas/cascais/electric-blinds/', ancora: 'Electric blinds in Cascais' },
      { titulo: 'Holiday homes', texto: 'You can schedule the blinds or control them from your phone while you are away.', href: '/en/services/smart-home/', ancora: 'Control your blinds remotely' },
      { titulo: 'Manual shutters in good condition', texto: 'They can be fitted with a motor, so you no longer need the strap.', href: '/en/services/blind-motorisation/', ancora: 'Motorise shutters in Cascais' },
    ],
    faq: [
      { question: 'Do you charge a call-out fee in Cascais?', answer: 'No. Travel is free throughout the municipality of Cascais, and so are the diagnosis and the quote.' },
      { question: 'How do I look after blinds in a home near the sea?', answer: 'Wipe the slats and rails regularly with a cloth dampened in fresh water, especially after windy days, and let them dry before rolling the blind up. If it starts to stick, do not force it: ask us to check it.' },
      { question: 'Can exterior blinds cope with the wind?', answer: 'It depends on the model, the size of the window and how exposed it is. In strong wind, do not leave them halfway: raise or close them fully, depending on the type of blind. During the visit, we will recommend the best one for your home.' },
    ],
  },
  oeiras: {
    description: 'Blinds and shutters for homes and offices in Oeiras, Algés, Carnaxide and Porto Salvo. Repairs from €80, electric blinds from €250. Free quote.',
    intro: 'We repair, install and motorise blinds and shutters in homes and offices across Oeiras, from Algés to Porto Salvo. We reply the same day and do not charge for travel.',
    h2: 'Blinds for homes and offices in Oeiras',
    paragrafos: [
      'Algés, Linda-a-Velha, Carnaxide and Queijas have many apartment buildings with roller shutters. Over the years the strap wears out, the slats slip and the shutter gets heavy. We nearly always start by checking whether it is worth repairing.',
      'In Porto Salvo and Barcarena, home to Taguspark and Lagoas Park, the request is usually different: cutting screen glare and keeping large windows cool. Roller blinds in solar screen fabric let light in without the glare.',
    ],
    casosH2: 'What Oeiras homes and offices usually need',
    casos: [
      { titulo: 'Worn strap or loose slats', texto: 'We replace the part that failed and adjust the blind so it runs smoothly again.', href: '/en/coverage-areas/oeiras/blind-repair/', ancora: 'Blind repair in Oeiras' },
      { titulo: 'Screen glare', texto: 'Solar screen fabric cuts the glare without leaving the room in the dark.', href: '/en/coverage-areas/oeiras/manual-blinds/', ancora: 'Roller blinds in Oeiras' },
      { titulo: 'Offices with lots of windows', texto: 'With electric blinds, you can control a whole room at once.', href: '/en/coverage-areas/oeiras/electric-blinds/', ancora: 'Electric blinds in Oeiras' },
      { titulo: 'Heavy shutters in flats', texto: 'If they are in good condition, we can add a motor.', href: '/en/services/blind-motorisation/', ancora: 'Motorise shutters in Oeiras' },
    ],
    faq: [
      { question: 'Do you charge a call-out fee in Oeiras?', answer: 'No. Travel is free throughout the municipality of Oeiras, and so are the diagnosis and the quote.' },
      { question: 'Do you work in offices and businesses in Oeiras?', answer: 'Yes. We install and repair blinds in homes, shops and offices. Tell us how many windows there are and what time suits you, and we will arrange the visit. We work Monday to Saturday, 8am to 8pm.' },
      { question: 'Which blind is best for a room with computers?', answer: 'Usually a roller blind in solar screen fabric: it reduces glare on the screens and still lets you see out. For meeting rooms with a projector, a blackout fabric works better.' },
    ],
  },
};

const conteudo = { pt, en };
export const zonaPrioritaria = (slug: string, lang: 'pt' | 'en'): ZonaPrioritaria | undefined => conteudo[lang][slug];
export const slugsPrioritarios = Object.keys(pt);

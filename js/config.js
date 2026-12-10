/* Informações comerciais, imagens e catálogo centralizados para manutenção. */
window.JACK_CONFIG = {
  name: 'Jack Carvalho Cosméticos',
  fullName: 'Jack Carvalho Cosméticos & Salão de Beleza Jack Carvalho',
  logo: null,
  instagram: {
    handle: '@jackcarvalhocosmeticos',
    url: 'https://www.instagram.com/jackcarvalhocosmeticos/',
    screenshot: 'assets/images/instagram-jack-privacidade.jpg',
    screenshotAlt: 'Perfil oficial da Jack Carvalho Cosméticos no Instagram, com os números de seguidores e seguindo desfocados.'
  },
  whatsapp: {
    url: 'https://api.whatsapp.com/message/TWUNKCOYRZGXO1?autoload=1&app_absent=0&utm_source=ig',
    // Destino identificado no link público de WhatsApp fornecido pelo responsável.
    number: '558184447089',
    display: null,
    message: 'Olá! Vim pelo site da Jack Carvalho e gostaria de mais informações.'
  },
  phone: null,
  address: {
    street: 'Avenida Bernardo Vieira de Melo, 4532',
    district: 'Candeias', city: 'Jaboatão dos Guararapes', state: 'PE',
    postalCode: '50030-250', country: 'Brasil'
  },
  hours: [
    { days: 'Segunda a sábado', time: '8h às 18h', schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:00', closes: '18:00' },
    { days: 'Domingo', time: 'Fechado' }
  ],
  mission: 'Transformar a beleza dos cabelos em uma experiência de luxo e confiança, oferecendo produtos inovadores e de alta performance que unem tecnologia, elegância e cuidado profundo. Nosso propósito é inspirar profissionais e clientes a revelar a sua melhor versão, com saúde, brilho e autoestima, criando uma conexão única com cada fio de cabelo.',
  hero: { src: 'assets/images/cosmeticos.jpg', alt: 'Frasco de cosmético em uma composição de tons naturais.' },
  about: { src: 'assets/images/cuidados.jpg', alt: 'Embalagem de tratamento capilar.' },
  salon: { enabled: true, src: 'assets/images/ambiente.jpg', alt: 'Interior de um salão de beleza, com cadeiras e espelhos.' },
  // Exemplo: { id: 'produto', name: 'Nome confirmado', category: 'Tratamento', description: 'Descrição confirmada', image: 'assets/images/produto.webp', alt: 'Descrição da foto' }
  carousel: { autoplay: true, interval: 6000 },
  products: [
    { id: 'day-night', name: 'Day & Night Tratament', category: 'Tratamento capilar', description: 'Tratamento intensivo para a rotina de cuidados de dia e à noite.', image: 'assets/images/produto-day-night.png', alt: 'Day & Night Tratament Jack Carvalho, com os frascos de tratamento diurno e noturno.', width: 415, height: 413 },
    { id: 'dvien', name: 'DVIEN Detox Capilar', category: 'Tratamento capilar', description: 'Linha de detox capilar apresentada em três etapas.', image: 'assets/images/produto-dvien.png', alt: 'Kit DVIEN Detox Capilar, com três frascos numerados.', width: 340, height: 425 },
    { id: 'myralis', name: 'Myralis Hidratação Intensa', category: 'Tratamento capilar', description: 'Linha de cuidados capilares com shampoo e tratamento Myralis.', image: 'assets/images/produto-myralis.png', alt: 'Shampoo e tratamento Myralis Corpo & Fios para hidratação intensa.', width: 425, height: 425 },
    { id: 'diamond-btx', name: 'Diamond BTX', category: 'Tratamento capilar', description: 'Tratamento capilar de uso profissional, em embalagem de 1 kg.', image: 'assets/images/produto-diamond-btx.png', alt: 'Pote preto e dourado do tratamento profissional Diamond BTX.', width: 425, height: 425 }
  ],
  // Exemplo: { name: 'Nome confirmado', description: 'Descrição confirmada', image: 'assets/images/servico.webp', alt: 'Descrição da foto' }
  services: [],
  // Somente fotos reais fornecidas pela empresa ou publicações autorizadas.
  // Exemplo: { src: 'assets/images/galeria-01.webp', alt: 'Descrição da foto', caption: 'Legenda' }
  gallery: []
};

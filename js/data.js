/* Catálogo principal de Magic Notes. Edita aquí nombres, precios y categorías. */
(() => {
  window.STORE_PRODUCTS = [
  {
    "id": "libreta-scribe",
    "name": "Libreta Scribe",
    "description": "Libreta Scribe disponible en Magic Notes.",
    "price": 25,
    "stock": 999,
    "category": "Cuadernos",
    "tag": [
      "escolar",
      "cuadernos"
    ],
    "available": true
  },
  {
    "id": "libreta-monky",
    "name": "Libreta Monky",
    "description": "Libreta Monky disponible en Magic Notes.",
    "price": 24,
    "stock": 999,
    "category": "Cuadernos",
    "tag": [
      "escolar",
      "cuadernos"
    ],
    "available": true
  },
  {
    "id": "libreta-selecto",
    "name": "Libreta Selecto",
    "description": "Libreta Selecto disponible en Magic Notes.",
    "price": 21,
    "stock": 999,
    "category": "Cuadernos",
    "tag": [
      "escolar",
      "cuadernos"
    ],
    "available": true
  },
  {
    "id": "boligrafos",
    "name": "Bolígrafos",
    "description": "Bolígrafos disponible en Magic Notes.",
    "price": 7,
    "stock": 999,
    "category": "Escritura",
    "tag": [
      "escritura",
      "básicos"
    ],
    "available": true
  },
  {
    "id": "papel-crepe",
    "name": "Papel crepé",
    "description": "Papel crepé disponible en Magic Notes.",
    "price": 8,
    "stock": 999,
    "category": "Papelería",
    "tag": [
      "papel",
      "manualidades"
    ],
    "available": true
  },
  {
    "id": "papel-china",
    "name": "Papel china",
    "description": "Papel china disponible en Magic Notes.",
    "price": 2,
    "stock": 999,
    "category": "Papelería",
    "tag": [
      "papel",
      "manualidades"
    ],
    "available": true
  },
  {
    "id": "abacos",
    "name": "Ábacos",
    "description": "Ábacos disponible en Magic Notes.",
    "price": 15,
    "stock": 999,
    "category": "Accesorios",
    "tag": [
      "escolar",
      "matemáticas"
    ],
    "available": true
  },
  {
    "id": "aros",
    "name": "Aros",
    "description": "Aros disponible en Magic Notes.",
    "price": 18,
    "stock": 999,
    "category": "Accesorios",
    "tag": [
      "escolar"
    ],
    "available": true
  },
  {
    "id": "ciento-hojas-blancas",
    "name": "Ciento de hojas blancas",
    "description": "Ciento de hojas blancas disponible en Magic Notes.",
    "price": 23,
    "stock": 999,
    "category": "Papelería",
    "tag": [
      "papel",
      "hojas"
    ],
    "available": true
  },
  {
    "id": "ciento-hojas-color",
    "name": "Ciento de hojas de color",
    "description": "Ciento de hojas de color disponible en Magic Notes.",
    "price": 40,
    "stock": 999,
    "category": "Papelería",
    "tag": [
      "papel",
      "hojas"
    ],
    "available": true
  },
  {
    "id": "marquilla-50-hojas",
    "name": "Marquilla de 50 hojas",
    "description": "Marquilla de 50 hojas disponible en Magic Notes.",
    "price": 90,
    "stock": 999,
    "category": "Dibujo",
    "tag": [
      "papel",
      "dibujo"
    ],
    "available": true
  },
  {
    "id": "marquilla-30-hojas",
    "name": "Marquilla de 30 hojas",
    "description": "Marquilla de 30 hojas disponible en Magic Notes.",
    "price": 48,
    "stock": 999,
    "category": "Dibujo",
    "tag": [
      "papel",
      "dibujo"
    ],
    "available": true
  },
  {
    "id": "marquilla-20-hojas",
    "name": "Marquilla de 20 hojas",
    "description": "Marquilla de 20 hojas disponible en Magic Notes.",
    "price": 40,
    "stock": 999,
    "category": "Dibujo",
    "tag": [
      "papel",
      "dibujo"
    ],
    "available": true
  },
  {
    "id": "pintura-politec",
    "name": "Pintura Politec",
    "description": "Pintura Politec disponible en Magic Notes.",
    "price": 12.5,
    "stock": 999,
    "category": "Arte",
    "tag": [
      "pintura",
      "arte"
    ],
    "available": true
  },
  {
    "id": "pintura-vinci",
    "name": "Pintura Vinci",
    "description": "Pintura Vinci disponible en Magic Notes.",
    "price": 12.5,
    "stock": 999,
    "category": "Arte",
    "tag": [
      "pintura",
      "arte"
    ],
    "available": true
  },
  {
    "id": "papel-cascaron-1-8",
    "name": "Papel cascarón 1/8",
    "description": "Papel cascarón 1/8 disponible en Magic Notes.",
    "price": 7,
    "stock": 999,
    "category": "Papelería",
    "tag": [
      "papel",
      "manualidades"
    ],
    "available": true
  },
  {
    "id": "papel-cascaron-1-4",
    "name": "Papel cascarón 1/4",
    "description": "Papel cascarón 1/4 disponible en Magic Notes.",
    "price": 12,
    "stock": 999,
    "category": "Papelería",
    "tag": [
      "papel",
      "manualidades"
    ],
    "available": true
  },
  {
    "id": "papel-cascaron-1-2",
    "name": "Papel cascarón 1/2",
    "description": "Papel cascarón 1/2 disponible en Magic Notes.",
    "price": 25,
    "stock": 999,
    "category": "Papelería",
    "tag": [
      "papel",
      "manualidades"
    ],
    "available": true
  },
  {
    "id": "juego-geometrico-shely",
    "name": "Juego geométrico Shely",
    "description": "Juego geométrico Shely disponible en Magic Notes.",
    "price": 90,
    "stock": 999,
    "category": "Dibujo",
    "tag": [
      "geometría",
      "escolar"
    ],
    "available": true
  },
  {
    "id": "regla-transparente",
    "name": "Regla transparente",
    "description": "Regla transparente disponible en Magic Notes.",
    "price": 5,
    "stock": 999,
    "category": "Dibujo",
    "tag": [
      "geometría",
      "escolar"
    ],
    "available": true
  },
  {
    "id": "regla-aluminio",
    "name": "Regla de aluminio",
    "description": "Regla de aluminio disponible en Magic Notes.",
    "price": 20,
    "stock": 999,
    "category": "Dibujo",
    "tag": [
      "geometría",
      "escolar"
    ],
    "available": true
  },
  {
    "id": "regla-flexible",
    "name": "Regla flexible",
    "description": "Regla flexible disponible en Magic Notes.",
    "price": 13,
    "stock": 999,
    "category": "Dibujo",
    "tag": [
      "geometría",
      "escolar"
    ],
    "available": true
  },
  {
    "id": "compas",
    "name": "Compás",
    "description": "Compás disponible en Magic Notes.",
    "price": 45,
    "stock": 999,
    "category": "Dibujo",
    "tag": [
      "geometría",
      "escolar"
    ],
    "available": true
  },
  {
    "id": "transportador",
    "name": "Transportador",
    "description": "Transportador disponible en Magic Notes.",
    "price": 5,
    "stock": 999,
    "category": "Dibujo",
    "tag": [
      "geometría",
      "escolar"
    ],
    "available": true
  }
];
  window.STORE_CATEGORIES = [...new Set(window.STORE_PRODUCTS.map(product => product.category))];
  window.STORE_TAGS = [...new Set(window.STORE_PRODUCTS.flatMap(product => product.tag))];
  window.STORE_FLOWERS = [];
  window.STORE_RATES = {};
})();

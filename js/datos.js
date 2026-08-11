
let productos = [
  {
    id: 1,
    nombre: "Lorraine Charm Ring",
    precio: 80.75,
    precioOferta: 65.00,
    enOferta: true,
    enStock: true,
    coleccion: "Summer",
    imagen: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
    descripcion: "Anillo hecho en oro de 18k con un dije central. Una pieza elegante para cualquier ocasion."
  },
  {
    id: 2,
    nombre: "Celeste Diamond Necklace",
    precio: 320.00,
    precioOferta: null,
    enOferta: false,
    enStock: true,
    coleccion: "Eternal",
    imagen: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    descripcion: "Collar de platino con un diamante en el centro. Elegancia para ocasiones especiales."
  },
  {
    id: 3,
    nombre: "Aria Gold Hoops",
    precio: 145.50,
    precioOferta: 119.00,
    enOferta: true,
    enStock: true,
    coleccion: "Minimal",
    imagen: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
    descripcion: "Aros de oro pulido de 18k. Ligeros y modernos para usar todos los dias."
  },
  {
    id: 4,
    nombre: "Vivienne Pearl Earrings",
    precio: 98.00,
    precioOferta: null,
    enOferta: false,
    enStock: false,
    coleccion: "Heritage",
    imagen: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    descripcion: "Pendientes de perla en oro blanco. Un clasico que nunca pasa de moda."
  },
  {
    id: 5,
    nombre: "Solene Tennis Bracelet",
    precio: 540.00,
    precioOferta: 449.00,
    enOferta: true,
    enStock: true,
    coleccion: "Eternal",
    imagen: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80",
    descripcion: "Pulsera con una linea de diamantes en oro blanco de 18k. Muy sofisticada."
  },
  {
    id: 6,
    nombre: "Margot Signet Ring",
    precio: 72.00,
    precioOferta: null,
    enOferta: false,
    enStock: true,
    coleccion: "Minimal",
    imagen: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80",
    descripcion: "Anillo sello de lineas simples en oro de 18k. Minimalista y con estilo."
  },
  {
    id: 7,
    nombre: "Isabel Sun Pendant",
    precio: 130.00,
    precioOferta: 99.00,
    enOferta: true,
    enStock: true,
    coleccion: "Summer",
    imagen: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=800&q=80",
    descripcion: "Colgante con forma de sol en oro amarillo. Inspirado en el verano."
  },
  {
    id: 8,
    nombre: "Delphine Emerald Ring",
    precio: 410.00,
    precioOferta: null,
    enOferta: false,
    enStock: true,
    coleccion: "Heritage",
    imagen: "https://images.unsplash.com/photo-1602752250015-52934bc45613?auto=format&fit=crop&w=800&q=80",
    descripcion: "Anillo con esmeralda y diamantes en oro blanco. Estilo clasico."
  },
  {
    id: 9,
    nombre: "Nova Layered Necklace",
    precio: 165.00,
    precioOferta: null,
    enOferta: false,
    enStock: false,
    coleccion: "Minimal",
    imagen: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    descripcion: "Collar de varias capas en oro fino. Un accesorio moderno."
  },
  {
    id: 10,
    nombre: "Colette Drop Earrings",
    precio: 210.00,
    precioOferta: 175.00,
    enOferta: true,
    enStock: true,
    coleccion: "Eternal",
    imagen: "https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&w=800&q=80",
    descripcion: "Pendientes largos con diamantes. Para las noches mas elegantes."
  },
  {
    id: 11,
    nombre: "Amelie Stacking Bands",
    precio: 88.00,
    precioOferta: null,
    enOferta: false,
    enStock: true,
    coleccion: "Summer",
    imagen: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    descripcion: "Set de tres anillos para apilar en tonos de oro. Combinalos a tu gusto."
  },
  {
    id: 12,
    nombre: "Rosalind Ruby Pendant",
    precio: 295.00,
    precioOferta: 249.00,
    enOferta: true,
    enStock: true,
    coleccion: "Heritage",
    imagen: "https://images.unsplash.com/photo-1608042314453-ae338d80c427?auto=format&fit=crop&w=800&q=80",
    descripcion: "Colgante con un rubi en oro amarillo de 18k. Color intenso y clasico."
  }
];

let colecciones = [
  {
    nombre: "Summer",
    titulo: "Summer",
    descripcion: "Piezas luminosas inspiradas en el sol y el brillo del oro de 18k.",
    historia: "La coleccion Summer nace de los atardeceres dorados del Mediterraneo. Cada pieza captura la luz calida del verano en oro de 18k pulido a mano.",
    imagen: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80"
  },
  {
    nombre: "Eternal",
    titulo: "Eternal",
    descripcion: "Diamantes atemporales para los momentos que duran para siempre.",
    historia: "Eternal celebra el amor duradero. Diamantes de talla brillante en platino, pensados para acompanar las historias de toda una vida.",
    imagen: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    nombre: "Minimal",
    titulo: "Minimal",
    descripcion: "Lineas puras y elegancia simple para el dia a dia.",
    historia: "Minimal es un ejercicio de simpleza. Formas geometricas depuradas en oro blanco, para quienes encuentran lujo en lo sencillo.",
    imagen: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80"
  },
  {
    nombre: "Heritage",
    titulo: "Heritage",
    descripcion: "Disenos clasicos que rinden homenaje a la joyeria tradicional.",
    historia: "Heritage recupera tecnicas de orfebreria del siglo XIX. Piezas labradas con filigrana y piedras de color que evocan las joyas de familia.",
    imagen: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1200&q=80"
  }
];


let testimonios = [
  { nombre: "Sophia", ciudad: "Paris", texto: "La calidad de mi anillo supero mis expectativas. Se siente como una joya de familia." },
  { nombre: "Marcus", ciudad: "Singapur", texto: "Compre el collar para mi esposa y todo fue impecable, el empaque y la pieza." },
  { nombre: "Valentina", ciudad: "Milan", texto: "Uso mis aros todos los dias y siempre recibo cumplidos. Darling es lujo discreto." }
];

// Attendre que le DOM soit complètement chargé avant d'exécuter le code
document.addEventListener('DOMContentLoaded', function() {

  // ===========================
  // 1. CHARGEMENT DYNAMIQUE DES IMAGES DES MINIATURES
  // ===========================

  // Tableau contenant les informations des 4 miniatures à charger
  const thumbnails = [
    {
      id: 'thumb-blanc-front',
      src: 'thumb-blanc-front.jpg',
      mainImage: 'front-blanc.jpg',
      alt: 'image front blanc'
    },
    {
      id: 'thumb-blanc-back',
      src: 'thumb-blanc-back.jpg',
      mainImage: 'back-blanc.jpg',
      alt: 'image back blanc'
    },
    {
      id: 'thumb-bleu-front',
      src: 'thumb-bleu-front.jpg',
      mainImage: 'front-bleu.jpg',
      alt: 'image front bleu'
    },
    {
      id: 'thumb-bleu-back',
      src: 'thumb-bleu-back.jpg',
      mainImage: 'back-bleu.jpg',
      alt: 'image back bleu'
    }
  ];

  console.log('Chargement des miniatures...');

  // Charger dynamiquement les images des miniatures à partir du tableau
  thumbnails.forEach(function(thumb) {
    const thumbnailElement = document.getElementById(thumb.id);
    if (thumbnailElement) {
      thumbnailElement.src = thumb.src;
      console.log('Miniature chargée:', thumb.id, '→', thumb.src);
    } else {
      console.error('Élément non trouvé:', thumb.id);
    }
  });

  // Initialiser l'image principale avec la première image du tableau
  const mainImage = document.getElementById('main-image');
  if (mainImage) {
    mainImage.src = thumbnails[0].mainImage;
    mainImage.alt = thumbnails[0].alt;
    console.log('Image principale initialisée:', thumbnails[0].mainImage);
  }

  // ===========================
  // 2. SURVOL DES MINIATURES
  // ===========================

  // Lorsqu'on survole une miniature (hover), l'image correspondante doit s'afficher dans la zone principale

  console.log('Configuration des événements de survol...');

  // Parcourir le tableau pour ajouter les événements de survol
  thumbnails.forEach(function(thumb) {
    const thumbnailElement = document.getElementById(thumb.id);
    
    if (thumbnailElement && mainImage) {
      thumbnailElement.addEventListener('mouseover', function() {
        mainImage.src = thumb.mainImage;
        mainImage.alt = thumb.alt;
        console.log('Survol:', thumb.id, '→', thumb.mainImage);
      });
    }
  });

  // ===========================
  // 3. SÉLECTION DE LA COULEUR (CLIC)
  // ===========================

  // Lorsqu'on clique sur l'image du produit blanc ou bleu,
  // le prix et la couleur doivent être mis à jour

  console.log('Configuration de la sélection de couleur...');

  const colorCards = document.querySelectorAll('.color-card');
  const priceElement = document.getElementById('price');
  const selectedColorElement = document.getElementById('selected-color');

  console.log('Nombre de cartes de couleur trouvées:', colorCards.length);

  colorCards.forEach(function(card, index) {
    card.addEventListener('click', function() {
      // Retirer la classe active de toutes les cartes
      colorCards.forEach(function(c) {
        c.classList.remove('active');
      });
      
      // Ajouter la classe active à la carte cliquée
      card.classList.add('active');
      
      if (index === 0) {
        // Produit blanc
        priceElement.textContent = '3000 FCFA';
        selectedColorElement.textContent = 'Blanc';
        console.log('Couleur sélectionnée: Blanc, 3000 FCFA');
      } else if (index === 1) {
        // Produit bleu
        priceElement.textContent = '3500 FCFA';
        selectedColorElement.textContent = 'Bleu';
        console.log('Couleur sélectionnée: Bleu, 3500 FCFA');
      }
    });
  });

  // ===========================
  // 4. SÉLECTION DE LA TAILLE (DOUBLE-CLIC)
  // ===========================

  // Lorsqu'on double-clique sur une taille (XS, S, M, L, XL, 2XL),
  // la taille choisie doit s'afficher dans #selected-size

  console.log('Configuration de la sélection de taille...');

  const sizeElements = document.querySelectorAll('.size');
  const selectedSizeElement = document.getElementById('selected-size');

  console.log('Nombre de tailles trouvées:', sizeElements.length);

  sizeElements.forEach(function(sizeElement) {
    sizeElement.addEventListener('dblclick', function() {
      // Mettre à jour la taille sélectionnée
      selectedSizeElement.textContent = sizeElement.textContent;
      console.log('Taille sélectionnée:', sizeElement.textContent);
      
      // Optionnel: ajouter un feedback visuel
      sizeElements.forEach(function(s) {
        s.classList.remove('active');
      });
      sizeElement.classList.add('active');
    });
  });

  // ===========================
  // 5. AJOUTER AU PANIER
  // ===========================

  // Lorsqu'on clique sur le bouton "Ajouter au panier",
  // afficher une boîte alert() avec les informations du produit

  console.log('Configuration du bouton panier...');

  const addCartButton = document.getElementById('add-cart');

  if (addCartButton) {
    addCartButton.addEventListener('click', function() {
      // Récupérer les informations du produit
      const productName = document.getElementById('product-title').textContent;
      const selectedColor = selectedColorElement.textContent;
      const selectedSize = selectedSizeElement.textContent;
      const selectedPrice = priceElement.textContent;
      
      // Afficher une alerte avec les détails du produit
      const message = 'Produit : ' + productName + '\nCouleur : ' + selectedColor + '\nTaille : ' + selectedSize + '\nPrix : ' + selectedPrice;
      
      alert(message);
      console.log('Ajout au panier:', message);
    });
  }

  console.log('Script initialisé avec succès!');
  console.log('Tableau des miniatures:', thumbnails);
});
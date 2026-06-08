const catalog = [
      { title: 'Butterfly Bracelet', img: './Image/Bracelet/1.jpg', price: '$24.99', cat: 'bracelet', badge: 'New Arrival', reviews: '250 sold' },
      { title: 'Floral Butterfly Bracelet', img: './Image/Bracelet/2.png', price: '$24.99', cat: 'bracelet', badge: 'Trending', reviews: '250 sold' },
      { title: 'Elegant Necklaces Collection', img: './Image/Necklece/9.PNG', price: '$38.00', cat: 'necklace', badge: 'New Arriival', reviews: '125 sold' },
      { title: 'Möbius Bow Bell Bracelet', img: './Image/Bracelet/3.jpg', price:'$23.89', cat: 'bracelet', badge:'Trending',reviews:'500 sold'},
      { title: 'Sweet Star-Encircled Butterfly Necklace',img: './Image/Necklece/11.jpg', price:'$21.99', cat: 'necklece', badge:'New Arrival',reviews:'300 sold'},
      { title:'High-End Acetate Butterfly Hair Clip', img: './Image/Hairclip/35.jpg', price: '$3.90', cat: 'hairclip', badge: 'New Arrival', reviews: '32 sold' },
      { title: 'Aesthetic Hairclip Bundle', img: './Image/Hairclip/30.png', price: '$12.00', cat: 'hairclip', badge: 'New Arrival', reviews: '32 sold' },
      { title:'Bow hair clip', img: './Image/Hairclip/40.jpg', price: '$2.80', cat: 'hairclip', badge: 'New Arrival',reviews: '10 sold'},
      { title: 'Rose moon Necklace', img:'./Image/Necklece/moon.PNG', price:'$22.99', cat:'necklace', badge:'',reviews:'80 sold'},

    
      { title:'Star Kitten Claw Bone Bracelet', img: './Image/Bracelet/4.jpg', price:'$22.99', cat: 'bracelet', badge:'',reviews:'100 sold'},
      { title: 'Heart-Pounding', img: './Image/Necklece/12.png', price: '$25.00', cat: 'necklace', badge: '', reviews: '100 sold' },
      { title:'Shark Clip Large Elegant' , img: './Image/Hairclip/38.jpg', price: '$2.90', cat: 'hairclip', badge: '',reviews: '9 sold'},
      { title: 'Silver Star Necklace', img: './Image/Necklece/13.PNG', price: '$25.00', cat: 'necklace', badge: '', reviews: '100 sold' },
      { title:'Shark Clip Bow' , img: './Image/Hairclip/33.jpg', price: '$2.90', cat: 'hairclip', badge: '',reviews: '10 sold'},

      { title:'Crystal Bracelet, Forest Style, Sweet', img: './Image/Bracelet/5.jpg', price:'$20.99', cat: 'bracelet', badge:'',reviews:'100 sold'},
       { title: 'Butterfly Wind Chime Tassel Hair Clip Hair Accessory with Diamonds', img: './Image/Hairclip/28.jpg', price: '$6.00', cat: 'hairclip', badge: '', reviews: '12 sold' },
      { title:'Crystal Friendship Bracelet', img: './Image/Bracelet/6.jpg', price:'$25.99', cat: 'bracelet', badge:'Tending',reviews:'300 sold'},
      { title: 'Beating Heart Double Necklace',img: './Image/Necklece/14.jpg', price:'$23.99', cat: 'necklace', badge:'Tending',reviews:'300 sold'},

      { title:'Valley Lily Leaf Bracelet', img: './Image/Bracelet/7.jpg', price:'$22.50', cat: 'bracelet', badge:'',reviews:'90 sold'},
      { title:'Milk Lust Frosted Star Bracelet', img: './Image/Bracelet/8.jpg', price:'$23.50', cat: 'bracelet', badge:'Trending',reviews:'180 sold'},

      { title: 'Elegant Bow and Heart Necklaces Collection', img: './Image/Necklece/bow.jpeg', price: '$23.00', cat: 'necklace', badge: '', reviews: '132 sold' },
      { title: 'Eight-Pointed Star Necklace', img: './Image/Necklece/10.jpg', price: '$25.00', cat: 'necklace', badge: '', reviews: '124 sold' },

      { title: 'Twin Star Necklace',img: './Image/Necklece/15.png', price:'$23,99', cat: 'necklece', badge:'New Arrival',reviews:'300 sold'},
      { title: 'Ceramic Beaded Rope Fortune Necklace',img: './Image/Necklece/17.png', price:'$23.99', cat: 'necklece', badge:'',reviews:'300 sold'},

      { title: 'Hairpin Set Cute Pearl 6-Piece Set', img: './Image/Hairclip/20.jpg', price: '$1.25', cat: 'hairclip', badge: '', reviews: '14 sold' },
      { title: 'Star Necklace Handmade', img:'./Image/Necklece/16.jpg', price:'$23.89', cat:'necklace', badge:'',reviews:'80 sold'},

      { title: 'Girls Hairpin Big Bow/Streamer Half-Tied Hairpin', img: './Image/Hairclip/22.jpg', price: '$1.25', cat: 'hairclip', badge: '', reviews: '14 sold' },
      { title: 'Elegant Swarovski Necklace',img: './Image/Necklece/swan.jpeg', price:'$24.99', cat: 'necklece', badge:'',reviews:'300 sold'},

      { title: 'Star Gradient Hairpin Sweet and Cool', img: './Image/Hairclip/25.jpg', price: '$1.25', cat: 'hairclip', badge: '', reviews: '14 sold' },

      { title: 'Beaded Pearl Charm Bracelet', img: './Image/Bracelet/2.png', price: '$2.50', cat: 'bracelet', badge: '', reviews: '45 sold' },
      { title: 'Y2k Hairpin', img: './Image/Hairclip/y2k.jpeg', price: '$3.10', cat: 'hairclip', badge: '', reviews: '17 sold' },
      { title: 'Aesthetic Tulip Hair Tie', img: './Image/Hairtie/36.jpg', price: '$4.50', cat: 'hairtie', badge: 'Hot Sale', reviews: '98 sold' },
      { title:'Cross-Border Summer Style Sweet Frangipani Hair Clip Set, Back of the Head Hair Clip', img: './Image/Hairclip/26.jpg', price: '$4.50', cat: 'hairclip', badge: '', reviews: '68 sold' },
      { title: 'Lace Hair Ring Cute and Creamy Sweet', img: './Image/Hairtie/37.png', price: '$6.00', cat: 'hairtie', badge: '', reviews: '54 sold' },
      { title: 'Mesmerising Jewellery Bracelet', img: './Image/Bracelet/m.jpeg', price: '$21.99', cat: 'bracelet', badge: '', reviews: '168 sold' },
      { title: 'Butterfly Hairpin', img: './Image/Hairclip/b.jpeg', price: '$3.25', cat: 'hairclip', badge: '', reviews: '19 sold' },


    ];

    let activeCategory = 'all';
    window.onload = function() {
      renderProducts(catalog);
    };
    function toggleMenu(forceClose = false) {
      const mobileMenu = document.getElementById('mobile-menu');
      const hamburgerIcon = document.getElementById('hamburger-icon');
      const closeIcon = document.getElementById('close-icon');

      if (mobileMenu.classList.contains('hidden') && !forceClose) {
        mobileMenu.classList.remove('hidden');
        hamburgerIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
        hamburgerIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
      }
    }
    function renderProducts(productsList) {
      const displayGrid = document.getElementById('catalog-products-grid');
      const emptyState = document.getElementById('empty-search-state');
      displayGrid.innerHTML = '';

      if (productsList.length === 0) {
        emptyState.classList.remove('hidden');
        return;
      }
      emptyState.classList.add('hidden');

      productsList.forEach(item => {
        let badgeSpan = item.badge ? `<span class="absolute top-3 left-3 z-10 rounded-full bg-gray-900 px-2.5 py-1 text-xs font-semibold text-white tracking-wide">${item.badge}</span>` : '';
        
        const cardHtml = `
          <div onclick="showProduct('${item.title}', '${item.img}', '${item.price}', '${item.cat}')" class="group flex flex-col overflow-hidden rounded-xl bg-white border border-gray-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer">
            <div class="aspect-square w-full overflow-hidden bg-gray-50 relative">
              ${badgeSpan}
              <img src="${item.img}" alt="${item.title}" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" onerror="this.src='https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500'"/>
            </div>
            <div class="flex flex-grow flex-col p-5">
              <div class="mb-2 flex flex-col justify-between">
                <h3 class="text-md font-bold tracking-tight text-gray-900 line-clamp-2">${item.title}</h3>
                <span class="text-sm font-semibold text-pink-600 mt-1">${item.price}</span>
              </div>
              <div class="mb-4 flex items-center gap-1">
                <span class="text-xs text-gray-400 font-medium">${item.reviews}</span>
              </div>
              <button class="mt-auto w-full text-center rounded-lg border border-pink-500 px-4 py-2 text-sm font-medium text-pink-600 transition-colors duration-300 group-hover:bg-pink-500 group-hover:text-white">View Details</button>
            </div>
          </div>
        `;
        displayGrid.innerHTML += cardHtml;
      });
    }
    function filterProducts() {
      const searchVal = document.getElementById('search-input').value.toLowerCase();
      
      const filtered = catalog.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchVal) || item.cat.toLowerCase().includes(searchVal);
        const matchesCategory = (activeCategory === 'all' || item.cat === activeCategory);
        return matchesSearch && matchesCategory;
      });

      renderProducts(filtered);
    }

    function setCategoryFilter(category) {
      activeCategory = category;
      
      document.querySelectorAll('.cat-pill').forEach(btn => {
        btn.classList.remove('bg-pink-500', 'text-white');
        btn.classList.add('bg-white', 'border', 'border-gray-200');
      });

      const activeBtn = document.getElementById(`cat-${category}`);
      activeBtn.classList.remove('bg-white', 'border', 'border-gray-200');
      activeBtn.classList.add('bg-pink-500', 'text-white');

      filterProducts();
    }
    function showProduct(title, imgSrc, price, category) {
      document.getElementById('pdp-title').innerText = title;
      document.getElementById('pdp-main-image').src = imgSrc;
      document.getElementById('pdp-price').innerText = price;
      document.getElementById('pdp-btn-price').innerText = price;
      document.getElementById('pdp-mobile-btn-price').innerText = price;

      const relatedGrid = document.getElementById('related-products-grid');
      relatedGrid.innerHTML = '';
      
      let matches = catalog.filter(item => item.title !== title && item.cat === category);
      if(matches.length === 0) matches = catalog.filter(item => item.title !== title);

      matches.slice(0, 8).forEach(item => {
        relatedGrid.innerHTML += `
          <div onclick="showProduct('${item.title}', '${item.img}', '${item.price}', '${item.cat}')" class="cursor-pointer group">
            <img src="${item.img}" class="aspect-square object-cover w-full rounded-xl bg-gray-100 transition duration-300 group-hover:opacity-90" onerror="this.src='https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500'" />
            <p class="mt-2 text-xs font-bold text-gray-700 line-clamp-1">${item.title}</p>
            <p class="text-xs font-extrabold text-pink-600">${item.price}</p>
          </div>
        `;
      });

      document.getElementById('main-store-page').classList.add('hidden');
      document.getElementById('product-page').classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function goBackHome() {
      document.getElementById('product-page').classList.add('hidden');
      document.getElementById('main-store-page').classList.remove('hidden');
    }

    function triggerAction(message) {
      alert(message);
    }
  

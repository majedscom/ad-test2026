function createCard(ad) {
  const card = document.createElement('article');
  card.className = 'listing-card';

  const image = document.createElement('img');
  image.src = ad.image;
  image.alt = ad.alt;

  const title = document.createElement('h2');
  title.className = 'listing-title';
  title.textContent = ad.title;

  const price = document.createElement('p');
  price.className = 'listing-price';
  price.textContent = ad.price;

  const city = document.createElement('p');
  city.className = 'listing-city';
  city.textContent = ad.city;

  const contact = document.createElement('button');
  contact.type = 'button';
  contact.className = 'listing-contact';
  contact.textContent = 'تواصل مع المعلن';

  card.append(image, title, price, city, contact);
  return card;
}

function showError(grid) {
  const message = document.createElement('p');
  message.setAttribute('role', 'alert');
  message.textContent = 'تعذّر تحميل الإعلانات، حاول تحديث الصفحة';
  grid.replaceChildren(message);
}

function renderAds(grid, ads) {
  if (ads.length === 0) {
    const message = document.createElement('p');
    message.textContent = 'لا توجد إعلانات مطابقة';
    grid.replaceChildren(message);
    return;
  }
  grid.replaceChildren(...ads.map(createCard));
}

function filterAds(ads, query) {
  const text = query.trim().toLowerCase();
  return ads.filter((ad) => ad.title.toLowerCase().includes(text));
}

async function loadAds() {
  const grid = document.querySelector('.listing-grid');
  if (!grid) {
    return;
  }

  try {
    const response = await fetch('ads.json');
    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }
    const ads = await response.json();
    if (!Array.isArray(ads)) {
      throw new Error('ads.json must contain an array');
    }
    renderAds(grid, ads);

    const searchInput = document.querySelector('#search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        renderAds(grid, filterAds(ads, searchInput.value));
      });
    }
  } catch (error) {
    console.error(error);
    showError(grid);
  }
}

loadAds();

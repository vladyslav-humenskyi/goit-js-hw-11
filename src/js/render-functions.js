import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const lightbox = GLightbox({
  selector: '.gallery-link',
  loop: true,
});

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

const escapeAttr = value =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

export function createGallery(images) {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => {
        return `<li class="gallery-item">
                <a class="gallery-link" href="${largeImageURL}" data-description="${escapeAttr(tags)}">
                    <img
                    class="gallery-image"
                    src="${webformatURL}"
                    alt="${escapeAttr(tags)}"
                    />
                </a>
                <div class="info">
                    <p class="info-item"><span class="info-label">Likes</span>${likes}</p>
                    <p class="info-item"><span class="info-label">Views</span>${views}</p>
                    <p class="info-item"><span class="info-label">Comments</span>${comments}</p>
                    <p class="info-item"><span class="info-label">Downloads</span>${downloads}</p>
                </div>
            </li>`;
      }
    )
    .join('');

  gallery.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
}

export function clearGallery() {
  gallery.innerHTML = '';
}

export function showLoader() {
  loader.classList.remove('is-hidden');
}

export function hideLoader() {
  loader.classList.add('is-hidden');
}

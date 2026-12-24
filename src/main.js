import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api';
import {
  clearGallery,
  showLoader,
  hideLoader,
  createGallery,
} from './js/render-functions';

const btn = document.querySelector('.btn');
const form = document.querySelector('.form');

const handleSubmit = event => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const query = formData.get('search-text').trim();

  clearGallery();

  if (query === '') {
    iziToast.warning({
      message: 'Please enter a search query.',
      position: 'topRight',
    });
    return;
  }

  btn.disabled = true;
  showLoader();
  getImagesByQuery(query)
    .then(({ hits }) => {
      if (hits.length === 0) {
        iziToast.error({
          message:
            'Sorry, there are no images matching your search query. Please, try again!',
          position: 'topRight',
        });
        return;
      }

      createGallery(hits);
    })
    .catch(error => {
      iziToast.error({
        title: 'Error',
        message: error.message,
        position: 'topRight',
      });
    })
    .finally(() => {
      hideLoader();
      btn.disabled = false;
    });
};

form.addEventListener('submit', handleSubmit);

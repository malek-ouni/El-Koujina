document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  renderNavbar('add');
  requireAuth();

  const form = document.getElementById('recipe-form');
  const messageId = 'recipe-message';
  const imageUrlInput = document.getElementById('image_url');
  const imageFileInput = document.getElementById('image_file');
  const imagePreviewWrap = document.getElementById('image-preview-wrap');
  const imagePreview = document.getElementById('image-preview');
  const maxImageSize = 2 * 1024 * 1024;
  let uploadedImageData = '';

  function showPreview(src) {
    if (!src) {
      imagePreviewWrap.style.display = 'none';
      imagePreview.removeAttribute('src');
      return;
    }

    imagePreviewWrap.style.display = 'block';
    imagePreview.src = src;
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Impossible de lire le fichier image.'));
      reader.readAsDataURL(file);
    });
  }

  imageFileInput.addEventListener('change', async () => {
    const file = imageFileInput.files?.[0];
    if (!file) {
      uploadedImageData = '';
      showPreview(imageUrlInput.value.trim());
      return;
    }

    if (file.size > maxImageSize) {
      imageFileInput.value = '';
      uploadedImageData = '';
      showMessage(messageId, 'Image trop lourde (max 2 MB).', 'error');
      return;
    }

    try {
      uploadedImageData = await fileToDataUrl(file);
      showPreview(uploadedImageData);
      showMessage(messageId, 'Image importee avec succes.', 'success');
    } catch (error) {
      uploadedImageData = '';
      showMessage(messageId, error.message, 'error');
    }
  });

  imageUrlInput.addEventListener('input', () => {
    if (!uploadedImageData) {
      showPreview(imageUrlInput.value.trim());
    }
  });

  const params = new URLSearchParams(window.location.search);
  const editId = Number(params.get('edit'));

  if (editId) {
    document.getElementById('form-title').textContent = 'Modifier une recette';

    const recipe = getRecipeById(editId);
    if (!recipe) {
      showMessage(messageId, 'Recette introuvable.', 'error');
      return;
    }

    document.getElementById('title').value = recipe.title;
    imageUrlInput.value = recipe.image_url && recipe.image_url.startsWith('data:image') ? '' : recipe.image_url || '';
    uploadedImageData = recipe.image_url && recipe.image_url.startsWith('data:image') ? recipe.image_url : '';
    showPreview(uploadedImageData || imageUrlInput.value.trim());
    document.getElementById('ingredients').value = recipe.ingredients;
    document.getElementById('steps').value = recipe.steps;
    document.getElementById('prep_time').value = recipe.prep_time;
    document.getElementById('difficulty').value = recipe.difficulty;
    document.getElementById('category').value = recipe.category;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const payload = {
      title: document.getElementById('title').value,
      image_url: uploadedImageData || imageUrlInput.value || '',
      ingredients: document.getElementById('ingredients').value,
      steps: document.getElementById('steps').value,
      prep_time: Number(document.getElementById('prep_time').value),
      difficulty: document.getElementById('difficulty').value,
      category: document.getElementById('category').value
    };

    try {
      if (editId) {
        updateRecipe(editId, payload);
        showMessage(messageId, 'Recette modifiee avec succes.', 'success');
      } else {
        createRecipe(payload);
        showMessage(messageId, 'Recette ajoutee avec succes.', 'success');
      }

      setTimeout(() => {
        window.location.href = './recettes.html';
      }, 700);
    } catch (error) {
      showMessage(messageId, error.message, 'error');
    }
  });
});

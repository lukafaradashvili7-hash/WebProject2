let catalog = () => {
  if (document.getElementById('categories').value == 'hats') {
    document.getElementById('hat').style.display = 'flex';
    document.getElementById('sword').style.display = 'none';
  } else {
    document.getElementById('sword').style.display = 'flex';
    document.getElementById('hat').style.display = 'none';
  }
};

document.getElementById('categories').addEventListener('change', catalog);

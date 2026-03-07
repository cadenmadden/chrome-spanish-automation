document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('search').addEventListener('click', searchWord);
  document.getElementById('word').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') searchWord();
  });
  
  function searchWord() {
    const word = document.getElementById('word').value.trim();
    if (!word) return;

    chrome.runtime.sendMessage({ action: 'searchWord', word: word });
  }
});
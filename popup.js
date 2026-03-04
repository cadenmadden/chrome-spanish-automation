document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('search').addEventListener('click', searchWord);
  document.getElementById('word').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') searchWord();
  });
  
  function searchWord() {
    const word = document.getElementById('word').value.trim();
    if (!word) return;

    const urls = [
      `https://es.wiktionary.org/wiki/${encodeURIComponent(word)}`,
      `https://www.google.es/search?tbm=isch&q=${encodeURIComponent(word)}`,
      `https://es.forvo.com/search/${encodeURIComponent(word)}/#es`,
      `https://www.linguee.com/english-spanish/search?source=spanish&query=${encodeURIComponent(word)}`
    ];

    chrome.storage.local.get(['searchTabIds'], function(result) {
      let oldTabIds = result.searchTabIds || [];
      

      oldTabIds.forEach(tabId => {
        if (tabId) {
          chrome.tabs.remove(tabId);
        }
      });


      let newTabIds = [];
      urls.forEach((url, index) => {
        chrome.tabs.create({
          url: url,
          active: (index === 0)
        }, function(newTab) {
          newTabIds[index] = newTab.id;

          if (index === urls.length - 1) {
            chrome.storage.local.set({ searchTabIds: newTabIds });
          }
        });
      });
    });
  }
});
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.url && changeInfo.url.includes("youtube.com/watch")) {
    const queryParameters = changeInfo.url.split("?")[1];
    const urlParameters = new URLSearchParams(queryParameters);

    chrome.tabs.sendMessage(tabId, {
      type: "NEW",
      videoId: urlParameters.get("v"),
    }).catch(err => {
      // Gracefully catch the error if the receiving end does not exist yet.
      // This is expected during initial page load before content script injection.
      console.info("Receiver not ready yet for NEW message:", err.message);
    });
  }
});
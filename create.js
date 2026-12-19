
function getVideo() {
  return document.querySelector("video");
}

function getVideoId() {
  return new URLSearchParams(window.location.search).get("v");
}

function getVideoInfo() {
  const video = getVideo();

  return {
    videoId: getVideoId(),
    title: document.title.replace(" - YouTube", ""),
    currentTime: video ? video.currentTime : 0,
    duration: video ? video.duration : 0
  };
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "GET_VIDEO_INFO") {
    sendResponse(getVideoInfo());
    return true;
  }

  if (message.action === "SEEK_VIDEO") {
    const video = getVideo();

    if (video) {
      video.currentTime = Math.max(0, message.time);
      sendResponse({ success: true });
    } else {
      sendResponse({ success: false });
    }

    return true;
  }
});

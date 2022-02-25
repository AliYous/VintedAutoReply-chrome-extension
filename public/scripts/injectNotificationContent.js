// eslint-disable-next-line no-undef
chrome.runtime.onMessage.addListener(async function (
  request,
  sender,
  sendResponse
) {
  console.log(request);
  if (request.msg == "sendingMessageTo") {
  }
});

// const notifBoxes = document.querySelectorAll(
//   "[data-testid=user-notification-item]"
// );
// console.log(notifBoxes);
// notifBoxes.forEach((notifLinkTag) => {
//   console.log(notifLinkTag);
//   const injectElem = document.createElement("div");
//   injectElem.style["position"] = "absolute";
//   injectElem.style["color"] = "black";
//   injectElem.style["left"] = "-10rem";
//   injectElem.style["top"] = "auto";
//   injectElem.style["bottom"] = "auto";
//   injectElem.innerHTML = "EN COURS ...";

//   const notifDiv = notifLinkTag.firstChild;
//   notifDiv.prepend(injectElem);
// });

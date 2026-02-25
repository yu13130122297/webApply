// background.js - 后台脚本，点击图标打开侧边栏

chrome.action.onClicked.addListener((tab) => {
  // 打开当前标签页的侧边栏
  chrome.sidePanel.open({ windowId: tab.windowId });
});

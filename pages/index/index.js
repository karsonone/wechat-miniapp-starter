Page({
  data: {
    title: "你好，微信小程序！",
    description: "你的第一個小程序專案已經啟動。",
    count: 0
  },
  handleTap() {
    this.setData({ count: this.data.count + 1 });
  }
});

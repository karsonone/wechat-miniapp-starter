Page({
  data: {
    buttonText: '點擊測試互動'
  },

  handleTap() {
    this.setData({
      buttonText: '成功！按鈕運作正常'
    });
  }
});

// 設定ファイル。合言葉はここに書かない（各端末の最初の画面で入力する）
window.APP_CONFIG = {
  // GAS ウェブアプリの URL（末尾 /exec）。空のままだと「デモ（試し用）」で動きます
  API_URL: 'https://script.google.com/macros/s/AKfycbzr_6oS3Q8TBnNkRooWR9GD-xcIIwmQh2XmiPopKrlKtZ2LKI53v2GY77Yojbd8uPq9/exec',
  // 画面の既定値（各端末の「⚙設定」で変えられます）
  // コピーのスプシにつないでいる間は true（画面に「テスト環境」と出る）
  TEST: true,
  DEFAULTS: { sound: true, vibrate: true, camera: true, theme: '#1a73e8', big: false }
};

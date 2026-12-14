# 台灣智慧科技國際學會官網

Taiwan International Association for Intelligent Technology

直接用瀏覽器開啟 [docs/index.html](docs/index.html) 即可預覽。網站使用 HTML、CSS、本機圖片與少量原生 JavaScript，可直接在 GitHub Pages 運作。

## 內容維護

- 宗旨、任務、組織與入會資訊依提供的章程整理。章程載明 2026 年 9 月 22 日由第一屆第一次會員大會通過，提供的版本中主管機關備查文號欄位留白。若要公開章程全文，請使用確認後的獨立版本。
- 名單與職稱來自第一屆理監事簡歷冊。首頁刊載姓名、學會職務及專業身分，理事長卡片另使用提供的照片。入會申請書及其他個人照片待確認。
- 林峯鈺為學會主要聯絡人，首頁「聯絡方式」同時列出會務聯絡職務。對外地址、電話、傳真與信箱可從主選單、入會資訊及頁尾前往。
- 常務理事姓名採彰化師大公開報導的「黃志雄」。林峯鈺的公司名稱及謝錫煌的任職校名依校方公開資料校對。陳昌隆的任職公司、會務人員與理事長的補充經歷依網站修正稿更新。 [彰化師大成立報導](https://www.ncue.edu.tw/p/406-1000-35161,r93.php?Lang=zh-tw) · [彰化師大校友總會](https://alumni.ncue.edu.tw/p/404-1017-4643.php) · [國立勤益科技大學工業工程與管理系](https://ie.ncut.edu.tw/content.php?key=A4L7BX9JBJ)
- 博士班感恩餐會的活動資訊與邀請函在首頁與活動頁皆可查看，臺灣時間 2026 年 12 月 30 日起自動歸入「活動紀事」，並標示為邀請函存檔。若餐會改期，請同步更新兩頁的活動時間與歸檔日期。成立與捐助紀事及理事長傑出校友資訊另有校方報導供查閱。 [彰化師大校友新聞](https://www.ncue.edu.tw/p/406-1000-35161,r93.php?Lang=zh-tw) · [彰化師大企管系榮譽榜](https://www.ba.ncue.edu.tw/?aid=104&iid=217&page_name=detail&pid=0)
- 頁首、首屏與分頁圖示使用提供的 TIAIT 字標。英文會名依橫式標誌與邀請函使用 `Taiwan International Association for Intelligent Technology`。
- 網址分享圖片位於 `docs/assets/tiait-share.jpg`。如更換正式網址，請同步更新三頁的 canonical，以及首頁的 `og:url` 和 `og:image`。
- 首圖與網址分享圖使用依網站修正稿視覺方向製作的藍色數位地球。歷史版本的台北夜景由 Zion C 攝影，依 Unsplash 授權使用。 [照片](https://unsplash.com/photos/illuminated-taipei-101-skyscraper-stands-tall-in-a-night-cityscape-FYlfVC5As5I)
- [學會活動](docs/activities.html)刊載提供的餐會邀請函、成立大會邀請卡正面及現場照片。[年度工作計畫](docs/work-plan.html)依兩年度工作計畫整理，日期保留計畫中的預定狀態。

## GitHub Pages

將 `docs/` 作為發布來源，在儲存庫的 **Settings → Pages** 選擇 **Deploy from a branch**，設定 `master` 分支與 `/docs` 目錄。

`resource/` 保存原始資料，含理監事聯絡欄位，已列入 `.gitignore`。上傳時只提交網站、README 與忽略規則，並確認原始資料未被納入儲存庫。

若要使用 `https://<帳號>.github.io/`，請將儲存庫命名為 `<帳號>.github.io`。若使用 `tiait` 等專案名稱，預設網址會是 `https://<帳號>.github.io/tiait/`。 [GitHub Pages 發布來源設定](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

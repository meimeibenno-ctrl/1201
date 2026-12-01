# 創意發生所｜文創設計系網站

一個以 HTML、CSS、JavaScript 製作的響應式系所介紹與學生作品展示網站。無需安裝套件或建置步驟，可直接在瀏覽器開啟 `index.html` 預覽。網站內的系所名稱、學生姓名、得獎資訊、作品與聯絡信箱皆為假想示範資料，方便預覽與修改。

## 榮譽牆管理

開啟 `app.js`，編輯最上方的 `works` 陣列。每件作品包含作品名稱、作者、年份、分類、搜尋關鍵字、展示文字、色彩與獲獎標記。分類選項為「視覺設計」、「品牌企劃」、「地方創生」、「影像敘事」。加入資料後會自動出現在榮譽牆，訪客可以依分類篩選，或搜尋標題、作者、年份與關鍵字。榮譽牆目前使用虛構的作品與學生資料，聯絡信箱也是示範地址。

網站目前沒有伺服器或資料庫，因此訪客不能直接上傳作品；新增作品需編輯 `app.js` 後再次發布。若想讓網站呈現實際資訊，可自行將示範內容和 `hello@example.edu.tw` 改為已確認可公開的正式資料。

## 推送到 GitHub

1. 在 GitHub 建立空白 repository。
2. 在這個專案資料夾執行：

   ```bash
   git init
   git add index.html style.css app.js README.md render.yaml
   git commit -m "Build cultural design department website"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

   若資料夾已經是 Git repository，略過 `git init`；若已有 `origin`，用 `git remote set-url origin ...` 更新網址。

## 部署到 Render

`render.yaml` 已設定靜態網站服務。登入 Render，選擇 **New → Blueprint**，連結剛才的 GitHub repository，再建立 `cultural-creative-department` 靜態服務。也可選 **New → Static Site**，連結 repository，將 **Build Command** 留空，**Publish Directory** 設為 `.`。部署成功後 Render 會提供網站網址；之後推送更新到 `main`，Render 會自動重新部署。

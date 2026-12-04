// 自動從 GitHub Releases API 抓取最新 2.5.0+ JAR 下載連結
document.addEventListener("DOMContentLoaded", async () => {
  const repoApi = "https://api.github.com/repos/rockpan321-max/milestone/releases/latest";
  const btn = document.getElementById("download-btn");
  try {
    const res = await fetch(repoApi);
    if (!res.ok) return;
    const data = await res.json();
    if (data.tag_name) {
      btn.textContent = `下載最新 ${data.tag_name} 模組 (.jar)`;
    }
    if (Array.isArray(data.assets) && data.assets.length > 0) {
      btn.href = data.assets[0].browser_download_url;
    } else if (data.html_url) {
      btn.href = data.html_url;
    }
  } catch (e) {
    // 維持預設 Releases 頁面連結
  }
});

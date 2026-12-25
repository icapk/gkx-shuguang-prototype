// 各版本共用的版本列表。
// 新增版本：建一个文件夹放页面（页面末尾引 ../preview-versions.js），在下面的列表里加一行。
(() => {
  const root = document.currentScript.src;
  const versions = [
    { label: "UI稿", directory: "./" },
    { label: "原型稿", directory: "./prototype/" },
  ].map(({ label, directory }) => ({ label, home: new URL(directory, root).href }));

  const here = new URL("./", window.location.href).href;
  const current = versions.find(version => version.home === here);
  const slot = document.querySelector(".ws-bar-right");
  if (!current || !slot) return;

  const picker = document.createElement("label");
  picker.className = "preview-version-picker";
  picker.innerHTML = '<span aria-hidden="true">版本</span><select aria-label="切换版本"></select>';
  const select = picker.querySelector("select");
  versions.forEach(({ label, home }) => select.add(new Option(label, home)));
  select.value = current.home;
  select.addEventListener("change", () => {
    const target = select.value;
    select.value = current.home; // 按“返回”回到本页时，仍显示本页的版本
    if (target === current.home) return;
    window.location.assign(window.location.protocol === "file:" ? target + "index.html" : target);
  });
  slot.append(picker);
})();

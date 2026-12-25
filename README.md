# 知澜工作台

战略咨询「最新情报」页面原型。

- 线上地址：https://icapk.github.io/gkx-shuguang-prototype/
- 进入：门户首页顶栏「工作台」→「知澜工作台」。页面顶栏可以回门户各板块。

## 版本

页面右上角的「版本」下拉用来切换。

| 版本 | 目录 | 说明 | 谁能改 |
| --- | --- | --- | --- |
| [UI稿](https://icapk.github.io/gkx-shuguang-prototype/) | 仓库根目录 | 日常更新发到这里 | 协作者，可以自己合并 |
| [原型稿](https://icapk.github.io/gkx-shuguang-prototype/prototype/) | `prototype/` | 第一次发布时留下的底子，用来对照 | 改动要 `icapk` 批准 |

新增版本：建一个文件夹放页面（页面末尾引 `../preview-versions.js`），在 `preview-versions.js` 的列表里加一行，发合并请求，由 `icapk` 批准。

## 上传

- 在本机：双击项目里的「发布知澜到线上.command」。
- 在网页：打开仓库 → Upload files → 按原目录结构上传 → 选「新建分支」并向 `main` 发起合并请求。

## 人员

- `icapk`：仓库所有者。加协作者、开网页发布、设分支保护只能由他做；原型稿、版本列表和发布设置的改动由他批准。
- `hungezu`：协作者，维护 UI稿。
- 要加人：请 `icapk` 在 Settings → Collaborators 里添加。

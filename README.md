# TJAI 同济 AI 大模型交流群

<div align="center"><img alt="部署在 GitHub Pages" src="https://img.shields.io/badge/hosting-GitHub%20Pages-403764"><img alt="站群版本 1.19" src="https://img.shields.io/badge/Hachile-1.19-72649c"><img alt="使用 HTML、CSS 和 JavaScript" src="https://img.shields.io/badge/web-HTML%2FCSS%2FJS-6558a4"><img alt="MIT 许可证" src="https://img.shields.io/badge/license-MIT-38765a"></div>

同济 AI 大模型交流群的公开入口。访客可以按话题选择 QQ 群，复制群号后在 QQ 的「找群」里搜索。 [访问官网](https://tjai.hachile.org/)

[群聊目录](#群聊目录) / [本地预览](#本地预览) / [维护与贡献](#维护与贡献) / [许可证](#许可证)

## 群聊目录

| 群聊 | 用途 | QQ 群号 |
| --- | --- | --- |
| 主群 | 日常交流 | 1103021149 |
| 二群 | 日常交流 | 832504586 |
| 三群 | 学术讨论 | 689315680 |
| 四群 | 同济内部交流 | 1127773531 |
| 五群 | 商业推广 | 1137486284 |

五群有可直接分享的[商业推广群入口](https://tjai.hachile.org/#promotion)。群号始终以文本显示，浏览器限制剪贴板时也可以手动复制。

## 本地预览

在仓库根目录运行以下命令，然后打开 [localhost:8000](http://localhost:8000/)。

```sh
python -m http.server 8000
```

## 维护与贡献

页面使用原生 HTML、CSS 和 JavaScript。群号与用途写在 `index.html`，`groups.js` 从对应行读取页面显示的群号进行复制。`style.css` 控制桌面与手机布局，`assets/` 保存本地图标和首页插图。

GitHub Pages 从 `main` 分支根目录发布。`CNAME` 记录自定义域名。修改群号时同步更新本表，并在浏览器中核对页面显示与剪贴板内容。可通过 [GitHub Issues](https://github.com/GPDdev/tjai.hachile.org/issues) 反馈群号或链接错误。

<details><summary>首页插图</summary>

首页使用内置 ImageGen 为本站生成的[五个玻璃对话气泡](assets/conversation.webp)。原始提示词如下。

> Wide editorial studio photograph for a Chinese AI discussion community website. Five sculptural chat bubbles made of thick transparent optical glass, with polished cobalt and soft periwinkle edges, suspended together as if in conversation against a seamless midnight indigo backdrop. Slightly staggered depths and sizes, sculptural silhouettes clearly recognizable, one small mint reflection, precise highlights and rich dark negative space. Entire cluster centered in frame, fits within the central 75 percent, wide 3:2 composition. No text, letters, symbols, logo or watermark.

</details>

## 许可证

本站代码使用 [MIT License](LICENSE)。

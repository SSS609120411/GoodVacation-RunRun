# 郭耕蛋的加油小站

为郭耕蛋制作的考试季加油网站，包含生活照相册、考试日程、随机加油签、呼吸放松、考前清单和专属来信。支持手机和电脑，不需要安装依赖或构建。

## 上传到 GitHub

1. 在 GitHub 新建一个仓库，例如 `gengdan-cheer`。
2. 在仓库中选择 **Add file → Upload files**（空仓库也可以点 **uploading an existing file**）。
3. 把本文件夹内的全部文件上传到仓库根目录，包含网页、CSS、JavaScript、12 张 JPG 图片、README 和 `.nojekyll`。请保持文件名不变，让 `index.html` 直接位于仓库根目录。
4. 点击 **Commit changes** 保存。

## 发布 GitHub Pages

1. 打开仓库 **Settings → Pages**。
2. 在 **Build and deployment** 下，把 **Source** 设为 **Deploy from a branch**。
3. 选择存放这些文件的分支（通常为 `main`），目录选择 **/ (root)**，点击 **Save**。
4. 等待部署完成，在此页面获取网站地址，通常是 `https://你的用户名.github.io/gengdan-cheer/`。

网站发布后，拥有访问权限的人可以查看页面及其中的照片。更新网站时，将修改过的文件上传覆盖到同一位置即可。

## 本地查看与修改

双击 `index.html` 可本地预览。`index.html` 保存主要文案，`style.css` 控制样式，`script.js` 保存互动逻辑和考试日程。

考试时间按北京时间计算；日程每分钟刷新，并在重新切回页面时更新。首项显示为“老年病”。请以学校最新通知为准。

本目录已包含网站实际使用的全部资源，不需要再上传外层目录中的其他文件。

字体和配色：personality.css 控制彩色便签和字体搭配。标题优先使用本机已安装的汉仪铸字美心体、超然体，其他设备自动回退到幼圆、楷体等可用字体；日期和正文使用清晰的系统字体。未打包商业字体文件。更新时请一并上传 personality.css。

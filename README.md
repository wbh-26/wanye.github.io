# Immersive Visual Designer Portfolio

一个桌面端优先的沉浸式个人视觉设计师网站。项目使用 Next.js、TypeScript、Tailwind CSS、Framer Motion、GSAP、React Three Fiber、Matter.js 和 Lenis。

## 常用命令

```bash
npm.cmd run dev
npm.cmd run build
npm.cmd run start
npm.cmd run lint
```

本地开发默认打开：

```txt
http://localhost:3000
```

## 最常修改的内容

个人信息、作品、联系方式和社交链接集中在：

```txt
src/data/siteContent.ts
```

优先修改这些字段：

- `designerName`：你的名字或个人标识。
- `symbol`：右上角黑色身份挂件里的缩写符号。
- `roleLine`：首页副标题。
- `manifesto`：首页宣言。
- `contactEmail`：邮箱。
- `works`：作品标题、分类、年份、说明、材质和强调色。
- `socials`：Behance、Dribbble、Instagram、小红书等链接。

## 视觉和动效调整

视觉颜色和各 section 的基础氛围在：

```txt
src/data/visualTokens.ts
```

动效速度、视差强度和滚动节奏在：

```txt
src/data/motionConfig.ts
```

材质效果、胶片颗粒、光扫标题、背景纹理、右上角身份挂件样式在：

```txt
src/app/globals.css
```

## 主要组件位置

每一屏 section 在：

```txt
src/components/sections/
```

右上角黑色金属身份挂件在：

```txt
src/components/interaction/IdentityPendantBadge.tsx
```

这个组件使用 Matter.js 模拟固定锚点、吊带约束、工卡刚体、拖拽惯性和回弹；吊带是动态 SVG 带状路径，所以拖动时不会和工卡割裂。

首页 React Three Fiber 3D 背景在：

```txt
src/components/visual/HeroScene.tsx
```

## 替换作品图片的建议

当前版本使用程序化占位视觉，方便先确定整体气质。后续替换真实作品时，建议先把图片放入：

```txt
public/works/
```

再给 `works` 数据增加 `image` 字段，并在 `WorkObject.tsx` 和 `WorkDetailModal.tsx` 中用 `next/image` 渲染。

推荐图片比例：

- 作品封面：4:5 或 3:4
- 横向项目图：16:9
- 详情大图：至少 1600px 宽

## 部署建议

最简单方式是部署到 Vercel：

1. 把项目上传到 GitHub。
2. 在 Vercel 新建项目，选择这个仓库。
3. 构建命令使用 `npm.cmd run build`，输出目录保持 Next.js 默认。

如果部署平台使用 Linux 环境，命令可以写成：

```bash
npm run build
```

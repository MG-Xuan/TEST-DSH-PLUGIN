# dsh-official-homepage-theme

[English](README_EN.md) | 中文

`dsh-official-homepage-theme` 是一个面向DSH Web的[DeepSeek Harness官方首页主题](https://www.deepseek.com/harness/en/)插件，在不改变DSH页面结构与交互的前提下，提供流体背景、鼠标弹性网格和可结群、会捕食的小鱼群。

![预览gif](https://raw.githubusercontent.com/JohnnyTing/dsh-official-homepage-theme/main/static/preview.gif)
![预览图](https://raw.githubusercontent.com/JohnnyTing/dsh-official-homepage-theme/main/static/preview.png)
![设置页](https://raw.githubusercontent.com/JohnnyTing/dsh-official-homepage-theme/main/static/settings.png)


## 功能

- 深蓝渐变、半透明玻璃表面和主题 token；
- 程序化流体背景与鼠标交互效果；
- Canvas2D 鼠标弹性网格；
- 等级生态鱼群（L1–L6+，无成长上限）：高等级可捕食任意低等级鱼，同级不互吃；L1 只吃小虾，L2+ 吃低级鱼与尸体；进食可无限进化，60 秒未进食会饿死并留下尸体；
- 小虾（6–10）与 L1（6–10）由补充器维持；L2+ 受 25 秒餐后处理与承载反馈约束，稳态约 4–8 条、可多条同级并存；鼠标靠近时整群受惊四散；
- 每级独立等级皮肤（星点灯鱼 / 流线银梭 / 赤金鲈 / 翡翠龙鱼 / 紫渊鲲 / 太虚鲲）与换色亚种，升级即换肤；
- 效果开关与强度设置、性能预算与 Q0–Q3 自适应画质降级；
- `prefers-reduced-motion`、粗指针设备和页面可见性适配；
- 卸载时清理动画、事件、DOM 与图形资源。

## 安装

安装并启用：

```bash
dsh plugin --profile web add dsh-official-homepage-theme
```

### 从 GitHub 安装

直接安装 GitHub 仓库中的最新版本：

```bash
dsh plugin --profile web add github:JohnnyTing/dsh-official-homepage-theme
```

本地开发时使用绝对路径：

```bash
dsh plugin --profile web add /absolute/path/to/dsh-official-homepage-theme
```

该包携带 DSH bundle 配置，安装时会自动加入 profile 并加载主题；完成后刷新或重启 DSH Web。

## 卸载

```bash
dsh plugin --profile web remove dsh-official-homepage-theme
```

## 本地开发

```bash
npm run check
```

该命令会先生成 `lib/`，再执行所有测试。也可以分别执行：

```bash
npm run build
npm run test
```
`lib/*` 为生成产物，不要直接编辑。

## 更新版本
```bash
npm run version:set -- 1.0.3
```

## 目录

```text
src/       # 插件源码
scripts/   # 构建脚本
lib/       # 构建产物
tests/     # 自动化测试
```

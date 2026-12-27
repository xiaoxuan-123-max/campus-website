# 校园综合网站 · Campus Portal

《Web 前端开发技术》课程项目——多模块响应式校园综合网站。纯 HTML5 + CSS3 + 原生 JavaScript（ES6），零运行时依赖、零构建步骤。

**在线访问：** https://xiaoxuan-123-max.github.io/campus-website/

## 页面

| 页面 | 说明 |
| --- | --- |
| `index.html` | 首页：公告轮播、校园公告、快捷入口、新闻与社团预览 |
| `news.html` | 新闻资讯：分类筛选、关键词搜索、卡片展开、空状态 |
| `clubs.html` | 社团风采：分类筛选、社团详情弹窗、活动掠影画廊 |
| `lost-found.html` | 失物招领：发布、状态筛选、留言互动、标记与删除 |
| `students.html` | 学生信息管理：表单校验、表格展示、本地增删改查 |
| `personal/index.html` | 个人中心：五位团队成员入口 |
| `personal/member.html?id=...` | 成员个人主页：职责与负责模块 |

## 技术要点

- 语义化 HTML5：`header` / `nav` / `main` / `section` / `aside` / `footer`、表单 label、ARIA 与键盘可访问。
- 响应式 CSS3：桌面（≥992px）、过渡区间、移动端（≤768px）多断点，768→991 过渡不错位，移动导航折叠为汉堡菜单。
- 原生 JavaScript ES6：分类/搜索/弹窗/焦点管理、表单校验、toast 反馈与确认框。
- 本地数据层：`localStorage` 键 `campus.v1.lostFound`、`campus.v1.students`，首次访问写入演示种子；支持异常回退。失物招领、留言与学生记录的新增/修改刷新后保留。
- 原创 SVG 插画：39 张主题插画（新闻封面、社团封面、首页轮播徽章、22 张活动掠影），无外部位图与字体依赖。
- 设计令牌：校园蓝 `#2E6FB7`、浅蓝 `#EAF2FB`、强调橙 `#F2994A`。

## 本地运行

直接用现代浏览器打开 `index.html`，或在本目录启动任意静态文件服务器，例如：

```powershell
python -m http.server 8080
# 打开 http://localhost:8080/
```

本仓库仅用于展示与交付；所有演示人名、电话、通知、社团与活动均为虚构教学数据。

## 目录

```text
index.html / news.html / clubs.html / lost-found.html / students.html
personal/           团队个人中心与成员页面
css/common.css      公共设计令牌、布局、页头页脚与基础组件
css/pages.css       各页面专属样式与响应式
js/common.js        公共命名空间、存储、格式化与 UI 工具
js/pages.js         页面控制器与种子数据
images/             40 个原创 SVG（含 favicon）
运行说明.md          详细运行、数据重置、实现约定与测试记录
```

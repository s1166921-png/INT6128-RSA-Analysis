# 部署指南 - 自动驾驶汽车教学模块

## 🎯 快速部署到 StackBlitz（最简单！）

### 步骤 1: 准备代码
1. 下载所有项目文件到您的电脑
2. 打开 [StackBlitz](https://stackblitz.com/)

### 步骤 2: 创建新项目
1. 点击 **"New Project"**
2. 选择 **"React + TypeScript + Vite"** 模板
3. 等待项目初始化完成

### 步骤 3: 上传您的文件
1. 删除默认的 `src/App.tsx` 和 `src/App.css`
2. 将以下文件拖放到 StackBlitz：
   ```
   /App.tsx
   /components/Navigation.tsx
   /components/Home.tsx
   /components/Lesson1.tsx
   /components/Lesson2.tsx
   /components/Lesson3.tsx
   /components/Activity.tsx
   /components/Assessment.tsx
   /components/figma/ImageWithFallback.tsx (如果需要图片支持)
   /styles/globals.css (如果有)
   ```

### 步骤 4: 安装依赖
在 StackBlitz 终端中运行：
```bash
npm install lucide-react
```

### 步骤 5: 获取分享链接
1. 点击右上角 **"Share"** 按钮
2. 复制链接（例如：`https://stackblitz.com/edit/your-project-name`）
3. 这就是您可以提交的个人链接！

---

## 🚀 部署到 CodeSandbox

### 步骤 1: 创建项目
1. 访问 [CodeSandbox.io](https://codesandbox.io/)
2. 点击 **"Create Sandbox"**
3. 选择 **"React + TypeScript"** 模板

### 步骤 2: 上传文件
1. 在左侧文件树中，删除 `src/App.tsx`
2. 创建 `components` 文件夹
3. 上传所有组件文件到对应位置

### 步骤 3: 配置
在终端运行：
```bash
npm install lucide-react
```

### 步骤 4: 分享
1. 项目会自动保存
2. 复制浏览器地址栏的链接
3. 或点击 **"Share"** 获取分享链接

---

## 📦 部署到 Netlify/Vercel（专业部署）

### 使用 GitHub + Netlify

#### 步骤 1: 上传到 GitHub
1. 在 GitHub 创建新仓库
2. 上传所有项目文件
3. 确保包含 `package.json`

#### 步骤 2: 连接 Netlify
1. 访问 [Netlify](https://www.netlify.com/)
2. 点击 **"New site from Git"**
3. 选择您的 GitHub 仓库
4. 构建设置：
   - Build command: `npm run build`
   - Publish directory: `dist`
5. 点击 **"Deploy"**

#### 步骤 3: 获取链接
- 部署完成后，Netlify 会提供一个链接
- 例如：`https://your-site-name.netlify.app`

---

## ✏️ 如何修改内容

### 修改课程标题
在 `/components/Home.tsx` 中找到：
```tsx
<h1 className="text-4xl">Autonomous Self-Driving Cars</h1>
```
改为您想要的标题。

### 修改学习目标
在 `/components/Home.tsx` 的 "Learning Objectives" 部分修改：
```tsx
<p className="text-gray-700 text-sm">
  您的新目标描述...
</p>
```

### 添加/修改课程内容
编辑对应的课程文件：
- `Lesson1.tsx` - 第一课
- `Lesson2.tsx` - 第二课
- `Lesson3.tsx` - 第三课

### 修改测验题目
在 `/components/Lesson1.tsx` 中找到 `quizQuestions` 数组：
```tsx
const quizQuestions = [
  {
    id: 'q1',
    question: '您的问题？',
    options: ['选项A', '选项B', '选项C', '选项D'],
    correct: '选项A',
  },
  // 添加更多题目...
];
```

### 更换图片
使用 Unsplash 搜索关键词替换图片：
```tsx
<ImageWithFallback
  src="https://images.unsplash.com/photo-xxxxx?w=1200&h=400&fit=crop"
  alt="描述"
/>
```

---

## 📝 提交作业指南

### Word 文档内容示例：

```
教学模块链接：
https://stackblitz.com/edit/您的项目名称

或

https://your-site-name.netlify.app

模块说明：
这是一个完全互动的在线教学模块，包含以下功能：

1. 互动导航系统
2. 3个完整课程（共150分钟内容）
3. 互动测验和拖放活动
4. 流程图构建工具
5. 协作设计挑战
6. 完整的评估系统

技术实现：
- React + TypeScript
- Tailwind CSS
- 响应式设计（支持手机和电脑）

互动功能列表：
✓ Lesson 1 知识测验（3题）
✓ Lesson 2 拖放分类活动
✓ Activity 2 算法流程图构建器
✓ Assessment 文件上传模拟

截图：
[插入主页截图]
[插入互动功能截图]
```

---

## 🆘 常见问题

### Q: 图片显示不出来？
A: 确保 `ImageWithFallback` 组件存在，或直接使用 `<img>` 标签。

### Q: 样式显示不正确？
A: 检查是否正确导入了 Tailwind CSS。在 `styles/globals.css` 中应该有 Tailwind 配置。

### Q: 在 StackBlitz 运行出错？
A: 
1. 检查所有依赖是否安装
2. 确保所有文件路径正确
3. 刷新页面重新加载

### Q: 如何让链接更专业？
A: 
- StackBlitz: 可以在设置中自定义项目名称
- Netlify: 可以自定义域名（例如：autonomous-vehicle-edu.netlify.app）

---

## 📧 提交检查清单

在提交前确认：

- [ ] 所有页面都能正常访问
- [ ] 导航功能正常工作
- [ ] 互动测验可以提交并显示结果
- [ ] 拖放活动能正常操作
- [ ] 链接可以公开访问（无需登录）
- [ ] 在手机和电脑上都能正常显示
- [ ] 已在 Word 文档中包含链接和说明
- [ ] 已添加必要的截图

---

## 🎓 推荐提交方式

**最佳方案**: StackBlitz + Word 文档

1. 在 StackBlitz 创建项目（5分钟）
2. 获取分享链接
3. 在 Word 中写明链接 + 功能说明 + 截图
4. 提交 Word 文档

祝您作业顺利！🎉

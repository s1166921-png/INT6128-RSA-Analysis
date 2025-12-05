# 🚀 5分钟快速部署指南

## 最简单的方法：使用 StackBlitz

### 步骤 1: 访问 StackBlitz
打开浏览器，访问：**https://stackblitz.com/**

### 步骤 2: 创建新项目
1. 点击 **"New Project"** 
2. 选择 **"React"** 或 **"Vite + React"**
3. 等待 5-10 秒初始化

### 步骤 3: 复制代码文件
打开左侧文件树，按以下顺序操作：

#### 3.1 删除默认文件
- 删除 `src/App.tsx` (右键 → Delete)
- 删除 `src/App.css` (如果有)

#### 3.2 创建 components 文件夹
- 在 `src` 文件夹中，右键 → New Folder
- 命名为 `components`

#### 3.3 复制组件文件
在 `src` 中创建新文件 `App.tsx`，复制以下内容：
- 从当前项目的 `/App.tsx` 复制所有代码

在 `src/components` 中依次创建并复制：
- `Navigation.tsx`
- `Home.tsx`
- `Lesson1.tsx`
- `Lesson2.tsx`
- `Lesson3.tsx`
- `Activity.tsx`
- `Assessment.tsx`

#### 3.4 创建 ImageWithFallback 组件
在 `src/components` 中创建 `figma` 文件夹，然后创建 `ImageWithFallback.tsx`：

```tsx
interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
}

export function ImageWithFallback({ src, alt, className }: ImageWithFallbackProps) {
  return <img src={src} alt={alt} className={className} />;
}
```

### 步骤 4: 安装依赖
在 StackBlitz 底部的终端（Terminal）中输入：

```bash
npm install lucide-react
```

按 Enter 键，等待安装完成（约 10-20 秒）。

### 步骤 5: 检查运行
- 右侧预览窗口应该显示您的教学模块
- 如果看到错误，刷新页面重试

### 步骤 6: 获取分享链接 ✨
1. 点击顶部的 **"Share"** 按钮
2. 复制链接（例如：`https://stackblitz.com/edit/vitejs-vite-xxxxx`）
3. 这就是您的个人链接！

### 步骤 7: 保存到您的账号
1. 点击 **"Fork"** 或 **"Save"**
2. 登录 StackBlitz（使用 GitHub 账号）
3. 项目会保存到您的账号

---

## 📝 提交 Word 文档模板

```
INT6064 - Teaching Module Details
学生姓名：[您的名字]
学号：[您的学号]

教学模块链接：
https://stackblitz.com/edit/[您的项目ID]

模块主题：
Autonomous Self-Driving Cars - 通过自动驾驶汽车探索计算思维

目标学生：
Secondary School Students (Grade 7-9)

课程时长：
3小时（在线学习）

学习目标：
1. 理解分解 - 将自动驾驶分解为感知、规划、控制等子系统
2. 应用计算思维 - 运用模式识别、抽象和算法设计解决问题
3. 设计自动驾驶系统 - 创建简化的自动驾驶汽车设计方案

课程内容：
• Lesson 1: Understanding Autonomous Self-Driving Cars (60分钟)
• Lesson 2: Computational Thinking Concepts (60分钟)
• Lesson 3: Design Thinking & Integration (30分钟)
• Class Activities: 互动练习和小组项目 (45分钟)
• Assessment: 形成性评估 + 总结性评估 (25分钟)

互动功能：
✓ 响应式导航系统（6个主要页面）
✓ Lesson 1 知识测验（3题，即时反馈）
✓ Lesson 2 拖放活动（任务分类练习）
✓ Activity 2 流程图构建器（算法设计工具）
✓ 文件上传模拟器（作业提交）

技术实现：
- React + TypeScript
- Tailwind CSS
- 响应式设计（支持桌面和移动设备）

[插入截图1: 首页]
[插入截图2: 互动测验]
[插入截图3: 拖放活动]
[插入截图4: 评估页面]
```

---

## ❓ 遇到问题？

### 问题 1: 页面显示空白
**解决**: 
1. 检查浏览器控制台（F12）是否有错误
2. 确保所有文件都已复制
3. 刷新页面

### 问题 2: 样式不正确
**解决**:
1. 确保已安装 `lucide-react`
2. 检查 Tailwind CSS 是否正常工作

### 问题 3: 图片不显示
**解决**:
- 图片使用 Unsplash CDN，确保网络连接正常
- 或替换为其他图片链接

### 问题 4: 无法分享链接
**解决**:
1. 先登录 StackBlitz
2. Fork 项目到您的账号
3. 然后再获取分享链接

---

## ✅ 提交前检查清单

- [ ] 所有页面都能访问（Home, Lesson 1-3, Activity, Assessment）
- [ ] 导航功能正常（可以点击切换页面）
- [ ] Lesson 1 的测验可以提交并显示结果
- [ ] Lesson 2 的拖放活动可以正常操作
- [ ] 链接可以公开访问（在隐私窗口测试）
- [ ] 已截图保存关键页面
- [ ] Word 文档已准备好
- [ ] 已保存项目到个人账号

---

## 🎉 完成！

现在您有了：
1. ✅ 一个完全属于您的教学模块
2. ✅ 可以随时修改的代码
3. ✅ 可以分享的个人链接
4. ✅ 可以提交的作业文档

**祝您作业满分！** 🌟

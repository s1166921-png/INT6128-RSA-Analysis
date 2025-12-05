# Autonomous Self-Driving Cars - Interactive Teaching Module

## 📚 课程信息

**课程名称**: Autonomous Self-Driving Cars: Exploring Computational Thinking  
**目标学生**: Secondary School Students (Grade 7-9)  
**课程时长**: 3 Hours (Online Learning)  
**科目**: STEM Education - INT6064

## 🎯 学习目标

1. **理解分解 (Decomposition)**: 学生能够将自动驾驶的复杂问题分解为更小、可管理的组件
2. **应用计算思维原则**: 学生将应用模式识别、抽象和算法设计来解决自动驾驶挑战
3. **设计自动驾驶系统**: 学生将创建一个简化的自动驾驶汽车设计方案

## 📖 课程内容

### Lesson 1: Understanding Autonomous Self-Driving Cars (60 min)
- 什么是自动驾驶汽车？
- 历史和当前状态
- 关键组件：传感器、处理器、执行器
- 真实世界应用和好处
- **互动测验**: 3道选择题

### Lesson 2: Computational Thinking Concepts (60 min)
- 分解：分解驾驶任务
- 模式识别：识别物体和情况
- 抽象：创建环境模型
- 算法设计：决策和路径规划
- **互动活动**: 拖放任务分类

### Lesson 3: Design Thinking & Integration (30 min)
- 系统集成架构
- 安全考虑和伦理问题
- 自动驾驶系统的设计原则

### Class Activities (45 min)
- **活动1**: 传感器选择挑战 (10分钟)
- **活动2**: 算法流程图设计 (15分钟)
- **活动3**: 协作设计挑战 (20分钟)

### Assessment
- **形成性评估** (60分): 测验、活动、参与度
- **总结性评估** (40分): 最终设计项目 + 展示

## 🛠️ 技术栈

- **React 18** - 用户界面框架
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式设计
- **Lucide React** - 图标库
- **Vite** - 构建工具

## 🚀 快速开始

### 在线部署（推荐）

#### 选项 1: StackBlitz
1. 访问 [StackBlitz](https://stackblitz.com/)
2. 创建 React + TypeScript 项目
3. 上传所有文件
4. 运行 `npm install lucide-react`
5. 获取分享链接

#### 选项 2: CodeSandbox
1. 访问 [CodeSandbox](https://codesandbox.io/)
2. 选择 React + TypeScript 模板
3. 上传文件并安装依赖
4. 自动获得分享链接

### 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 📁 项目结构

```
/
├── App.tsx                          # 主应用组件
├── components/
│   ├── Navigation.tsx               # 导航栏
│   ├── Home.tsx                     # 首页（课程概述）
│   ├── Lesson1.tsx                  # 第1课：理解自动驾驶
│   ├── Lesson2.tsx                  # 第2课：计算思维概念
│   ├── Lesson3.tsx                  # 第3课：设计思维与集成
│   ├── Activity.tsx                 # 课堂活动
│   ├── Assessment.tsx               # 评估与提交
│   └── figma/
│       └── ImageWithFallback.tsx    # 图片组件
├── styles/
│   └── globals.css                  # 全局样式
├── package.json                     # 项目依赖
├── DEPLOYMENT_GUIDE.md             # 详细部署指南
└── README.md                        # 本文件
```

## ✨ 功能特色

### 互动功能
- ✅ **响应式导航**: 支持桌面和移动设备
- ✅ **知识测验**: 即时反馈和评分
- ✅ **拖放活动**: 任务分类练习
- ✅ **流程图构建器**: 算法设计工具
- ✅ **文件上传模拟**: 作业提交界面

### 教学设计
- 📊 **视觉化学习**: 系统图表、时间轴
- 🎨 **色彩编码**: 不同主题使用不同颜色
- 💡 **实例驱动**: Tesla、Waymo 等真实案例
- 🤝 **协作学习**: 小组项目设计
- 🎯 **目标导向**: 明确的学习目标和评估标准

## 🎨 自定义修改

### 修改课程标题
编辑 `components/Home.tsx`:
```tsx
<h1 className="text-4xl">您的新标题</h1>
```

### 添加测验题目
编辑 `components/Lesson1.tsx`:
```tsx
const quizQuestions = [
  {
    id: 'q4',
    question: '您的新问题？',
    options: ['A', 'B', 'C', 'D'],
    correct: 'A',
  },
];
```

### 更换图片
使用 Unsplash API 或本地图片：
```tsx
<ImageWithFallback
  src="https://images.unsplash.com/photo-xxxxx"
  alt="描述"
/>
```

## 📊 评估标准

| 项目 | 分数 | 说明 |
|------|------|------|
| Lesson 1 Quiz | 10 | 知识检查测验 |
| Lesson 2 Activities | 10 | 互动活动 |
| Sensor Selection | 15 | 传感器选择挑战 |
| Algorithm Flowchart | 15 | 流程图设计 |
| Participation | 10 | 课堂参与 |
| Final Design Project | 25 | 设计文档 + 系统图 |
| Presentation | 15 | 项目展示 |
| **总计** | **100** | |

## 🌐 支持的浏览器

- ✅ Chrome (推荐)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ 移动浏览器

## 📝 作业提交

### Word 文档应包含：

1. **项目链接** - StackBlitz/CodeSandbox/Netlify 链接
2. **模块说明** - 功能列表和技术说明
3. **截图** - 关键页面和互动功能
4. **反思** - 设计决策和计算思维应用

详见 `DEPLOYMENT_GUIDE.md`

## 🔗 相关资源

- [Tesla Autopilot](https://www.tesla.com/autopilot)
- [Waymo](https://waymo.com/)
- [Computational Thinking](https://www.cs.cmu.edu/~15110-s13/Wing06-ct.pdf)
- [STEM Education](https://www.ed.gov/stem)

## 📧 支持

如有问题，请参考 `DEPLOYMENT_GUIDE.md` 中的常见问题部分。

## 📄 许可

本项目为教育用途创建，用于 INT6064 课程评估。

---

**The Education University of Hong Kong**  
Department of Mathematics and Information Technology  
INT6064 - Teaching Module (Individual Assessment)

✨ 祝您的项目顺利！

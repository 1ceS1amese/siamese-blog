---
author: 1ceS1amese
pubDatetime: 2026-12-06T14:20:00+08:00
title: 站点迁移与初始化记录
featured: true
draft: false
tags:
  - 杂记
  - Astro
description: 使用 AstroPaper 重新搭建 1ceS1amese的小家，记录基础初始化与 Markdown / 公式 / 代码块渲染验证。
---

欢迎来到全新的 **1ceS1amese的小家**！

本站已从原 AnHeYu 博客系统迁移至更轻量的 [AstroPaper](https://github.com/satnaing/astro-paper)，后续将在这里继续记录 CTF、AI 学习笔记与技术折腾记录。

## Markdown 与文档能力验证

> [!TIP]
> 本站支持标准 Markdown、MDX、GFM 表格、任务列表、Obsidian 风格提示框（Callouts）、LaTeX 数学公式与 macOS 风格代码块。

| 能力 | 实现方式 | 状态 |
| :--- | :--- | :--- |
| 字数与阅读时长 | 中英文混排自动统计 | 已启用 |
| 数学公式 | `remark-math` + 本地打包 KaTeX | 已启用 |
| 代码块 | macOS 窗口标题栏 + 汉化一键复制 | 已启用 |

## LaTeX 数学公式示例（含数论验证）

行内公式示例：同余与整除 $a^{\varphi(n)} \equiv 1 \pmod{n}$、$p \nmid a$、$\lambda(N) = \lcm(p-1, q-1)$、勒让德符号 $\left(\frac{a}{p}\right) \equiv a^{\frac{p-1}{2}} \pmod{p}$、椭圆曲线 $E(\mathbb{F}_p): y^2 \equiv x^3 + ax + b \pmod{p}$。

中国剩余定理与格基矩阵：

$$
\begin{cases}
x \equiv a_1 \pmod{m_1} \\
x \equiv a_2 \pmod{m_2} \\
\vdots \\
x \equiv a_k \pmod{m_k}
\end{cases}
\qquad
B = \begin{bmatrix}
q & 0 & \cdots & 0 \\
t_1 & 1 & \cdots & 0 \\
\vdots & \vdots & \ddots & \vdots \\
t_n & 0 & \cdots & 1
\end{bmatrix}
$$

莫比乌斯反演与连分数：

$$
g(n) = \sum_{d \mid n} f(d) \iff f(n) = \sum_{d \mid n} \mu(d)\, g\!\left(\frac{n}{d}\right),
\qquad
\frac{e}{N} = a_0 + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \cfrac{1}{a_3 + \ddots}}}
$$

## 代码块实例

```python file="solve.py"
def gcd_ext(a: int, b: int) -> tuple[int, int, int]:
    """Extended Euclidean algorithm."""
    if b == 0:
        return a, 1, 0
    g, x1, y1 = gcd_ext(b, a % b)
    return g, y1, x1 - (a // b) * y1

print(gcd_ext(65537, 3120))
```

```bash
npm run dev
```

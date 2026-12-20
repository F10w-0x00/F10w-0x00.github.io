---
title: "《微积分（上、下）》4 小时突击课完整笔记：极限、导数、积分、微分方程、空间几何、多元微积分与级数"
date: 2026-12-20
category: "学习"
---

## 第 1 课：极限与连续（微积分上）

### 1.1 数列与函数的极限

- **趋于无穷的极限**
  - **数列**：若当 $n \to \infty$ 时，数列 $a_n \to A$，则记 $\lim_{n \to \infty} a_n = A$
  - **函数**：若当 $x \to +\infty$ 时，函数 $f(x) \to A$，则记 $\lim_{x \to +\infty} f(x) = A$，类似有 $\lim_{x \to -\infty} f(x) = A$ \
    若 $\lim_{x \to +\infty} f(x) = \lim_{x \to -\infty} f(x) = A$，则记 $\lim_{x \to \infty} f(x) = A$

- **趋于某个值的极限**
  - **左极限**：若当 $x$ 从左侧趋于 $x_0$ 时，函数 $f(x) \to A$，则记 $\lim_{x \to x_0^-} f(x) = A$
  - **右极限**：若当 $x$ 从右侧趋于 $x_0$ 时，函数 $f(x) \to A$，则记 $\lim_{x \to x_0^+} f(x) = A$
  - **极限**：若当 $x$ 从两侧趋于 $x_0$ 时，都有函数 $f(x) \to A$，左右极限相等，记 $\lim_{x \to x_0} f(x) = A$

> [!NOTE] 【例】判断 $\lim_{x \to 0} e^{\frac{1}{x}}$、$\lim_{x \to \infty} e^{\frac{1}{x}}$ 是否存在，如果存在，求出极限。
> **解：**
>
> 1. 当 $x \to \infty$ 时：
>    - $x \to +\infty$ 时，$\dfrac{1}{x} \to 0$，故 $e^{\frac{1}{x}} \to e^0 = 1$
>    - $x \to -\infty$ 时，$\dfrac{1}{x} \to 0$，故 $e^{\frac{1}{x}} \to e^0 = 1$
>    - 左右（正负无穷）极限相等，因此 **$\lim_{x \to \infty} e^{\frac{1}{x}}$ 存在，且等于 $1$**。
> 2. 当 $x \to 0$ 时：
>    - $x \to 0^-$ 时，$\dfrac{1}{x} \to -\infty$，故 $e^{\frac{1}{x}} \to 0$
>    - $x \to 0^+$ 时，$\dfrac{1}{x} \to +\infty$，故 $e^{\frac{1}{x}} \to +\infty$
>    - 左、右极限不相等，因此 **$\lim_{x \to 0} e^{\frac{1}{x}}$ 不存在**。

- **趋于某个值的极限**（续）
  - 若函数在某点处连续，函数在该点处的极限就等于该处的函数值，可以直接代入
  - 在函数的间断点处，不要考虑这个间断点
  - 无论 $x$ 如何趋近 $x_0$，都不可能等于 $x_0$，所以 $x - x_0 \neq 0$，可以约分

> [!NOTE] 【例】求极限：$(1)\ \lim_{x \to 1} \frac{\sin x}{x}$ ； $(2)\ \lim_{x \to 2} \frac{2x^2 - 3x - 2}{x^2 - x - 2}$
> **解：**
>
> 1. 函数 $\dfrac{\sin x}{x}$ 在 $x = 1$ 处连续，直接代入：
>
>    $$\lim_{x \to 1} \frac{\sin x}{x} = \sin 1$$
>
> 2. 对分子、分母分别十字相乘因式分解（$x \to 2$ 时 $x - 2 \neq 0$，可约去）：
>
>    $$\lim_{x \to 2} \frac{2x^2 - 3x - 2}{x^2 - x - 2} = \lim_{x \to 2} \frac{(x - 2)(2x + 1)}{(x - 2)(x + 1)} = \lim_{x \to 2} \frac{2x + 1}{x + 1} = \frac{5}{3}$$

- **极限的基本性质**
  - 如果 $f(x)$ 和 $g(x)$ 的极限均存在，则函数和差积商的极限，等于极限的和差积商
  - 但如果一方极限不存在，则没有这个性质

- **无穷小量的概念**
  - 若 $\lim_{x \to x_0} f(x) = 0$，则称 $f(x)$ 是当 $x \to x_0$ 时的无穷小量
  - 若 $\lim_{x \to x_0} f(x) = \infty$，则称 $f(x)$ 是当 $x \to x_0$ 时的无穷大量 \
    注意：如果 $f(x) \to -\infty$，这是无穷大量，而不是无穷小量

- **无穷小量的性质**
  - 有限个无穷小的和、积仍然是无穷小
  - 无穷小与有界量的乘积仍然是无穷小

- **无穷小量的比较** \
  设当 $x \to x_0$ 时，$f(x)$ 和 $g(x)$ 是无穷小量
  - 若 $\lim_{x \to x_0} \dfrac{g(x)}{f(x)} = 0$，则称 $g(x)$ 是 $f(x)$ 的高阶无穷小
  - 若 $\lim_{x \to x_0} \dfrac{g(x)}{f(x)} = k \neq 0$，则称 $g(x)$ 是 $f(x)$ 的同阶无穷小
  - 若 $\lim_{x \to x_0} \dfrac{g(x)}{f(x)} = 1$，则称 $g(x)$ 是 $f(x)$ 的等价无穷小，记为 $f(x) \sim g(x)$

- **常用的等价无穷小** \
  当 $x \to 0$ 时
  - $x \sim \sin x \sim \tan x \sim \arcsin x \sim \arctan x \sim \ln(1+x) \sim e^x - 1$
  - $1 - \cos x \sim \dfrac{1}{2}x^2$
  - $(1+x)^a - 1 \sim ax$

- **利用无穷小量求极限**
  - 若极限中只涉及乘除，可以将其中的一些量替换成等价无穷小
  - 如果涉及加减，则不能贸然替换

> [!NOTE] 【例】已知 $\lim_{x \to 0} \frac{(\cos x - b)\sin x}{e^x - a} = 3$，求 $a, b$ 的值。
> **解：**
>
> 当 $x \to 0$ 时，分子 $(\cos x - b)\sin x \to 0$；要使分式极限等于非零常数 $3$，分母必须同时趋于 $0$，即：
>
> $$e^x - a \to 0 \implies 1 - a = 0 \implies a = 1$$
>
> 将 $a = 1$ 代回，利用等价无穷小 $\sin x \sim x$、$e^x - 1 \sim x$：
>
> $$\lim_{x \to 0} \frac{(\cos x - b)\sin x}{e^x - 1} = \lim_{x \to 0} \frac{(\cos x - b) \cdot x}{x} = \lim_{x \to 0} (\cos x - b) = 1 - b = 3$$
>
> 故 **$a = 1,\ b = -2$**。

> [!NOTE] 【例】当 $x \to 0$ 时，$\tan x - \sin x$ 是 $p$ 阶无穷小，求 $p$ 的值。
> **解：**
>
> 由 $p$ 阶无穷小定义，$\lim_{x \to 0} \dfrac{\tan x - \sin x}{x^p} = k \neq 0$。提取公因式并使用等价无穷小 $\sin x \sim x$、$1 - \cos x \sim \dfrac{1}{2}x^2$：
>
> $$\lim_{x \to 0} \frac{\tan x - \sin x}{x^p} = \lim_{x \to 0} \frac{\sin x \left(\frac{1}{\cos x} - 1\right)}{x^p} = \lim_{x \to 0} \frac{1 - \cos x}{\cos x \cdot x^{p-1}} = \lim_{x \to 0} \frac{\frac{1}{2}x^2}{x^{p-1}}$$
>
> 要使极限为非零常数，须 $p - 1 = 2$，故 **$p = 3$**（此时极限为 $\dfrac{1}{2}$）。

- **两个重要极限**

$$\lim_{x \to 0} \frac{\sin x}{x} = 1 \qquad\qquad \lim_{x \to 0} (1 + x)^{\frac{1}{x}} = e$$

> [!NOTE] 【例】求极限：$\lim_{x \to 0} \left(1 + \sin^2 x\right)^{\frac{1}{1 - \cos x}}$
> **解：**
>
> 属 $1^\infty$ 型，凑第二重要极限：
>
> $$\lim_{x \to 0} \left(1 + \sin^2 x\right)^{\frac{1}{1 - \cos x}} = \lim_{x \to 0} \left[\left(1 + \sin^2 x\right)^{\frac{1}{\sin^2 x}}\right]^{\frac{\sin^2 x}{1 - \cos x}}$$
>
> 计算指数部分的极限：
>
> $$\lim_{x \to 0} \frac{\sin^2 x}{1 - \cos x} = \lim_{x \to 0} \frac{x^2}{\frac{1}{2}x^2} = 2$$
>
> 因此原极限 $= \mathbf{e^2}$。

- **洛必达法则**：对于 $\dfrac{0}{0}$ 或 $\dfrac{\infty}{\infty}$ 型的极限，$\lim \dfrac{f(x)}{g(x)} = \lim \dfrac{f'(x)}{g'(x)}$

> [!NOTE] 【例】求极限：$\lim_{x \to 1} \frac{\ln \cos(x - 1)}{1 - \sin \frac{\pi}{2}x}$
> **解：**
>
> 属 $\dfrac{0}{0}$ 型，使用洛必达法则并结合等价无穷小 $\tan(x - 1) \sim x - 1$（$x \to 1$）：
>
> $$\lim_{x \to 1} \frac{\ln \cos(x - 1)}{1 - \sin \frac{\pi}{2}x} = \lim_{x \to 1} \frac{\frac{-\sin(x - 1)}{\cos(x - 1)}}{-\frac{\pi}{2}\cos \frac{\pi}{2}x} = \frac{2}{\pi} \lim_{x \to 1} \frac{\tan(x - 1)}{\cos \frac{\pi}{2}x} = \frac{2}{\pi} \lim_{x \to 1} \frac{x - 1}{\cos \frac{\pi}{2}x}$$
>
> 仍为 $\dfrac{0}{0}$ 型，再用一次洛必达法则：
>
> $$= \frac{2}{\pi} \lim_{x \to 1} \frac{1}{-\frac{\pi}{2}\sin \frac{\pi}{2}x} = \mathbf{-\frac{4}{\pi^2}}$$

- **泰勒公式**（当 $x \to 0$）

$$e^x = 1 + x + \frac{x^2}{2!} + \cdots + \frac{x^n}{n!} + o(x^n)$$

$$\sin x = x - \frac{x^3}{3!} + \cdots + \frac{(-1)^n}{(2n+1)!} x^{2n+1} + o(x^{2n+1})$$

$$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots + \frac{(-1)^n}{(2n)!} x^{2n} + o(x^{2n})$$

$$\frac{1}{1 - x} = 1 + x + x^2 + \cdots + x^n + o(x^n)$$

$$\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots + \frac{(-1)^{n-1} x^n}{n} + o(x^n)$$

$$(1 + x)^a = 1 + ax + \frac{a(a-1)}{2!} x^2 + \cdots + \frac{a(a-1)\cdots(a-n+1)}{n!} x^n + o(x^n)$$

> [!NOTE] 【例】求极限：$(1)\ \lim_{x \to 0} \frac{(1 - \cos x)\sin x}{x - \sin x}$ ； $(2)\ \lim_{x \to 0} \frac{\frac{x^2}{2} + 1 - \sqrt{1 + x^2}}{(\cos x - e^{x^2})\sin^2 x}$
> **解：**
>
> 1. 分子用等价无穷小 $1 - \cos x \sim \dfrac{1}{2}x^2$、$\sin x \sim x$；分母用泰勒展开 $\sin x = x - \dfrac{x^3}{3!} + o(x^3)$：
>
>    $$\lim_{x \to 0} \frac{\frac{1}{2}x^2 \cdot x}{\frac{1}{6}x^3 + o(x^3)} = \lim_{x \to 0} \frac{\frac{1}{2}}{\frac{1}{6} + \frac{o(x^3)}{x^3}} = \mathbf{3}$$
>
> 2. 分子中 $\sqrt{1 + x^2} = (1 + x^2)^{\frac{1}{2}} = 1 + \dfrac{1}{2}x^2 - \dfrac{1}{8}x^4 + o(x^4)$；分母中 $\sin^2 x \sim x^2$，$\cos x = 1 - \dfrac{x^2}{2} + o(x^2)$，$e^{x^2} = 1 + x^2 + o(x^2)$：
>
>    $$\lim_{x \to 0} \frac{\frac{x^2}{2} + 1 - \left(1 + \frac{1}{2}x^2 - \frac{1}{8}x^4 + o(x^4)\right)}{\left[\left(1 - \frac{x^2}{2} + o(x^2)\right) - \left(1 + x^2 + o(x^2)\right)\right] x^2} = \lim_{x \to 0} \frac{\frac{1}{8}x^4 + o(x^4)}{-\frac{3}{2}x^4 + o(x^4)} = \lim_{x \to 0} \frac{\frac{1}{8} + \frac{o(x^4)}{x^4}}{-\frac{3}{2} + \frac{o(x^4)}{x^4}} = \mathbf{-\frac{1}{12}}$$

- **极限存在准则**
  - **单调有界准则**：单调有界的数列必有极限
  - **夹逼定理**：若 $f(x) \le g(x) \le h(x)$，且 $\lim_{x \to x_0} f(x) = \lim_{x \to x_0} h(x) = A$，则 $\lim_{x \to x_0} g(x) = A$

> [!NOTE] 【例】求极限：$(1)\ \lim_{x \to +\infty} \frac{\sin x}{x}$ ； $(2)\ \lim_{n \to \infty} \left(\frac{1}{n^2+1} + \frac{2}{n^2+2} + \cdots + \frac{n}{n^2+n}\right)$
> **解：**
>
> 1. 因为 $-1 \le \sin x \le 1$，当 $x > 0$ 时：
>
>    $$-\frac{1}{x} \le \frac{\sin x}{x} \le \frac{1}{x}$$
>
>    又 $\lim_{x \to +\infty}\left(-\dfrac{1}{x}\right) = \lim_{x \to +\infty}\dfrac{1}{x} = 0$，由夹逼定理得原极限 $= \mathbf{0}$。
>
> 2. 将各项分母统一放大为最大分母 $n^2 + n$、缩小为最小分母 $n^2 + 1$（分子和为 $1 + 2 + \cdots + n = \dfrac{1}{2}n(n+1)$）：
>
>    $$\frac{\frac{1}{2}n(n+1)}{n^2 + n} \le \frac{1}{n^2+1} + \frac{2}{n^2+2} + \cdots + \frac{n}{n^2+n} \le \frac{\frac{1}{2}n(n+1)}{n^2 + 1}$$
>
>    左侧 $= \dfrac{1}{2}$；右侧 $= \dfrac{\frac{1}{2} + \frac{1}{2n}}{1 + \frac{1}{n^2}} \to \dfrac{1}{2}$（$n \to \infty$）。由夹逼定理得原极限 $= \mathbf{\dfrac{1}{2}}$。

---

### 1.2 未定式极限的计算

- **$\dfrac{0}{0}$ 型**：等价无穷小替换、洛必达法则、泰勒公式

> [!NOTE] 【例】求极限：$\lim_{x \to 0} \frac{\sqrt{1 + \tan x} - \sqrt{1 + \sin x}}{x \ln(1 + x) - x^2}$
> **解：**
>
> 分子有理化，利用 $\sqrt{1+\tan x} + \sqrt{1+\sin x} \to 2$，并结合等价无穷小 $\tan x \sim x$（末步再以 $\sin x \sim x$ 约去 $x$）：
>
> $$\lim_{x \to 0} \frac{\tan x - \sin x}{\left[x\ln(1+x) - x^2\right]\left(\sqrt{1+\tan x} + \sqrt{1+\sin x}\right)} = \lim_{x \to 0} \frac{\tan x(1 - \cos x)}{2x\left[\ln(1+x) - x\right]}$$
>
> 对分子、分母分别使用洛必达法则（先用 $\tan x \sim x$ 与分母 $x$ 约分）：
>
> $$= \lim_{x \to 0} \frac{1 - \cos x}{2\left[\ln(1+x) - x\right]} = \lim_{x \to 0} \frac{\sin x}{2\left(\frac{1}{1+x} - 1\right)} = \lim_{x \to 0} \frac{-\sin x(1+x)}{2x} = \mathbf{-\frac{1}{2}}$$

- **$\dfrac{\infty}{\infty}$ 型**：除以最高阶无穷大、洛必达法则

> [!NOTE] 【例】求极限：$\lim_{x \to \infty} \frac{\ln(1+x)}{\ln(1+x^3)}$
> **解：**
>
> 使用洛必达法则后分子分母同除以最高阶项 $x^3$：
>
> $$\lim_{x \to \infty} \frac{\ln(1+x)}{\ln(1+x^3)} = \lim_{x \to \infty} \frac{\frac{1}{1+x}}{\frac{3x^2}{1+x^3}} = \lim_{x \to \infty} \frac{1+x^3}{3x^2(1+x)} = \lim_{x \to \infty} \frac{1 + \frac{1}{x^3}}{3 + \frac{3}{x}} = \mathbf{\frac{1}{3}}$$

- **$\infty - \infty$ 型**：通分化为 $\dfrac{0}{0}$、根式有理化

> [!NOTE] 【例】求极限：$(1)\ \lim_{x \to 0} \left(\frac{1}{\sin^2 x} - \frac{\cos^2 x}{x^2}\right)$ ； $(2)\ \lim_{x \to +\infty} \left(x - \sqrt{x^2 - x}\right)$
> **解：**
>
> 1. 通分后利用 $\sin^2 x \sim x^2$ 及 $\sin^2 x \cos^2 x = \left(\frac{1}{2}\sin 2x\right)^2 = \frac{1}{4}\sin^2 2x$：
>
>    $$\lim_{x \to 0} \frac{x^2 - \sin^2 x \cos^2 x}{x^2 \sin^2 x} = \lim_{x \to 0} \frac{x^2 - \frac{1}{4}\sin^2 2x}{x^4}$$
>
>    用洛必达法则（利用 $2\sin 2x \cos 2x = \sin 4x$），再对 $\sin 4x$ 泰勒展开：
>
>    $$= \lim_{x \to 0} \frac{2x - \sin 2x \cos 2x}{4x^3} = \lim_{x \to 0} \frac{4x - \sin 4x}{8x^3} = \lim_{x \to 0} \frac{\frac{1}{6}(4x)^3 + o(x^3)}{8x^3} = \mathbf{\frac{4}{3}}$$
>
> 2. 根式有理化后分子分母同除以 $x$：
>
>    $$\lim_{x \to +\infty} \frac{\left(x - \sqrt{x^2 - x}\right)\left(x + \sqrt{x^2 - x}\right)}{x + \sqrt{x^2 - x}} = \lim_{x \to +\infty} \frac{x}{x + \sqrt{x^2 - x}} = \lim_{x \to +\infty} \frac{1}{1 + \sqrt{1 - \frac{1}{x}}} = \mathbf{\frac{1}{2}}$$

- **$0 \times \infty$ 型**：写成分式，化为 $\dfrac{0}{0}$、$\dfrac{\infty}{\infty}$

> [!NOTE] 【例】求极限：$\lim_{x \to -\infty} x\left(\arctan x + \frac{\pi}{2}\right)$
> **解：**
>
> 把 $x$ 放到分母变成 $\dfrac{1}{x}$，化为 $\dfrac{0}{0}$ 型后用洛必达法则：
>
> $$\lim_{x \to -\infty} \frac{\arctan x + \frac{\pi}{2}}{\frac{1}{x}} = \lim_{x \to -\infty} \frac{\frac{1}{1+x^2}}{-\frac{1}{x^2}} = \lim_{x \to -\infty} \left(-\frac{x^2}{1+x^2}\right) = \lim_{x \to -\infty} \left(-\frac{1}{1 + \frac{1}{x^2}}\right) = \mathbf{-1}$$

- **$1^\infty$ 型**：凑基本极限、化为以 $e$ 为底的指数

> [!NOTE] 【例】求极限：$\lim_{x \to 0^+} (\cos\sqrt{x})^{\frac{1}{x}}$
> **解：**
>
> 凑第二重要极限：
>
> $$\lim_{x \to 0^+} (\cos\sqrt{x})^{\frac{1}{x}} = \lim_{x \to 0^+} \left(\left[1 + (\cos\sqrt{x} - 1)\right]^{\frac{1}{\cos\sqrt{x} - 1}}\right)^{\frac{\cos\sqrt{x} - 1}{x}}$$
>
> 利用 $1 - \cos\sqrt{x} \sim \dfrac{1}{2}x$ 计算指数极限：
>
> $$\lim_{x \to 0^+} \frac{\cos\sqrt{x} - 1}{x} = \lim_{x \to 0^+} \frac{-\frac{1}{2}x}{x} = -\frac{1}{2}$$
>
> 故原极限 $= \mathbf{e^{-\frac{1}{2}}}$。

- **$0^0$，$\infty^0$ 型**：化为以 $e$ 为底的指数

> [!NOTE] 【例】求极限：$\lim_{x \to 0^+} \left(\frac{1}{\sqrt{x}}\right)^{\tan x}$
> **解：**
>
> 利用恒等式 $A^B = e^{B \ln A}$，化为以 $e$ 为底的指数：
>
> $$\left(\frac{1}{\sqrt{x}}\right)^{\tan x} = e^{\tan x \cdot \ln \frac{1}{\sqrt{x}}} = e^{-\frac{1}{2}\tan x \cdot \ln x}$$
>
> 先求 $\lim_{x \to 0^+} (\tan x \cdot \ln x)$，使用 $\tan x \sim x$ 并化为 $\dfrac{\infty}{\infty}$ 型用洛必达法则：
>
> $$\lim_{x \to 0^+} (\tan x \cdot \ln x) = \lim_{x \to 0^+} (x \ln x) = \lim_{x \to 0^+} \frac{\ln x}{\frac{1}{x}} = \lim_{x \to 0^+} \frac{\frac{1}{x}}{-\frac{1}{x^2}} = \lim_{x \to 0^+} (-x) = 0$$
>
> 因此原极限 $= e^{-\frac{1}{2} \cdot 0} = e^0 = \mathbf{1}$。

---

### 1.3 函数的连续性

- **连续性的概念**
  - 若函数 $f(x)$ 在 $x = x_0$ 附近有定义，而且 $\lim_{x \to x_0} f(x) = f(x_0)$，则称 $f(x)$ 在 $x = x_0$ 处连续
  - 如果函数 $f(x)$ 在 $[a, b]$ 上任意一点都连续，则称 $f(x)$ 在 $[a, b]$ 上连续
    - 注：两个端点只考虑单侧极限

> [!NOTE] 【例】下列函数在 $x = 0$ 处连续，求 $a, b$ 的值。
> $$f(x) = \begin{cases} \dfrac{\ln(1+x)}{x} + a & x > 0 \\ 0 & x = 0 \\ \dfrac{\sqrt{1+x} - \sqrt{1-x}}{x} + b & -1 \le x < 0 \end{cases}$$
>
> **解：**
>
> 在 $x = 0$ 处连续等价于 $\lim_{x \to 0^+} f(x) = \lim_{x \to 0^-} f(x) = f(0) = 0$：
>
> - 右极限：$\lim_{x \to 0^+} \left(\dfrac{\ln(1+x)}{x} + a\right) = 1 + a = 0 \implies a = -1$
> - 左极限（分子有理化）：
>
>   $$\lim_{x \to 0^-} \left(\frac{\sqrt{1+x} - \sqrt{1-x}}{x} + b\right) = \lim_{x \to 0^-} \frac{2x}{x\left(\sqrt{1+x} + \sqrt{1-x}\right)} + b = 1 + b = 0 \implies b = -1$$
>
> 故 **$a = -1,\ b = -1$**。

- **间断点**
  - 若函数 $f(x)$ 在 $x = x_0$ 附近有定义，但是在 $x = x_0$ 处没有定义、没有极限，或 $\lim_{x \to x_0} f(x) \neq f(x_0)$，则称 $f(x)$ 在 $x = x_0$ 处间断

```mermaid
flowchart LR
  A["间断点"] --> Q1{"左右极限存在吗？"}
  Q1 -->|"都存在"| B["第一类间断点"]
  Q1 -->|"不都存在"| C["第二类间断点"]
  B --> Q2{"左右极限相等吗？"}
  Q2 -->|"相等"| B1["可去间断点"]
  Q2 -->|"不相等"| B2["跳跃间断点"]
  C --> Q3{"为什么不存在？"}
  Q3 -->|"趋于无穷"| C1["无穷间断点"]
  Q3 -->|"震荡"| C2["震荡间断点"]
```

> [!NOTE] 【例】函数 $f(x) = \frac{1}{1 - e^{\frac{x}{1 - x}}}$ 在 $x = 1$ 处的间断点类型是什么？
> **解：**
>
> 分别考察 $x \to 1^+$ 与 $x \to 1^-$ 时的单侧极限：
>
> - 当 $x \to 1^+$ 时：$\dfrac{x}{1 - x} \to -\infty \implies e^{\frac{x}{1 - x}} \to 0 \implies f(x) \to 1$
> - 当 $x \to 1^-$ 时：$\dfrac{x}{1 - x} \to +\infty \implies e^{\frac{x}{1 - x}} \to +\infty \implies f(x) \to 0$
>
> 左右极限都存在但不相等，因此 $x = 1$ 是**第一类间断点（跳跃间断点）**。

- **闭区间上连续函数的性质** \
  若 $f(x)$ 在 $[a, b]$ 上连续：
  - **最值定理**：$f(x)$ 在 $[a, b]$ 上能取到最大值 $M$ 和最小值 $m$
  - **有界定理**：$f(x)$ 在 $[a, b]$ 上有界 $[m, M]$
  - **零点定理**：若 $f(a)f(b) < 0$，则 $\exists c \in (a, b)$，使 $f(c) = 0$
  - **介值定理**：对于任意 $p \in [m, M]$，都 $\exists c \in [a, b]$，使 $f(c) = p$

> [!NOTE] 【例】已知 $f(x)$ 是 $[0, 1]$ 上的连续函数，$f(0) = f(1)$，求证：$\exists c \in \left[0, \frac{1}{2}\right]$，使得 $f\left(c + \frac{1}{2}\right) = f(c)$。
> **证明：**
>
> 构造辅助函数 $F(x) = f\left(x + \dfrac{1}{2}\right) - f(x)$，显然 $F(x)$ 在 $\left[0, \dfrac{1}{2}\right]$ 上连续。计算端点函数值并利用 $f(0) = f(1)$：
>
> $$F(0) = f\left(\frac{1}{2}\right) - f(0), \qquad F\left(\frac{1}{2}\right) = f(1) - f\left(\frac{1}{2}\right)$$
>
> 两式相加得：
>
> $$F(0) + F\left(\frac{1}{2}\right) = f(1) - f(0) = 0$$
>
> - 若 $F(0) = 0$（即 $F\left(\frac{1}{2}\right) = 0$），取 $c = 0 \in \left[0, \dfrac{1}{2}\right]$，则 $F(c) = 0$；
> - 若 $F(0) \neq 0$，则 $F(0)$ 与 $F\left(\dfrac{1}{2}\right)$ 一正一负，即 $F(0)F\left(\dfrac{1}{2}\right) < 0$。由零点定理，存在 $c \in \left(0, \dfrac{1}{2}\right) \subset \left[0, \dfrac{1}{2}\right]$ 使得 $F(c) = 0$。
>
> 综上，总存在 $c \in \left[0, \dfrac{1}{2}\right]$，使得 $f\left(c + \dfrac{1}{2}\right) = f(c)$。证毕。

---

## 第 2 课：一元函数微分学（微积分上）

### 2.1 导数与微分的概念

- **导数** \
  若函数 $f(x)$ 在 $x = x_0$ 附近有定义，若极限 $\lim_{\Delta x \to 0} \dfrac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}$ 存在，则称 $f(x)$ 在 $x_0$ 处可导，该极限称为 $f(x)$ 在 $x_0$ 处的导数，记为 $f'(x_0)$

> [!NOTE] 【例】设 $f(x)$ 可导且为偶函数，$f'(1) = 2$，求 $\lim_{x \to 0} \frac{x}{f(1 + 3x) - f(-1 + x)}$。
> **解：**
>
> 因为 $f(x)$ 是偶函数，所以 $f(-1 + x) = f(1 - x)$。先计算原式的倒数极限并凑导数定义：
>
> $$\lim_{x \to 0} \frac{f(1 + 3x) - f(1 - x)}{x} = \lim_{x \to 0} \frac{f(1 + 3x) - f(1)}{x} + \lim_{x \to 0} \frac{f(1) - f(1 - x)}{x}$$
>
> $$= 3 \lim_{x \to 0} \frac{f(1 + 3x) - f(1)}{3x} + \lim_{x \to 0} \frac{f(1 - x) - f(1)}{-x} = 3f'(1) + f'(1) = 4f'(1) = 8$$
>
> 取倒数得原极限 $= \mathbf{\dfrac{1}{8}}$。

- **导数**（续）
  - 若单侧极限存在，则可定义**左导数** $f'_-(x_0)$ 和**右导数** $f'_+(x_0)$
  - 若函数 $f(x)$ 在区间内每一点的导数都存在（两端只考虑左/右导数），则称 $f(x)$ 在该区间上可导，导函数记为 $f'(x)$
  - **可导一定连续，连续不一定可导**

> [!NOTE] 【例】函数 $f(x) = \begin{cases} \sin ax & (x \le 0) \\ \ln(1 + x) + b & (x > 0) \end{cases}$ 在 $\mathbb{R}$ 上可导，求 $a, b$ 的值。
> **解：**
>
> 在 $x \neq 0$ 处各分段均初等可导，只需在分段点 $x = 0$ 处同时满足连续与左、右导数相等：
>
> 1. 连续性：$f(0) = \sin 0 = 0$，$\lim_{x \to 0^+} [\ln(1 + x) + b] = b$，故 $b = 0$。
> 2. 可导性：
>    - 左导数：$f'_-(0) = \left. a\cos ax \right|_{x=0} = a$
>    - 右导数：$f'_+(0) = \left. \dfrac{1}{1 + x} \right|_{x=0} = 1$（且 $b = 0$ 保证右极限等于 $f(0)$）
>
> 令 $f'_-(0) = f'_+(0)$ 得 **$a = 1,\ b = 0$**。

- **微分**
  - 若函数 $f(x)$ 在 $x = x_0$ 附近有定义，若 $\Delta y = f(x_0 + \Delta x) - f(x_0) = A\Delta x + o(\Delta x)$ ($\Delta x \to 0$)，则称 $y = f(x)$ 在 $x_0$ 处可微，记为 $dy = A\,dx$
  - 可以证明，**可导和可微等价**，上式中的 $A$ 就是 $f'(x_0)$，因此导数 $f'(x)$ 也可记为 $\dfrac{dy}{dx}$

- **导数的几何意义** \
  导数 $f'(x_0)$ 表示曲线 $y = f(x)$ 在该处的切线斜率，**法线与切线垂直**

- **高阶导数** \
  对导数再求导即为高阶导数，记为 $f''(x)$，$f^{(3)}(x)$ 等，或 $\dfrac{d^2y}{dx^2}$，$\dfrac{d^3y}{dx^3}$ 等

---

### 2.2 导数与微分的计算

- **基本初等函数的导数**

| 原函数 | 导函数 | 原函数 | 导函数 | 原函数 | 导函数 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $x^\alpha$ | $\alpha x^{\alpha - 1}$ | $\sin x$ | $\cos x$ | $\arcsin x$ | $\dfrac{1}{\sqrt{1 - x^2}}$ |
| $a^x$ | $a^x \ln a$ | $\cos x$ | $-\sin x$ | $\arccos x$ | $-\dfrac{1}{\sqrt{1 - x^2}}$ |
| $\log_a x$ | $\dfrac{1}{x \ln a}$ | $\tan x$ | $\dfrac{1}{\cos^2 x}$ | $\arctan x$ | $\dfrac{1}{1 + x^2}$ |

- **导数的四则运算** \
  若 $u, v$ 可导

| 原函数 | $u \pm v$ | $uv$ | $\dfrac{u}{v}$ |
| :---: | :---: | :---: | :---: |
| 导函数 | $u' \pm v'$ | $u'v + uv'$ | $\dfrac{u'v - uv'}{v^2}$ |

- **复合函数求导法则**

$$\frac{dy}{dx} = \frac{dy}{du} \times \frac{du}{dx}$$

对于 $f^g$ 形式的函数，应该化为 $e^{g\ln f}$，再用复合函数求导法则进行求导

> [!NOTE] 【例】(1) 求函数 $y = x^{\sin x}$ 的导数；(2) 求函数 $y = \ln\left(x + \sqrt{x^2 + 1}\right)$ 的微分。
> **解：**
>
> 1. 对 $x > 0$，将幂指函数化为 $y = e^{\sin x \cdot \ln x}$，由链式法则与乘法法则得：
>
>    $$y' = e^{\sin x \cdot \ln x} \cdot \left(\sin x \cdot \ln x\right)' = x^{\sin x}\left(\cos x \cdot \ln x + \frac{\sin x}{x}\right)$$
>
> 2. 令 $u = x + \sqrt{x^2 + 1}$，则 $y = \ln u$：
>
>    $$\frac{dy}{dx} = \frac{1}{x + \sqrt{x^2 + 1}} \cdot \left(1 + \frac{2x}{2\sqrt{x^2 + 1}}\right) = \frac{1}{x + \sqrt{x^2 + 1}} \cdot \frac{\sqrt{x^2 + 1} + x}{\sqrt{x^2 + 1}} = \frac{1}{\sqrt{x^2 + 1}}$$
>
>    因此微分为 **$dy = \dfrac{dx}{\sqrt{x^2 + 1}}$**。

- **反函数求导法则** \
  如果 $y = f(x)$ 与 $x = g(y)$ 互为反函数，则

$$g'(y) = \frac{1}{f'} \qquad\qquad g''(y) = -\frac{f''}{f'^3}$$

> [!NOTE] 【例】设 $y = e^x + \ln x$，求其反函数 $x = x(y)$ 的一阶导数 $\frac{dx}{dy}$ 和二阶导数 $\frac{d^2x}{dy^2}$。
> **解：**
>
> 定义域为 $x > 0$。先求 $y$ 对 $x$ 的一阶、二阶导数：
>
> $$\frac{dy}{dx} = e^x + \frac{1}{x} > 0, \qquad \frac{d^2y}{dx^2} = e^x - \frac{1}{x^2}$$
>
> 由反函数求导法则得：
>
> $$\frac{dx}{dy} = \frac{1}{e^x + \frac{1}{x}} = \frac{x}{x e^x + 1}$$
>
> $$\frac{d^2x}{dy^2} = \frac{d}{dx}\!\left(\frac{1}{f'(x)}\right) \cdot \frac{dx}{dy} = -\frac{f''(x)}{\left[f'(x)\right]^3} = -\frac{e^x - \frac{1}{x^2}}{\left(e^x + \frac{1}{x}\right)^3} = -\frac{x(x^2 e^x - 1)}{(x e^x + 1)^3}$$

- **隐函数求导** \
  对于函数 $F(x, y) = 0$ 确定的函数，将 $y$ 看做 $x$ 的函数，两边分别求导即可

> [!NOTE] 【例】求曲线 $x^2 + xy + y^2 = 4$ 在 $(2, -2)$ 处的切线和法线方程。
> **解：**
>
> 方程两边对 $x$ 求导（视 $y = y(x)$）：
>
> $$2x + y + xy' + 2yy' = 0 \implies y' = -\frac{2x + y}{x + 2y}$$
>
> 代入 $(x, y) = (2, -2)$（验证 $4 - 4 + 4 = 4$，点在曲线上）：
>
> $$k = y'\big|_{(2, -2)} = -\frac{4 - 2}{2 - 4} = 1$$
>
> - **切线方程**：$y + 2 = 1 \cdot (x - 2)$，即 **$y = x - 4$**
> - **法线方程**：$y + 2 = -1 \cdot (x - 2)$，即 **$y = -x$**

> [!NOTE] 【例】设函数 $y = y(x)$ 由 $e^{xy} + 3x = x^2 + y$ 确定，求 $y''(0)$。
> **解：**
>
> 1. 代入 $x = 0$：$e^0 + 0 = 0 + y(0) \implies y(0) = 1$。
> 2. 方程两边对 $x$ 求一阶导数：
>
>    $$e^{xy}(y + xy') + 3 = 2x + y'$$
>
>    代入 $x = 0,\,y = 1$：$1 \cdot (1 + 0) + 3 = 0 + y'(0) \implies y'(0) = 4$。
> 3. 对一阶导数等式两边再对 $x$ 求导：
>
>    $$e^{xy}(y + xy')^2 + e^{xy}(y' + y' + xy'') = 2 + y''$$
>
>    代入 $x = 0,\,y = 1,\,y'(0) = 4$：$1 \cdot 1^2 + 1 \cdot (4 + 4 + 0) = 2 + y''(0)$，解得 **$y''(0) = 7$**。

- **参数方程确定的函数求导**

$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} \qquad\qquad \frac{d^2y}{dx^2} = \frac{dy'/dt}{dx/dt}$$

> [!NOTE] 【例】设函数 $y = y(x)$ 由参数方程 $\begin{cases} x = t - \ln(1 + t) \\ y = t^3 + t^2 \end{cases}$ 所确定，求 $\frac{dy}{dx}$ 和 $\frac{d^2y}{dx^2}$。
> **解：**
>
> 定义域要求 $t > -1$ 且 $\frac{dx}{dt} \neq 0$（即 $t \neq 0$）。分别对 $t$ 求导：
>
> $$\frac{dx}{dt} = 1 - \frac{1}{1 + t} = \frac{t}{1 + t}, \qquad \frac{dy}{dt} = 3t^2 + 2t$$
>
> 故一阶导数为：
>
> $$\frac{dy}{dx} = \frac{3t^2 + 2t}{\frac{t}{1 + t}} = (3t + 2)(1 + t) = \mathbf{3t^2 + 5t + 2}$$
>
> 记 $y' = \frac{dy}{dx}$，对 $t$ 求导得 $\frac{dy'}{dt} = 6t + 5$，故二阶导数为：
>
> $$\frac{d^2y}{dx^2} = \frac{6t + 5}{\frac{t}{1 + t}} = \mathbf{\frac{(6t + 5)(1 + t)}{t}}$$

---

### 2.3 利用导数研究函数的性质

- **函数的单调性**
  - 若函数在 $(a, b)$ 内 $f'(x) \ge 0$（不在某一区间恒为零），则在 $[a, b]$ 上单调递增
  - 若函数在 $(a, b)$ 内 $f'(x) \le 0$（不在某一区间恒为零），则在 $[a, b]$ 上单调递减

- **函数的极值** \
  函数的极值点必有 $f'(x_0) = 0$
  - 若导数**左正右负**，或 $f''(x_0) < 0$，则为**极大值点**
  - 若导数**左负右正**，或 $f''(x_0) > 0$，则为**极小值点**
  - 若导数**两侧同号**，则不是极值点

- **函数的最值** \
  函数的最大/最小值点只会出现在**极值点**、**端点**、**不可导点**

> [!NOTE] 【例】求函数 $y = x + \frac{x}{x^2 - 1}$ 的所有最大单调区间、极大值与极小值点。
> **解：**
>
> 定义域为 $x \neq \pm 1$。求导并通分因式分解：
>
> $$y' = 1 + \frac{(x^2 - 1) - x \cdot 2x}{(x^2 - 1)^2} = \frac{(x^2 - 1)^2 - x^2 - 1}{(x^2 - 1)^2} = \frac{x^4 - 3x^2}{(x^2 - 1)^2} = \frac{x^2(x^2 - 3)}{(x^2 - 1)^2}$$
>
> 令 $y' = 0$，得驻点 $x = 0,\,\pm\sqrt{3}$；连同无定义点 $x = \pm 1$ 将定义域分段列表：
>
> | $x$ | $(-\infty, -\sqrt{3})$ | $-\sqrt{3}$ | $(-\sqrt{3}, -1)$ | $(-1, 0)$ | $0$ | $(0, 1)$ | $(1, \sqrt{3})$ | $\sqrt{3}$ | $(\sqrt{3}, +\infty)$ |
> | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
> | $y'$ | $+$ | $0$ | $-$ | $-$ | $0$ | $-$ | $-$ | $0$ | $+$ |
> | $y$ | $\nearrow$ | 极大 | $\searrow$ | $\searrow$ | 非极值点 | $\searrow$ | $\searrow$ | 极小 | $\nearrow$ |
>
> （由于 $x = 0$ 在定义域内且函数在 $x = 0$ 处连续，$(-1, 0)$ 与 $(0, 1)$ 合并为 $(-1, 1)$；而 $x = \pm 1$ 是间断点，不可跨越合并。）
>
> - **最大单调递增区间**：$(-\infty, -\sqrt{3}]$，$[\sqrt{3}, +\infty)$
> - **最大单调递减区间**：$[-\sqrt{3}, -1)$，$(-1, 1)$，$(1, \sqrt{3}]$
> - **极大值点**：$x = -\sqrt{3}$，极大值 $y(-\sqrt{3}) = -\dfrac{3\sqrt{3}}{2}$
> - **极小值点**：$x = \sqrt{3}$，极小值 $y(\sqrt{3}) = \dfrac{3\sqrt{3}}{2}$

- **曲线的凹凸性**
  - 若函数在 $(a, b)$ 内 $f''(x) \ge 0$（不在某一区间恒为零），则在 $[a, b]$ 上是**凹的（下凸）**（弧形似 $\cup$）
  - 若函数在 $(a, b)$ 内 $f''(x) \le 0$（不在某一区间恒为零），则在 $[a, b]$ 上是**凸的（上凸）**（弧形似 $\cap$）

- **曲线的拐点** \
  曲线凹凸的分界点称为**拐点**，拐点必有 $f''(x_0) = 0$，且二阶导两侧异号 \
  若三阶导不为零，可直接判定为拐点

> [!NOTE] 【例】求函数 $y = x + \frac{x}{x^2 - 1}$ 的上凸下凸区间、拐点。
> **解：**
>
> 定义域为 $x \neq \pm 1$。承接上题 $y' = \dfrac{x^2(x^2 - 3)}{(x^2 - 1)^2}$，再求一阶导：
>
> $$y'' = \frac{[2x(x^2 - 3) + 2x^3](x^2 - 1)^2 - x^2(x^2 - 3) \cdot 4x(x^2 - 1)}{(x^2 - 1)^4} = \frac{2x(x^2 + 3)}{(x^2 - 1)^3}$$
>
> 令 $y'' = 0$ 得 $x = 0$（因 $x^2 + 3 > 0$）。连同无定义点 $x = \pm 1$ 列表：
>
> | $x$ | $(-\infty, -1)$ | $(-1, 0)$ | $0$ | $(0, 1)$ | $(1, +\infty)$ |
> | :---: | :---: | :---: | :---: | :---: | :---: |
> | $y''$ | $-$ | $+$ | $0$ | $-$ | $+$ |
> | $y$ | 上凸 | 下凸 | 拐点 $(0, 0)$ | 上凸 | 下凸 |
>
> - **上凸区间**：$(-\infty, -1)$，$(0, 1)$
> - **下凸区间**：$(-1, 0)$，$(1, +\infty)$
> - **拐点**：**$(0, 0)$**（$x = \pm 1$ 不在定义域内，不是拐点；且 $y'''(0) = -6 \neq 0$ 亦可直接确认）

- **渐近线**
  - **竖直渐近线**：若 $\lim_{x \to x_0^{+ \text{或} -}} f(x) = \infty$，则 $x = x_0$ 是竖直渐近线，只会出现在无穷间断点处
  - **水平渐近线**：若 $\lim_{x \to + \text{或} -\infty} f(x) = A$，则 $y = A$ 是水平渐近线
  - **斜渐近线**：若 $\lim_{x \to + \text{或} -\infty} \dfrac{f(x)}{x} = A$，且 $\lim_{x \to + \text{或} -\infty} [f(x) - Ax] = B$，则 $y = Ax + B$ 是斜渐近线

> [!NOTE] 【例】求函数 $y = x + \frac{x}{x^2 - 1}$ 的渐近线。
> **解：**
>
> 1. **竖直渐近线**：仅需考察间断点 $x = \pm 1$：
>    $$\lim_{x \to 1^+} \left(x + \frac{x}{x^2 - 1}\right) = +\infty,\quad \lim_{x \to 1^-} \left(x + \frac{x}{x^2 - 1}\right) = -\infty$$
>    $$\lim_{x \to -1^+} \left(x + \frac{x}{x^2 - 1}\right) = +\infty,\quad \lim_{x \to -1^-} \left(x + \frac{x}{x^2 - 1}\right) = -\infty$$
>    故竖直渐近线为 **$x = 1$** 和 **$x = -1$**。
> 2. **水平渐近线**：
>    $$\lim_{x \to +\infty} \left(x + \frac{x}{x^2 - 1}\right) = +\infty,\quad \lim_{x \to -\infty} \left(x + \frac{x}{x^2 - 1}\right) = -\infty$$
>    故**不存在水平渐近线**。
> 3. **斜渐近线**（$x \to \pm\infty$ 时结果一致）：
>    $$A = \lim_{x \to \pm\infty} \frac{y}{x} = \lim_{x \to \pm\infty} \left(1 + \frac{1}{x^2 - 1}\right) = 1$$
>    $$B = \lim_{x \to \pm\infty} (y - x) = \lim_{x \to \pm\infty} \frac{x}{x^2 - 1} = 0$$
>    故斜渐近线为 **$y = x$**。

---

### 2.4 微分中值定理

以下定理均假设出现的函数在 $[a, b]$ 上连续、$(a, b)$ 上可导

- **罗尔中值定理** \
  若 $f(a) = f(b)$，则 $\exists c \in (a, b)$，使 $f'(c) = 0$（几何上存在水平切线）

> [!NOTE] 【例】设 $f(x)$ 在 $(0, +\infty)$ 上可导，$f(a) = f(b) = 0$，证明存在 $c \in (a, b)$，使得 $cf'(c) + 3f(c) = 0$。
> **证明：**
>
> 构造辅助函数 $g(x) = x^3 f(x)$。则 $g(x)$ 在 $[a, b]$ 上连续，在 $(a, b)$ 上可导，且：
>
> $$g(a) = a^3 f(a) = 0, \qquad g(b) = b^3 f(b) = 0$$
>
> 由罗尔中值定理，存在 $c \in (a, b)$，使得 $g'(c) = 0$，即：
>
> $$g'(c) = c^3 f'(c) + 3c^2 f(c) = 0$$
>
> 因 $c \in (a, b) \subset (0, +\infty)$，有 $c^2 > 0$，两边同除以 $c^2$ 即得 **$cf'(c) + 3f(c) = 0$**。证毕。

- **拉格朗日中值定理** \
  $\exists c \in (a, b)$，使 $f(b) - f(a) = f'(c)(b - a)$（几何上存在与两端点连线平行的切线）

> [!NOTE] 【例】设 $f(x)$ 在 $[0, 1]$ 上连续，在 $(0, 1)$ 上一阶可导，且 $f'(x) \ge 1$ 恒成立。已知 $f(0) = 0$，$f(1) = 1$。求证：$\forall x \in [0, 1]$，$f(x) = x$。
> **证明（反证法）：**
>
> 假设存在 $x_0 \in [0, 1]$ 使得 $f(x_0) \neq x_0$。因 $f(0) = 0,\,f(1) = 1$，必有 $x_0 \in (0, 1)$。
>
> 1. 若 $f(x_0) < x_0$，在 $[0, x_0]$ 上对 $f$ 应用拉格朗日中值定理，存在 $c \in (0, x_0)$ 使得：
>    $$f'(c) = \frac{f(x_0) - f(0)}{x_0 - 0} = \frac{f(x_0)}{x_0} < 1$$
>    与 $f'(x) \ge 1$ 矛盾。
> 2. 若 $f(x_0) > x_0$，在 $[x_0, 1]$ 上对 $f$ 应用拉格朗日中值定理，存在 $c \in (x_0, 1)$ 使得：
>    $$f'(c) = \frac{f(1) - f(x_0)}{1 - x_0} = \frac{1 - f(x_0)}{1 - x_0} < 1$$
>    与 $f'(x) \ge 1$ 矛盾。
>
> 故假设不成立，对任意 $x \in [0, 1]$ 均有 **$f(x) = x$**。证毕。

- **柯西中值定理**：$\exists c \in (a, b)$，使 $\dfrac{f(b) - f(a)}{g(b) - g(a)} = \dfrac{f'(c)}{g'(c)}$

> [!NOTE] 【例】设 $f(x)$ 在 $(0, +\infty)$ 上可导，对于 $a, b > 0$，证明存在 $c \in (a, b)$，使得 $f(b) - f(a) = cf'(c)\ln\frac{b}{a}$。
> **证明：**
>
> 令 $g(x) = \ln x$。在 $[a, b] \subset (0, +\infty)$ 上，$f, g$ 均连续，在 $(a, b)$ 上可导且 $g'(x) = \dfrac{1}{x} \neq 0$。
>
> 由柯西中值定理，存在 $c \in (a, b)$，使得：
>
> $$\frac{f(b) - f(a)}{\ln b - \ln a} = \frac{f'(c)}{g'(c)} = \frac{f'(c)}{1/c} = cf'(c)$$
>
> 两边同乘 $\ln b - \ln a = \ln\dfrac{b}{a}$，即得 **$f(b) - f(a) = cf'(c)\ln\dfrac{b}{a}$**。证毕。

- **泰勒中值定理**

  $$f(x) = f(x_0) + \frac{f'(x_0)}{1!}(x - x_0) + \frac{f''(x_0)}{2!}(x - x_0)^2 + \cdots + \frac{f^{(n)}(x_0)}{n!}(x - x_0)^n + R_n(x)$$

  - $R_n(x) = o((x - x_0)^n)$，这一项称为**皮亚诺余项**
  - 在 $x$ 和 $x_0$ 之间存在 $c$，使 $R_n(x) = \dfrac{f^{(n+1)}(c)}{(n+1)!}(x - x_0)^{n+1}$，这一项称为**拉格朗日余项**

> [!NOTE] 【例】求函数 $f(x) = \frac{1}{x}$ 在 $x = -1$ 处的 $2$ 阶泰勒展开。
> **解：**
>
> 依次求导并代入 $x_0 = -1$：
>
> - $f(x) = x^{-1} \implies f(-1) = -1$
> - $f'(x) = -x^{-2} \implies f'(-1) = -1$
> - $f''(x) = 2x^{-3} \implies f''(-1) = -2$
>
> 代入带皮亚诺余项的 $2$ 阶泰勒公式：
>
> $$f(x) = -1 + \frac{-1}{1!}(x + 1) + \frac{-2}{2!}(x + 1)^2 + o((x + 1)^2) = \mathbf{-1 - (x + 1) - (x + 1)^2 + o((x + 1)^2)}$$

- **麦克劳林公式** \
  特别地，$x_0 = 0$ 时的泰勒展开也称为**麦克劳林公式**

$$e^x = 1 + x + \frac{x^2}{2!} + \cdots + \frac{x^n}{n!} + o(x^n)$$

$$\sin x = x - \frac{x^3}{3!} + \cdots + \frac{(-1)^n}{(2n+1)!}x^{2n+1} + o(x^{2n+1})$$

$$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots + \frac{(-1)^n}{(2n)!}x^{2n} + o(x^{2n})$$

$$\frac{1}{1 - x} = 1 + x + \cdots + x^n + o(x^n)$$

$$\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots + \frac{(-1)^{n-1}x^n}{n} + o(x^n)$$

$$(1 + x)^a = 1 + ax + \frac{a(a-1)}{2!}x^2 + \cdots + \frac{a(a-1)\cdots(a-n+1)}{n!}x^n + o(x^n)$$

> [!NOTE] 【例】求函数 $f(x) = xe^x$ 具有皮亚诺余项的 $n$ 阶麦克劳林公式。
> **解：**
>
> 利用 $e^x$ 的 $(n-1)$ 阶麦克劳林展开（$n \ge 1$）：
>
> $$e^x = 1 + x + \frac{x^2}{2!} + \cdots + \frac{x^{n-1}}{(n-1)!} + o(x^{n-1})$$
>
> 两边同乘 $x$（利用 $x \cdot o(x^{n-1}) = o(x^n)$）：
>
> $$xe^x = \mathbf{x + x^2 + \frac{x^3}{2!} + \cdots + \frac{x^n}{(n-1)!} + o(x^n)}$$
>
> （当 $n = 1$ 时退化为 $xe^x = x + o(x)$。）

> [!NOTE] 【例】求函数 $f(x) = \ln x$ 在 $x = 2$ 处的泰勒展开。
> **解：**
>
> 凑 $\ln(1 + t)$ 的形式（令 $t = \dfrac{x - 2}{2}$）：
>
> $$\ln x = \ln\left(2 \cdot \frac{x}{2}\right) = \ln 2 + \ln\left(1 + \frac{x - 2}{2}\right)$$
>
> 代入 $\ln(1 + t) = t - \dfrac{t^2}{2} + \dfrac{t^3}{3} - \cdots + \dfrac{(-1)^{n-1}t^n}{n} + o(t^n)$，并利用 $o\!\left(\left(\frac{x-2}{2}\right)^n\right) = o((x-2)^n)$：
>
> $$\ln x = \mathbf{\ln 2 + \frac{x - 2}{2} - \frac{(x - 2)^2}{2 \cdot 2^2} + \frac{(x - 2)^3}{3 \cdot 2^3} - \cdots + \frac{(-1)^{n-1}(x - 2)^n}{n \cdot 2^n} + o((x - 2)^n)}$$

- **拉格朗日余项应用**（谷底最小值示意：曲线过 $(0, 0)$ 与 $(1, 0)$，谷底在 $(a, -1)$）

$$f(x) = f(x_0) + \frac{f'(x_0)}{1!}(x - x_0) + \cdots + \frac{f^{(n)}(x_0)}{n!}(x - x_0)^n + \frac{f^{(n+1)}(c)}{(n+1)!}(x - x_0)^{n+1}$$

> [!NOTE] 【例】设 $f(x)$ 在 $[0, 1]$ 上连续，$(0, 1)$ 上可导，$f(0) = f(1) = 0$，$f(x)$ 在 $[0, 1]$ 上的最小值是 $-1$，证明：存在 $c \in (0, 1)$，使 $f''(c) \ge 8$。
> **证明：**
>
> 记最小值点为 $a$，即 $f(a) = -1$。因为 $f(0) = f(1) = 0 > -1$，最小值必在开区间内部取得，故 $a \in (0, 1)$ 且 $f'(a) = 0$。
>
> 在 $x_0 = a$ 处将 $f(x)$ 作带拉格朗日余项的 $1$ 阶泰勒展开：
>
> $$f(x) = f(a) + f'(a)(x - a) + \frac{f''(c)}{2!}(x - a)^2 = -1 + \frac{f''(c)}{2}(x - a)^2$$
>
> 1. 若 $0 < a \le \dfrac{1}{2}$，取 $x = 0$，存在 $c \in (0, a) \subset (0, 1)$ 使：
>    $$0 = f(0) = -1 + \frac{f''(c)}{2}a^2 \implies f''(c) = \frac{2}{a^2} \ge \frac{2}{(1/2)^2} = 8$$
> 2. 若 $\dfrac{1}{2} < a < 1$，取 $x = 1$，存在 $c \in (a, 1) \subset (0, 1)$ 使：
>    $$0 = f(1) = -1 + \frac{f''(c)}{2}(1 - a)^2 \implies f''(c) = \frac{2}{(1 - a)^2} > \frac{2}{(1/2)^2} = 8$$
>
> 综上，总存在 $c \in (0, 1)$，使 **$f''(c) \ge 8$**。证毕。

> [!NOTE] 【例】设 $f(x)$ 在 $[0, 1]$ 上连续，$(0, 1)$ 上可导，$f(0) = 0$，$f(1) = 1$，$f'(0) = f'(1) = 0$，证明：存在 $c \in (0, 1)$，使 $\lvert f''(c) \rvert \ge 4$。
> **证明：**
>
> 分别在 $x_0 = 0$ 和 $x_0 = 1$ 处作带拉格朗日余项的 $1$ 阶泰勒展开，并代入 $x = \dfrac{1}{2}$：
>
> - 在 $x_0 = 0$ 处：存在 $a \in \left(0, \dfrac{1}{2}\right)$，使
>   $$f\!\left(\frac{1}{2}\right) = f(0) + f'(0)\cdot\frac{1}{2} + \frac{f''(a)}{2}\left(\frac{1}{2}\right)^2 = \frac{1}{8}f''(a)$$
> - 在 $x_0 = 1$ 处：存在 $b \in \left(\dfrac{1}{2}, 1\right)$，使
>   $$f\!\left(\frac{1}{2}\right) = f(1) + f'(1)\left(-\frac{1}{2}\right) + \frac{f''(b)}{2}\left(-\frac{1}{2}\right)^2 = 1 + \frac{1}{8}f''(b)$$
>
> 两式相减得 $\dfrac{1}{8}[f''(a) - f''(b)] = 1$，即 $f''(a) - f''(b) = 8$。由三角不等式：
>
> $$8 = \lvert f''(a) - f''(b) \rvert \le \lvert f''(a) \rvert + \lvert f''(b) \rvert \le 2\max\left\{\lvert f''(a) \rvert,\, \lvert f''(b) \rvert\right\}$$
>
> 故 $\max\left\{\lvert f''(a) \rvert,\, \lvert f''(b) \rvert\right\} \ge 4$。取 $c \in \{a, b\} \subset (0, 1)$ 为使 $\lvert f'' \rvert$ 较大者，即得 **$\lvert f''(c) \rvert \ge 4$**。证毕。

---

## 第 3 课：一元函数积分学（微积分上）

### 3.1 不定积分

- **不定积分的概念** \
  若 $F'(x) = f(x)$，则 $F(x)$ 是 $f(x)$ 的一个原函数，连续函数一定存在原函数 \
  $f(x)$ 的不定积分就是求它的原函数，记为 $\int f(x)\,dx = F(x) + C$

- **不定积分的基本性质**
  - **积分与微分是逆运算**：$\left(\int f(x)\,dx\right)' = f(x)$，$\int f'(x)\,dx = f(x) + C$
  - **线性性**：$\int k f(x)\,dx = k \int f(x)\,dx$，$\int [f(x) + g(x)]\,dx = \int f(x)\,dx + \int g(x)\,dx$

- **不定积分的基本公式**

| 被积函数 | 原函数 | 被积函数 | 原函数 | 被积函数 | 原函数 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $x^\alpha$ | $\dfrac{x^{\alpha+1}}{\alpha+1} + C$ | $\cos x$ | $\sin x + C$ | $\dfrac{1}{a^2 - x^2}$ | $\dfrac{1}{2a}\ln\left\lvert\dfrac{a+x}{a-x}\right\rvert + C$ |
| $a^x$ | $\dfrac{a^x}{\ln a} + C$ | $\sin x$ | $-\cos x + C$ | $\dfrac{1}{a^2 + x^2}$ | $\dfrac{1}{a}\arctan\dfrac{x}{a} + C$ |
| $\dfrac{1}{x}$ | $\ln\lvert x \rvert + C$ | $\tan x$ | $-\ln\lvert \cos x \rvert + C$ | $\dfrac{1}{\sqrt{a^2 - x^2}}$ | $\arcsin\dfrac{x}{a} + C$ |
| $\dfrac{1}{\cos^2 x}$ | $\tan x + C$ | $\dfrac{1}{\sin^2 x}$ | $-\cot x + C$ | $\dfrac{1}{\sqrt{x^2 \pm a^2}}$ | $\ln\left\lvert x + \sqrt{x^2 \pm a^2}\right\rvert + C$ |

- **换元积分法** \
  第一换元法：$\int f[\varphi(x)]\varphi'(x)\,dx = \int f[\varphi(x)]\,d\varphi(x) \xlongequal{t = \varphi(x)} \int f(t)\,dt = F(t) + C = F[\varphi(x)] + C$

> [!NOTE] 【例】求不定积分：$(1)\ \int x\sqrt{1 - x^2}\,dx$ ； $(2)\ \int \frac{\sin\sqrt{x}}{\sqrt{x}}\,dx$
> **解：**
>
> 1. 凑微分 $x\,dx = \dfrac{1}{2}\,d(x^2)$，设 $t = x^2$：
>
>    $$\int x\sqrt{1 - x^2}\,dx = \frac{1}{2}\int \sqrt{1 - x^2}\,d(x^2) = \frac{1}{2}\int \sqrt{1 - t}\,dt = -\frac{1}{3}(1 - t)^{\frac{3}{2}} + C = \mathbf{-\frac{1}{3}(1 - x^2)^{\frac{3}{2}} + C}$$
>
> 2. 凑微分 $\dfrac{dx}{\sqrt{x}} = 2\,d\sqrt{x}$，设 $t = \sqrt{x}$：
>
>    $$\int \frac{\sin\sqrt{x}}{\sqrt{x}}\,dx = 2\int \sin\sqrt{x}\,d\sqrt{x} = 2\int \sin t\,dt = -2\cos t + C = \mathbf{-2\cos\sqrt{x} + C}$$

- **换元积分法**（续） \
  第二换元法：$\int f(x)\,dx \xlongequal{x = \varphi(t)} \int f[\varphi(t)]\varphi'(t)\,dt = \int g(t)\,dt = G(t) + C = G[\varphi^{-1}(x)] + C$

> [!NOTE] 【例】求不定积分：$(1)\ \int \frac{dx}{2 + \sqrt{x}}$ ； $(2)\ \int \frac{dx}{x^2 - 4x + 5}$
> **解：**
>
> 1. 设 $t = 2 + \sqrt{x}$，则 $x = (t - 2)^2$，$dx = 2(t - 2)\,dt$：
>
>    $$\int \frac{dx}{2 + \sqrt{x}} = \int \frac{2(t - 2)}{t}\,dt = \int \left(2 - \frac{4}{t}\right)dt = 2t - 4\ln t + C = \mathbf{2\sqrt{x} - 4\ln(2 + \sqrt{x}) + C_1}$$
>
>    （等价写作 $2(2 + \sqrt{x}) - 4\ln(2 + \sqrt{x}) + C$，其中常数 $4$ 可并入任意常数 $C_1$；因 $2 + \sqrt{x} > 0$，绝对值可省略。）
>
> 2. 分母配方并设 $t = x - 2$（$dt = dx$）：
>
>    $$\int \frac{dx}{x^2 - 4x + 5} = \int \frac{dx}{(x - 2)^2 + 1} = \int \frac{dt}{t^2 + 1} = \arctan t + C = \mathbf{\arctan(x - 2) + C}$$

- **分部积分法**

$$\int u\,dv = uv - \int v\,du$$

> [!NOTE] 【例】求不定积分：$(1)\ \int x^2 \ln x\,dx$ ； $(2)\ \int x^2 \sin x\,dx$
> **解：**
>
> 1. 将 $x^2\,dx$ 凑为 $d\left(\dfrac{1}{3}x^3\right)$ 后分部积分：
>
>    $$\int x^2 \ln x\,dx = \frac{1}{3}\int \ln x\,d(x^3) = \frac{1}{3}x^3 \ln x - \frac{1}{3}\int x^3 \cdot \frac{1}{x}\,dx = \mathbf{\frac{1}{3}x^3 \ln x - \frac{1}{9}x^3 + C}$$
>
> 2. 连续两次分部积分（先凑 $\sin x\,dx = -d\cos x$，再凑 $\cos x\,dx = d\sin x$）：
>
>    $$\int x^2 \sin x\,dx = -\int x^2\,d\cos x = -x^2 \cos x + \int \cos x\,d(x^2) = -x^2 \cos x + 2\int x\cos x\,dx$$
>
>    $$= -x^2 \cos x + 2\int x\,d\sin x = -x^2 \cos x + 2x\sin x - 2\int \sin x\,dx = \mathbf{-x^2 \cos x + 2x\sin x + 2\cos x + C}$$

- **有理函数的积分** \
  ① 能分离常数的先分离　② 分子是分母的导数，先凑微分　③ 部分分式分解

> [!NOTE] 【例】求不定积分：$(1)\ \int \frac{x^3\,dx}{x^2 - 5x + 6}$ ； $(2)\ \int \frac{x + 7}{(x + 2)^2(x^2 + 1)}\,dx$
> **解：**
>
> 1. 先做多项式除法化为多项式加真分式，再部分分式分解：
>
>    $$\frac{x^3}{x^2 - 5x + 6} = x + 5 + \frac{19x - 30}{(x - 2)(x - 3)} = x + 5 + \frac{27}{x - 3} - \frac{8}{x - 2}$$
>
>    逐项积分得：
>
>    $$\int \frac{x^3\,dx}{x^2 - 5x + 6} = \mathbf{\frac{1}{2}x^2 + 5x + 27\ln\lvert x - 3 \rvert - 8\ln\lvert x - 2 \rvert + C}$$
>
> 2. 设部分分式 $\dfrac{x + 7}{(x + 2)^2(x^2 + 1)} = \dfrac{A}{x + 2} + \dfrac{B}{(x + 2)^2} + \dfrac{Cx + D}{x^2 + 1}$，解得 $A = 1, B = 1, C = -1, D = 1$：
>
>    $$\int \frac{x + 7}{(x + 2)^2(x^2 + 1)}\,dx = \int \left(\frac{1}{x + 2} + \frac{1}{(x + 2)^2} - \frac{x}{x^2 + 1} + \frac{1}{x^2 + 1}\right)dx$$
>
>    其中 $\int \dfrac{x}{x^2 + 1}\,dx = \dfrac{1}{2}\int \dfrac{d(x^2 + 1)}{x^2 + 1} = \dfrac{1}{2}\ln(x^2 + 1) + C$，故原式 $= \mathbf{\ln\lvert x + 2 \rvert - \dfrac{1}{x + 2} + \arctan x - \dfrac{1}{2}\ln(x^2 + 1) + C}$。

- **含三角函数的积分** \
  ① 利用倍角公式降次　② 换元，设 $\sin x = t$ 或 $\cos x = t$ \
  ③ 万能公式，设 $\tan\dfrac{x}{2} = t$，则 $\sin x = \dfrac{2t}{1 + t^2}$，$\cos x = \dfrac{1 - t^2}{1 + t^2}$，$dx = \dfrac{2}{1 + t^2}\,dt$

> [!NOTE] 【例】求不定积分：$(1)\ \int \frac{1}{1 + \cos x}\,dx$ ； $(2)\ \int \frac{\sin x}{1 + \cos x}\,dx$ ； $(3)\ \int \frac{x}{1 + \cos x}\,dx$
> **解：**
>
> 1. 利用倍角公式 $1 + \cos x = 2\cos^2\dfrac{x}{2}$：
>
>    $$\int \frac{1}{1 + \cos x}\,dx = \int \frac{dx}{2\cos^2\frac{x}{2}} = \int \frac{d\left(\frac{x}{2}\right)}{\cos^2\frac{x}{2}} = \mathbf{\tan\frac{x}{2} + C}$$
>
> 2. 凑微分 $\sin x\,dx = -d(1 + \cos x)$：
>
>    $$\int \frac{\sin x}{1 + \cos x}\,dx = -\int \frac{d(1 + \cos x)}{1 + \cos x} = \mathbf{-\ln(1 + \cos x) + C}$$
>
>    （也可写作 $-\ln\lvert 1 + \cos x \rvert + C$。）
>
> 3. 结合 $(1)$ 进行分部积分，再对 $\tan\dfrac{x}{2}$ 凑微分：
>
>    $$\int \frac{x}{1 + \cos x}\,dx = \int x\,d\left(\tan\frac{x}{2}\right) = x\tan\frac{x}{2} - \int \tan\frac{x}{2}\,dx$$
>
>    $$= x\tan\frac{x}{2} - \int \frac{\sin\frac{x}{2}}{\cos\frac{x}{2}}\,dx = x\tan\frac{x}{2} + 2\int \frac{d\left(\cos\frac{x}{2}\right)}{\cos\frac{x}{2}} = \mathbf{x\tan\frac{x}{2} + 2\ln\left\lvert \cos\frac{x}{2} \right\rvert + C}$$

- **含根号的积分** \
  ① 整体换元：把整个根号设为 $t$ \
  ② 三角换元：出现 $\sqrt{a^2 - x^2}$，设 $x = a\sin t$ 或 $a\cos t$ \
  　　　　　　出现 $\sqrt{a^2 + x^2}$，设 $x = a\tan t$；出现 $\sqrt{x^2 - a^2}$，设 $x = a\sec t$

> [!NOTE] 【例】求不定积分：$(1)\ \int \frac{dx}{x\sqrt{x - 1}}$ ； $(2)\ \int \frac{dx}{(x + 1)^2\sqrt{1 - x^2}}$
> **解：**
>
> 1. 整体换元，设 $t = \sqrt{x - 1}$，则 $x = t^2 + 1$，$dx = 2t\,dt$：
>
>    $$\int \frac{dx}{x\sqrt{x - 1}} = \int \frac{2t\,dt}{(t^2 + 1)t} = 2\int \frac{dt}{t^2 + 1} = 2\arctan t + C = \mathbf{2\arctan\sqrt{x - 1} + C}$$
>
> 2. 三角换元，设 $x = \cos t$（$0 < t < \pi$），则 $\sqrt{1 - x^2} = \sin t$，$dx = -\sin t\,dt$：
>
>    $$\int \frac{dx}{(x + 1)^2\sqrt{1 - x^2}} = \int \frac{-\sin t\,dt}{(1 + \cos t)^2\sin t} = -\int \frac{dt}{(1 + \cos t)^2} = -\int \frac{dt}{4\cos^4\frac{t}{2}}$$
>
>    利用 $\dfrac{1}{\cos^2\frac{t}{2}} = 1 + \tan^2\dfrac{t}{2}$ 与 $d\left(\tan\dfrac{t}{2}\right) = \dfrac{dt}{2\cos^2\frac{t}{2}}$，即 $\dfrac{dt}{4\cos^2\frac{t}{2}} = \dfrac{1}{2}\,d\left(\tan\dfrac{t}{2}\right)$，设 $u = \tan\dfrac{t}{2} = \sqrt{\dfrac{1 - x}{1 + x}}$：
>
>    $$= -\frac{1}{2}\int \left(1 + \tan^2\frac{t}{2}\right)d\left(\tan\frac{t}{2}\right) = -\frac{1}{2}\int (1 + u^2)\,du = -\frac{1}{2}u - \frac{1}{6}u^3 + C$$
>
>    回代得原式 $= \mathbf{-\dfrac{1}{2}\sqrt{\dfrac{1 - x}{1 + x}} - \dfrac{1}{6}\left(\dfrac{1 - x}{1 + x}\right)^{\frac{3}{2}} + C}$（化简等价形式：$-\dfrac{x + 2}{3(x + 1)}\sqrt{\dfrac{1 - x}{1 + x}} + C$）。

- **分段函数的积分** \
  分段函数只需分段积分，但积分常数应使原函数连续

> [!NOTE] 【例】求不定积分：$\int e^{-\lvert x \rvert}\,dx$
> **解：**
>
> 按 $x$ 的正负分段写出被积函数并分别积分：
>
> $$e^{-\lvert x \rvert} = \begin{cases} e^{-x} & (x \ge 0) \\ e^x & (x < 0) \end{cases} \implies \int e^{-\lvert x \rvert}\,dx = \begin{cases} -e^{-x} + C_1 & (x \ge 0) \\ e^x + C_2 & (x < 0) \end{cases}$$
>
> 要求原函数在分段点 $x = 0$ 处连续，即左右极限相等：
>
> $$-e^0 + C_1 = e^0 + C_2 \implies C_1 - 1 = 1 + C_2 \implies C_2 = C_1 - 2$$
>
> 记 $C_1 = C$，则 $C_2 = C - 2$，因此：
>
> $$\int e^{-\lvert x \rvert}\,dx = \mathbf{\begin{cases} -e^{-x} + C & (x \ge 0) \\ e^x + C - 2 & (x < 0) \end{cases}}$$

---

### 3.2 定积分

- **定积分的概念** \
  将 $[a, b]$ 分成若干小区间，每个区间上任取一点，当区间长度足够短时，各点函数值与区间长度的乘积之和即为定积分 $\int_a^b f(x)\,dx = \lim_{\lambda \to 0}\sum_{i=1}^n f(\xi_i)\Delta x_i$ \
  特别地，对于 $[0, 1]$ 区间均匀分割，则

$$\int_0^1 f(x)\,dx = \lim_{n \to \infty} \frac{1}{n}\sum_{i=1}^n f\left(\frac{i}{n}\right)$$

> [!NOTE] 【例】求极限 $\lim_{n \to \infty}\left(\frac{1}{n + 1} + \frac{1}{n + 2} + \cdots + \frac{1}{n + n}\right)$
> **解：**
>
> 写成求和形式并提出 $\dfrac{1}{n}$，转化为 $[0, 1]$ 上的定积分：
>
> $$\lim_{n \to \infty}\sum_{i=1}^n \frac{1}{n + i} = \lim_{n \to \infty}\frac{1}{n}\sum_{i=1}^n \frac{1}{1 + \frac{i}{n}} = \int_0^1 \frac{1}{1 + x}\,dx = \ln\lvert 1 + x \rvert\Big|_0^1 = \mathbf{\ln 2}$$

- **牛顿—莱布尼茨公式**

$$\int_a^b f(x)\,dx = F(b) - F(a)$$

- **可积性**
  - 若 $\int_a^b f(x)\,dx$ 存在，则 $f(x)$ 在 $[a, b]$ 上一定有界
  - 若 $f(x)$ 在 $[a, b]$ 上连续，或有界且间断点数量有限，则 $\int_a^b f(x)\,dx$ 一定存在

- **几何意义** \
  定积分表示被积函数与 $x$ 轴围成的面积（带正负）

> [!NOTE] 【例】求定积分 $\int_{\frac{1}{2}}^1 \sqrt{1 - x^2}\,dx$
> **解：**
>
> $y = \sqrt{1 - x^2}$ 为单位圆的上半部分。积分区间 $\left[\dfrac{1}{2}, 1\right]$ 对应的图形面积等于圆心角为 $60^\circ = \dfrac{\pi}{3}$ 的扇形面积减去直角边为 $\dfrac{1}{2}$ 和 $\dfrac{\sqrt{3}}{2}$ 的直角三角形面积：
>
> $$\int_{\frac{1}{2}}^1 \sqrt{1 - x^2}\,dx = \frac{1}{2}\cdot 1^2 \cdot \frac{\pi}{3} - \frac{1}{2}\cdot \frac{1}{2}\cdot \frac{\sqrt{3}}{2} = \mathbf{\frac{\pi}{6} - \frac{\sqrt{3}}{8}}$$

- **运算性质**
  - **线性性**：$\int_a^b k f(x)\,dx = k\int_a^b f(x)\,dx$，$\int_a^b [f(x) \pm g(x)]\,dx = \int_a^b f(x)\,dx \pm \int_a^b g(x)\,dx$
  - **积分限的变换**：$\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$，$\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx$

> [!NOTE] 【例】求定积分 $\int_0^5 \sqrt{\lvert x - 4 \rvert}\,dx$
> **解：**
>
> 按 $x = 4$ 拆分积分区间去掉绝对值：
>
> $$\int_0^5 \sqrt{\lvert x - 4 \rvert}\,dx = \int_0^4 \sqrt{4 - x}\,dx + \int_4^5 \sqrt{x - 4}\,dx$$
>
> $$= \left.\left(-\frac{2}{3}(4 - x)^{\frac{3}{2}}\right)\right|_0^4 + \left.\frac{2}{3}(x - 4)^{\frac{3}{2}}\right|_4^5 = \left(0 + \frac{16}{3}\right) + \left(\frac{2}{3} - 0\right) = \mathbf{6}$$

- **定积分的积分法**
  - **换元积分法**：设 $x = \varphi(t)$，积分上下限 $a = \varphi(\alpha), b = \varphi(\beta)$，则

$$\int_a^b f(x)\,dx = \int_\alpha^\beta f(\varphi(t))\,d\varphi(t)$$

> [!NOTE] 【例】求定积分 $\int_0^4 \frac{x + 2}{\sqrt{2x + 1}}\,dx$
> **解：**
>
> 设 $t = \sqrt{2x + 1}$，则 $x = \dfrac{t^2 - 1}{2}$，$dx = t\,dt$，$x + 2 = \dfrac{t^2 + 3}{2}$。
>
> 换元同时变换积分限：$x = 0 \implies t = 1$；$x = 4 \implies t = 3$。于是：
>
> $$\int_0^4 \frac{x + 2}{\sqrt{2x + 1}}\,dx = \int_1^3 \frac{\frac{t^2 + 3}{2}}{t}\cdot t\,dt = \int_1^3 \left(\frac{t^2}{2} + \frac{3}{2}\right)dt = \left.\left(\frac{t^3}{6} + \frac{3}{2}t\right)\right|_1^3 = \left(\frac{27}{6} + \frac{9}{2}\right) - \left(\frac{1}{6} + \frac{3}{2}\right) = \mathbf{\frac{22}{3}}$$

- **定积分的积分法**（续）
  - **分部积分法**

$$\int_a^b u\,dv = uv\Big|_a^b - \int_a^b v\,du$$

> [!NOTE] 【例】求定积分 $\int_0^{\frac{1}{2}} \arcsin x\,dx$
> **解：**
>
> 令 $u = \arcsin x,\ dv = dx$，分部积分后再凑 $x\,dx = \dfrac{1}{2}\,d(x^2)$：
>
> $$\int_0^{\frac{1}{2}} \arcsin x\,dx = x\arcsin x\Big|_0^{\frac{1}{2}} - \int_0^{\frac{1}{2}} x\,d(\arcsin x) = \frac{\pi}{12} - \int_0^{\frac{1}{2}} \frac{x\,dx}{\sqrt{1 - x^2}}$$
>
> $$= \frac{\pi}{12} - \frac{1}{2}\int_0^{\frac{1}{2}} \frac{d(x^2)}{\sqrt{1 - x^2}} = \frac{\pi}{12} + \left.\sqrt{1 - x^2}\right|_0^{\frac{1}{2}} = \mathbf{\frac{\pi}{12} + \frac{\sqrt{3}}{2} - 1}$$

> [!NOTE] 【例】求定积分 $\int_0^\pi e^x \sin x\,dx$
> **解：**
>
> 记原积分为 $I = \int_0^\pi e^x \sin x\,dx$，连续两次分部积分（每次将 $e^x\,dx$ 凑为 $de^x$）：
>
> $$I = \int_0^\pi \sin x\,de^x = e^x \sin x\Big|_0^\pi - \int_0^\pi e^x\,d\sin x = -\int_0^\pi e^x \cos x\,dx$$
>
> $$= -\int_0^\pi \cos x\,de^x = -e^x \cos x\Big|_0^\pi + \int_0^\pi e^x\,d\cos x = \left(e^\pi + 1\right) - \int_0^\pi e^x \sin x\,dx = 1 + e^\pi - I$$
>
> 解方程 $I = 1 + e^\pi - I$ 得 $I = \mathbf{\dfrac{1 + e^\pi}{2}}$。

- **利用奇偶性简化定积分** \
  对于奇函数，$\int_{-a}^a f(x)\,dx = 0$；对于偶函数，$\int_{-a}^a f(x)\,dx = 2\int_0^a f(x)\,dx$

> [!NOTE] 【例】求定积分 $\int_{-1}^1 \frac{2x^2 + x\cos x}{1 + \sqrt{1 - x^2}}\,dx$
> **解：**
>
> 拆分为偶函数与奇函数两项之和（奇函数在 $[-1, 1]$ 上积分为 $0$），对偶函数项分母有理化：
>
> $$\int_{-1}^1 \frac{2x^2 + x\cos x}{1 + \sqrt{1 - x^2}}\,dx = 2\int_0^1 \frac{2x^2}{1 + \sqrt{1 - x^2}}\,dx + \underbrace{\int_{-1}^1 \frac{x\cos x}{1 + \sqrt{1 - x^2}}\,dx}_{0\text{（奇函数）}}$$
>
> $$= 4\int_0^1 \frac{x^2\left(1 - \sqrt{1 - x^2}\right)}{\left(1 + \sqrt{1 - x^2}\right)\left(1 - \sqrt{1 - x^2}\right)}\,dx = 4\int_0^1 \left(1 - \sqrt{1 - x^2}\right)dx$$
>
> 利用单位圆四分之一面积 $\int_0^1 \sqrt{1 - x^2}\,dx = \dfrac{\pi}{4}$：
>
> $$= 4\int_0^1 1\,dx - 4\int_0^1 \sqrt{1 - x^2}\,dx = 4 - 4\cdot\frac{\pi}{4} = \mathbf{4 - \pi}$$

- **国王代换**

$$\int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx$$

> [!NOTE] 【例】求定积分 $\int_0^{\frac{\pi}{2}} \frac{\sqrt{\sin x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx$
> **解：**
>
> 记原积分为 $I$，用国王代换 $x \mapsto \dfrac{\pi}{2} - x$：
>
> $$I = \int_0^{\frac{\pi}{2}} \frac{\sqrt{\cos x}}{\sqrt{\cos x} + \sqrt{\sin x}}\,dx$$
>
> 将两式相加：
>
> $$2I = \int_0^{\frac{\pi}{2}} \frac{\sqrt{\sin x} + \sqrt{\cos x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx = \int_0^{\frac{\pi}{2}} 1\,dx = \frac{\pi}{2} \implies I = \mathbf{\frac{\pi}{4}}$$

- **比较定理** \
  若 $f(x) \le g(x)$，则 $\int_a^b f(x)\,dx \le \int_a^b g(x)\,dx$；$\left\lvert\int_a^b f(x)\,dx\right\rvert \le \int_a^b \lvert f(x) \rvert\,dx$
- **估值定理** \
  若 $f(x)$ 在 $[a, b]$ 上连续，值域为 $[m, M]$，则 $m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)$

> [!NOTE] 【例】设 $f(x)$ 在 $[0, 1]$ 上连续可导，$f(0) = 0$，设 $M$ 表示 $f(x)$ 导数绝对值的最大值，求证 $\left\lvert\int_0^1 f(x)\,dx\right\rvert \le \frac{M}{2}$
> **证明：**
>
> 对任意 $x \in (0, 1]$，在 $[0, x]$ 上对 $f$ 应用拉格朗日中值定理，存在 $c \in (0, x)$ 使得 $f(x) - f(0) = f'(c)(x - 0)$。由 $f(0) = 0$ 及 $\lvert f'(c) \rvert \le M$，得：
>
> $$\lvert f(x) \rvert = \lvert f'(c) \rvert \cdot x \le Mx$$
>
> （当 $x = 0$ 时 $\lvert f(0) \rvert = 0 \le M\cdot 0$ 亦成立。）由比较定理：
>
> $$\left\lvert\int_0^1 f(x)\,dx\right\rvert \le \int_0^1 \lvert f(x) \rvert\,dx \le \int_0^1 Mx\,dx = \left.\frac{1}{2}Mx^2\right|_0^1 = \frac{M}{2}$$
>
> 证毕。

- **积分中值定理** \
  若 $f(x)$ 在 $[a, b]$ 上连续，则存在 $c \in (a, b)$，使 $\int_a^b f(x)\,dx = (b - a)f(c)$

> [!NOTE] 【例】已知 $f(x)$ 在 $[a, b]$ 上连续，在 $(a, b)$ 内可导，且 $\frac{1}{b - a}\int_a^b f(x)\,dx = f(b)$，求证存在 $c \in (a, b)$，使 $f'(c) = 0$
> **证明：**
>
> 因 $f(x)$ 在 $[a, b]$ 上连续，由积分中值定理，存在 $u \in (a, b)$ 使得：
>
> $$f(u) = \frac{1}{b - a}\int_a^b f(x)\,dx = f(b)$$
>
> 在子区间 $[u, b] \subset [a, b]$ 上，$f(x)$ 连续、在 $(u, b)$ 内可导且 $f(u) = f(b)$。由罗尔中值定理，存在 $c \in (u, b) \subset (a, b)$，使 $f'(c) = 0$。证毕。

- **广义积分（反常积分）** \
  广义积分的上/下限为无穷或瑕点，代入无穷或瑕点时取极限即可。 \
  如果出现极限不存在的情况，则广义积分不收敛。 \
  若积分区间内部出现瑕点，则必须分开计算，若分开之后有一个发散，整体就发散。

> [!NOTE] 【例】求广义积分：$(1)\ \int_5^{+\infty} \frac{dx}{x^2 - 4x + 3}$ ； $(2)\ \int_1^{+\infty} \frac{dx}{x\sqrt{x - 1}}$
> **解：**
>
> 1. 裂项后取上界趋于 $+\infty$ 的极限：
>
>    $$\int_5^{+\infty} \frac{dx}{(x - 1)(x - 3)} = \frac{1}{2}\int_5^{+\infty}\left(\frac{1}{x - 3} - \frac{1}{x - 1}\right)dx = \left.\frac{1}{2}\ln\left\lvert\frac{x - 3}{x - 1}\right\rvert\right|_5^{+\infty}$$
>
>    当 $x \to +\infty$ 时，$\dfrac{x - 3}{x - 1} \to 1$，故 $\ln\dfrac{x - 3}{x - 1} \to 0$；代入下限 $x = 5$ 得 $\dfrac{1}{2}\ln\dfrac{2}{4} = -\dfrac{1}{2}\ln 2$。因此：
>
>    $$\text{原式} = 0 - \left(-\frac{1}{2}\ln 2\right) = \mathbf{\frac{1}{2}\ln 2}$$
>
> 2. $x = 1$ 为瑕点且上限为 $+\infty$，结合 3.1 节原函数结果 $2\arctan\sqrt{x - 1}$ 并在两端分别取极限：
>
>    $$\int_1^{+\infty} \frac{dx}{x\sqrt{x - 1}} = \left.2\arctan\sqrt{x - 1}\right|_{1^+}^{+\infty} = \lim_{x \to +\infty} 2\arctan\sqrt{x - 1} - \lim_{x \to 1^+} 2\arctan\sqrt{x - 1} = 2\left(\frac{\pi}{2} - 0\right) = \mathbf{\pi}$$

- **变限积分** \
  $\int_a^x f(t)\,dt$ 的导数是 $f(x)$，$\int_x^b f(t)\,dt$ 的导数是 $-f(x)$，$\int_{g(x)}^{h(x)} f(t)\,dt$ 的导数是 $f[h(x)]h'(x) - f[g(x)]g'(x)$

> [!NOTE] 【例】求下列函数的导数：$(1)\ f(x) = \int_{x^2}^{x^3} \frac{dt}{\ln t}\ (x > 0)$ ； $(2)\ f(x) = \int_0^x (t - x)\sin t\,dt$
> **解：**
>
> 1. 直接应用变限积分求导公式：
>
>    $$f'(x) = \frac{1}{\ln(x^3)}\cdot (x^3)' - \frac{1}{\ln(x^2)}\cdot (x^2)' = \frac{3x^2}{3\ln x} - \frac{2x}{2\ln x} = \mathbf{\frac{x^2 - x}{\ln x}}$$
>
> 2. 将不含积分变量 $t$ 的因子 $x$ 提到积分号外，再结合乘积求导法则：
>
>    $$f(x) = \int_0^x t\sin t\,dt - x\int_0^x \sin t\,dt$$
>
>    $$f'(x) = x\sin x - \int_0^x \sin t\,dt - x\sin x = -\int_0^x \sin t\,dt = \cos t\Big|_0^x = \mathbf{\cos x - 1}$$

> [!NOTE] 【例】求极限：$\lim_{x \to 0} \frac{\int_0^{5x} \frac{\sin t}{t}\,dt}{\int_0^{\sin x} (1 + t)^{\frac{1}{t}}\,dt}$
> **解：**
>
> 属 $\dfrac{0}{0}$ 型未定式（被积函数在 $t = 0$ 处分别以极限值 $1$ 和 $e$ 连续补充定义），使用洛必达法则并结合变限积分求导公式：
>
> $$\lim_{x \to 0} \frac{\int_0^{5x} \frac{\sin t}{t}\,dt}{\int_0^{\sin x} (1 + t)^{\frac{1}{t}}\,dt} = \lim_{x \to 0} \frac{\frac{\sin 5x}{5x} \cdot 5}{(1 + \sin x)^{\frac{1}{\sin x}} \cdot \cos x} = \frac{1 \cdot 5}{e \cdot 1} = \mathbf{\frac{5}{e}}$$

---

### 3.3 定积分的应用

- **平面图形的面积** \
  ① 若采用平面直角坐标系，$[a, b]$ 之间，函数 $f(x)$ 和 $g(x)$ 之间的图形面积为 $S = \int_a^b \lvert g(x) - f(x) \rvert\,dx$ \
  ② 若采用极坐标系，在 $\theta \in [\alpha, \beta]$ 之间的曲边扇形面积为 $S = \dfrac{1}{2}\int_\alpha^\beta r^2\,d\theta$ \
  ③ 若采用参数方程，面积为 $S = \int_{t_1}^{t_2} y(t)\,dx(t)$

> [!NOTE] 【例】求曲线 $x = 4\cos t,\ y = \sin 2t\ \left(0 \le t \le \frac{\pi}{2}\right)$ 与 $x$ 轴围成的面积
> **解：**
>
> 当 $x$ 从 $0$ 增至 $4$ 时，参数 $t$ 从 $\dfrac{\pi}{2}$ 变至 $0$，且 $y = \sin 2t \ge 0$，故：
>
> $$S = \int_0^4 y\,dx = \int_{\frac{\pi}{2}}^0 \sin 2t\,d(4\cos t) = -\int_0^{\frac{\pi}{2}} \sin 2t\,d(4\cos t) = 4\int_0^{\frac{\pi}{2}} \sin 2t \sin t\,dt$$
>
> 展开 $\sin 2t = 2\sin t\cos t$ 并凑微分 $\cos t\,dt = d\sin t$：
>
> $$= 8\int_0^{\frac{\pi}{2}} \sin^2 t \cos t\,dt = 8\int_0^{\frac{\pi}{2}} \sin^2 t\,d\sin t = \left.\frac{8}{3}\sin^3 t\right|_0^{\frac{\pi}{2}} = \mathbf{\frac{8}{3}}$$

> [!NOTE] 【例】求极坐标系中 $\rho = 1 + \cos\theta$ 围成图形的面积
> **解：**
>
> 心形线 $\rho = 1 + \cos\theta$ 对应的极角范围为 $\theta \in [0, 2\pi]$，利用倍角降次公式 $\cos^2\theta = \dfrac{1 + \cos 2\theta}{2}$：
>
> $$S = \frac{1}{2}\int_0^{2\pi} (1 + \cos\theta)^2\,d\theta = \frac{1}{2}\int_0^{2\pi} \left(1 + 2\cos\theta + \cos^2\theta\right)d\theta$$
>
> $$= \frac{1}{2}\int_0^{2\pi} \left(\frac{3}{2} + 2\cos\theta + \frac{1}{2}\cos 2\theta\right)d\theta = \left.\frac{1}{2}\left(\frac{3}{2}\theta + 2\sin\theta + \frac{1}{4}\sin 2\theta\right)\right|_0^{2\pi} = \mathbf{\frac{3}{2}\pi}$$

- **体积** \
  ① 曲线 $y = f(x)$ 在 $[a, b]$ 之间的部分绕 $x$ 轴旋转一周形成的回转体体积为 $V = \pi\int_a^b y^2\,dx$ \
  ② 曲线 $y = f(x)$ 在 $[a, b]$ 之间的部分绕 $y$ 轴旋转一周形成的回转体体积为 $V = 2\pi\int_a^b x y\,dx$

> [!NOTE] 【例】求 $y = x^{\frac{1}{3}}$、$x = 1$、$x$ 轴围成的图形绕 $x$ 轴和 $y$ 轴旋转一周形成的回转体体积。
> **解：**
>
> 积分区间为 $x \in [0, 1]$：
>
> 1. 绕 $x$ 轴旋转：
>
>    $$V_x = \pi\int_0^1 \left(x^{\frac{1}{3}}\right)^2 dx = \pi\int_0^1 x^{\frac{2}{3}}\,dx = \left.\pi \cdot \frac{3}{5}x^{\frac{5}{3}}\right|_0^1 = \mathbf{\frac{3}{5}\pi}$$
>
> 2. 绕 $y$ 轴旋转：
>
>    $$V_y = 2\pi\int_0^1 x \cdot x^{\frac{1}{3}}\,dx = 2\pi\int_0^1 x^{\frac{4}{3}}\,dx = \left.2\pi \cdot \frac{3}{7}x^{\frac{7}{3}}\right|_0^1 = \mathbf{\frac{6}{7}\pi}$$

- **平面曲线的弧长** \
  ① 若采用平面直角坐标系，曲线 $y = f(x)$ 在 $[a, b]$ 之间的弧长为 $l = \int_a^b \sqrt{1 + y'^2}\,dx$ \
  ② 若采用极坐标系，在 $\theta \in [\alpha, \beta]$ 之间的弧长为 $l = \int_\alpha^\beta \sqrt{r^2 + r'^2}\,d\theta$ \
  ③ 若采用参数方程，弧长为 $l = \int_\alpha^\beta \sqrt{x'^2 + y'^2}\,dt$

> [!NOTE] 【例】求摆线 $x = t - \sin t,\ y = 1 - \cos t$ 在 $0 \le t \le \pi$ 之间的长度。
> **解：**
>
> 求导得 $x' = 1 - \cos t,\ y' = \sin t$，利用半角公式 $1 - \cos t = 2\sin^2\dfrac{t}{2}$（在 $t \in [0, \pi]$ 上 $\sin\dfrac{t}{2} \ge 0$）：
>
> $$l = \int_0^\pi \sqrt{(1 - \cos t)^2 + \sin^2 t}\,dt = \int_0^\pi \sqrt{2 - 2\cos t}\,dt = \int_0^\pi 2\sin\frac{t}{2}\,dt = \left.-4\cos\frac{t}{2}\right|_0^\pi = \mathbf{4}$$

> [!NOTE] 【例】求极坐标系下曲线 $r = a(1 + \cos\theta),\ 0 \le \theta \le 2\pi,\ a > 0$ 的长度。
> **解：**
>
> 求导得 $r' = -a\sin\theta$，代入极坐标弧长公式并利用倍角公式 $1 + \cos\theta = 2\cos^2\dfrac{\theta}{2}$：
>
> $$l = \int_0^{2\pi} \sqrt{a^2(1 + \cos\theta)^2 + a^2\sin^2\theta}\,d\theta = a\int_0^{2\pi} \sqrt{2 + 2\cos\theta}\,d\theta = a\int_0^{2\pi} 2\left\lvert\cos\frac{\theta}{2}\right\rvert d\theta$$
>
> 因 $\cos\dfrac{\theta}{2}$ 在 $[0, \pi]$ 上非负、在 $[\pi, 2\pi]$ 上非正且对称，故：
>
> $$l = 2a\int_0^\pi 2\cos\frac{\theta}{2}\,d\theta = \left.8a\sin\frac{\theta}{2}\right|_0^\pi = \mathbf{8a}$$

---

## 第 4 课：常微分方程（微积分上）

### 4.1 一阶常微分方程

- **可分离变量的微分方程**
  - 对于可化为 $f(x)\,\mathrm{d}x = g(y)\,\mathrm{d}y$ 的方程，直接对两边积分即可，积分常数只需加在其中一边

> [!NOTE] 【例】求微分方程 $y' = -\dfrac{xy}{x+1}$ 的通解和 $y(0) = 1$ 时的特解。
> **解：**
>
> 1. 原方程可写为 $\dfrac{\mathrm{d}y}{\mathrm{d}x} = -\dfrac{xy}{x+1}$（要求 $x \neq -1$）。
> 2. 当 $y \neq 0$ 时，分离变量并两边积分：
>
>    $$\int \frac{\mathrm{d}y}{y} = \int \left(-\frac{x}{x+1}\right)\mathrm{d}x = \int \left(\frac{1}{x+1} - 1\right)\mathrm{d}x$$
>
>    $$\ln \lvert y \rvert = \ln \lvert x + 1 \rvert - x + C$$
>
>    两边取指数：
>
>    $$\lvert y \rvert = \lvert x + 1 \rvert e^{-x} e^C \implies y = \pm e^C (x + 1) e^{-x}$$
>
> 3. 另行检验 $y = 0$：代入原方程左右两边均为 $0$，故 **$y = 0$ 也是解**。令 $C' = \pm e^C$（$C' \neq 0$），再将 $y = 0$ 并入（对应 $C' = 0$），得通解（$C'$ 为任意实数，$x \neq -1$）：
>
>    $$y = C'(x + 1)e^{-x}$$
>
> 4. 代入初值 $y(0) = 1$：$1 = C'(0 + 1)e^0 \implies C' = 1$，故特解为（定义域 $x > -1$）：
>
>    $$y = (x + 1)e^{-x}$$

- **齐次微分方程**
  - 对于 $\dfrac{\mathrm{d}y}{\mathrm{d}x} = f\!\left(\dfrac{y}{x}\right)$ 的方程，令 $u = \dfrac{y}{x}$，将方程化为 $u + x\dfrac{\mathrm{d}u}{\mathrm{d}x} = f(u)$，可分离变量 $\dfrac{\mathrm{d}x}{x} = \dfrac{\mathrm{d}u}{f(u) - u}$
  - 这类方程的特点是，不看 $y'$，每一项 $x$ 与 $y$ 的次数之和都相等。

> [!NOTE] 【例】求微分方程 $xyy' = x^2 + y^2$ 的通解和满足 $y(e) = 2e$ 的特解。
> **解：**
>
> 1. 原方程隐含 $x \neq 0$，两边同除以 $x^2$：
>
>    $$\frac{y}{x} \cdot y' = 1 + \frac{y^2}{x^2}$$
>
> 2. 令 $u = \dfrac{y}{x}$，则 $y = ux$，$y' = u + x\dfrac{\mathrm{d}u}{\mathrm{d}x}$，代入得：
>
>    $$u\left(u + x\frac{\mathrm{d}u}{\mathrm{d}x}\right) = 1 + u^2$$
>
>    检验 $y = 0$（即 $u = 0$）：代入原方程得 $0 = x^2$，在 $x \neq 0$ 时不成立，故 $y = 0$ 不是解。
>
> 3. 当 $u \neq 0$ 时两边同除以 $u$ 并化简：
>
>    $$u + x\frac{\mathrm{d}u}{\mathrm{d}x} = \frac{1}{u} + u \implies \int u\,\mathrm{d}u = \int \frac{\mathrm{d}x}{x}$$
>
>    $$\frac{1}{2}u^2 = \ln \lvert x \rvert + C$$
>
> 4. 回代 $u = \dfrac{y}{x}$ 得通解（隐式为 $y^2 = 2x^2(\ln \lvert x \rvert + C)$）：
>
>    $$\frac{1}{2}\left(\frac{y}{x}\right)^2 = \ln \lvert x \rvert + C \implies y = \pm x\sqrt{2(\ln \lvert x \rvert + C)}$$
>
> 5. 代入初值 $y(e) = 2e$：
>
>    $$\frac{1}{2}\left(\frac{2e}{e}\right)^2 = \ln e + C \implies 2 = 1 + C \implies C = 1$$
>
>    因 $y(e) = 2e > 0$ 且 $x = e > 0$，取正号分支，得特解（定义域 $x > e^{-1}$）：
>
>    $$y = x\sqrt{2(\ln x + 1)}$$

- **一阶线性微分方程**
  - 方程 $y' + P(x)y = Q(x)$ 的通解为 $e^{-\int P}\!\left[\int Q e^{\int P} + C\right]$

> [!NOTE] 【例】求微分方程 $y' = 2xy + 2xe^{x^2}$ 的通解。
> **解：**
>
> 1. 化为标准形式：$y' - 2xy = 2xe^{x^2}$，故 $P(x) = -2x$，$Q(x) = 2xe^{x^2}$。
> 2. 计算积分因子指数（不加常数）：
>
>    $$\int P(x)\,\mathrm{d}x = \int (-2x)\,\mathrm{d}x = -x^2$$
>
> 3. 计算内层积分：
>
>    $$\int Q(x)e^{\int P(x)\,\mathrm{d}x}\,\mathrm{d}x = \int 2xe^{x^2} \cdot e^{-x^2}\,\mathrm{d}x = \int 2x\,\mathrm{d}x = x^2$$
>
> 4. 代入通解公式（$C$ 为任意常数）：
>
>    $$y = e^{x^2}(x^2 + C)$$

### 4.2 可降阶的高阶微分方程

- **仅 $y''$ 型**
  - 对于方程 $y'' = f(x)$，只需对 $f(x)$ 做两次积分即可

> [!NOTE] 【例】求微分方程 $y^{(3)} = e^{2x} - \cos x$ 的通解。
> **解：** 连续积分三次：
>
> $$y'' = \int (e^{2x} - \cos x)\,\mathrm{d}x = \frac{1}{2}e^{2x} - \sin x + C_1$$
>
> $$y' = \int \left(\frac{1}{2}e^{2x} - \sin x + C_1\right)\mathrm{d}x = \frac{1}{4}e^{2x} + \cos x + C_1 x + C_2$$
>
> $$y = \int \left(\frac{1}{4}e^{2x} + \cos x + C_1 x + C_2\right)\mathrm{d}x = \frac{1}{8}e^{2x} + \sin x + \frac{1}{2}C_1 x^2 + C_2 x + C_3$$
>
> （若重记 $C_1' = \dfrac{1}{2}C_1$，亦可写作 $y = \dfrac{1}{8}e^{2x} + \sin x + C_1' x^2 + C_2 x + C_3$，其中 $C_1', C_2, C_3$ 为任意常数。）

- **缺 $y$ 型**
  - 令 $p = y'$，则 $y'' = \mathrm{d}p/\mathrm{d}x$，化为一阶微分方程求解

> [!NOTE] 【例】求微分方程 $(1 + x^2)y'' = 2xy'$ 的通解，以及当 $x = 0$ 时 $y = 1,\ y' = 3$ 的特解。
> **解：**
>
> 1. 令 $p = y'$，则 $y'' = \dfrac{\mathrm{d}p}{\mathrm{d}x}$，原方程化为：
>
>    $$(1 + x^2)\frac{\mathrm{d}p}{\mathrm{d}x} = 2xp$$
>
> 2. 检验 $p = 0$：代入成立，得 $y' = 0 \implies y = C_2$。
> 3. 当 $p \neq 0$ 时分离变量并积分：
>
>    $$\int \frac{\mathrm{d}p}{p} = \int \frac{2x\,\mathrm{d}x}{1 + x^2} = \int \frac{\mathrm{d}(x^2)}{1 + x^2}$$
>
>    $$\ln \lvert p \rvert = \ln(x^2 + 1) + C \implies p = \pm e^C (x^2 + 1)$$
>
>    令 $C_1 = \pm e^C$，再将 $p = 0$（对应 $C_1 = 0$）并入，得（$C_1$ 为任意实数）：
>
>    $$y' = p = C_1(x^2 + 1)$$
>
> 4. 再积分一次得通解（$C_1, C_2$ 为任意常数）：
>
>    $$y = \int C_1(x^2 + 1)\,\mathrm{d}x = C_1\!\left(\frac{1}{3}x^3 + x\right) + C_2$$
>
> 5. 代入初值 $x = 0$ 时 $y' = 3,\ y = 1$：
>    - $3 = C_1(0 + 1) \implies C_1 = 3$
>    - $1 = C_1 \cdot 0 + C_2 \implies C_2 = 1$
>
>    故特解为：
>
>    $$y = x^3 + 3x + 1$$

- **缺 $x$ 型**
  - 令 $p = y'$，则 $y'' = \dfrac{\mathrm{d}p}{\mathrm{d}x} = \dfrac{\mathrm{d}y}{\mathrm{d}x} \cdot \dfrac{\mathrm{d}p}{\mathrm{d}y} = p\dfrac{\mathrm{d}p}{\mathrm{d}y}$，化为一阶微分方程求解

> [!NOTE] 【例】求微分方程 $yy'' = y'^2$ 的通解。
> **解：**
>
> 1. 令 $p = y'$，则 $y'' = p\dfrac{\mathrm{d}p}{\mathrm{d}y}$，原方程化为：
>
>    $$y \cdot p\frac{\mathrm{d}p}{\mathrm{d}y} = p^2$$
>
> 2. 另行检验两个特殊情形：
>    - $p = 0$：即 $y' = 0 \implies y = C$（任意常函数，代入原方程成立）。
>    - $y = 0$：代入原方程亦成立（为 $y = C$ 中 $C = 0$ 的特例）。
> 3. 当 $p \neq 0$ 且 $y \neq 0$ 时分离变量：
>
>    $$\int \frac{\mathrm{d}p}{p} = \int \frac{\mathrm{d}y}{y} \implies \ln \lvert p \rvert = \ln \lvert y \rvert + C$$
>
>    $$\lvert p \rvert = \lvert y \rvert e^C \implies p = \pm e^C y$$
>
>    令 $C_1 = \pm e^C$（$C_1 \neq 0$），得 $y' = \dfrac{\mathrm{d}y}{\mathrm{d}x} = C_1 y$。
> 4. 再次分离变量积分：
>
>    $$\int \frac{\mathrm{d}y}{y} = \int C_1\,\mathrm{d}x \implies \ln \lvert y \rvert = C_1 x + C_2 \implies y = \pm e^{C_2} e^{C_1 x}$$
>
>    令 $C_2' = \pm e^{C_2}$（$C_2' \neq 0$），得 $y = C_2' e^{C_1 x}$。
> 5. 合并特殊情形：$C_1 = 0$ 时得到常函数 $y = C_2'$（涵盖 $p = 0$）；$C_2' = 0$ 时得到 $y = 0$。故全部解合并为通解（$C_1, C_2'$ 为任意实数）：
>
>    $$y = C_2' e^{C_1 x}$$

### 4.3 高阶线性微分方程

- **线性微分方程的概念**
  - 方程 $y^{(n)} + a_1(x)y^{(n-1)} + \cdots + a_{n-1}(x)y' + a_n(x)y = f(x)$ 称为 $n$ 阶线性微分方程
  - 若 $f(x)$ 恒为 $0$，则称为齐次线性微分方程，否则称为非齐次线性微分方程

- **齐次线性微分方程的解** \
  $n$ 阶齐次线性微分方程有 $n$ 个线性无关的解，通解是它们的线性组合。 \
  以二阶方程为例，$y'' + py' + qy = 0$ 的特征方程是 $\lambda^2 + p\lambda + q = 0$，它的根 $\lambda$ 称为特征根，每个根对应一个齐次线性方程的通解
  - 如果是单独的实数根 $\lambda$，则对应通解 $y = C_1 e^{\lambda x}$
  - 如果 $\lambda$ 是重根，则对应通解 $y = C_1 e^{\lambda x}$、$C_2 x e^{\lambda x}$ 等
  - 如果 $\lambda$ 是复数根，会成对出现 $\lambda = a \pm bi$，对应通解 $y = e^{ax}(C_1 \cos bx + C_2 \sin bx)$

> [!NOTE] 【例】求下列微分方程的通解：$(1)\ y'' + 3y' + 2y = 0$ ； $(2)\ y'' - 6y' + 9y = 0$ ； $(3)\ y'' + y = 0$
> **解：**
>
> 1. 特征方程 $\lambda^2 + 3\lambda + 2 = 0 \implies (\lambda + 1)(\lambda + 2) = 0 \implies \lambda_1 = -1,\ \lambda_2 = -2$（两个不等实根），故通解为：
>
>    $$y = C_1 e^{-x} + C_2 e^{-2x}$$
>
> 2. 特征方程 $\lambda^2 - 6\lambda + 9 = 0 \implies (\lambda - 3)^2 = 0 \implies \lambda_1 = \lambda_2 = 3$（二重实根），故通解为：
>
>    $$y = C_1 e^{3x} + C_2 xe^{3x}$$
>
> 3. 特征方程 $\lambda^2 + 1 = 0 \implies \lambda^2 = -1 \implies \lambda = \pm i$（即 $a = 0,\ b = 1$），故通解为：
>
>    $$y = e^{0x}(C_1 \cos x + C_2 \sin x) = C_1 \cos x + C_2 \sin x$$

> [!NOTE] 【例】具有两个特解 $y_1 = xe^{-x}$ 和 $y_2 = e^x$ 的三阶齐次线性常系数微分方程是________。
> **解：**
>
> - 由特解 $y_1 = xe^{-x}$ 可知，$\lambda = -1$ 至少是特征方程的二重根；
> - 由特解 $y_2 = e^x$ 可知，$\lambda = 1$ 是特征方程的单根；
> - 方程为三阶，故三个特征根为 $-1, -1, 1$，特征方程为：
>
>   $$(\lambda + 1)^2(\lambda - 1) = (\lambda^2 + 2\lambda + 1)(\lambda - 1) = \lambda^3 + \lambda^2 - \lambda - 1 = 0$$
>
> - 对应的三阶齐次线性常系数微分方程为：
>
>   $$y''' + y'' - y' - y = 0 \quad (\text{亦写作 } y^{(3)} + y'' - y' - y = 0)$$

- **非齐次线性微分方程的解** \
  非齐次线性微分方程的解，是一个特解加上对应齐次方程的通解。 \
  类型一：若 $f(x) = e^{kx} P_n(x)$
  - 如果 $k$ 不是特征根，设 $y_0 = Q_n(x) e^{kx}$
  - 如果 $k$ 是一重根，设 $y_0 = x Q_n(x) e^{kx}$
  - 如果 $k$ 是二重根，设 $y_0 = x^2 Q_n(x) e^{kx}$

  类型二：若 $f(x) = e^{ax}[P_{m_1}(x)\cos bx + P_{m_2}(x)\sin bx]$，取 $n$ 为 $m_1$、$m_2$ 较大者
  - 如果 $a + ib$ 不是特征根，设 $y_0 = e^{ax}[Q_{1n}(x)\cos bx + Q_{2n}(x)\sin bx]$
  - 如果 $a + ib$ 是特征根，设 $y_0 = xe^{ax}[Q_{1n}(x)\cos bx + Q_{2n}(x)\sin bx]$

> [!NOTE] 【例】求微分方程 $y'' - 4y' + 4y = xe^x + e^{2x}$ 的通解。
> **解：**
>
> 1. **先解对应齐次方程** $y'' - 4y' + 4y = 0$：
>
>    $$\lambda^2 - 4\lambda + 4 = 0 \implies (\lambda - 2)^2 = 0 \implies \lambda_1 = \lambda_2 = 2$$
>
>    得齐次通解：$y_h = C_1 e^{2x} + C_2 xe^{2x}$。
>
> 2. **再考虑第一项** $f_1(x) = xe^x$（$k = 1,\ n = 1$，$k = 1$ 不是特征根）： \
>    设特解 $y_1^* = e^x(Ax + B)$，求导得：
>    - $(y_1^*)' = e^x(Ax + A + B)$
>    - $(y_1^*)'' = e^x(Ax + 2A + B)$
>
>    代入 $y'' - 4y' + 4y = xe^x$ 并约去 $e^x$：
>
>    $$(Ax + 2A + B) - 4(Ax + A + B) + 4(Ax + B) = x \implies Ax + (B - 2A) = x$$
>
>    对比系数得 $A = 1$，$B - 2A = 0 \implies B = 2$，故：
>
>    $$y_1^* = e^x(x + 2)$$
>
> 3. **再考虑第二项** $f_2(x) = e^{2x} \cdot 1$（$k = 2,\ n = 0$，$k = 2$ 是二重特征根）： \
>    设特解 $y_2^* = Cx^2 e^{2x}$，求导得：
>    - $(y_2^*)' = Ce^{2x}(2x^2 + 2x)$
>    - $(y_2^*)'' = Ce^{2x}(4x^2 + 8x + 2)$
>
>    代入 $y'' - 4y' + 4y = e^{2x}$ 并约去 $e^{2x}$：
>
>    $$C\bigl[(4x^2 + 8x + 2) - 4(2x^2 + 2x) + 4x^2\bigr] = 1 \implies 2C = 1 \implies C = \frac{1}{2}$$
>
>    故 $y_2^* = \dfrac{1}{2}x^2 e^{2x}$。
>
> 4. **叠加得通解**（$C_1, C_2$ 为任意常数）：
>
>    $$y = C_1 e^{2x} + C_2 xe^{2x} + e^x(x + 2) + \frac{1}{2}x^2 e^{2x}$$

> [!NOTE] 【例】求微分方程 $y'' - 4y' + 3y = e^x \cos x + xe^{3x}$ 的通解。
> **解：**
>
> 1. **先解对应齐次方程** $y'' - 4y' + 3y = 0$：
>
>    $$\lambda^2 - 4\lambda + 3 = 0 \implies (\lambda - 1)(\lambda - 3) = 0 \implies \lambda_1 = 1,\ \lambda_2 = 3$$
>
>    得齐次通解：$y_h = C_1 e^x + C_2 e^{3x}$。
>
> 2. **再考虑第一项** $f_1(x) = e^x \cos x$（$a = 1,\ b = 1$，$P_{m_1}(x) = 1,\ P_{m_2}(x) = 0$，$n = 0$；$1 + i$ 不是特征根）： \
>    设特解 $y_1^* = e^x(A\cos x + B\sin x)$，求导得：
>    - $(y_1^*)' = e^x\bigl[(A + B)\cos x + (B - A)\sin x\bigr]$
>    - $(y_1^*)'' = e^x\bigl[2B\cos x - 2A\sin x\bigr]$
>
>    代入 $y'' - 4y' + 3y = e^x\cos x$ 并约去 $e^x$：
>
>    $$(-A - 2B)\cos x + (2A - B)\sin x = \cos x$$
>
>    得 $\begin{cases} -A - 2B = 1 \\ 2A - B = 0 \end{cases}$，解得 $A = -\dfrac{1}{5},\ B = -\dfrac{2}{5}$，故：
>
>    $$y_1^* = e^x\!\left(-\frac{1}{5}\cos x - \frac{2}{5}\sin x\right)$$
>
> 3. **再考虑第二项** $f_2(x) = xe^{3x}$（$k = 3,\ n = 1$，$k = 3$ 是一重特征根）： \
>    设特解 $y_2^* = xe^{3x}(Cx + D) = e^{3x}(Cx^2 + Dx)$，求导得：
>    - $(y_2^*)' = e^{3x}\bigl[3Cx^2 + (2C + 3D)x + D\bigr]$
>    - $(y_2^*)'' = e^{3x}\bigl[9Cx^2 + (12C + 9D)x + (2C + 6D)\bigr]$
>
>    代入 $y'' - 4y' + 3y = xe^{3x}$ 并约去 $e^{3x}$：
>
>    $$4Cx + (2C + 2D) = x$$
>
>    对比系数得 $4C = 1 \implies C = \dfrac{1}{4}$，$2C + 2D = 0 \implies D = -\dfrac{1}{4}$，故：
>
>    $$y_2^* = xe^{3x}\!\left(\frac{1}{4}x - \frac{1}{4}\right)$$
>
> 4. **叠加得通解**（$C_1, C_2$ 为任意常数）：
>
>    $$y = C_1 e^x + C_2 e^{3x} + e^x\!\left(-\frac{1}{5}\cos x - \frac{2}{5}\sin x\right) + xe^{3x}\!\left(\frac{1}{4}x - \frac{1}{4}\right)$$

---

## 第 5 课：空间解析几何（微积分下）

### 5.1 向量及其运算

- **向量的基本概念**
  - 既有大小又有方向的量称为向量
  - 模长为 $1$ 的向量称为单位向量，用 $\vec{e}$ 表示
  - 模长为 $0$ 的向量称为零向量，记为 $\vec{0}$，方向是任意的或不确定的

- **向量的坐标化**
  - 空间直角坐标系选择两两垂直的单位向量 $\vec{i}, \vec{j}, \vec{k}$，任意向量可表示为 $\vec{r} = x_1 \vec{i} + x_2 \vec{j} + x_3 \vec{k}$，可简记为 $\vec{r} = (x_1, x_2, x_3)$，模（长度）为$\lvert \vec{r} \rvert = \sqrt{x^2 + y^2 + z^2}$
  - 向量 $\vec{r}$ 与 $\vec{i}, \vec{j}, \vec{k}$ 的夹角 $\alpha, \beta, \gamma$ 称为方向角
  - 方向角的余弦称为方向余弦 $\cos \alpha = \dfrac{x}{\lvert \vec{r} \rvert},\ \cos \beta = \dfrac{y}{\lvert \vec{r} \rvert},\ \cos \gamma = \dfrac{z}{\lvert \vec{r} \rvert},\ \cos^2 \alpha + \cos^2 \beta + \cos^2 \gamma = 1$

> [!NOTE] 【例】已知 $M_1(4, \sqrt{2}, 1), M_2(3, 0, 2)$，求向量 $\overrightarrow{M_1 M_2}$ 的模、方向余弦、方向角。
> **解：**
>
> $$\overrightarrow{M_1 M_2} = (3 - 4,\ 0 - \sqrt{2},\ 2 - 1) = (-1, -\sqrt{2}, 1)$$
>
> 模长：
>
> $$\lvert \overrightarrow{M_1 M_2} \rvert = \sqrt{(-1)^2 + (-\sqrt{2})^2 + 1^2} = \sqrt{1 + 2 + 1} = \mathbf{2}$$
>
> 方向余弦：
>
> $$\cos \alpha = \mathbf{-\frac{1}{2}}, \qquad \cos \beta = \mathbf{-\frac{\sqrt{2}}{2}}, \qquad \cos \gamma = \mathbf{\frac{1}{2}}$$
>
> （核对：$\left(-\frac{1}{2}\right)^2 + \left(-\frac{\sqrt{2}}{2}\right)^2 + \left(\frac{1}{2}\right)^2 = \frac{1}{4} + \frac{1}{2} + \frac{1}{4} = 1$。）
>
> 因为方向角 $\alpha, \beta, \gamma \in [0, \pi]$，所以方向角为：
>
> $$\alpha = \mathbf{\frac{2\pi}{3}}, \qquad \beta = \mathbf{\frac{3\pi}{4}}, \qquad \gamma = \mathbf{\frac{\pi}{3}}$$

- **向量的线性运算**：加法、数乘 \
  若 $\vec{\alpha} = (x_1, x_2, x_3),\ \vec{\beta} = (y_1, y_2, y_3)$，则

  $$\vec{\alpha} + \vec{\beta} = (x_1 + y_1,\ x_2 + y_2,\ x_3 + y_3), \qquad k\vec{\alpha} = (k x_1,\ k x_2,\ k x_3)$$

- **向量的数量积**（内积、点积） $\vec{\alpha} \cdot \vec{\beta} = \lvert \vec{\alpha} \rvert \lvert \vec{\beta} \rvert \cos \langle \vec{\alpha}, \vec{\beta} \rangle$ \
  在直角坐标系下，$\vec{\alpha} \cdot \vec{\beta} = \vec{\alpha}^T \vec{\beta} = x_1 y_1 + x_2 y_2 + x_3 y_3$
  - 性质：
    - 对称：$\vec{\alpha} \cdot \vec{\beta} = \vec{\beta} \cdot \vec{\alpha}$
    - 分配：$(\vec{\alpha} + \vec{\beta}) \cdot \vec{\gamma} = \vec{\alpha} \cdot \vec{\gamma} + \vec{\beta} \cdot \vec{\gamma}$
    - 数乘：$(k\vec{\alpha}) \cdot \vec{\beta} = k\vec{\alpha} \cdot \vec{\beta}$
    - 正定：$\vec{\alpha}^2 = \vec{\alpha} \cdot \vec{\alpha} = \lvert \vec{\alpha} \rvert^2 \ge 0$，当且仅当 $\vec{\alpha} = \vec{0}$ 时取等
  - 应用：
    - 求模长：$\lvert \vec{\alpha} \rvert = \sqrt{\vec{\alpha} \cdot \vec{\alpha}}$
    - 求夹角余弦：$\cos \langle \vec{\alpha}, \vec{\beta} \rangle = \dfrac{\vec{\alpha} \cdot \vec{\beta}}{\lvert \vec{\alpha} \rvert \cdot \lvert \vec{\beta} \rvert}$
    - 判定垂直（正交）：$\vec{\alpha} \perp \vec{\beta}$ 等价于 $\vec{\alpha} \cdot \vec{\beta} = 0$
    - 求正交投影：$\vec{\alpha}$ 在 $\vec{\beta}$ 上的投影等于 $\dfrac{\vec{\alpha} \cdot \vec{\beta}}{\lvert \vec{\beta} \rvert} \vec{\beta}_0 = (\vec{\alpha} \cdot \vec{\beta}_0)\vec{\beta}_0$

> [!NOTE] 【例】在空间直角坐标系下，求 $\vec{a} = (4, -3, 4)$ 在 $\vec{b} = (2, 2, 1)$ 上的投影。
> **解：**
>
> 先求 $\vec{b}$ 的模及单位向量 $\vec{b}_0$：
>
> $$\lvert \vec{b} \rvert = \sqrt{2^2 + 2^2 + 1^2} = \sqrt{4 + 4 + 1} = 3, \qquad \vec{b}_0 = \frac{\vec{b}}{\lvert \vec{b} \rvert} = \left(\frac{2}{3}, \frac{2}{3}, \frac{1}{3}\right)$$
>
> 数量投影：
>
> $$\vec{a} \cdot \vec{b}_0 = 4 \times \frac{2}{3} + (-3) \times \frac{2}{3} + 4 \times \frac{1}{3} = \frac{8 - 6 + 4}{3} = 2$$
>
> 故正交投影向量为：
>
> $$(\vec{a} \cdot \vec{b}_0)\vec{b}_0 = 2\vec{b}_0 = \mathbf{\left(\frac{4}{3}, \frac{4}{3}, \frac{2}{3}\right)}$$

- **向量的向量积**（外积、叉积） $\vec{\alpha} \times \vec{\beta}$ 是一个向量
  - 方向与 $\vec{\alpha}, \vec{\beta}$ 垂直，且 $\vec{\alpha}, \vec{\beta}, \vec{\alpha} \times \vec{\beta}$ 构成右手系
  - 长度 $\lvert \vec{\alpha} \times \vec{\beta} \rvert = \lvert \vec{\alpha} \rvert \cdot \lvert \vec{\beta} \rvert \sin \langle \vec{\alpha}, \vec{\beta} \rangle$，等于以 $\vec{\alpha}, \vec{\beta}$ 为边的平行四边形面积

  在直角坐标系下：

  $$\vec{\alpha} \times \vec{\beta} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ x_1 & x_2 & x_3 \\ y_1 & y_2 & y_3 \end{vmatrix} = \vec{i}\begin{vmatrix} x_2 & x_3 \\ y_2 & y_3 \end{vmatrix} + \vec{j}\begin{vmatrix} x_3 & x_1 \\ y_3 & y_1 \end{vmatrix} + \vec{k}\begin{vmatrix} x_1 & x_2 \\ y_1 & y_2 \end{vmatrix}$$

  - 性质：
    - 反对称：$\vec{\alpha} \times \vec{\beta} = -\vec{\beta} \times \vec{\alpha}$
    - 数乘：$(k\vec{\alpha}) \times \vec{\beta} = \vec{\alpha} \times (k\vec{\beta}) = k(\vec{\alpha} \times \vec{\beta})$
    - 分配：$\vec{\alpha} \times (\vec{\beta} + \vec{\gamma}) = \vec{\alpha} \times \vec{\beta} + \vec{\alpha} \times \vec{\gamma}$
    - $\vec{\alpha} \times \vec{\alpha} = \vec{0}$
  - 应用：
    - 求平行四边形面积（除以 $2$ 就是三角形面积）
    - 求点到直线的距离
    - 求法向量
    - 判断向量共线

> [!NOTE] 【例】$\vec{a} = 3\vec{i} - \vec{j} - 2\vec{k},\ \vec{b} = \vec{i} + 2\vec{j} - \vec{k}$，求 $2\vec{a} + 3\vec{b}$ 与 $5\vec{a} - 2\vec{b}$ 的内积和外积。
> **解：**
>
> 记 $\vec{a} = (3, -1, -2),\ \vec{b} = (1, 2, -1)$，先算基本量：
>
> $$\vec{a} \cdot \vec{a} = 3^2 + (-1)^2 + (-2)^2 = 14, \qquad \vec{b} \cdot \vec{b} = 1^2 + 2^2 + (-1)^2 = 6$$
>
> $$\vec{a} \cdot \vec{b} = 3 \times 1 + (-1) \times 2 + (-2) \times (-1) = 3$$
>
> $$\vec{a} \times \vec{b} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ 3 & -1 & -2 \\ 1 & 2 & -1 \end{vmatrix} = \vec{i}\begin{vmatrix} -1 & -2 \\ 2 & -1 \end{vmatrix} + \vec{j}\begin{vmatrix} -2 & 3 \\ -1 & 1 \end{vmatrix} + \vec{k}\begin{vmatrix} 3 & -1 \\ 1 & 2 \end{vmatrix} = (5, 1, 7)$$
>
> **内积：**
>
> $$(2\vec{a} + 3\vec{b}) \cdot (5\vec{a} - 2\vec{b}) = 10\vec{a} \cdot \vec{a} - 4\vec{a} \cdot \vec{b} + 15\vec{b} \cdot \vec{a} - 6\vec{b} \cdot \vec{b} = 10 \times 14 + 11 \times 3 - 6 \times 6 = 140 + 33 - 36 = \mathbf{137}$$
>
> （核对：$2\vec{a} + 3\vec{b} = (9, 4, -7)$，$5\vec{a} - 2\vec{b} = (13, -9, -8)$，点积 $= 9 \times 13 + 4 \times (-9) + (-7) \times (-8) = 117 - 36 + 56 = 137$。）
>
> **外积：**（利用 $\vec{a} \times \vec{a} = \vec{b} \times \vec{b} = \vec{0}$ 与 $\vec{b} \times \vec{a} = -\vec{a} \times \vec{b}$）
>
> $$(2\vec{a} + 3\vec{b}) \times (5\vec{a} - 2\vec{b}) = -4\vec{a} \times \vec{b} + 15\vec{b} \times \vec{a} = -19\vec{a} \times \vec{b} = -19(5, 1, 7) = \mathbf{(-95, -19, -133)}$$

- **向量的混合积**
  - 三个向量 $\vec{\alpha}, \vec{\beta}, \vec{\gamma}$ 的混合积是一个数，$(\vec{\alpha}, \vec{\beta}, \vec{\gamma}) = (\vec{\alpha} \times \vec{\beta}) \cdot \vec{\gamma}$，绝对值等于以三个向量为棱的平行六面体体积
  - 在空间直角坐标系下，$(\vec{\alpha}, \vec{\beta}, \vec{\gamma}) = \begin{vmatrix} x_1 & y_1 & z_1 \\ x_2 & y_2 & z_2 \\ x_3 & y_3 & z_3 \end{vmatrix}$

- **向量共线与共面的判定**
  - 向量 $\vec{\alpha}, \vec{\beta}$ 平行（共线）记为 $\vec{\alpha} \mathbin{//} \vec{\beta}$，等价于：（$\vec{\alpha} = k\vec{\beta}$，$\operatorname{rank} = 1$）
    - 存在不全为零的 $x, y$，使 $x\vec{\alpha} + y\vec{\beta} = \vec{0}$
    - 对应坐标分量成比例，$x_1 : y_1 = x_2 : y_2 = x_3 : y_3$
    - 外积为零 $\vec{\alpha} \times \vec{\beta} = \vec{0}$
  - 向量 $\vec{\alpha}_1, \vec{\alpha}_2, \vec{\alpha}_3$ 共面等价于：（$\operatorname{rank} = 2$）
    - 存在不全为零的 $k_1, k_2, k_3$，使 $k_1 \vec{\alpha}_1 + k_2 \vec{\alpha}_2 + k_3 \vec{\alpha}_3 = \vec{0}$
    - 混合积为零 $(\vec{\alpha}, \vec{\beta}, \vec{\gamma}) = \begin{vmatrix} x_1 & y_1 & z_1 \\ x_2 & y_2 & z_2 \\ x_3 & y_3 & z_3 \end{vmatrix} = 0$

> [!NOTE] 【例】已知点 $A(1, 2, 0), B(2, 3, 1), C(4, 2, 2), M(x, y, 3)$。
> (1) 若 $A, B, M$ 三点共线，求 $x, y$ 的值； (2) 若 $A, B, C, M$ 四点共面，求 $x, y$ 的关系。
>
> **解：**
>
> 计算向量：
>
> $$\overrightarrow{AB} = (1, 1, 1), \qquad \overrightarrow{AC} = (3, 0, 2), \qquad \overrightarrow{AM} = (x - 1,\ y - 2,\ 3)$$
>
> 1. $A, B, M$ 三点共线等价于 $\overrightarrow{AM} = k\overrightarrow{AB}$。对比第三分量得 $k = 3$，故：
>
>    $$(x - 1,\ y - 2,\ 3) = 3(1, 1, 1) = (3, 3, 3) \implies \mathbf{x = 4,\quad y = 5}$$
>
> 2. $A, B, C, M$ 四点共面等价于 $\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AM}$ 混合积为 $0$，按第二行展开：
>
>    $$\begin{vmatrix} 1 & 1 & 1 \\ 3 & 0 & 2 \\ x - 1 & y - 2 & 3 \end{vmatrix} = -3\begin{vmatrix} 1 & 1 \\ y - 2 & 3 \end{vmatrix} - 2\begin{vmatrix} 1 & 1 \\ x - 1 & y - 2 \end{vmatrix} = -3(3 - y + 2) - 2(y - 2 - x + 1) = 0$$
>
>    化简得 $2x + y - 13 = 0$，即 **$\mathbf{2x + y = 13}$**。（核对：$(x, y) = (4, 5)$ 时 $2 \times 4 + 5 = 13$，符合预期。）

---

### 5.2 平面与直线

- **平面的方程**
  1. 点向式：过点 $O(x_0, y_0, z_0)$，由 $\vec{\alpha}_1 = (x_1, y_1, z_1),\ \vec{\alpha}_2 = (x_2, y_2, z_2)$ 确定的平面是

     $$\begin{vmatrix} x - x_0 & y - y_0 & z - z_0 \\ x_1 & y_1 & z_1 \\ x_2 & y_2 & z_2 \end{vmatrix} = 0$$

  2. 点法式：过点 $O(x_0, y_0, z_0)$，与 $\vec{n} = (a, b, c)$ 垂直的平面是

     $$a(x - x_0) + b(y - y_0) + c(z - z_0) = 0$$

  3. 一般方程：$Ax + By + Cz + D = 0$ \
     如果是空间直角坐标系，则平面的法向量是 $(A, B, C)$

> [!NOTE] 【例】求点 $(1, 1, -1),\ (-2, -2, 2),\ (1, -1, 2)$ 三点确定的平面方程。
> **解：**
>
> 记 $A(1, 1, -1),\ B(-2, -2, 2),\ C(1, -1, 2)$，则：
>
> $$\overrightarrow{AB} = (-3, -3, 3) = 3(-1, -1, 1), \qquad \overrightarrow{AC} = (0, -2, 3)$$
>
> 用点向式（$\overrightarrow{AB}$ 约去公因子 $3$ 取 $(-1, -1, 1)$），按第三行展开：
>
> $$\begin{vmatrix} x - 1 & y - 1 & z + 1 \\ -1 & -1 & 1 \\ 0 & -2 & 3 \end{vmatrix} = 2\begin{vmatrix} x - 1 & z + 1 \\ -1 & 1 \end{vmatrix} + 3\begin{vmatrix} x - 1 & y - 1 \\ -1 & -1 \end{vmatrix} = 0$$
>
> $$2(x - 1 + z + 1) + 3(1 - x + y - 1) = 0 \implies 2(x + z) + 3(y - x) = 0$$
>
> 整理得平面方程 **$\mathbf{-x + 3y + 2z = 0}$**（等价于 $x - 3y - 2z = 0$）。
> （核对：代入 $A, B, C$ 分别得 $-1+3-2=0$、$2-6+4=0$、$-1-3+4=0$，均成立。）

- **平面的位置关系** \
  对于平面 $\Pi_1: A_1 x + B_1 y + C_1 z + D_1 = 0$ 和 $\Pi_2: A_2 x + B_2 y + C_2 z + D_2 = 0$ \
  可以看出法向量 $\vec{n}_1 = (A_1, B_1, C_1),\ \vec{n}_2 = (A_2, B_2, C_2)$

```mermaid
flowchart LR
  D1{"n₁ // n₂"} -->|"否"| R1["相交"]
  D1 -->|"是"| D2{"A₁:A₂ = B₁:B₂ = C₁:C₂ = D₁:D₂"}
  D2 -->|"否"| R2["平行"]
  D2 -->|"是"| R3["重合"]
```

> [!NOTE] 【例】求经过点 $(2, -3, 1)$ 且与平面 $3x - 7y + 5z = 12$ 平行的平面方程。
> **解：**
>
> 平行平面具有相同法向量 $\vec{n} = (3, -7, 5)$，故设所求平面为：
>
> $$3x - 7y + 5z + D = 0$$
>
> 代入点 $(2, -3, 1)$：
>
> $$3(2) - 7(-3) + 5(1) + D = 6 + 21 + 5 + D = 0 \implies D = -32$$
>
> 故所求平面方程为 **$\mathbf{3x - 7y + 5z = 32}$**（即 $3x - 7y + 5z - 32 = 0$）。

- **直线的方程**
  1. 点向式：过点 $O(x_0, y_0, z_0)$，与 $\vec{v} = (a, b, c)$ 平行的直线是

     $$\frac{x - x_0}{a} = \frac{y - y_0}{b} = \frac{z - z_0}{c} \qquad\qquad \begin{cases} x = x_0 + at \\ y = y_0 + bt \\ z = z_0 + ct \end{cases}$$

     注：若方向向量出现零，则相应坐标与点 $O$ 坐标相等
  2. 一般式：用两个不平行平面的交线表示

     $$\begin{cases} A_1 x + B_1 y + C_1 z + D_1 = 0 \\ A_2 x + B_2 y + C_2 z + D_2 = 0 \end{cases}$$

     解线性方程组，即可得到交线的点向式方程。

> [!NOTE] 【例】有平面 $x - y + 2z = 1$ 和 $2x + y + 4 = 0$
> (1) 求两个平面的交线； (2) 求包含这条交线，且过点 $P(1, 1, 1)$ 的平面方程。
>
> **解：**
>
> 1. 联立方程组 $\begin{cases} x - y + 2z = 1 \\ 2x + y = -4 \end{cases}$，令自由变量 $x = t$，则：
>
>    $$y = -4 - 2t, \qquad z = \frac{1 - x + y}{2} = \frac{-3 - 3t}{2} = -\frac{3}{2} - \frac{3}{2}t$$
>
>    故交线的点向式方程为：
>
>    $$\mathbf{\frac{x}{1} = \frac{y + 4}{-2} = \frac{z + \frac{3}{2}}{-\frac{3}{2}}} \quad (= t)$$
>
>    （亦可将方向向量同乘 $2$ 写为 $\dfrac{x}{2} = \dfrac{y + 4}{-4} = \dfrac{z + \frac{3}{2}}{-3}$。）
>
> 2. 从交线上取一点 $A\left(0, -4, -\frac{3}{2}\right)$，交线方向向量 $\vec{v} = \left(1, -2, -\frac{3}{2}\right)$，又 $\overrightarrow{AP} = P - A = \left(1, 5, \frac{5}{2}\right)$。由点向式得：
>
>    $$\begin{vmatrix} x - 1 & y - 1 & z - 1 \\ 1 & -2 & -\frac{3}{2} \\ 1 & 5 & \frac{5}{2} \end{vmatrix} = 0$$
>
>    展开计算：
>    - $x - 1$ 系数：$(-2)\left(\frac{5}{2}\right) - \left(-\frac{3}{2}\right)(5) = -5 + \frac{15}{2} = \frac{5}{2}$
>    - $y - 1$ 系数：$-\left[1\left(\frac{5}{2}\right) - \left(-\frac{3}{2}\right)(1)\right] = -4$
>    - $z - 1$ 系数：$1(5) - (-2)(1) = 7$
>
>    即 $\frac{5}{2}(x - 1) - 4(y - 1) + 7(z - 1) = 0$，两边同乘 $2$ 得：
>
>    $$\mathbf{5x - 8y + 14z - 11 = 0}$$
>
>    （核对：用平面束 $(x - y + 2z - 1) + \lambda(2x + y + 4) = 0$ 代入 $(1,1,1)$ 得 $1 + 7\lambda = 0 \implies \lambda = -\frac{1}{7}$，去分母同得 $5x - 8y + 14z - 11 = 0$。）

- **直线和平面的位置关系**

```mermaid
flowchart LR
  D1{"v ⊥ n"} -->|"否"| R1["相交"]
  D1 -->|"是"| D2{"直线上任一点在平面上"}
  D2 -->|"否"| R2["平行"]
  D2 -->|"是"| R3["包含"]
```

> [!NOTE] 【例】有直线 $l_1: x - 1 = \dfrac{y + 2}{2} = z - 4,\ l_2: 2 - x = \dfrac{y - 3}{2} = \dfrac{z}{2}$，求包含 $l_2$，且与 $l_1$ 平行的平面方程。
> **解：**
>
> 将 $l_2$ 改写为标准点向式 $\dfrac{x - 2}{-1} = \dfrac{y - 3}{2} = \dfrac{z - 0}{2}$，读取方向向量与线上一点：
>
> $$\vec{v}_1 = (1, 2, 1), \qquad \vec{v}_2 = (-1, 2, 2), \qquad P_2(2, 3, 0) \in l_2$$
>
> 所求平面法向量 $\vec{n}$ 同时垂直于 $\vec{v}_1$ 与 $\vec{v}_2$，取外积：
>
> $$\vec{n} = \vec{v}_1 \times \vec{v}_2 = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ 1 & 2 & 1 \\ -1 & 2 & 2 \end{vmatrix} = (4 - 2,\ -1 - 2,\ 2 + 2) = (2, -3, 4)$$
>
> 又平面包含 $l_2$，必过点 $P_2(2, 3, 0)$，由点法式得：
>
> $$2(x - 2) - 3(y - 3) + 4(z - 0) = 0 \implies \mathbf{2x - 3y + 4z + 5 = 0}$$
>
> （核对：将 $l_1$ 上一点 $(1, -2, 4)$ 代入左侧得 $2 + 6 + 16 + 5 = 29 \neq 0$，故 $l_1$ 严格平行于该平面而不落在平面内。）

- **直线的位置关系**

```mermaid
flowchart TD
  D1{"(P₁P₂, v₁, v₂) = 0"} -->|"否"| R1["异面"]
  D1 -->|"是"| D2{"v₁ // v₂"}
  D2 -->|"否"| R2["相交"]
  D2 -->|"是"| D3{"v₁ // v₂ // P₁P₂"}
  D3 -->|"否"| R3["平行"]
  D3 -->|"是"| R4["重合"]
```

> [!NOTE] 【例】有直线 $l_1: \dfrac{x + 2}{2} = \dfrac{y}{-3} = \dfrac{z - 1}{4},\ l_2: \dfrac{x - 3}{m} = \dfrac{y - 1}{4} = \dfrac{z - 7}{2}$，当 $m$ 取何值时，两条直线相交？并求出此时的交点。
> **解：**
>
> 读取直线上点与方向向量：
>
> $$P_1(-2, 0, 1),\ \vec{v}_1 = (2, -3, 4); \qquad P_2(3, 1, 7),\ \vec{v}_2 = (m, 4, 2); \qquad \overrightarrow{P_1 P_2} = (5, 1, 6)$$
>
> 两直线相交须先共面，即混合积为 $0$：
>
> $$\begin{vmatrix} 2 & -3 & 4 \\ m & 4 & 2 \\ 5 & 1 & 6 \end{vmatrix} = 2(24 - 2) - (-3)(6m - 10) + 4(m - 20) = 44 + 18m - 30 + 4m - 80 = 22m - 66 = 0$$
>
> 解得 **$\mathbf{m = 3}$**（此时 $\vec{v}_2 = (3, 4, 2)$ 与 $\vec{v}_1 = (2, -3, 4)$ 不平行，确为相交而非平行或重合）。
>
> 将 $l_1$ 写成参数方程 $\begin{cases} x = 2t - 2 \\ y = -3t \\ z = 1 + 4t \end{cases}$，代入 $l_2: \dfrac{x - 3}{3} = \dfrac{y - 1}{4} = \dfrac{z - 7}{2}$：
>
> $$\frac{2t - 5}{3} = \frac{-3t - 1}{4} \implies 8t - 20 = -9t - 3 \implies 17t = 17 \implies t = 1$$
>
> 检验第三分量：$\dfrac{1 + 4(1) - 7}{2} = -1$，与 $\dfrac{2(1) - 5}{3} = -1$、$\dfrac{-3(1) - 1}{4} = -1$ 一致。
>
> 代回参数方程得交点坐标 **$\mathbf{(0, -3, 5)}$**。

- **距离**
  - 点到平面的距离：若 $P$ 是平面上任一点，法向量为 $\vec{n}$，则点 $M$ 到平面的距离为

    $$d = \frac{\lvert \overrightarrow{PM} \cdot \vec{n} \rvert}{\lvert \vec{n} \rvert}$$

  - 点到直线的距离：点 $A$ 到直线（过点 $B$，方向向量为 $\vec{v}$）的距离为

    $$d = \frac{\lvert \overrightarrow{BA} \times \vec{v} \rvert}{\lvert \vec{v} \rvert}$$

> [!NOTE] 【例】求点 $(2, -3, -1)$ 到直线 $\dfrac{x - 1}{-2} = \dfrac{y + 1}{-1} = z$ 和平面 $x + 2y + 2z - 10 = 0$ 的距离和投影。
> **解：**
>
> 记 $M(2, -3, -1)$。
>
> **一、到平面 $\Pi: x + 2y + 2z - 10 = 0$ 的距离与投影**
>
> 法向量 $\vec{n} = (1, 2, 2)$（$\lvert \vec{n} \rvert = \sqrt{1 + 4 + 4} = 3$），在平面上取一点 $P(10, 0, 0)$，则 $\overrightarrow{MP} = (8, 3, 1)$：
>
> $$d_{\Pi} = \frac{\lvert \overrightarrow{MP} \cdot \vec{n} \rvert}{\lvert \vec{n} \rvert} = \frac{\lvert 8 \times 1 + 3 \times 2 + 1 \times 2 \rvert}{3} = \mathbf{\frac{16}{3}}$$
>
> 过 $M$ 且垂直于 $\Pi$ 的垂线 $l: \begin{cases} x = 2 + t \\ y = -3 + 2t \\ z = -1 + 2t \end{cases}$，代入平面方程：
>
> $$(2 + t) + 2(-3 + 2t) + 2(-1 + 2t) - 10 = 0 \implies 9t - 16 = 0 \implies t = \frac{16}{9}$$
>
> 代回垂线参数方程，得 $M$ 在平面 $\Pi$ 上的投影点：
>
> $$Q_{\Pi} = \left(2 + \frac{16}{9},\ -3 + \frac{32}{9},\ -1 + \frac{32}{9}\right) = \mathbf{\left(\frac{34}{9}, \frac{5}{9}, \frac{23}{9}\right)}$$
>
> **二、到直线 $l_0: \dfrac{x - 1}{-2} = \dfrac{y + 1}{-1} = \dfrac{z}{1}$ 的距离与投影（独立补全）**
>
> 取直线上一点 $B(1, -1, 0)$，方向向量 $\vec{v} = (-2, -1, 1)$，则 $\overrightarrow{BM} = M - B = (1, -2, -1)$：
>
> $$\overrightarrow{BM} \times \vec{v} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ 1 & -2 & -1 \\ -2 & -1 & 1 \end{vmatrix} = (-2 - 1,\ 2 - 1,\ -1 - 4) = (-3, 1, -5)$$
>
> $$\lvert \overrightarrow{BM} \times \vec{v} \rvert = \sqrt{9 + 1 + 25} = \sqrt{35}, \qquad \lvert \vec{v} \rvert = \sqrt{4 + 1 + 1} = \sqrt{6}$$
>
> 故距离为：
>
> $$d_{l_0} = \frac{\sqrt{35}}{\sqrt{6}} = \mathbf{\frac{\sqrt{210}}{6}}$$
>
> 设投影点 $Q_{l_0} = (1 - 2k,\ -1 - k,\ k)$，由 $\overrightarrow{M Q_{l_0}} \perp \vec{v}$ 得：
>
> $$(-1 - 2k)(-2) + (2 - k)(-1) + (k + 1)(1) = 0 \implies 6k + 1 = 0 \implies k = -\frac{1}{6}$$
>
> 代回得 $M$ 在直线 $l_0$ 上的投影点：
>
> $$Q_{l_0} = \mathbf{\left(\frac{4}{3}, -\frac{5}{6}, -\frac{1}{6}\right)}$$

---

### 5.3 曲面与曲线

- **旋转曲面**
  - $yOz$ 平面上的曲线 $f(y, z) = 0$ 绕 $z$ 轴旋转一圈所得曲面为 $f\left(\pm\sqrt{x^2 + y^2}, z\right) = 0$
  - 绕 $y$ 轴旋转一圈所得曲面为 $f\left(y, \pm\sqrt{x^2 + z^2}\right) = 0$
  - 规律：绕谁旋转谁就不变

> [!NOTE] 【例】将 $xOy$ 平面上的双曲线 $4x^2 - 9y^2 = 36$ 分别绕 $x$ 轴和 $y$ 轴旋转一周，求所得旋转曲面的方程。
> **解：**
>
> 记住「绕谁旋转谁就不变」，把另一变量替换为它与 $z$ 的平方和开根号（此处带平方，正负号平方后消去）：
>
> - **绕 $x$ 轴**（$x$ 不变，$y \mapsto \pm\sqrt{y^2 + z^2}$）：
>
>   $$\mathbf{4x^2 - 9(y^2 + z^2) = 36}$$
>
>   （双叶旋转双曲面：$\dfrac{x^2}{9} - \dfrac{y^2}{4} - \dfrac{z^2}{4} = 1$）
>
> - **绕 $y$ 轴**（$y$ 不变，$x \mapsto \pm\sqrt{x^2 + z^2}$）：
>
>   $$\mathbf{4(x^2 + z^2) - 9y^2 = 36}$$
>
>   （单叶旋转双曲面：$\dfrac{x^2}{9} - \dfrac{y^2}{4} + \dfrac{z^2}{9} = 1$）

- **曲线**
  - 曲线可用两个曲面的交线表示，也可以用参数方程表示。
  - 要求曲线在某个坐标平面的投影，只需消掉不包括在这个平面的字母。

> [!NOTE] 【例】求曲线 $\begin{cases} y^2 + z^2 = x \\ x + 2y - z = 0 \end{cases}$ 在 $yOz$ 平面和 $xOy$ 平面上的投影方程。
> **解：**
>
> - **在 $yOz$ 平面上**（消去 $x$，并添上 $x = 0$）：由第二式得 $x = z - 2y$，代入第一式得 $y^2 + z^2 = z - 2y$，即：
>
>   $$\mathbf{\begin{cases} y^2 + z^2 + 2y - z = 0 \\ x = 0 \end{cases}}$$
>
>   （配方可看出是 $yOz$ 平面上的圆：$(y + 1)^2 + \left(z - \frac{1}{2}\right)^2 = \frac{5}{4},\ x = 0$。）
>
> - **在 $xOy$ 平面上**（消去 $z$，并添上 $z = 0$）：由第二式得 $z = x + 2y$，代入第一式得：
>
>   $$\mathbf{\begin{cases} y^2 + (x + 2y)^2 = x \\ z = 0 \end{cases}}$$
>
>   （展开等价于 $\begin{cases} x^2 + 4xy + 5y^2 - x = 0 \\ z = 0 \end{cases}$。）

---

## 第 6 课：多元函数微分学（微积分下）

### 6.1 多元函数的极限与连续

- **多元函数的极限**
  - 若 $x, y$ 以**任意方式**趋近 $x_0, y_0$ 时，$f(x, y) \to A$，则 $\lim_{\substack{x \to x_0 \\ y \to y_0}} f(x, y) = A$
  - 常用的趋近方式有：① 设 $\rho^2 = x^2 + y^2$，让 $\rho \to 0$；② 设 $y = kx$，让 $x \to 0$

> [!NOTE] 【例】求极限：$(1)\ \lim_{(x,y) \to (0,0)} \dfrac{\ln(1 + x^2 + y^2)}{x^2 + y^2}$　$(2)\ \lim_{(x,y) \to (0,0)} \dfrac{xy}{x^2 + y^2}$
> **解：**
>
> 1. 设 $\rho^2 = x^2 + y^2$，当 $(x, y) \to (0, 0)$ 时 $\rho \to 0^+$，利用等价无穷小 $\ln(1 + u) \sim u$（$u \to 0$）：
>
>    $$\lim_{(x,y) \to (0,0)} \frac{\ln(1 + x^2 + y^2)}{x^2 + y^2} = \lim_{\rho \to 0^+} \frac{\ln(1 + \rho^2)}{\rho^2} = 1$$
>
> 2. 设 $y = kx$（$x \to 0$）：
>
>    $$\lim_{x \to 0} \frac{x \cdot kx}{x^2 + k^2 x^2} = \lim_{x \to 0} \frac{kx^2}{(1 + k^2)x^2} = \frac{k}{1 + k^2}$$
>
>    结果随斜率 $k$ 变化（例如 $k = 0$ 时为 $0$，$k = 1$ 时为 $\dfrac{1}{2}$），故**极限不存在**。

- **多元函数的极限**（续）
  - 多元函数的极限的常用方法：**夹逼定理**、**重要极限**、**等价无穷小**、**泰勒展开** \
    注意：多元函数极限无法使用**洛必达法则**

> [!NOTE] 【例】求极限：$(1)\ \lim_{(x,y) \to (0,0)} \left(x \sin\dfrac{1}{y} + y \sin\dfrac{1}{x}\right)$　$(2)\ \lim_{(x,y) \to (0,0)} (1 + \sin x)^{\frac{y+1}{x}}$
> **解：**
>
> 1. 由 $\lvert \sin t \rvert \le 1$ 放缩：
>
>    $$0 \le \left|x \sin\frac{1}{y} + y \sin\frac{1}{x}\right| \le |x|\left|\sin\frac{1}{y}\right| + |y|\left|\sin\frac{1}{x}\right| \le |x| + |y| \to 0 \quad ((x,y) \to (0,0))$$
>
>    由夹逼定理得原式 $= 0$。
>
> 2. 利用重要极限 $\lim_{u \to 0} (1 + u)^{1/u} = e$（此处 $x \to 0$ 时 $\sin x \to 0$）：
>
>    $$\lim_{(x,y) \to (0,0)} (1 + \sin x)^{\frac{y+1}{x}} = \lim_{(x,y) \to (0,0)} \left[(1 + \sin x)^{\frac{1}{\sin x}}\right]^{\frac{\sin x\,(y+1)}{x}}$$
>
>    而 $\lim_{(x,y) \to (0,0)} \dfrac{\sin x\,(y+1)}{x} = \lim_{x \to 0} \dfrac{\sin x}{x} \cdot \lim_{y \to 0} (y + 1) = 1 \cdot 1 = 1$，故原式 $= e^1 = e$。

- **多元函数的连续**
  - 若 $\lim_{(x,y) \to (x_0, y_0)} f(x, y) = f(x_0, y_0)$，则 $f(x, y)$ 在 $(x_0, y_0)$ 点处连续。

> [!NOTE] 【例】判断函数 $f(x, y) = \begin{cases} 0, & x = y = 0, \\ \dfrac{x^2 y^2}{(x^2 + y^2)^{3/2}}, & \text{其他} \end{cases}$ 在 $(0, 0)$ 处是否连续。
> **解：**
>
> 令 $x = \rho \cos\theta,\, y = \rho \sin\theta$（$\rho > 0$）：
>
> $$0 \le \left|\frac{x^2 y^2}{(x^2 + y^2)^{3/2}}\right| = \frac{\rho^4 \cos^2\theta \sin^2\theta}{\rho^3} = \rho \cos^2\theta \sin^2\theta \le \rho \to 0 \quad (\rho \to 0^+)$$
>
> 上界 $\rho$ 与 $\theta$ 无关，由夹逼定理知 $\lim_{(x,y) \to (0,0)} f(x, y) = 0 = f(0, 0)$，故 $f(x, y)$ 在 $(0, 0)$ 处**连续**。

### 6.2 多元函数的微分

- **偏导数**
  - 只关注一个变量，把其他变量视为**常数**，求导的结果就是偏导数
  - 若对 $x$ 求偏导，可记为 $f_x'(x, y)$ 或 $\dfrac{\partial f}{\partial x}$

> [!NOTE] 【例】设 $z = \dfrac{1}{2}\ln(x^2 + y^2) + \arctan\dfrac{y}{x}$，求 $\dfrac{\partial z}{\partial x}$，$\dfrac{\partial z}{\partial y}$
> **解：**
>
> 1. 对 $x$ 求偏导（视 $y$ 为常数）：
>
>    $$\frac{\partial z}{\partial x} = \frac{1}{2} \cdot \frac{2x}{x^2 + y^2} + \frac{1}{1 + (y/x)^2} \cdot \left(-\frac{y}{x^2}\right) = \frac{x}{x^2 + y^2} - \frac{y}{x^2 + y^2} = \frac{x - y}{x^2 + y^2}$$
>
> 2. 对 $y$ 求偏导（视 $x$ 为常数）：
>
>    $$\frac{\partial z}{\partial y} = \frac{1}{2} \cdot \frac{2y}{x^2 + y^2} + \frac{1}{1 + (y/x)^2} \cdot \frac{1}{x} = \frac{y}{x^2 + y^2} + \frac{x}{x^2 + y^2} = \frac{x + y}{x^2 + y^2}$$

- **偏导数**（高阶偏导）
  - 若对偏导数再求偏导，可得高阶偏导，例如 $\dfrac{\partial^2 f}{\partial x^2},\ \dfrac{\partial^2 f}{\partial x \partial y},\ \dfrac{\partial^2 f}{\partial y^2}$
  - 其中 $\dfrac{\partial^2 f}{\partial x \partial y}$ 也称为**混合偏导**，若混合偏导连续，则有 $\dfrac{\partial^2 f}{\partial x \partial y} = \dfrac{\partial^2 f}{\partial y \partial x}$

> [!NOTE] 【例】求 $f(x, y) = x^2 \sin 2y$ 的二阶偏导 $\dfrac{\partial^2 f}{\partial x^2},\ \dfrac{\partial^2 f}{\partial x \partial y},\ \dfrac{\partial^2 f}{\partial y^2}$
> **解：**
>
> 先求一阶偏导：
>
> $$\frac{\partial f}{\partial x} = 2x \sin 2y, \qquad \frac{\partial f}{\partial y} = 2x^2 \cos 2y$$
>
> 再求二阶偏导：
>
> $$\frac{\partial^2 f}{\partial x^2} = 2 \sin 2y, \qquad \frac{\partial^2 f}{\partial x \partial y} = 4x \cos 2y, \qquad \frac{\partial^2 f}{\partial y^2} = -4x^2 \sin 2y$$

- **隐函数的微分**
  - 若 $F(x_0, y_0, z_0) = 0,\ F_z' \neq 0$，偏导数连续，则 $\dfrac{\partial z}{\partial x} = -\dfrac{F_x'}{F_z'},\ \dfrac{\partial z}{\partial y} = -\dfrac{F_y'}{F_z'}$

> [!NOTE] 【例】设 $z = z(x, y)$ 由方程 $\dfrac{x}{z} = \ln\dfrac{z}{y}$ 确定，求 $\dfrac{\partial z}{\partial x},\ \dfrac{\partial z}{\partial y}$
> **解：**
>
> **方法一（两边直接求偏导，与板书一致）：**
>
> 1. 两边对 $x$ 求偏导：
>
>    $$\frac{z - x \dfrac{\partial z}{\partial x}}{z^2} = \frac{1}{z}\frac{\partial z}{\partial x} \implies z - x\frac{\partial z}{\partial x} = z\frac{\partial z}{\partial x} \implies \frac{\partial z}{\partial x} = \frac{z}{x + z}$$
>
> 2. 两边对 $y$ 求偏导：
>
>    $$-\frac{x}{z^2}\frac{\partial z}{\partial y} = \frac{y}{z} \cdot \frac{y\dfrac{\partial z}{\partial y} - z}{y^2} = \frac{y\dfrac{\partial z}{\partial y} - z}{zy} \implies -xy\frac{\partial z}{\partial y} = yz\frac{\partial z}{\partial y} - z^2 \implies \frac{\partial z}{\partial y} = \frac{z^2}{y(x + z)}$$
>
> **方法二（隐函数公式核验）：** 令 $F(x, y, z) = \dfrac{x}{z} - \ln\dfrac{z}{y}$，则 $F_x' = \dfrac{1}{z},\ F_y' = \dfrac{1}{y},\ F_z' = -\dfrac{x + z}{z^2}$，代入 $-\dfrac{F_x'}{F_z'}$ 与 $-\dfrac{F_y'}{F_z'}$ 得相同结果。

> [!NOTE] 【例】函数 $x = x(z),\ y = y(z)$ 由方程组 $\begin{cases} x + y + z = 0 \\ x^2 + y^2 + z^2 = 1 \end{cases}$ 确定，求 $\dfrac{dx}{dz},\ \dfrac{dy}{dz}$
> **解：**
>
> 方程组两边同时对 $z$ 求导：
>
> $$\begin{cases} \dfrac{dx}{dz} + \dfrac{dy}{dz} + 1 = 0 \\[6pt] 2x\dfrac{dx}{dz} + 2y\dfrac{dy}{dz} + 2z = 0 \end{cases} \implies \begin{cases} \dfrac{dx}{dz} + \dfrac{dy}{dz} = -1 \\[6pt] x\dfrac{dx}{dz} + y\dfrac{dy}{dz} = -z \end{cases}$$
>
> 当 $x \neq y$ 时解二元一次方程组（第一式乘 $y$ 减第二式得 $(y - x)\dfrac{dx}{dz} = z - y$）：
>
> $$\frac{dx}{dz} = \frac{y - z}{x - y}, \qquad \frac{dy}{dz} = -1 - \frac{y - z}{x - y} = \frac{z - x}{x - y}$$

- **全微分**
  - 若函数 $z = f(x, y)$ 在某点处的偏导数连续，则函数在该点处可微，全微分是 $dz = \dfrac{\partial z}{\partial x}dx + \dfrac{\partial z}{\partial y}dy$
  - 多元函数可微，一定连续、偏导数存在，但反过来都不对

> [!NOTE] 【例】已知函数 $f(x, y)$ 的全微分为 $(x^2 + axy)dx + (x^2 + 3y^2)dy$，求 $a$ 的值。
> **解：**
>
> 由全微分定义得：
>
> $$\frac{\partial f}{\partial x} = x^2 + axy, \qquad \frac{\partial f}{\partial y} = x^2 + 3y^2$$
>
> 两式分别再求混合偏导（均为多项式，混合偏导连续必相等）：
>
> $$\frac{\partial^2 f}{\partial x \partial y} = ax, \qquad \frac{\partial^2 f}{\partial y \partial x} = 2x$$
>
> 于是 $ax = 2x$ 对所有 $x$ 成立，故 **$a = 2$**。（此时可还原 $f(x, y) = \dfrac{x^3}{3} + x^2 y + y^3 + C$。）

- **方向导数**
  - 方向导数是沿某个方向 $\vec{l} = (\cos\alpha, \cos\beta)$ 的变化率，$\dfrac{\partial f}{\partial l} = \dfrac{\partial f}{\partial x}\cos\alpha + \dfrac{\partial f}{\partial y}\cos\beta$
  - 方向导数取最大值的方向称为**梯度**，$\mathit{grad} = \dfrac{\partial f}{\partial x}\vec{i} + \dfrac{\partial f}{\partial y}\vec{j}$
  - 函数值沿这个方向的方向导数为梯度的模 $\lvert\mathit{grad}\rvert$，垂直于梯度的方向的方向导数为 $0$

> [!NOTE] 【例】设 $z = xy^2 + ye^{2x}$，点 $P(0, 1)$。$(1)$ 求 $z$ 在 $P$ 处沿 $(-1, 1)$ 方向的方向导数；$(2)$ 求 $z$ 在 $P$ 处方向导数的最大、最小值，并求出相应方向。
> **解：**
>
> 先求偏导数并在 $P(0, 1)$ 处取值：
>
> $$\frac{\partial z}{\partial x} = y^2 + 2ye^{2x} \implies \left.\frac{\partial z}{\partial x}\right|_{P} = 1 + 2 = 3, \qquad \frac{\partial z}{\partial y} = 2xy + e^{2x} \implies \left.\frac{\partial z}{\partial y}\right|_{P} = 0 + 1 = 1$$
>
> 1. 将向量 $(-1, 1)$ 单位化得 $\vec{l} = \left(-\dfrac{1}{\sqrt{2}},\, \dfrac{1}{\sqrt{2}}\right)$，于是：
>
>    $$\left.\frac{\partial z}{\partial l}\right|_{P} = 3 \cdot \left(-\frac{1}{\sqrt{2}}\right) + 1 \cdot \frac{1}{\sqrt{2}} = -\frac{2}{\sqrt{2}} = -\sqrt{2}$$
>
> 2. 梯度为 $\mathit{grad}\,z(0, 1) = (3, 1)$，模 $\lvert\mathit{grad}\,z(0, 1)\rvert = \sqrt{3^2 + 1^2} = \sqrt{10}$：
>    - **最大值**：$\sqrt{10}$，相应单位方向为 $\left(\dfrac{3}{\sqrt{10}},\, \dfrac{1}{\sqrt{10}}\right)$（与梯度同向）
>    - **最小值**：$-\sqrt{10}$，相应单位方向为 $\left(-\dfrac{3}{\sqrt{10}},\, -\dfrac{1}{\sqrt{10}}\right)$（与梯度反向）

### 6.3 多元函数的极值与最值

- **无条件极值**
  - $f(x, y)$ 的极值，应有 $\dfrac{\partial f}{\partial x} = \dfrac{\partial f}{\partial y} = 0$，称为**驻点**
  - 要判断这是极大值还是极小值，可以求海森矩阵的行列式

    $$H = \begin{vmatrix} \dfrac{\partial^2 f}{\partial x^2} & \dfrac{\partial^2 f}{\partial x \partial y} \\[8pt] \dfrac{\partial^2 f}{\partial y \partial x} & \dfrac{\partial^2 f}{\partial y^2} \end{vmatrix}$$

    - 若 $H > 0$ **一定是极值点**
      - 若 $\dfrac{\partial^2 f}{\partial x^2} > 0$ 则为极小值点
      - 若 $\dfrac{\partial^2 f}{\partial x^2} < 0$ 则为极大值点
    - 若 $H < 0$ **一定不是极值点**
    - 若 $H = 0$ 不能直接判断

> [!NOTE] 【例】求函数 $z = x^3 + y^2 - 6x^2 - 4y + 2$ 的极值。
> **解：**
>
> 1. 令一阶偏导为 $0$ 求驻点：
>
>    $$\frac{\partial z}{\partial x} = 3x^2 - 12x = 0 \implies x = 4 \text{ 或 } 0, \qquad \frac{\partial z}{\partial y} = 2y - 4 = 0 \implies y = 2$$
>
>    得驻点 $(4, 2)$ 与 $(0, 2)$。
>
> 2. 求二阶偏导：$\dfrac{\partial^2 z}{\partial x^2} = 6x - 12,\ \dfrac{\partial^2 z}{\partial y^2} = 2,\ \dfrac{\partial^2 z}{\partial x \partial y} = 0$。
> 3. 逐点计算海森行列式：
>    - 在 $(4, 2)$ 处：$H = \begin{vmatrix} 12 & 0 \\ 0 & 2 \end{vmatrix} = 24 > 0$，且 $\dfrac{\partial^2 z}{\partial x^2} = 12 > 0$，故为**极小值点**，极小值 $z(4, 2) = 64 + 4 - 96 - 8 + 2 = -34$。
>    - 在 $(0, 2)$ 处：$H = \begin{vmatrix} -12 & 0 \\ 0 & 2 \end{vmatrix} = -24 < 0$，故**不是极值点**（鞍点）。

- **条件极值**
  - 要求函数 $f(x, y)$ 在条件 $\varphi(x, y) = 0$ 下的极值，设 $L(x, y, \lambda) = f(x, y) - \lambda\varphi(x, y)$
  - 条件极值应满足 $\dfrac{\partial L}{\partial x} = \dfrac{\partial L}{\partial y} = \dfrac{\partial L}{\partial \lambda} = 0$
  - 求出的是极大还是极小值需根据具体问题的实际意义判断

> [!NOTE] 【例】求椭圆 $x^2 + 4y^2 = 4$ 上的点到直线 $2x + 3y - 6 = 0$ 距离的最小值。
> **解：**
>
> 点 $(x, y)$ 到直线距离 $d = \dfrac{|2x + 3y - 6|}{\sqrt{13}}$。先检验直线与椭圆是否相交：将 $x = \frac{6 - 3y}{2}$ 代入 $x^2 + 4y^2 = 4$ 得 $25y^2 - 36y + 20 = 0$，判别式 $\Delta = (-36)^2 - 4 \cdot 25 \cdot 20 = -704 < 0$，故无交点，从而 $2x + 3y - 6 \neq 0$。
>
> 转而最小化 $f(x, y) = (2x + 3y - 6)^2$，构造拉格朗日函数 $L(x, y, \lambda) = (2x + 3y - 6)^2 - \lambda(x^2 + 4y^2 - 4)$：
>
> $$\begin{cases} \dfrac{\partial L}{\partial x} = 4(2x + 3y - 6) - 2\lambda x = 0 \\[6pt] \dfrac{\partial L}{\partial y} = 6(2x + 3y - 6) - 8\lambda y = 0 \\[6pt] \dfrac{\partial L}{\partial \lambda} = -(x^2 + 4y^2 - 4) = 0 \end{cases}$$
>
> 因 $2x + 3y - 6 \neq 0$，故 $\lambda \neq 0$ 且 $x, y \neq 0$。由前两式消去 $(2x + 3y - 6)$ 得 $\dfrac{2}{\lambda x} = \dfrac{3}{4\lambda y}$，即 $y = \dfrac{3}{8}x$。
>
> 代入椭圆方程 $x^2 + 4\left(\dfrac{3}{8}x\right)^2 = \dfrac{25}{16}x^2 = 4$，解得两组候选点：
> - $(x, y) = \left(\dfrac{8}{5},\, \dfrac{3}{5}\right)$（$\lambda = -\dfrac{5}{4}$）：$d = \dfrac{|16/5 + 9/5 - 6|}{\sqrt{13}} = \dfrac{1}{\sqrt{13}} = \dfrac{\sqrt{13}}{13}$
> - $(x, y) = \left(-\dfrac{8}{5},\, -\dfrac{3}{5}\right)$（$\lambda = \dfrac{55}{4}$）：$d = \dfrac{|-16/5 - 9/5 - 6|}{\sqrt{13}} = \dfrac{11}{\sqrt{13}} = \dfrac{11\sqrt{13}}{13}$
>
> 椭圆为有界闭集，必取最值，故距离的**最小值为 $\dfrac{1}{\sqrt{13}}$（即 $\dfrac{\sqrt{13}}{13}$）**，在点 $\left(\dfrac{8}{5},\, \dfrac{3}{5}\right)$ 处取得。

- **函数在闭区域上的最值**
  - 先求区域内的**无条件极值**
  - 再求边界上的**条件极值**
  - 最后**综合比较**得到最值

> [!NOTE] 【例】求 $f(x, y) = 3x^2 + 3y^2 - x^3$ 在闭区域 $D: x^2 + y^2 \le 16$ 上的最值。
> **解：**
>
> 1. **区域内部驻点**：
>
>    $$\frac{\partial f}{\partial x} = 6x - 3x^2 = 0 \implies x = 0 \text{ 或 } 2, \qquad \frac{\partial f}{\partial y} = 6y = 0 \implies y = 0$$
>
>    得内部驻点 $(0, 0)$ 与 $(2, 0)$（均满足 $x^2 + y^2 < 16$）。
>
> 2. **边界 $x^2 + y^2 = 16$ 上的条件极值**：设 $L(x, y, \lambda) = 3x^2 + 3y^2 - x^3 - \lambda(x^2 + y^2 - 16)$：
>
>    $$\begin{cases} \dfrac{\partial L}{\partial x} = 6x - 3x^2 - 2\lambda x = 0 \\[6pt] \dfrac{\partial L}{\partial y} = 6y - 2\lambda y = 2y(3 - \lambda) = 0 \\[6pt] \dfrac{\partial L}{\partial \lambda} = -(x^2 + y^2 - 16) = 0 \end{cases}$$
>
>    由第二式分两种情形：
>    - $y = 0$：代入圆方程得 $x = \pm 4$，即点 $(4, 0)$（$\lambda = -3$）与 $(-4, 0)$（$\lambda = 9$）。
>    - $\lambda = 3$：代入第一式得 $-3x^2 = 0 \implies x = 0$，代入圆方程得 $y = \pm 4$，即点 $(0, 4)$ 与 $(0, -4)$。
>
>    （*边界交叉核验*：将 $y^2 = 16 - x^2$ 代入得 $g(x) = 48 - x^3$，$x \in [-4, 4]$，单调递减，端点处取值 $g(-4) = 112$、$g(4) = -16$。）
>
> 3. **综合比较所有候选点函数值**：
>    - $f(0, 0) = 0$
>    - $f(2, 0) = 12 + 0 - 8 = 4$
>    - $f(4, 0) = 48 + 0 - 64 = -16$
>    - $f(-4, 0) = 48 + 0 - (-64) = 112$
>    - $f(0, \pm 4) = 0 + 48 - 0 = 48$
>
>    故在 $D$ 上的**最大值为 $112$**（在 $(-4, 0)$ 处取得），**最小值为 $-16$**（在 $(4, 0)$ 处取得）。

### 6.4 多元函数微分的几何应用

- **空间曲面的切平面与法线**
  - 曲面 $F(x, y, z) = 0$ 在其上一点 $M(x_0, y_0, z_0)$ 处的法向量为 $\left(\dfrac{\partial F}{\partial x},\, \dfrac{\partial F}{\partial y},\, \dfrac{\partial F}{\partial z}\right)$

> [!NOTE] 【例】求曲面 $z = x^2(1 - \sin y) + y^2(1 - \sin x)$ 在 $P(1, 0, 1)$ 处的切平面与法线方程。
> **解：**
>
> 构造 $F(x, y, z) = x^2(1 - \sin y) + y^2(1 - \sin x) - z = 0$（检验 $F(1, 0, 1) = 1 + 0 - 1 = 0$，点 $P$ 在曲面上）。
>
> 求偏导并在 $P(1, 0, 1)$ 处取值：
>
> $$\frac{\partial F}{\partial x} = 2x(1 - \sin y) - y^2\cos x \implies \left.\frac{\partial F}{\partial x}\right|_{P} = 2$$
>
> $$\frac{\partial F}{\partial y} = -x^2\cos y + 2y(1 - \sin x) \implies \left.\frac{\partial F}{\partial y}\right|_{P} = -1, \qquad \frac{\partial F}{\partial z} = -1$$
>
> 故法向量为 $\vec{n} = (2, -1, -1)$。
> - **切平面方程**：$2(x - 1) - (y - 0) - (z - 1) = 0$，即 **$2x - y - z - 1 = 0$**
> - **法线方程**：**$\dfrac{x - 1}{2} = \dfrac{y}{-1} = \dfrac{z - 1}{-1}$**（参数形式：$\begin{cases} x = 1 + 2t \\ y = -t \\ z = 1 - t \end{cases}$）

- **空间曲线的切线与法平面**（参数方程）
  - 曲线 $\begin{cases} x = x(t) \\ y = y(t) \\ z = z(t) \end{cases}$ 在点 $P(x_0, y_0, z_0)$ 处的切向量为 $(x'(t), y'(t), z'(t))$

> [!NOTE] 【例】求曲线 $x = t - \sin t,\ y = 1 - \cos t,\ z = 4\sin\dfrac{t}{2}$ 在 $t = \dfrac{\pi}{2}$ 处的切线方程和法平面方程。
> **解：**
>
> 当 $t = \dfrac{\pi}{2}$ 时，曲线上的点为：
>
> $$x_0 = \frac{\pi}{2} - 1, \qquad y_0 = 1, \qquad z_0 = 4\sin\frac{\pi}{4} = 2\sqrt{2}$$
>
> 求导并代入 $t = \dfrac{\pi}{2}$ 得切向量：
>
> $$x'(t) = 1 - \cos t \to 1, \qquad y'(t) = \sin t \to 1, \qquad z'(t) = 2\cos\frac{t}{2} \to \sqrt{2}$$
>
> 故切向量 $\vec{v} = (1, 1, \sqrt{2})$。
> - **切线方程**：**$\dfrac{x - (\frac{\pi}{2} - 1)}{1} = \dfrac{y - 1}{1} = \dfrac{z - 2\sqrt{2}}{\sqrt{2}}$**（参数形式：$\begin{cases} x = \frac{\pi}{2} - 1 + s \\ y = 1 + s \\ z = 2\sqrt{2} + \sqrt{2}\,s \end{cases}$）
> - **法平面方程**：$\left(x - \left(\dfrac{\pi}{2} - 1\right)\right) + (y - 1) + \sqrt{2}(z - 2\sqrt{2}) = 0$，化简得 **$x + y + \sqrt{2}\,z - \dfrac{\pi}{2} - 4 = 0$**

- **空间曲线的切线与法平面**（交线方程）
  - 曲线 $\begin{cases} F(x, y, z) = 0 \\ G(x, y, z) = 0 \end{cases}$ 在点 $P(x_0, y_0, z_0)$ 处的切向量为 $\begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ \dfrac{\partial F}{\partial x} & \dfrac{\partial F}{\partial y} & \dfrac{\partial F}{\partial z} \\ \dfrac{\partial G}{\partial x} & \dfrac{\partial G}{\partial y} & \dfrac{\partial G}{\partial z} \end{vmatrix}$

> [!NOTE] 【例】求曲线 $\begin{cases} x^2 + y^2 + z^2 = 6 \\ x^3 + y + z^2 = 0 \end{cases}$ 在点 $P(1, -2, 1)$ 处的切线方程和法平面方程。
> **解：**
>
> 令 $F(x, y, z) = x^2 + y^2 + z^2 - 6,\ G(x, y, z) = x^3 + y + z^2$（检验 $F(P) = 0,\ G(P) = 0$）。在 $P(1, -2, 1)$ 处求两曲面法向量：
>
> $$\nabla F(P) = (2x, 2y, 2z)\big|_{P} = (2, -4, 2), \qquad \nabla G(P) = (3x^2, 1, 2z)\big|_{P} = (3, 1, 2)$$
>
> 叉乘得切向量：
>
> $$\begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ 2 & -4 & 2 \\ 3 & 1 & 2 \end{vmatrix} = (-8 - 2)\vec{i} - (4 - 6)\vec{j} + (2 + 12)\vec{k} = (-10, 2, 14) = 2(-5, 1, 7)$$
>
> 可取简化切向量 $\vec{v} = (-5, 1, 7)$。
> - **切线方程**：**$\dfrac{x - 1}{-5} = \dfrac{y + 2}{1} = \dfrac{z - 1}{7}$**
> - **法平面方程**：$-5(x - 1) + 1\cdot(y + 2) + 7(z - 1) = 0$，化简得 **$5x - y - 7z = 0$**（即 $-5x + y + 7z = 0$）

---

## 第 7 课：多元函数积分学（微积分下）

### 7.1 重积分

- **重积分的计算**
  - **一般方法**：重积分就是在一个区域上对多元函数进行积分，可转换为多次积分。

> [!NOTE] 【例】求重积分：$\iint_D e^x \sin y d x d y$，其中 $D$ 表示 $0 \le x \le 1$，$0 \le y \le \frac{\pi}{6}$ 的区域
> **解：**
> 
> 原式 $= \int_0^{\frac{\pi}{6}} d y \int_0^1 e^x \sin y d x = \int_0^{\frac{\pi}{6}} \sin y d y \cdot \int_0^1 e^x d x$
> 
> 其中，$\int_0^1 e^x d x = e^x \Big|_0^1 = e - 1$
> 
> 故原式 $= (e - 1) \cdot \int_0^{\frac{\pi}{6}} \sin y d y = (e - 1) \cdot (-\cos y) \Big|_0^{\frac{\pi}{6}} = \mathbf{(e - 1) \left(1 - \frac{\sqrt{3}}{2}\right)}$

- **考虑积分次序**
  - 若 $D$ 能写成 $a \le x \le b$，$\varphi_1(x) \le y \le \varphi_2(x)$，则 $\iint_D f(x, y) d \sigma = \int_a^b d x \int_{\varphi_1(x)}^{\varphi_2(x)} f(x, y) d y$
  - 若 $D$ 能写成 $c \le y \le d$，$\varphi_1(y) \le x \le \varphi_2(y)$，则 $\iint_D f(x, y) d \sigma = \int_c^d d y \int_{\varphi_1(y)}^{\varphi_2(y)} f(x, y) d x$

> [!NOTE] 【例】求重积分：$\iint_D (x + y) d x d y$，其中 $D$ 表示 $y = x$ 和 $y = 2 - x^2$ 围成的区域
> **解：**
> 
> 先求交点坐标：解方程组 $\begin{cases} y = x \\ y = 2 - x^2 \end{cases}$ 得交点横坐标 $x = 1, -2$。
> 
> 该区域为 $X$ 型，可表示为 $x \le y \le 2 - x^2$：
> 
> 原式 $= \int_{-2}^1 d x \int_x^{2 - x^2} (x + y) d y$
> 
> 其中内层积分：$\int_x^{2 - x^2} (x + y) d y = \left(x y + \frac{1}{2} y^2\right) \Bigg|_{y=x}^{y=2-x^2} = \frac{1}{2} x^4 - x^3 - \frac{7}{2} x^2 + 2x + 2$
> 
> 代回得：原式 $= \int_{-2}^1 \left(\frac{1}{2} x^4 - x^3 - \frac{7}{2} x^2 + 2x + 2\right) d x = \mathbf{-\frac{9}{20}}$

> [!NOTE] 【例】求重积分：$\iiint_D x y z d x d y d z$，其中 $D$ 表示满足 $0 \le x \le y \le z \le 1$ 的区域
> **解：**
> 
> 利用不等式链，可以写出累次积分（外层对 $z$ 积分，其上下限为常数，次层为 $y$，内层为 $x$）：
> 
> 原式 $= \int_0^1 d z \int_0^z d y \int_0^y x y z d x$
> 
> 其中内层：$\int_0^y x y z d x = \frac{1}{2} x^2 y z \Big|_{x=0}^{x=y} = \frac{1}{2} y^3 z$
> 
> 次层：$\int_0^z \frac{1}{2} y^3 z d y = \frac{1}{8} y^4 z \Big|_{y=0}^{y=z} = \frac{1}{8} z^5$
> 
> 原式 $= \int_0^1 \frac{1}{8} z^5 d z = \frac{1}{48} z^6 \Big|_0^1 = \mathbf{\frac{1}{48}}$

- **考虑积分次序**（续）
  - 根据积分区域，合理选择积分顺序可以简化计算

> [!NOTE] 【例】求重积分：$\int_0^1 d y \int_y^{\sqrt{y}} \frac{\sin x}{x} d x$
> **解：**
> 
> 此积分顺序无法直接积出内层 $\int \frac{\sin x}{x} d x$，需交换积分次序。
> 原积分区域为 $0 \le y \le 1$ 且 $y \le x \le \sqrt{y}$。画图可知，区域可表示为 $0 \le x \le 1$ 且 $x^2 \le y \le x$。
> 
> 原式 $= \int_0^1 d x \int_{x^2}^x \frac{\sin x}{x} d y$
> 
> 现求内层：$\int_{x^2}^x \frac{\sin x}{x} d y = \frac{\sin x}{x} \cdot y \Big|_{y=x^2}^{y=x} = \frac{\sin x}{x} (x - x^2) = \sin x \cdot (1 - x)$
> 
> 原式 $= \int_0^1 (1 - x) \sin x d x = \int_0^1 (x - 1) d(\cos x) = (x - 1)\cos x \Big|_0^1 - \int_0^1 \cos x d x$
> 
> $= 0 - (-1 \cdot \cos 0) - \sin x \Big|_0^1 = 1 - \sin 1$
> 
> 故原式等于 **$1 - \sin 1$**。

- **极坐标系与柱坐标系下的积分**
  - 设 $x = r \cos \theta$，$y = r \sin \theta$，则 $\iint_D f(x, y) d x d y = \int_\alpha^\beta d \theta \int_{r_1(\theta)}^{r_2(\theta)} f(r \cos \theta, r \sin \theta) r d r$

> [!NOTE] 【例】求重积分：$\iint_D x y^2 d x d y$，其中 $D$ 表示 $x^2 + y^2 \le 1$，$x \ge 0$，$y \ge 0$ 的区域
> **解：**
> 
> 令 $x = r \cos \theta$，$y = r \sin \theta$。积分区域在第一象限即为 $0 \le \theta \le \frac{\pi}{2}$，且 $0 \le r \le 1$。
> 
> 原式 $= \int_0^{\frac{\pi}{2}} d \theta \int_0^1 (r \cos \theta)(r^2 \sin^2 \theta) r d r = \int_0^{\frac{\pi}{2}} \cos \theta \sin^2 \theta d \theta \cdot \int_0^1 r^4 d r$
> 
> 其中 $\int_0^1 r^4 d r = \frac{1}{5} r^5 \Big|_0^1 = \frac{1}{5}$
> 
> 原式 $= \frac{1}{5} \int_0^{\frac{\pi}{2}} \sin^2 \theta d(\sin \theta) = \frac{1}{15} \sin^3 \theta \Big|_0^{\frac{\pi}{2}} = \mathbf{\frac{1}{15}}$

- **利用对称性简化计算**
  - 若 $D$ 关于 $y$ 轴对称，且 $f(x, y)$ 关于 $x$ 有奇偶性
    - 若 $f(x, y)$ 关于 $x$ 为奇函数，则 $\iint_D f(x, y) d \sigma = 0$
    - 若 $f(x, y)$ 关于 $x$ 为偶函数，则 $\iint_D f(x, y) d \sigma = 2 \iint_{D_{x \ge 0}} f(x, y) d \sigma$

> [!NOTE] 【例】求重积分：$\iint_D (x^3 + \sin y + 1) d x d y$，其中 $D$ 表示 $x^2 + y^2 \le r^2$ 的区域
> **解：**
> 
> 区域 $D$ 是圆，分别关于 $x$ 轴与 $y$ 轴对称。利用奇偶性拆项：
> 
> - 对于 $x^3$ 项：被积函数关于 $x$ 是奇函数，且区域关于 $y$ 轴对称，积分为 $0$。
> - 对于 $\sin y$ 项：被积函数关于 $y$ 是奇函数，且区域关于 $x$ 轴对称，积分为 $0$。
> 
> 原式 $= \iint_D 1 \,d x d y = \pi r^2$
> 
> *（这里 $\iint_D 1 d x d y$ 直接表示区域 $D$ 的面积，即半径为 $r$ 的圆面积 $\pi r^2$）*

- **利用对称性简化计算**（续）
  - 若 $D$ 关于 $y = x$ 对称，则 $\iint_D f(x, y) d \sigma = \iint_D f(y, x) d \sigma$

> [!NOTE] 【例】求重积分：$\iint_D (x - 2y)^2 d x d y$，其中 $D$ 表示 $x^2 + y^2 \le 4$ 的区域
> **解：**
> 
> 区域 $D$ 关于直线 $y = x$ 对称，故 $\iint_D x^2 d x d y = \iint_D y^2 d x d y$。且 $D$ 关于 $y$ 轴对称，$x y$ 项积分为 $0$。展开被积函数：
> 
> 原式 $= \iint_D (x^2 - 4x y + 4y^2) d x d y = 5 \iint_D x^2 d x d y = \frac{5}{2} \iint_D (x^2 + y^2) d x d y$
> 
> 利用极坐标计算，区域 $D$ 为 $0 \le \theta \le 2\pi$，$0 \le r \le 2$：
> 
> $= \frac{5}{2} \int_0^{2\pi} d \theta \int_0^2 r^2 \cdot r d r = \frac{5}{2} \cdot 2\pi \cdot \left(\frac{1}{4} r^4 \Big|_0^2\right) = 5\pi \cdot 4 = \mathbf{20\pi}$

- **重积分的几何意义**
  - $\iint_D d x d y = \int_a^b y d x$ 表示区域 $D$ 的面积，$\iiint_V d x d y d z = \iint_D z d x d y$ 表示区域 $V$ 的体积

> [!NOTE] 【例】求曲面 $z = x^2 + 2y^2$ 与 $z = 6 - 2x^2 - y^2$ 围成部分的体积。
> **解：**
> 
> 设两曲面交线投影到 $xOy$ 平面的区域为 $D$，联立得 $x^2 + 2y^2 = 6 - 2x^2 - y^2 \implies 3x^2 + 3y^2 = 6 \implies x^2 + y^2 \le 2$。
> 该体积为其在 $D$ 上的重积分（上曲面减下曲面）：
> 
> 体积 $= \iint_D z d x d y = \iint_D \big((6 - 2x^2 - y^2) - (x^2 + 2y^2)\big) d x d y = 3 \iint_D (2 - x^2 - y^2) d x d y$
> 
> 转极坐标（$x = r\cos\theta$, $y = r\sin\theta$）：
> 
> $= 3 \int_0^{2\pi} d \theta \int_0^{\sqrt{2}} (2 - r^2) r d r$
> 
> 其中，$\int_0^{\sqrt{2}} (2 - r^2) r d r = \left(r^2 - \frac{1}{4} r^4\right) \Bigg|_0^{\sqrt{2}} = 2 - 1 = 1$
> 
> 故体积 $= 3 \cdot 2\pi \cdot 1 = \mathbf{6\pi}$

- **重积分的性质**
  - **线性性**：$\iint_D k f d \sigma = k \iint_D f d \sigma$，$\iint_D (f + g) d \sigma = \iint_D f d \sigma + \iint_D g d \sigma$
  - **积分区域可加性**：$\iint_{D_1} f d \sigma + \iint_{D_2} f d \sigma = \iint_{D_1 + D_2} f d \sigma$
  - **比较定理**：若恒有 $f(x, y) \le g(x, y)$，则 $\iint_D f(x, y) d \sigma \le \iint_D g(x, y) d \sigma$
  - **估值定理**：若连续函数 $f(x, y)$ 值域 $[m, M]$，则 $m S \le \iint_D f(x, y) d \sigma \le M S$
  - **中值定理**：若 $f(x, y)$ 连续，则存在 $(x_0, y_0) \in D$，使 $\iint_D f(x, y) d \sigma = f(x_0, y_0) \cdot S$

- **重积分的性质**（续）

> [!NOTE] 【例】设 $I_1 = \iint_{D_1} (x^2 + y^2) d \sigma$，$I_2 = \iint_{D_2} 2 |x y| d \sigma$，$I_3 = \iint_{D_2} (x^2 + y^2) d \sigma$，其中 $D_1$ 表示 $x^2 + y^2 \le 1$ 区域，$D_2$ 表示 $|x| + |y| \le 1$ 区域，比较 $I_1, I_2, I_3$ 的大小。
> **解：**
> 
> 显然 $D_2$ 是 $D_1$ 内部的正方形，故 $D_2 \subseteq D_1$。
> 1. 先比较 $I_1$ 与 $I_3$（被积函数相同）：因为 $x^2 + y^2 \ge 0$ 且积分区域 $D_1$ 大于 $D_2$，所以 $I_1 > I_3$。
>    具体写出：$I_1 = I_3 + \iint_{D_1 - D_2} (x^2 + y^2) d \sigma > I_3$
> 2. 再比较 $I_3$ 与 $I_2$（积分区域相同，比被积函数）：
>    $(x^2 + y^2) - 2|x y| = (|x| - |y|)^2 \ge 0$
>    所以 $x^2 + y^2 \ge 2|x y|$，且在 $D_2$ 内并非处处相等，因此 $I_3 > I_2$。
> 
> 结论：**$I_1 > I_3 > I_2$**。

### 7.2 曲线积分

- **第一类曲线积分**
  - 第一类曲线积分 $\int_L f(x, y) d s$ 是沿着一条曲线 $L$ 进行积分，$x, y$ 要满足曲线方程的约束
  - 第一类曲线积分与方向无关
  - 若为闭合曲线，可记为 $\oint_L f(x, y) d s$
  - $\int_L d s$ 等于曲线的弧长

> [!NOTE] 【例】求曲线积分 $\int_L (x^2 + y^2) d s$，其中 $L$ 表示半圆周 $y = -\sqrt{1 - x^2}$
> **解：**
> 
> 在该半圆周 $L$ 上，始终满足方程 $x^2 + y^2 = 1$。
> 所以原积分被积函数恒为 $1$：
> 
> 原式 $= \int_L 1 \cdot d s = \int_L d s$
> 
> 该积分的几何意义即为曲线 $L$ 的弧长。由于 $L$ 是下半圆弧（半径为 $1$），其弧长为 $\pi$。
> 故原式等于 **$\pi$**。

- **第一类曲线积分的计算方法**

  $$d s = \sqrt{1 + y'^2} d x = \sqrt{x'(t)^2 + y'(t)^2} d t = \sqrt{r^2 + r'^2} d \theta$$

> [!NOTE] 【例】求曲线积分 $\int_L y^2 d s$，其中 $L$ 表示 $x = t - \sin t$，$y = 1 - \cos t$（$0 \le t \le 2\pi$）的部分
> **解：**
> 
> $x'(t) = 1 - \cos t$，$y'(t) = \sin t$。
> 计算微元 $d s$：
> 
> $d s = \sqrt{(1 - \cos t)^2 + \sin^2 t} \, d t = \sqrt{2 - 2\cos t} \, d t = \sqrt{4\sin^2 \frac{t}{2}} \, d t$
> 因为 $0 \le t \le 2\pi$，故 $\sin \frac{t}{2} \ge 0$，所以 $d s = 2\sin \frac{t}{2} \, d t$。
> 
> 代入积分式：
> 
> 原式 $= \int_0^{2\pi} (1 - \cos t)^2 \cdot 2\sin \frac{t}{2} d t$
> 由于 $1 - \cos t = 2\sin^2 \frac{t}{2}$，原式 $= \int_0^{2\pi} \left(2\sin^2 \frac{t}{2}\right)^2 \cdot 2\sin \frac{t}{2} d t = 8 \int_0^{2\pi} \sin^5 \frac{t}{2} d t$
> 或者直接配微分：
> 
> $\int_0^{2\pi} (1 - \cos t)^2 \cdot 2\sin \frac{t}{2} d t = -16 \int_0^{2\pi} \sin^4 \frac{t}{2} d \left(\cos \frac{t}{2}\right) = -16 \int_0^{2\pi} \left(1 - \cos^2 \frac{t}{2}\right)^2 d\left(\cos \frac{t}{2}\right)$
> 
> 令 $u = \cos \frac{t}{2}$，当 $t$ 从 $0 \to 2\pi$ 时，$u$ 从 $1 \to -1$：
> 
> $= -16 \int_1^{-1} (1 - u^2)^2 d u = 16 \int_{-1}^1 (1 - 2u^2 + u^4) d u = \mathbf{\frac{256}{15}}$

> [!NOTE] 【例】求曲线积分 $\oint_L x d s$，其中曲线 $L$ 表示 $y = x^2$ 与 $y = x$ 围成区域的边界。
> **解：**
> 
> 区域的交点为 $(0, 0)$ 和 $(1, 1)$。由于第一类曲线积分与方向无关，直接分成直线段 $L_1 (y=x)$ 和抛物线段 $L_2 (y=x^2)$ 分别积分：
> 
> 1. 在 $L_1$：$y=x \implies y'=1$，则 $d s = \sqrt{1 + 1^2} d x = \sqrt{2} d x$。
>    $\int_{L_1} x d s = \int_0^1 x \cdot \sqrt{2} d x = \frac{\sqrt{2}}{2} x^2 \Big|_0^1 = \frac{\sqrt{2}}{2}$
> 2. 在 $L_2$：$y=x^2 \implies y'=2x$，则 $d s = \sqrt{1 + (2x)^2} d x = \sqrt{1 + 4x^2} d x$。
>    $\int_{L_2} x d s = \int_0^1 x \sqrt{1 + 4x^2} d x = \frac{1}{8} \int_0^1 \sqrt{1 + 4x^2} d (1+4x^2) = \frac{1}{8} \cdot \frac{2}{3} (1 + 4x^2)^{\frac{3}{2}} \Big|_0^1 = \frac{5\sqrt{5} - 1}{12}$
> 
> 故 $\oint_L x d s = \int_{L_1} x d s + \int_{L_2} x d s = \mathbf{\frac{\sqrt{2}}{2} + \frac{5\sqrt{5} - 1}{12}}$

- **第一类曲线积分的计算方法：利用对称性与奇偶性**
  - 若 $L$ 关于 $y$ 轴对称，且 $f(x, y)$ 关于 $x$ 有奇偶性
    - 若 $f(x, y)$ 关于 $x$ 为奇函数，则 $\int_L f(x, y) d s = 0$
    - 若 $f(x, y)$ 关于 $x$ 为偶函数，则 $\int_L f(x, y) d s = 2 \int_{L_{x \ge 0}} f(x, y) d s$

> [!NOTE] 【例】设 $L$ 表示椭圆 $\frac{x^2}{4} + \frac{y^2}{3} = 1$，其周长为 $a$，求 $\oint_L (2x y + 3x^2 + 4y^2) d s$
> **解：**
> 
> 将被积函数拆项。椭圆曲线 $L$ 关于 $x$ 轴与 $y$ 轴对称：
> 对于 $2xy$ 项：它关于 $x$ 和 $y$ 均是奇函数，故积分值为 $0$。
> 
> 对于剩余项 $3x^2 + 4y^2$，由于在椭圆 $L$ 上始终满足 $3x^2 + 4y^2 = 12$。将其代入：
> 
> 原式 $= \oint_L 12 \,d s = 12 \oint_L d s$
> 
> 已知周长 $\oint_L d s = a$，所以原积分等于 **$12a$**。

- **第一类曲线积分的计算方法：利用对称性与奇偶性**（续）
  - 若 $L$ 关于 $y = x$ 对称，则 $\int_L f(x, y) d s = \int_L f(y, x) d s$

> [!NOTE] 【例】求曲线积分 $\oint_L x^2 d s$，其中 $L$ 表示单位圆 $x^2 + y^2 = 1$
> **解：**
> 
> 单位圆 $L$ 关于直线 $y = x$ 对称，所以 $\oint_L x^2 d s = \oint_L y^2 d s$。
> 令原积分为 $I$：
> 
> $2I = \oint_L x^2 d s + \oint_L y^2 d s = \oint_L (x^2 + y^2) d s$
> 
> 结合在曲线 $L$ 上 $x^2 + y^2 = 1$ 始终成立：
> 
> $2I = \oint_L 1 \, d s = 2\pi$ （因为单位圆的周长为 $2\pi$）
> 
> 故 $I = \mathbf{\pi}$。

- **第二类曲线积分**
  - 第二类曲线积分 $\int_L P(x, y) d x + Q(x, y) d y$ 是沿着一条曲线 $L$ 对 $x$ 和 $y$ 进行积分
  - 注意曲线 $L$ 有正负之分，逆时针为正方向：$\int_{L^+} P d x + Q d y = -\int_{L^-} P d x + Q d y$

- **第二类曲线积分**（续）
  - **计算方法**：$\int_L P(x, y) d x + Q(x, y) d y = \int_{t_1}^{t_2} \big(P[x(t), y(t)] x'(t) + Q[x(t), y(t)] y'(t)\big) d t$

> [!NOTE] 【例】设 $L$ 表示 $y = x^2$ 与 $x = y^2$ 围成曲线的正向，求 $\oint_L (2x y - x^2) d x + (x + y^2) d y$
> **解：**
> 
> 交点 $(0, 0)$ 与 $(1, 1)$。正向（逆时针）由两条曲线段组成：
> $L_1$：沿 $y = x^2$，横坐标 $x$ 从 $0$ 变到 $1$（即 $d y = 2x d x$）。
> $L_2$：沿 $x = y^2$ 返回，纵坐标 $y$ 从 $1$ 变到 $0$（即 $d x = 2y d y$）。
> 
> 沿 $L_1$ 积分：
> $\int_{L_1} = \int_0^1 \big(2x(x^2) - x^2\big) d x + \big(x + (x^2)^2\big) 2x d x = \int_0^1 (2x^3 - x^2 + 2x^2 + 2x^5) d x = \frac{7}{6}$
> 
> 沿 $L_2$ 积分：
> $\int_{L_2} = \int_1^0 \big(2(y^2)y - (y^2)^2\big) 2y d y + \big(y^2 + y^2\big) d y = \int_1^0 (4y^4 - 2y^5 + 2y^2) d y = -\frac{17}{15}$
> 
> 二者相加：
> $\oint_L = \int_{L_1} + \int_{L_2} = \frac{7}{6} - \frac{17}{15} = \mathbf{\frac{1}{30}}$

- **两类曲线积分的关系**
  - $\int_L P d x + Q d y = \int_L (P \cos \alpha + Q \cos \beta) d s$，其中 $\cos \alpha, \cos \beta$ 表示曲线上一点切线的方向余弦

> [!NOTE] 【例】设 $L$ 表示曲线 $x = t, y = t^2, z = t^3$ 上 $0 \le t \le 1$ 的部分，将 $\int_L P d x + Q d y + R d z$ 化为第一类曲线积分。
> **解：**
> 
> 取参数 $t$ 增大方向（$0 \to 1$），切向量 $\vec{v} = (x'(t), y'(t), z'(t)) = (1, 2t, 3t^2)$。
> 其模长 $|\vec{v}| = \sqrt{1 + (2t)^2 + (3t^2)^2} = \sqrt{1 + 4t^2 + 9t^4}$。
> 方向余弦即为单位化后的分量。代入关系式：
> 
> 原式 $= \int_L \frac{P \cdot 1 + Q \cdot 2t + R \cdot 3t^2}{\sqrt{1 + 4t^2 + 9t^4}} d s$ （注意原题是化为第一类，而非最终求值，故保留在 $L$ 上）

- **格林公式**
  - 若 $D$ 为单连通或多连通区域，$L$ 为正向边界，$P, Q$ 在 $D$ 上具有一阶连续偏导数，则
    $$\oint_L P(x, y) d x + Q(x, y) d y = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) d x d y$$

> [!NOTE] 【例】设 $L$ 表示正向圆周 $x^2 + y^2 = 9$，求 $\oint_L (2x y - 2y) d x + (x^2 - 4x) d y$
> **解：**
> 
> $P = 2x y - 2y$，$Q = x^2 - 4x$。
> $\frac{\partial Q}{\partial x} = 2x - 4$
> $\frac{\partial P}{\partial y} = 2x - 2$
> $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = (2x - 4) - (2x - 2) = -2$
> 
> 根据格林公式：
> 原式 $= \iint_D (-2) d x d y = -2 \iint_D d x d y = -2 \cdot S_D$
> 
> 因为区域 $D$ 是半径为 $3$ 的圆，其面积 $S_D = \pi \cdot 3^2 = 9\pi$。
> 故原式 $= -2 \times 9\pi = \mathbf{-18\pi}$

> [!NOTE] 【例】曲线 $L$ 表示 $x + y = 1$ 在第一象限的线段与 $x^2 + y^2 = 1$ 在第二象限的圆弧所构成曲线的正向。求 $\int_L (x^2 - 2y) d x + (3x + y e^y) d y$
> **解：**
> 
> 这里 $L$ 不是闭合曲线。为应用格林公式，需要补充一条线段 $L_1$：从 $(-1, 0)$ 沿 $x$ 轴走向 $(1, 0)$。
> 则 $L + L_1$ 构成闭合正向区域的边界。
> 
> 设 $P = x^2 - 2y$，$Q = 3x + y e^y$：
> $\frac{\partial Q}{\partial x} = 3$，$\frac{\partial P}{\partial y} = -2$。相减得 $5$。
> 
> $\oint_{L+L_1} = \iint_D 5 d x d y = 5 \cdot S_D$
> $D$ 由第一象限三角形与第二象限 $\frac{1}{4}$ 圆组成：$S_D = \frac{1}{2} \cdot 1 \cdot 1 + \frac{1}{4}\pi \cdot 1^2 = \frac{1}{2} + \frac{\pi}{4}$。
> 所以 $\oint_{L+L_1} = 5 \left(\frac{1}{2} + \frac{\pi}{4}\right)$
> 
> 又因 $\int_{L_1}$ 是在 $y=0$（$d y=0$），从 $x = -1 \to 1$ 的积分：
> $\int_{L_1} = \int_{-1}^1 (x^2 - 0) d x = \frac{1}{3}x^3 \Big|_{-1}^1 = \frac{2}{3}$
> 
> 故 $\int_L = \oint_{L+L_1} - \int_{L_1} = \frac{5}{2} + \frac{5\pi}{4} - \frac{2}{3} = \mathbf{\frac{5\pi}{4} + \frac{11}{6}}$

- **平面曲线积分与路径无关**
  - 若 $P, Q$ 在 $D$ 上具有一阶连续偏导数，则在 $D$ 内下列命题等价
    - $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$ 恒成立
    - 沿任意闭合曲线积分 $\oint_L P d x + Q d y = 0$
    - 曲线积分 $\int_L P d x + Q d y$ 与路径无关
    - 存在 $u$，使 $d u = P d x + Q d y$

- **平面曲线积分与路径无关**（续）
  - $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$ 恒成立 $\Leftrightarrow$ $\oint_L P d x + Q d y = 0$ $\Leftrightarrow$ $\int_L P d x + Q d y$ 与路径无关 $\Leftrightarrow$ $d u = P d x + Q d y$

> [!NOTE] 【例】求 $\int_L (x y^2 + 2x) d x + (x^2 y + 2) d y$，其中 $L$ 表示一条从 $(1, 2)$ 到 $(2, 4)$ 的曲线。
> **解：**
> 
> $P = x y^2 + 2x$，$Q = x^2 y + 2$
> 验证：$\frac{\partial Q}{\partial x} = 2x y$，$\frac{\partial P}{\partial y} = 2x y$，偏导数相等，故积分与路径无关。
> 取折线路径，从 $(1, 2)$ 水平到 $(2, 2)$，再竖直到 $(2, 4)$：
> 
> 原式 $= \int_1^2 P(x, 2) d x + \int_2^4 Q(2, y) d y = \int_1^2 (4x + 2x) d x + \int_2^4 (4y + 2) d y$
> $= \int_1^2 6x d x + \int_2^4 (4y + 2) d y = 3x^2 \Big|_1^2 + (2y^2 + 2y) \Big|_2^4 = (12 - 3) + (40 - 12) = \mathbf{37}$

- **二元函数的全微分**
  - 若满足 $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$，则存在 $u$ 使 $d u = P d x + Q d y$，利用 $\frac{\partial u}{\partial x} = P$，$\frac{\partial u}{\partial y} = Q$ 积分求解即可

> [!NOTE] 【例】验证 $(x y^2 + y) d x + (x^2 y + x - 2) d y$ 是某个函数 $u$ 的全微分，并求出这个函数 $u$
> **解：**
> 
> $P = x y^2 + y$，$Q = x^2 y + x - 2$
> $\frac{\partial Q}{\partial x} = 2x y + 1$，$\frac{\partial P}{\partial y} = 2x y + 1$，两者相等，验证成立。
> 
> 解法：对 $P$ 偏积分求出带 $y$ 函数，再求导与 $Q$ 比较。
> $\int P d x = \int (x y^2 + y) d x = \frac{1}{2} x^2 y^2 + x y + f(y)$
> 对 $y$ 求导并令其等于 $Q$：
> $x^2 y + x + f'(y) = Q = x^2 y + x - 2 \implies f'(y) = -2$
> 积分得 $f(y) = -2y + C$。
> 故 **$u = \frac{1}{2} x^2 y^2 + x y - 2y + C$**

### 7.3 曲面积分

- **第一类曲面积分**
  - 第一类曲面积分 $\iint_\Sigma f(x, y, z) d S$ 是在一个曲面 $\Sigma$ 进行积分，$x, y, z$ 要满足曲面方程的约束
  - 第一类曲面积分与曲面的方向无关
  - 若为闭合曲面，可记为 $\oiint_\Sigma f(x, y, z) d S$
  - $\iint_\Sigma d S$ 等于曲面的面积

- **第一类曲面积分的计算方法**

  $$d S = \sqrt{z_x'^2 + z_y'^2 + 1} d x d y$$

> [!NOTE] 【例】记 $S$ 表示锥面 $z = \sqrt{x^2 + y^2}$ 与平面 $z = 1$ 所围成区域的边界曲面。求曲面积分 $\oiint_S (x^2 + y^2) d S$
> **解：**
> 
> 整个曲面分两部分：锥侧面 $S_1 (z = \sqrt{x^2 + y^2})$ 与顶盖平面 $S_2 (z = 1)$。
> 对于 $S_1$：$z_x' = \frac{x}{\sqrt{x^2+y^2}}$，$z_y' = \frac{y}{\sqrt{x^2+y^2}}$，
> $d S = \sqrt{z_x'^2 + z_y'^2 + 1} \, d x d y = \sqrt{\frac{x^2+y^2}{x^2+y^2} + 1} \, d x d y = \sqrt{2} \, d x d y$。
> $\iint_{S_1} (x^2+y^2) d S = \iint_{D_{xy}} \sqrt{2}(x^2+y^2) d x d y = \int_0^{2\pi} d\theta \int_0^1 \sqrt{2} r^2 \cdot r d r = \frac{\sqrt{2}}{2}\pi$
> 
> 对于 $S_2$：$z=1$，此时 $z_x'=0, z_y'=0$，所以 $d S = d x d y$。在 $S_2$ 上 $x^2+y^2 \le 1$。
> $\iint_{S_2} (x^2+y^2) d S = \iint_{D_{xy}} (x^2+y^2) d x d y = \frac{1}{2}\pi$
> 
> 两部分相加：$\oiint_S = \iint_{S_1} + \iint_{S_2} = \mathbf{\frac{\sqrt{2}+1}{2}\pi}$

- **第一类曲面积分的计算方法：利用奇偶性**
  - 若曲面 $\Sigma$ 关于 $x O y$ 面对称，且 $f(x, y, z)$ 关于 $z$ 有奇偶性
    - 若 $f(x, y, z)$ 关于 $z$ 为奇函数，则 $\iint_\Sigma f(x, y, z) d S = 0$
    - 若 $f(x, y, z)$ 关于 $z$ 为偶函数，则 $\iint_\Sigma f(x, y, z) d S = 2 \iint_{\Sigma_{z \ge 0}} f(x, y, z) d S$

> [!NOTE] 【例】对于曲面 $\Sigma$：$z = \sqrt{4 - x^2 - y^2}$，求 $\iint_\Sigma (x + y + z)^2 d S$
> **解：**
> 
> 展开被积函数 $(x+y+z)^2 = x^2 + y^2 + z^2 + 2x y + 2y z + 2z x$。
> $\Sigma$ 是上半球面，关于 $y O z$ 面和 $x O z$ 面对称。
> 所以交叉项 $2x y, 2y z, 2z x$ 的积分皆为 $0$。
> 而球面方程为 $x^2+y^2+z^2=4$。
> 
> 原式 $= \iint_\Sigma (x^2+y^2+z^2) d S = \iint_\Sigma 4 d S = 4 \iint_\Sigma d S$
> 
> $\iint_\Sigma d S$ 即为该半球面的面积。球的表面积公式为 $4\pi R^2 = 16\pi$，半球面面积为 $8\pi$。
> 故原式 $= 4 \times 8\pi = \mathbf{32\pi}$

- **第一类曲面积分的计算方法：利用对称性**
  - 若曲面 $\Sigma$ 关于直线 $x = y = z$ 对称，则 $\iint_\Sigma f(x, y, z) d S = \iint_\Sigma f(z, x, y) d S = \iint_\Sigma f(y, z, x) d S$

> [!NOTE] 【例】对于球面 $\Sigma$：$x^2 + y^2 + z^2 = 1$，求 $\oiint_\Sigma (x^2 + 2y^2 + 3z^2) d S$
> **解：**
> 
> 闭合单位球面满足高度的轮换对称性，对于任意两坐标轴：
> $\oiint_\Sigma x^2 d S = \oiint_\Sigma y^2 d S = \oiint_\Sigma z^2 d S$
> 
> 将原积分展开：
> $\oiint_\Sigma (x^2 + 2y^2 + 3z^2) d S = 6 \oiint_\Sigma x^2 d S$
> 
> 根据对称性，$3 \oiint_\Sigma x^2 d S = \oiint_\Sigma (x^2+y^2+z^2) d S = \oiint_\Sigma 1 d S = 4\pi$ （单位球表面积）。
> 
> 故 $6 \oiint_\Sigma x^2 d S = 2 \times 4\pi = \mathbf{8\pi}$

- **第二类曲面积分**
  - 第二类曲面积分 $\iint_\Sigma P d y d z + Q d z d x + R d x d y$ 是在一个曲面上对坐标进行积分
  - 注意曲面有正负之分，符号与法向量相应分量相同
  - $\iint_\Sigma d y d z$ 表示区域在 $y O z$ 平面上投影的有向面积

- **第二类曲面积分的计算方法**
  - 对哪个面积元积分，就把曲面投影到这个坐标平面上

> [!NOTE] 【例】对于球面 $\Sigma$：$x^2 + y^2 + z^2 = 1$ 的下半部分的下侧，求 $\iint_\Sigma (x^2 + y^2 + z) d x d y$
> **解：**
> 
> 对 $x,y$ 积分，把曲面投影至 $xOy$ 平面。下半球面即 $z = -\sqrt{1 - x^2 - y^2}$。
> “下侧”的法向量与 $z$ 轴负向一致，故二重积分前添负号。
> 投影区域 $D$：$x^2 + y^2 \le 1$。
> 
> 原式 $= -\iint_D \big(x^2 + y^2 - \sqrt{1 - x^2 - y^2}\big) d x d y$
> 转极坐标：
> $= -\int_0^{2\pi} d\theta \int_0^1 (r^2 - \sqrt{1 - r^2}) r d r = -2\pi \int_0^1 (r^3 - r\sqrt{1-r^2}) d r$
> $= -2\pi \left( \frac{1}{4} r^4 \Big|_0^1 + \frac{1}{2} \cdot \frac{2}{3} (1-r^2)^{\frac{3}{2}} \Big|_0^1 \right) = -2\pi \left( \frac{1}{4} - \frac{1}{3} \right) = -2\pi \left( -\frac{1}{12} \right) = \mathbf{\frac{\pi}{6}}$

- **两类曲面积分的关系**
  
  $$\iint_\Sigma (P \cos \alpha + Q \cos \beta + R \cos \gamma) d S = \iint_\Sigma P d y d z + Q d z d x + R d x d y$$
  
  - 其中，$\cos \alpha, \cos \beta, \cos \gamma$ 表示曲面上各点法向量的方向余弦

> [!NOTE] 【例】设曲面 $\Sigma$ 表示 $z = x^2 + y^2$（$0 \le z \le 4$）的上侧，求 $\iint_\Sigma x d y d z + y d z d x + z d x d y$
> **解：**
> 
> 曲面方程 $F(x,y,z) = x^2 + y^2 - z = 0$。其法向量为 $\vec{n} = (\frac{\partial F}{\partial x}, \frac{\partial F}{\partial y}, \frac{\partial F}{\partial z}) = (2x, 2y, -1)$。
> 由题意要取“上侧”，即 $z$ 分量须为正，故取 $\vec{n} = (-2x, -2y, 1)$。
> $|\vec{n}| = \sqrt{4x^2 + 4y^2 + 1}$。
> 故法方向余弦依次为 $\frac{-2x}{\sqrt{\dots}}, \frac{-2y}{\sqrt{\dots}}, \frac{1}{\sqrt{\dots}}$。
> 利用关系式转化为第一类：
> 
> 原式 $= \iint_\Sigma \frac{x(-2x) + y(-2y) + z(1)}{\sqrt{4x^2+4y^2+1}} d S = \iint_\Sigma \frac{-2(x^2+y^2)+z}{\sqrt{4x^2+4y^2+1}} d S$
> 曲面上 $z = x^2+y^2$，代入上式分子得 $-x^2-y^2$。同时化第一类为二重积分时 $d S = \sqrt{z_x'^2+z_y'^2+1} \, d x d y = \sqrt{4x^2+4y^2+1} \, d x d y$。
> 
> 原式 $= \iint_D (-x^2-y^2) d x d y = -\int_0^{2\pi} d\theta \int_0^2 r^2 \cdot r d r = -2\pi \cdot \left(\frac{1}{4} r^4 \Big|_0^2\right) = \mathbf{-8\pi}$

- **高斯公式**
  - 分片光滑曲面 $\Sigma$ 围成闭合区域 $\Omega$，$P, Q, R$ 具有一阶连续偏导数，则有
    $$\oiint_{\Sigma_{\text{外}}} P d y d z + Q d z d x + R d x d y = \iiint_\Omega \left(\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}\right) d V$$

> [!NOTE] 【例】(1) 设 $\Sigma$ 表示圆柱体 $x^2 + y^2 \le 9$（$0 \le z \le 3$）整个表面的外侧，求 $\oiint_\Sigma x d y d z + y d z d x + z d x d y$ 
> (2) 设 $\Sigma_1$ 表示柱面 $x^2 + y^2 = 9$（$0 \le z \le 3$）侧面的外侧，求 $\iint_{\Sigma_1} x d y d z + y d z d x + z d x d y$
> **解：**
> 
> (1) $\Sigma$ 是闭合曲面的外侧，可直接应用高斯公式：
> 散度 $\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z} = 1 + 1 + 1 = 3$。
> $\oiint_\Sigma = \iiint_V 3 d V = 3 V = 3 \cdot (\pi \cdot 3^2 \cdot 3) = \mathbf{81\pi}$。
> 
> (2) 此积分仅包含外侧柱面 $\Sigma_1$。整个闭合曲面还包含顶盖 $\Sigma_2$（上侧）和底面 $\Sigma_3$（下侧）。
> 由高斯公式结果：$\iint_{\Sigma_1} + \iint_{\Sigma_2} + \iint_{\Sigma_3} = 81\pi$。
> 考察底面 $\Sigma_3$：$z=0$ 下侧法向量只有 $z$ 轴负向分量，投影积分为 $z d x d y$。且在面上 $z=0$，故 $\iint_{\Sigma_3} = 0$。
> 考察顶盖 $\Sigma_2$：$z=3$ 上侧，仅 $d x d y$ 项有效。
> $\iint_{\Sigma_2} z d x d y = 3 \iint_D d x d y = 3 \cdot 9\pi = 27\pi$。
> 
> 故 $\iint_{\Sigma_1} = 81\pi - 27\pi - 0 = \mathbf{54\pi}$。

- **斯托克斯公式**
  - 设 $\Sigma$ 是以 $L$ 为边界的空间曲面，分段 / 分片光滑，曲线正向与曲面上侧符合右手规则
    $$\oint_L P d x + Q d y + R d z = \iint_\Sigma \begin{vmatrix} d y d z & d z d x & d x d y \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ P & Q & R \end{vmatrix} = \iint_\Sigma \begin{vmatrix} \cos \alpha & \cos \beta & \cos \gamma \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ P & Q & R \end{vmatrix} d S$$

> [!NOTE] 【例】设 $L$ 是柱面 $x^2 + y^2 = 1$ 和平面 $y + z = 0$ 的交线，从 $z$ 轴正向往负向看去为逆时针方向，求曲线积分 $\oint_L z d x + y d z$
> **解：**
> 
> 利用斯托克斯公式。取所围的平面部分为 $\Sigma$（取上侧以满足右手定则）。
> $P = z, Q = 0, R = y$。
> 计算其旋度：
> 行列式展开得：
> $\iint_\Sigma \begin{vmatrix} d y d z & d z d x & d x d y \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ z & 0 & y \end{vmatrix} = \iint_\Sigma \left(\frac{\partial y}{\partial y} - \frac{\partial 0}{\partial z}\right) d y d z + \left(\frac{\partial z}{\partial z} - \frac{\partial y}{\partial x}\right) d z d x + \left(\frac{\partial 0}{\partial x} - \frac{\partial z}{\partial y}\right) d x d y$
> $= \iint_\Sigma (1) d y d z + (1) d z d x + (0) d x d y$
> 
> 由平面方程 $y + z = 0$ 得 $z = -y$，上侧法向量与 $(-z_x', -z_y', 1) = (0, 1, 1)$ 同向，故 $(d y d z, d z d x, d x d y) = (0, 1, 1) d x d y$。
> 投影到 $xOy$ 面的区域为 $D_{xy}: x^2 + y^2 \le 1$，因此：
> $$\iint_\Sigma (d y d z + d z d x) = \iint_{D_{xy}} (1 \cdot 0 + 1 \cdot 1 + 0 \cdot 1) d x d y = \iint_{D_{xy}} d x d y = \mathbf{\pi}$$

### 7.4 场论初步

- 设 $\mathbf{A}(x, y, z) = (P, Q, R)$，则
  - **散度** $\text{div} \mathbf{A} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}$
    - 若散度为 $0$，根据高斯公式，沿任意闭合曲面的积分为零
  - **旋度** 
    $$ \text{rot} \mathbf{A} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ P & Q & R \end{vmatrix} $$
    - 若旋度为 $0$，根据斯托克斯公式，沿任意闭合曲线的积分为零

> [!NOTE] 【例】有向量场 $\vec{u}(x, y, z) = x y^2 \vec{i} + y e^z \vec{j} + x \ln(1 + z^2) \vec{k}$，求向量场在 $P(1, 1, 0)$ 处的散度和旋度。
> **解：**
> 
> 计算偏导数：
> $\frac{\partial P}{\partial x} = y^2$，$\frac{\partial Q}{\partial y} = e^z$，$\frac{\partial R}{\partial z} = x \frac{2z}{1+z^2}$。
> 散度 $\text{div} \vec{u} = y^2 + e^z + \frac{2x z}{1+z^2}$。
> 代入点 $(1, 1, 0)$ 得：$\text{div} \vec{u} (1, 1, 0) = 1^2 + e^0 + 0 = \mathbf{2}$。
> 
> 旋度：
> $\text{rot} \vec{u} = \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z}\right) \vec{i} + \left(\frac{\partial P}{\partial z} - \frac{\partial R}{\partial x}\right) \vec{j} + \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) \vec{k}$
> $= \left(0 - y e^z\right) \vec{i} + \left(0 - \ln(1+z^2)\right) \vec{j} + \left(0 - 2x y\right) \vec{k}$
> 代入点 $(1, 1, 0)$：
> $= (-1 \cdot 1) \vec{i} + (-\ln 1) \vec{j} + (-2 \cdot 1 \cdot 1) \vec{k} = -\vec{i} - 2\vec{k}$。
> 故旋度为 **$(-1, 0, -2)$**。

---

## 第 8 课：无穷级数（微积分下）

### 8.1 常数项级数

- **基本概念**
  - 对于数列 $\{u_i\}$，$\displaystyle\sum_{i=1}^{\infty} u_i$ 称为级数，$s_n = \displaystyle\sum_{i=1}^{n} u_i$ 称为部分和，$\displaystyle\sum_{i=n+1}^{\infty} u_i$ 称为余项
  - 若极限 $\displaystyle\lim_{n \to \infty} s_n$ 存在，则称级数收敛，否则级数发散

> [!NOTE] 【例】利用定义判断下列级数是否收敛：$(1)\ \displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n+1)}$ ； $(2)\ \displaystyle\sum_{n=1}^{\infty} \ln\left(1 + \frac{1}{n}\right)$
> **解：**
>
> 1. 裂项相消求部分和：
>
>    $$s_n = \sum_{k=1}^{n}\left(\frac{1}{k} - \frac{1}{k+1}\right) = \left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \cdots + \left(\frac{1}{n} - \frac{1}{n+1}\right) = 1 - \frac{1}{n+1} = \frac{n}{n+1}$$
>
>    因为 $\lim_{n \to \infty} s_n = \lim_{n \to \infty} \frac{n}{n+1} = 1$ 存在，所以级数**收敛**（且和为 $1$）。
>
> 2. 利用对数性质裂项：
>
>    $$s_n = \sum_{k=1}^{n} \ln\frac{k+1}{k} = \ln\left(\frac{2}{1} \cdot \frac{3}{2} \cdots \frac{n+1}{n}\right) = \ln(n+1)$$
>
>    因为 $\lim_{n \to \infty} \ln(n+1) = +\infty$（极限不存在），所以级数**发散**。

- **基本性质**
  1. 非零数乘，不改变敛散性
  2. 收敛 $+$ 收敛 $=$ 收敛，收敛 $+$ 发散 $=$ 发散，发散 $+$ 发散 $=$ 不一定
  3. 增、删、改有限项，不改变敛散性
  4. 若级数收敛，则任意加括号仍然收敛
  5. 如果 $\displaystyle\sum_{i=1}^{\infty} u_i$ 收敛，必须 $\displaystyle\lim_{i \to \infty} u_i = 0$

> [!NOTE] 【例】判断下列级数是否收敛：$(1)\ \displaystyle\sum_{n=1}^{\infty} \sin\frac{n\pi}{6}$ ； $(2)\ 1 + 1 - 1 + 1 - 1 + \cdots$
> **解：**
>
> 1. 取子列 $n = 6k + 3$，有 $\sin\frac{(6k+3)\pi}{6} = \sin\left(k\pi + \frac{\pi}{2}\right) = (-1)^k \not\to 0$，即 $\lim_{n \to \infty} u_n \neq 0$（极限不存在），由必要条件知级数**发散**（不收敛）。
> 2. 通项从第二项起为 $(-1)^n$（绝对值恒为 $1$），$\lim_{n \to \infty} u_n$ 不存在（部分和在 $1$ 与 $2$ 之间振荡），故级数**发散**（不收敛）。

- **两个常用级数**
  - 几何级数（等比级数）$\displaystyle\sum_{n=0}^{\infty} a q^n \ (a \neq 0) = \begin{cases} \dfrac{a}{1 - q}, & \lvert q \rvert < 1 \\ \text{发散}, & \lvert q \rvert \ge 1 \end{cases}$
  - $p$-级数 $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^p} \begin{cases} \text{收敛}, & p > 1 \\ \text{发散}, & p \le 1 \end{cases}$（$p = 1$ 为调和级数 $1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n} + \cdots$，发散）

> [!NOTE] 【例】判断下列级数是否收敛：$(1)\ \displaystyle\sum_{n=1}^{\infty} \frac{1}{3n}$ ； $(2)\ \displaystyle\sum_{n=1}^{\infty} \left(\frac{1}{2^n} + \frac{1}{3^n}\right)$
> **解：**
>
> 1. $\sum_{n=1}^{\infty} \frac{1}{3n} = \frac{1}{3}\sum_{n=1}^{\infty} \frac{1}{n}$。由于调和级数 $\sum_{n=1}^{\infty}\frac{1}{n}$ 发散，非零常数倍仍**发散**。
> 2. 两项均为 $\lvert q \rvert < 1$ 的等比级数（分别首项 $\frac{1}{2}$、公比 $\frac{1}{2}$，及首项 $\frac{1}{3}$、公比 $\frac{1}{3}$）：
>
>    $$\sum_{n=1}^{\infty} \frac{1}{2^n} = \frac{1/2}{1 - 1/2} = 1, \qquad \sum_{n=1}^{\infty} \frac{1}{3^n} = \frac{1/3}{1 - 1/3} = \frac{1}{2}$$
>
>    两级数皆收敛，故原级数**收敛**，且和为 $1 + \frac{1}{2} = \frac{3}{2}$。

- **正项级数判敛法**
  - 若数列的每一项均为正数，则称为正项级数
  1. 充要条件：$\displaystyle\sum_{i=1}^{\infty} u_i$ 收敛等价于 $S_n$ 有界
  2. 比较法：若 $a_i \le b_i$，则 $\displaystyle\sum_{i=1}^{\infty} b_i$ 收敛 $\to$ $\displaystyle\sum_{i=1}^{\infty} a_i$ 收敛；$\displaystyle\sum_{i=1}^{\infty} a_i$ 发散 $\to$ $\displaystyle\sum_{i=1}^{\infty} b_i$ 发散 \
     极限形式：若 $\displaystyle\lim_{n \to \infty} \frac{a_n}{b_n} = l$，且 $0 < l < \infty$，则 $\displaystyle\sum_{i=1}^{\infty} a_i$ 与 $\displaystyle\sum_{i=1}^{\infty} b_i$ 同敛散 \
     若 $l = 0$，则等同于 $a_i < b_i$ \
     若 $l = \infty$，则等同于 $a_i > b_i$

> [!NOTE] 【例】判断下列级数是否收敛：$(1)\ \displaystyle\sum_{n=1}^{\infty} \sin\frac{\pi}{2^n}$ ； $(2)\ \displaystyle\sum_{n=1}^{\infty} \frac{1 + n}{1 + n^2}$ ； $(3)\ \displaystyle\sum_{n=1}^{\infty} \frac{1}{\int_0^n \sqrt[3]{1 + x^3}\,dx}$
> **解：**
>
> 1. 各项为正，且 $\lim_{n \to \infty} \frac{\sin(\pi/2^n)}{\pi/2^n} = 1$（$0 < 1 < \infty$）。因为等比级数 $\sum_{n=1}^{\infty}\frac{\pi}{2^n}$ 收敛，由极限比较法知原级数**收敛**。
> 2. 各项为正，与调和级数 $\sum_{n=1}^{\infty} \frac{1}{n}$ 比较：
>
>    $$\lim_{n \to \infty} \frac{(1 + n)/(1 + n^2)}{1/n} = \lim_{n \to \infty} \frac{n + n^2}{1 + n^2} = 1$$
>
>    因为 $\sum_{n=1}^{\infty} \frac{1}{n}$ 发散，所以原级数**发散**。
> 3. 对分母放缩（$x \ge 0$ 时 $\sqrt[3]{1 + x^3} > \sqrt[3]{x^3} = x$）：
>
>    $$\int_0^n \sqrt[3]{1 + x^3}\,dx > \int_0^n \sqrt[3]{x^3}\,dx = \int_0^n x\,dx = \frac{n^2}{2}$$
>
>    从而 $0 < \dfrac{1}{\int_0^n \sqrt[3]{1 + x^3}\,dx} < \dfrac{2}{n^2}$。因为 $2\sum_{n=1}^{\infty}\frac{1}{n^2}$（$p = 2 > 1$）收敛，由比较法知原级数**收敛**。

- **正项级数判敛法**（续）
  3. 比值法：设 $\displaystyle\lim_{n \to \infty} \frac{u_{n+1}}{u_n} = \rho$
  4. 根值法：设 $\displaystyle\lim_{n \to \infty} \sqrt[n]{u_n} = \rho$ \
     则 $\rho > 1$ 时发散，$\rho < 1$ 时收敛，$\rho = 1$ 时不能判断

> [!NOTE] 【例】判断下列级数是否收敛：$(1)\ \displaystyle\sum_{n=1}^{\infty} \frac{2^n n!}{n^n}$ ； $(2)\ \displaystyle\sum_{n=1}^{\infty} \left(\frac{2n - 1}{2n + 1}\right)^{n^2}$
> **解：**
>
> 1. 用比值法：
>
>    $$\lim_{n \to \infty} \frac{u_{n+1}}{u_n} = \lim_{n \to \infty} \frac{2^{n+1}(n+1)!}{(n+1)^{n+1}} \cdot \frac{n^n}{2^n n!} = \lim_{n \to \infty} \frac{2 n^n}{(n+1)^n} = \lim_{n \to \infty} \frac{2}{\left(1 + \frac{1}{n}\right)^n} = \frac{2}{e} < 1$$
>
>    故原级数**收敛**。
> 2. 用根值法：
>
>    $$\lim_{n \to \infty} \sqrt[n]{u_n} = \lim_{n \to \infty} \left(\frac{2n - 1}{2n + 1}\right)^n = \lim_{n \to \infty} \left[\left(1 - \frac{2}{2n + 1}\right)^{-\frac{2n+1}{2}}\right]^{-\frac{2n}{2n+1}} = e^{-1} = \frac{1}{e} < 1$$
>
>    故原级数**收敛**。

- **正项级数判敛法**（续）
  5. 积分法：若有函数使 $u_n = f(n)$，则 $\displaystyle\sum_{i=1}^{\infty} u_i$ 与 $\displaystyle\int_{1}^{+\infty} f(x)\,dx$ 同敛散

> [!NOTE] 【例】判断下列级数是否收敛：$(1)\ \displaystyle\sum_{n=2}^{\infty} \frac{1}{n \ln n}$ ； $(2)\ \displaystyle\sum_{n=2}^{\infty} \frac{1}{n (\ln n)^2}$
> **解：**
>
> 1. 令 $f(x) = \dfrac{1}{x \ln x}$，在 $[2, +\infty)$ 上连续、正值且单调递减（$f'(x) = -\dfrac{\ln x + 1}{x^2 (\ln x)^2} < 0$）：
>
>    $$\int_2^{+\infty} \frac{1}{x \ln x}\,dx = \int_2^{+\infty} \frac{d(\ln x)}{\ln x} = \left.\ln(\ln x)\right|_2^{+\infty} = +\infty$$
>
>    反常积分发散，故原级数**发散**。
> 2. 令 $f(x) = \dfrac{1}{x (\ln x)^2}$，在 $[2, +\infty)$ 上连续、正值且单调递减（$f'(x) = -\dfrac{\ln x + 2}{x^2 (\ln x)^3} < 0$）：
>
>    $$\int_2^{+\infty} \frac{1}{x (\ln x)^2}\,dx = \int_2^{+\infty} \frac{d(\ln x)}{(\ln x)^2} = \left.-\frac{1}{\ln x}\right|_2^{+\infty} = 0 + \frac{1}{\ln 2} = \frac{1}{\ln 2}$$
>
>    反常积分收敛，故原级数**收敛**。

- **交错级数**
  - 数列各项正负交错，$\displaystyle\sum_{n=1}^{\infty} (-1)^n u_n$ 称为交错级数
  - 莱布尼茨判别法：若 $u_n > 0$，$\{u_n\}$ 单调递减（可用 $u_{n+1} - u_n < 0$、$u_{n+1}/u_n < 1$ 或求导判断），且 $\displaystyle\lim_{n \to \infty} u_n = 0$，则 $\displaystyle\sum_{n=1}^{\infty} (-1)^n u_n$ 一定收敛

> [!NOTE] 【例】判断下列级数是否收敛：$(1)\ \displaystyle\sum_{n=2}^{\infty} (-1)^n \frac{n + 2}{n + 1} \cdot \frac{1}{\sqrt{n}}$ ； $(2)\ \displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n \ln n}{\sqrt{n}}$
> **解：**
>
> 1. 设 $u_n = \dfrac{n+2}{n+1} \cdot \dfrac{1}{\sqrt{n}} = \left(1 + \dfrac{1}{n+1}\right)\dfrac{1}{\sqrt{n}} > 0$。
>    - 单调递减：$1 + \frac{1}{n+1}$ 与 $\frac{1}{\sqrt{n}}$ 均正值严格递减，故其乘积 $\{u_n\}$ 严格递减（也可求导 $f'(x) = -\frac{x^2+5x+2}{2x^{3/2}(x+1)^2} < 0$）；
>    - 极限为零：$\lim_{n \to \infty} u_n = 1 \cdot 0 = 0$。
>
>    由莱布尼茨判别法知原级数**收敛**。
> 2. 设 $f(x) = \dfrac{\ln x}{\sqrt{x}}$（$x \ge 1$），求导得：
>
>    $$f'(x) = \frac{\frac{1}{x}\sqrt{x} - \ln x \cdot \frac{1}{2\sqrt{x}}}{x} = \frac{2 - \ln x}{2x\sqrt{x}}$$
>
>    当 $x > e^2 \approx 7.389$ 时，$f'(x) < 0$，故从 $n = 8$ 起 $\{u_n\}$ 正值严格递减。又由洛必达法则：
>
>    $$\lim_{x \to +\infty} \frac{\ln x}{\sqrt{x}} = \lim_{x \to +\infty} \frac{1/x}{1/(2\sqrt{x})} = \lim_{x \to +\infty} \frac{2}{\sqrt{x}} = 0$$
>
>    由莱布尼茨判别法知 $\sum_{n=8}^{\infty} \frac{(-1)^n \ln n}{\sqrt{n}}$ 收敛；增减有限前 $7$ 项不改变敛散性，故原级数**收敛**。

- **任意项级数**
  - 若 $\displaystyle\sum_{n=1}^{\infty} \lvert u_n \rvert$ 收敛，则 $\displaystyle\sum_{i=1}^{\infty} u_i$ 一定收敛，称为**绝对收敛**
  - 若 $\displaystyle\sum_{i=1}^{\infty} u_i$ 收敛，但 $\displaystyle\sum_{n=1}^{\infty} \lvert u_n \rvert$ 不收敛，称为**条件收敛**

> [!NOTE] 【例】判断下列级数是否收敛，绝对收敛还是条件收敛：$(1)\ \displaystyle\sum_{n=1}^{\infty} \frac{n^3 \sin\frac{n\pi}{3}}{2^n}$ ； $(2)\ \displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n - \ln n}$
> **解：**
>
> 1. 考察绝对值级数：
>
>    $$0 \le \left\lvert \frac{n^3 \sin\frac{n\pi}{3}}{2^n} \right\rvert \le \frac{n^3}{2^n}$$
>
>    对正项级数 $\sum_{n=1}^{\infty} \frac{n^3}{2^n}$ 用比值法：$\lim_{n \to \infty} \frac{(n+1)^3 / 2^{n+1}}{n^3 / 2^n} = \frac{1}{2} < 1$，故其收敛。由比较法知 $\sum_{n=1}^{\infty} \lvert u_n \rvert$ 收敛，因此原级数**绝对收敛**。
> 2. 先看绝对值级数：当 $n \ge 1$ 时 $0 < n - \ln n \le n$，故 $\lvert u_n \rvert = \frac{1}{n - \ln n} \ge \frac{1}{n}$（$n \ge 2$ 时严格大于）。因为调和级数 $\sum_{n=1}^{\infty} \frac{1}{n}$ 发散，所以 $\sum_{n=1}^{\infty} \lvert u_n \rvert$ **发散**（非绝对收敛）。 \
>    再看原交错级数：设 $g(x) = x - \ln x$，则 $g'(x) = 1 - \frac{1}{x} > 0$（$x > 1$），且 $g(1) = 1 > 0$，故 $\{n - \ln n\}$ 严格递增趋于 $+\infty$，从而 $u_n = \frac{1}{n - \ln n} > 0$ 严格递减且 $\lim_{n \to \infty} u_n = 0$。由莱布尼茨判别法知原级数收敛。 \
>    综上，原级数**条件收敛**。

### 8.2 幂级数

- **幂级数的收敛性**
  - 幂级数 $\displaystyle\sum_{n=0}^{\infty} a_n x^n = a_0 + a_1 x + a_2 x^2 + \cdots$
  - 收敛性有三种情况：
    - 对任意 $x$ 收敛（$R = \infty$）
    - 仅当 $x = 0$ 时收敛（$R = 0$）
    - 存在正数 $R$，在 $(-R, R)$ 上收敛，$(-\infty, -R) \cup (R, +\infty)$ 上发散，$x = \pm R$ 单独判断
      - $R$ 称为收敛半径，$(-R, R)$ 称为收敛区间，考虑端点情况得到收敛域
- **阿贝尔定理**
  - 若 $x = x_0$ 时收敛，则 $\lvert x \rvert < \lvert x_0 \rvert$ 一定收敛
  - 若 $x = x_0$ 时发散，则 $\lvert x \rvert > \lvert x_0 \rvert$ 一定发散

- **收敛半径的计算** \
  对于 $\displaystyle\sum_{n=0}^{\infty} a_n x^n$，若 $\displaystyle\lim_{n \to \infty} \left\lvert \frac{a_{n+1}}{a_n} \right\rvert = \rho$ 或 $\displaystyle\lim_{n \to \infty} \sqrt[n]{\lvert a_n \rvert} = \rho$
  - 若 $\rho = 0$，则对任意 $x$ 收敛
  - 若 $0 < \rho < +\infty$，则收敛半径为 $1/\rho$
  - 若 $\rho = +\infty$，则仅当 $x = 0$ 时收敛

> [!NOTE] 【例】求收敛域：$(1)\ \displaystyle\sum_{n=1}^{\infty} \frac{(2x - 1)^n}{n^2}$ ； $(2)\ \displaystyle\sum_{n=1}^{\infty} \frac{3^n + (-2)^n}{n}(x - 1)^n$ ； $(3)\ \displaystyle\sum_{n=1}^{\infty} (-1)^n \frac{n}{2^n}(x - 1)^{2n}$
> **解：**
>
> 1. 令 $t = 2x - 1$，系数 $a_n = \frac{1}{n^2}$，则 $\rho = \lim_{n \to \infty} \frac{n^2}{(n+1)^2} = 1$，故 $R_t = 1$，即 $\lvert 2x - 1 \rvert < 1 \iff x \in (0, 1)$。
>    - $x = 1$ 时：$\sum_{n=1}^{\infty} \frac{1}{n^2}$ 收敛（$p = 2 > 1$）；
>    - $x = 0$ 时：$\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2}$ 绝对收敛。
>
>    故收敛域为 **$[0, 1]$**。
> 2. 令 $t = x - 1$，系数 $a_n = \frac{3^n + (-2)^n}{n}$，用根值法：
>
>    $$\rho = \lim_{n \to \infty} \sqrt[n]{\left\lvert \frac{3^n + (-2)^n}{n} \right\rvert} = 3 \lim_{n \to \infty} \frac{\sqrt[n]{\lvert 1 + (-2/3)^n \rvert}}{\sqrt[n]{n}} = 3$$
>
>    故 $\lvert x - 1 \rvert < \frac{1}{3} \iff x \in \left(\frac{2}{3}, \frac{4}{3}\right)$。
>    - $x = \frac{4}{3}$ 时：级数为 $\sum_{n=1}^{\infty} \left(\frac{1}{n} + \frac{(-2/3)^n}{n}\right)$。前项为调和级数（发散），后项绝对收敛，收敛 $+$ 发散 $=$ **发散**；
>    - $x = \frac{2}{3}$ 时：级数为 $\sum_{n=1}^{\infty} \left(\frac{(-1)^n}{n} + \frac{(2/3)^n}{n}\right)$。前项由莱布尼茨判别法收敛，后项绝对收敛，收敛 $+$ 收敛 $=$ **收敛**。
>
>    故收敛域为 **$\left[\dfrac{2}{3}, \dfrac{4}{3}\right)$**。
> 3. 令 $t = (x - 1)^2 \ge 0$，系数 $a_n = (-1)^n \frac{n}{2^n}$，用比值法：
>
>    $$\rho = \lim_{n \to \infty} \left\lvert \frac{a_{n+1}}{a_n} \right\rvert = \lim_{n \to \infty} \frac{n+1}{2^{n+1}} \cdot \frac{2^n}{n} = \frac{1}{2}$$
>
>    故 $R_t = 2$，即 $(x - 1)^2 < 2 \iff 1 - \sqrt{2} < x < 1 + \sqrt{2}$。
>    - 端点 $x = 1 \pm \sqrt{2}$ 时，$t = 2$，级数为 $\sum_{n=1}^{\infty} (-1)^n n$，通项不趋于 $0$，**发散**。
>
>    故收敛域为 **$(1 - \sqrt{2},\, 1 + \sqrt{2})$**。

- **幂级数的性质**
  - 运算性质：若 $\displaystyle\sum_{n=0}^{\infty} a_n x^n$ 的收敛半径为 $R_1$，$\displaystyle\sum_{n=0}^{\infty} b_n x^n$ 的收敛半径为 $R_2$
    - 则在较小区间上 $\displaystyle\sum_{n=0}^{\infty} a_n x^n + \displaystyle\sum_{n=0}^{\infty} b_n x^n = \displaystyle\sum_{n=0}^{\infty} (a_n + b_n) x^n$
    - 注：不能说明收敛域就是 $\min\{R_1, R_2\}$，当 $R_1 = R_2$ 时，收敛半径可能更大
  - 分析性质：若 $\displaystyle\sum_{n=0}^{\infty} a_n x^n$ 的收敛半径为 $R$，和函数为 $S(x)$
    - 连续性：$S(x)$ 在收敛域上连续
    - 可导性：$S(x)$ 在收敛域上可导，且可逐项求导，收敛半径不变
    - 可积性：$S(x)$ 在收敛域上可积，且可逐项积分，收敛半径不变

- **幂级数展开**
  - 直接法：利用泰勒公式 $f(x) = f(x_0) + \dfrac{f'(x_0)}{1!}(x - x_0) + \dfrac{f''(x_0)}{2!}(x - x_0)^2 + \cdots$
  - 间接法：利用常用函数的麦克劳林公式（记住收敛域）

$$e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!}, \quad x \in \mathbb{R}$$

$$\sin x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!}, \quad x \in \mathbb{R}$$

$$\cos x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{(2n)!}, \quad x \in \mathbb{R}$$

$$\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n, \quad x \in (-1, 1)$$

$$\ln(1 + x) = \sum_{n=0}^{\infty} \frac{(-1)^n x^{n+1}}{n + 1}, \quad x \in (-1, 1]$$

> [!NOTE] 【例】$(1)$ 将 $f(x) = \dfrac{3x}{x^2 + x - 2}$ 展开为 $x - 2$ 的幂级数；$(2)$ 将 $f(x) = x\ln(1 - x - 2x^2)$ 展开为 $x$ 的幂级数
> **解：**
>
> 1. 裂项并凑出 $1 + u$ 的形式（利用 $\frac{1}{1+u} = \sum_{n=0}^{\infty} (-1)^n u^n,\ u \in (-1, 1)$）：
>
>    $$\begin{aligned} f(x) &= \frac{3x}{(x - 1)(x + 2)} = \frac{2}{x + 2} + \frac{1}{x - 1} = \frac{2}{4 + (x - 2)} + \frac{1}{1 + (x - 2)} \\ &= \frac{1}{2} \cdot \frac{1}{1 + \frac{x - 2}{4}} + \frac{1}{1 + (x - 2)} \\ &= \sum_{n=0}^{\infty} \frac{1}{2}\left(-\frac{1}{4}\right)^n (x - 2)^n + \sum_{n=0}^{\infty} (-1)^n (x - 2)^n \\ &= \sum_{n=0}^{\infty} \left[(-1)^n + \frac{1}{2}\left(-\frac{1}{4}\right)^n\right](x - 2)^n \end{aligned}$$
>
>    收敛条件：$\dfrac{x - 2}{4} \in (-1, 1)$ 且 $x - 2 \in (-1, 1)$，取交集得 **$x \in (1, 3)$**（端点 $x = 1$ 为函数极点，故为开区间）。
>
> 2. 因式分解 $1 - x - 2x^2 = (1 + x)(1 - 2x)$，利用 $\ln(1 + u) = \sum_{n=0}^{\infty} \frac{(-1)^n u^{n+1}}{n+1},\ u \in (-1, 1]$：
>
>    $$\begin{aligned} f(x) &= x\left[\ln(1 + x) + \ln(1 - 2x)\right] \\ &= x\left[\sum_{n=0}^{\infty} \frac{(-1)^n x^{n+1}}{n + 1} + \sum_{n=0}^{\infty} \frac{(-1)^n (-2x)^{n+1}}{n + 1}\right] \\ &= \sum_{n=0}^{\infty} \frac{(-1)^n\left[1 + (-2)^{n+1}\right]}{n + 1} x^{n+2} \end{aligned}$$
>
>    收敛条件：$x \in (-1, 1]$ 且 $-2x \in (-1, 1]$，取交集得 **$x \in \left[-\dfrac{1}{2}, \dfrac{1}{2}\right)$**（$x = -\frac{1}{2}$ 处两分项级数均收敛，和为 $0 = f(-\frac{1}{2})$；$x = \frac{1}{2}$ 处含调和尾发散）。

- **幂级数展开**（续）
  - 利用分析性质，逐项求导或求积分

> [!NOTE] 【例】$(1)$ 将 $f(x) = \arctan\dfrac{1 + x}{1 - x}$ 展开为 $x$ 的幂级数；$(2)$ 将 $f(x) = \dfrac{1}{(1 + x)^2}$ 展开为 $x - 1$ 的幂级数
> **解：**
>
> 1. 求导（当 $x \neq 1$）：
>
>    $$f'(x) = \frac{1}{1 + \left(\frac{1+x}{1-x}\right)^2} \cdot \frac{(1 - x) + (1 + x)}{(1 - x)^2} = \frac{2}{2 + 2x^2} = \frac{1}{1 + x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}, \quad x \in (-1, 1)$$
>
>    又 $f(0) = \arctan 1 = \frac{\pi}{4}$，在 $(-1, 1)$ 内从 $0$ 到 $x$ 逐项积分：
>
>    $$f(x) = f(0) + \int_0^x f'(t)\,dt = \frac{\pi}{4} + \sum_{n=0}^{\infty} \frac{(-1)^n}{2n + 1} x^{2n+1}$$
>
>    检查端点：级数本身在 $[-1, 1]$ 上收敛；$x = -1$ 时 $f(-1) = \arctan 0 = 0$，级数值 $\frac{\pi}{4} - \frac{\pi}{4} = 0$ 相等；$x = 1$ 时原函数无定义。故等式成立域为 **$x \in [-1, 1)$**。
>
> 2. 注意 $\dfrac{1}{(1 + x)^2} = \left(-\dfrac{1}{1 + x}\right)'$，先展开 $-\dfrac{1}{1 + x}$：
>
>    $$-\frac{1}{1 + x} = -\frac{1}{2 + (x - 1)} = -\frac{1}{2} \cdot \frac{1}{1 + \frac{x - 1}{2}} = -\frac{1}{2}\sum_{n=0}^{\infty} \left(-\frac{1}{2}\right)^n (x - 1)^n = \sum_{n=0}^{\infty} \left(-\frac{1}{2}\right)^{n+1} (x - 1)^n$$
>
>    收敛条件：$\frac{x - 1}{2} \in (-1, 1) \iff x \in (-1, 3)$。逐项求导（收敛半径不变，端点通项不趋于 $0$）：
>
>    $$\frac{1}{(1 + x)^2} = \sum_{n=1}^{\infty} n\left(-\frac{1}{2}\right)^{n+1} (x - 1)^{n-1}, \quad x \in (-1, 3)$$

- **幂级数求和**
  - 利用麦克劳林公式

> [!NOTE] 【例】求和函数：$(1)\ \displaystyle\sum_{n=1}^{\infty} \frac{x^{n+1}}{2^n \cdot n!}$ ； $(2)\ \displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n(n + 1)}$
> **解：**
>
> 1. 提出 $x$ 并凑出 $e^{x/2}$（注意从 $n = 1$ 开始需减去 $n = 0$ 项）：
>
>    $$S(x) = x \sum_{n=1}^{\infty} \frac{(x/2)^n}{n!} = x\left(e^{x/2} - 1\right), \quad x \in (-\infty, +\infty)$$
>
> 2. 易求收敛域为 $[-1, 1]$。裂项拆分（借助 $-\ln(1 - x) = \sum_{n=1}^{\infty} \frac{x^n}{n},\ x \in [-1, 1)$）：
>    - 当 $x = 0$ 时，$S(0) = 0$；
>    - 当 $x = 1$ 时，$S(1) = \sum_{n=1}^{\infty} \frac{1}{n(n+1)} = 1$（由 8.1 例题）；
>    - 当 $x \in [-1, 0) \cup (0, 1)$ 时：
>
>      $$\begin{aligned} S(x) &= \sum_{n=1}^{\infty} \frac{x^n}{n} - \frac{1}{x}\sum_{n=1}^{\infty} \frac{x^{n+1}}{n + 1} \\ &= -\ln(1 - x) - \frac{1}{x}\left[-\ln(1 - x) - x\right] \\ &= 1 + \left(\frac{1}{x} - 1\right)\ln(1 - x) \end{aligned}$$
>
>    故和函数为：
>
>    $$S(x) = \begin{cases} 1 + \left(\dfrac{1}{x} - 1\right)\ln(1 - x), & x \in [-1, 0) \cup (0, 1) \\ 0, & x = 0 \\ 1, & x = 1 \end{cases}$$

- **幂级数求和**（续）
  - 利用分析性质，逐项求导或求积分

> [!NOTE] 【例】求和函数：$\displaystyle\sum_{n=0}^{\infty} \frac{4n^2 + 4n + 3}{2n + 1} x^{2n}$
> **解：**
>
> 注意 $4n^2 + 4n + 3 = (2n + 1)^2 + 2$，拆分原级数：
>
> $$S(x) = \sum_{n=0}^{\infty} (2n + 1) x^{2n} + 2\sum_{n=0}^{\infty} \frac{x^{2n}}{2n + 1}$$
>
> 收敛区间为 $(-1, 1)$，两端点 $x = \pm 1$ 处通项不趋于 $0$（发散），故收敛域为 $(-1, 1)$。
>
> - 第一部分（先逐项积分再求导）：
>
>   $$\sum_{n=0}^{\infty} (2n + 1) x^{2n} = \left(\sum_{n=0}^{\infty} x^{2n+1}\right)' = \left(\frac{x}{1 - x^2}\right)' = \frac{1 + x^2}{(1 - x^2)^2}$$
>
> - 第二部分：当 $x = 0$ 时直接得 $2$（故 $S(0) = 1 + 2 = 3$）；当 $x \in (-1, 0) \cup (0, 1)$ 时：
>
>   $$\frac{2}{x}\sum_{n=0}^{\infty} \frac{x^{2n+1}}{2n + 1} = \frac{2}{x}\int_0^x \left(\sum_{n=0}^{\infty} t^{2n}\right)dt = \frac{2}{x}\int_0^x \frac{1}{1 - t^2}\,dt = \frac{1}{x}\ln\frac{1 + x}{1 - x}$$
>
> 综上：
>
> $$S(x) = \begin{cases} \dfrac{1 + x^2}{(1 - x^2)^2} + \dfrac{1}{x}\ln\dfrac{1 + x}{1 - x}, & x \in (-1, 0) \cup (0, 1) \\ 3, & x = 0 \end{cases}$$

- **利用幂级数求常数项级数的和**
  - 要想求常数项级数 $\displaystyle\sum_{n=0}^{\infty} a_n b^n$，可先求出幂级数 $S(x) = \displaystyle\sum_{n=0}^{\infty} a_n x^n$，再求 $S(b)$
  - 课件提示：$e^x = \displaystyle\sum_{n=0}^{\infty} \frac{x^n}{n!},\ x \in \mathbb{R}$；$-\ln(1 - x) = \displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n},\ x \in [-1, 1)$

> [!NOTE] 【例】求常数项级数的和：$(1)\ \displaystyle\sum_{n=2}^{\infty} \frac{1}{(n^2 - 1) \cdot 2^n}$ ； $(2)\ \displaystyle\sum_{n=1}^{\infty} \frac{1}{n!(n + 2)}$
> **解：**
>
> 1. 构造幂级数 $S(x) = \sum_{n=2}^{\infty} \frac{x^n}{n^2 - 1}$（收敛区间 $(-1, 1)$，含 $x = \frac{1}{2}$）。裂项 $\frac{1}{n^2 - 1} = \frac{1}{2}\left(\frac{1}{n - 1} - \frac{1}{n + 1}\right)$，对 $x \in (-1, 0) \cup (0, 1)$：
>
>    $$\begin{aligned} S(x) &= \frac{1}{2}\left(x\sum_{n=2}^{\infty} \frac{x^{n-1}}{n - 1} - \frac{1}{x}\sum_{n=2}^{\infty} \frac{x^{n+1}}{n + 1}\right) \\ &= \frac{1}{2}\left[-x\ln(1 - x) - \frac{1}{x}\left(-\ln(1 - x) - x - \frac{x^2}{2}\right)\right] \\ &= \frac{1}{2}\left[\left(\frac{1}{x} - x\right)\ln(1 - x) + 1 + \frac{x}{2}\right] \end{aligned}$$
>
>    代 $x = \frac{1}{2}$（$\ln\frac{1}{2} = -\ln 2$）：
>
>    $$S\left(\frac{1}{2}\right) = \frac{1}{2}\left[\frac{3}{2}(-\ln 2) + 1 + \frac{1}{4}\right] = \frac{5}{8} - \frac{3}{4}\ln 2$$
>
> 2. 构造幂级数 $S(x) = \sum_{n=1}^{\infty} \frac{x^{n+2}}{n!(n + 2)}$，收敛域为 $\mathbb{R}$，且 $S(0) = 0$。逐项求导：
>
>    $$S'(x) = \sum_{n=1}^{\infty} \frac{x^{n+1}}{n!} = x\sum_{n=1}^{\infty} \frac{x^n}{n!} = x(e^x - 1)$$
>
>    从 $0$ 到 $x$ 积分（分部积分 $\int_0^x t e^t\,dt = (x - 1)e^x + 1$）：
>
>    $$S(x) = \int_0^x t(e^t - 1)\,dt = (x - 1)e^x + 1 - \frac{x^2}{2}$$
>
>    代 $x = 1$ 得所求级数和为 $S(1) = 0 + 1 - \dfrac{1}{2} = \dfrac{1}{2}$。

### 8.3 傅里叶级数

- **周期函数的傅里叶级数**
  - 设 $f(x)$ 的周期为 $2l$，则 $f(x)$ 的傅里叶级数为 $f(x) \sim \dfrac{a_0}{2} + \displaystyle\sum_{n=1}^{\infty}\left(a_n \cos\frac{n\pi x}{l} + b_n \sin\frac{n\pi x}{l}\right)$
  - 其中，$a_0 = \dfrac{1}{l}\displaystyle\int_{-l}^{l} f(x)\,dx$，$a_n = \dfrac{1}{l}\displaystyle\int_{-l}^{l} f(x)\cos\frac{n\pi x}{l}\,dx$，$b_n = \dfrac{1}{l}\displaystyle\int_{-l}^{l} f(x)\sin\frac{n\pi x}{l}\,dx$
  - 若 $f(x)$ 为奇函数，则 $a_n = 0$；若 $f(x)$ 为偶函数，则 $b_n = 0$

> [!NOTE] 【例】将 $f(x) = x^2\ (-\pi \le x < \pi)$ 展开为傅里叶级数。
> **解：**
>
> 这里 $l = \pi$，被积区间关于原点对称且 $f(x) = x^2$ 为偶函数，故 $b_n = 0$（$n = 1, 2, \dots$），且：
>
> $$a_0 = \frac{1}{\pi}\int_{-\pi}^{\pi} x^2\,dx = \frac{2}{\pi}\int_0^{\pi} x^2\,dx = \frac{2}{\pi} \cdot \frac{\pi^3}{3} = \frac{2\pi^2}{3}$$
>
> 用两次分部积分求 $a_n$（$n \ge 1$）：
>
> $$\begin{aligned} a_n &= \frac{2}{\pi}\int_0^{\pi} x^2 \cos nx\,dx = \frac{2}{\pi}\left[\left.\frac{x^2 \sin nx}{n}\right|_0^{\pi} - \frac{2}{n}\int_0^{\pi} x \sin nx\,dx\right] \\ &= -\frac{4}{n\pi}\left[\left.-\frac{x \cos nx}{n}\right|_0^{\pi} + \frac{1}{n}\int_0^{\pi} \cos nx\,dx\right] = \frac{4\pi\cos n\pi}{n^2\pi} = \frac{4(-1)^n}{n^2} \end{aligned}$$
>
> 故所求傅里叶级数为：
>
> $$f(x) \sim \frac{\pi^2}{3} + \sum_{n=1}^{\infty} \frac{4(-1)^n}{n^2}\cos nx$$

- **收敛定理**
  - 若 $f(x)$ 在 $[-l, l]$ 上满足：
    - $f(x)$ 连续或只有有限个第一类间断点
    - $f(x)$ 只有有限个极值点
  - 则傅里叶级数的和函数收敛于 $f(x)$，在间断点和端点处收敛于 $\dfrac{1}{2}\left[f(x^-) + f(x^+)\right]$

> [!NOTE] 【例】有以 $2\pi$ 为周期的函数 $f(x) = \begin{cases} x + 3, & 0 \le x \le \pi \\ 1 - x, & -\pi < x < 0 \end{cases}$，设 $S(x)$ 为 $f(x)$ 的傅里叶级数的和函数，求 $S(2\pi),\ S(5\pi/2),\ S(9\pi)$
> **解：**
>
> $S(x)$ 以 $2\pi$ 为周期，且满足狄利克雷收敛定理条件：
>
> 1. $x = 2\pi \equiv 0 \pmod{2\pi}$ 为第一类间断点：
>
>    $$S(2\pi) = S(0) = \frac{1}{2}\left[f(0^-) + f(0^+)\right] = \frac{1}{2}(1 + 3) = 2$$
>
> 2. $x = \frac{5\pi}{2} \equiv \frac{\pi}{2} \pmod{2\pi}$ 为连续点：
>
>    $$S\left(\frac{5\pi}{2}\right) = S\left(\frac{\pi}{2}\right) = \frac{\pi}{2} + 3$$
>
> 3. $x = 9\pi \equiv \pi \pmod{2\pi}$ 为周期端点（由周期性 $f(\pi^+) = f(-\pi^+)$）：
>
>    $$S(9\pi) = S(\pi) = \frac{1}{2}\left[f(\pi^-) + f(-\pi^+)\right] = \frac{1}{2}\left[(\pi + 3) + (1 + \pi)\right] = \pi + 2$$

> [!NOTE] 【例】前面已求出 $f(x) = x^2\ (-\pi \le x < \pi)$ 的傅里叶级数为 $f(x) \sim \dfrac{\pi^2}{3} + 4\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2}\cos nx$，据此求 $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2}$ 和 $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$
> **解：**
>
> $f(x) = x^2$ 在 $(-\pi, \pi)$ 连续且周期延拓后在端点 $x = \pm\pi$ 处左右极限均为 $\pi^2$（仍连续）。
>
> 1. 令 $x = 0$（$\cos 0 = 1$）：
>
>    $$0 = S(0) = \frac{\pi^2}{3} + 4\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2} \implies \sum_{n=1}^{\infty} \frac{(-1)^n}{n^2} = -\frac{\pi^2}{12}$$
>
> 2. 令 $x = \pi$（$\cos n\pi = (-1)^n$，故 $(-1)^n \cos n\pi = 1$）：
>
>    $$\pi^2 = \frac{1}{2}\left[f(\pi^-) + f(-\pi^+)\right] = S(\pi) = \frac{\pi^2}{3} + 4\sum_{n=1}^{\infty} \frac{1}{n^2} \implies \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}$$

- **定义在 $[0, l]$ 上函数的傅里叶级数** $f(x) \sim \dfrac{a_0}{2} + \displaystyle\sum_{n=1}^{\infty}\left(a_n \cos\frac{n\pi x}{l} + b_n \sin\frac{n\pi x}{l}\right)$
  - 余弦级数：对 $f(x)$ 先做偶延拓，再做周期延拓 $a_0 = \dfrac{2}{l}\displaystyle\int_0^l f(x)\,dx$，$a_n = \dfrac{2}{l}\displaystyle\int_0^l f(x)\cos\frac{n\pi x}{l}\,dx$，$b_n = 0$
  - 正弦级数：对 $f(x)$ 先做奇延拓，再做周期延拓 $a_0 = a_n = 0$，$b_n = \dfrac{2}{l}\displaystyle\int_0^l f(x)\sin\frac{n\pi x}{l}\,dx$

> [!NOTE] 【例】将 $f(x) = x + 1,\ 0 \le x \le \pi$ 展开成正弦级数和余弦级数。
> **解：**
>
> 这里 $l = \pi$。
>
> 1. **正弦级数**（奇延拓，$a_0 = a_n = 0$）：
>
>    $$\begin{aligned} b_n &= \frac{2}{\pi}\int_0^{\pi} (x + 1)\sin nx\,dx \\ &= \frac{2}{\pi}\left[\left.-\frac{(x + 1)\cos nx}{n}\right|_0^{\pi} + \frac{1}{n}\int_0^{\pi} \cos nx\,dx\right] \\ &= \frac{2}{n\pi}\left[1 - (\pi + 1)(-1)^n\right] \end{aligned}$$
>
>    故正弦级数为：$f(x) \sim \displaystyle\sum_{n=1}^{\infty} \frac{2}{n\pi}\left[1 - (\pi + 1)(-1)^n\right]\sin nx$（在 $(0, \pi)$ 内收敛于 $x + 1$，在 $x = 0, \pi$ 处收敛于 $0$）。
>
> 2. **余弦级数**（偶延拓，$b_n = 0$）：
>
>    $$a_0 = \frac{2}{\pi}\int_0^{\pi} (x + 1)\,dx = \frac{2}{\pi}\left(\frac{\pi^2}{2} + \pi\right) = \pi + 2 \implies \frac{a_0}{2} = \frac{\pi}{2} + 1$$
>
>    $$\begin{aligned} a_n &= \frac{2}{\pi}\int_0^{\pi} (x + 1)\cos nx\,dx \\ &= \frac{2}{\pi}\left[\left.\frac{(x + 1)\sin nx}{n}\right|_0^{\pi} - \frac{1}{n}\int_0^{\pi} \sin nx\,dx\right] \\ &= \frac{2}{\pi}\left[\left.\frac{\cos nx}{n^2}\right|_0^{\pi}\right] = \frac{2}{n^2\pi}\left[(-1)^n - 1\right] \end{aligned}$$
>
>    故余弦级数为：$f(x) \sim \dfrac{\pi}{2} + 1 + \displaystyle\sum_{n=1}^{\infty} \frac{2}{n^2\pi}\left[(-1)^n - 1\right]\cos nx$（在 $[0, \pi]$ 上处处收敛于 $x + 1$；也可只保留奇数项 $n = 2k - 1$，系数为 $-\dfrac{4}{(2k-1)^2\pi}$）。

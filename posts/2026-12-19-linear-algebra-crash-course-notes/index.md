---
title: "《线性代数》3 小时突击课笔记：行列式、矩阵、线性方程组与向量组"
date: 2026-12-19
category: "学习"
description: "整理自 B 站《线性代数》3 小时突击课（BV1kW421F7U3）22 页手写笔记，完整覆盖行列式、矩阵、线性方程组与向量组四大模块，全部例题经 SymPy 验算并附手写笔误校注。"
---

本文整理自 `BV1kW421F7U3`《线性代数》3 小时突击课的 22 页手写笔记，保留原笔记的章节脉络与全部例题（以虚线框 `> [!NOTE]` 呈现）。全部数值与符号推导均已逐题验算，对原手写稿中发现的少量笔误或省略条件均在相应位置给出了简短校注，文末附集中校对表。

> [!NOTE] 说明
> 原手写扫描版 PDF（22 页，约 169.3 MB）超出仓库附件建议上限，本文仅收录排版与验算后的纯 Markdown + LaTeX 笔记，未随仓库附带原文件。

---

## 第 1 课：行列式

### 1.1 行列式的概念

- **逆序数**：将 $1 \sim n$ 进行排列，枚举每对数字；若大数在小数前面，则出现一个逆序，逆序的总数量称为逆序数，记作 $\tau(\cdot)$。
- 根据逆序数的奇偶性，排列分为**奇排列**与**偶排列**。

> [!NOTE] [例] $2\,3\,5\,4\,1$ 是奇排列还是偶排列？
> 逐对枚举前面的数与后面的数（括号标出构成逆序的数字对）：
>
> - $2$ 与后面：$(2, 3)$、$(2, 5)$、$(2, 4)$、**$(2, 1)$**
> - $3$ 与后面：$(3, 5)$、$(3, 4)$、**$(3, 1)$**
> - $5$ 与后面：**$(5, 4)$**、**$(5, 1)$**
> - $4$ 与后面：**$(4, 1)$**
>
> 共 $5$ 个逆序，即 $\tau(2\,3\,5\,4\,1) = 5$，因此是**奇排列**。

- **行列式**：$n \times n$ 的数表，运算结果是一个数。
- **按定义求行列式的步骤**：
  1. 从每一行当中取出一个元素，所有元素都不同列，求出乘积；
  2. 分析列标排列的逆序数：奇排列加负号，偶排列加正号；
  3. 把所有情况求和，即为行列式的值。

> [!NOTE] [例] 求下列三阶行列式
> $$
> \begin{vmatrix}
> 1 & 4 & 7 \\
> 2 & 5 & 8 \\
> 3 & 6 & 9
> \end{vmatrix}
> $$
>
> 按列标排列与逆序数展开（奇排列取负号，偶排列取正号）：
>
> $$
> \begin{aligned}
> 1\,2\,3 \ (\tau=0,\ +) &\implies 1 \times 5 \times 9 = +45 \\
> 1\,3\,2 \ (\tau=1,\ -) &\implies 1 \times 8 \times 6 = -48 \\
> 2\,1\,3 \ (\tau=1,\ -) &\implies 4 \times 2 \times 9 = -72 \\
> 2\,3\,1 \ (\tau=2,\ +) &\implies 4 \times 8 \times 3 = +96 \\
> 3\,1\,2 \ (\tau=2,\ +) &\implies 7 \times 2 \times 6 = +84 \\
> 3\,2\,1 \ (\tau=3,\ -) &\implies 7 \times 5 \times 3 = -105
> \end{aligned}
> $$
>
> 全部求和：$45 - 48 - 72 + 96 + 84 - 105 = 0$。

- **二阶行列式直接计算**：

$$
\begin{vmatrix}
a & b \\
c & d
\end{vmatrix} = ad - bc
$$

> [!NOTE] [例] 求下列二阶行列式
> $$
> \begin{vmatrix}
> \cos\theta & \sin\theta \\
> -\sin\theta & \cos\theta
> \end{vmatrix} = \cos^2\theta + \sin^2\theta = 1
> $$

- **遍地是零的行列式**可以直接用定义计算，只保留乘积非零的排列。

> [!NOTE] [例] 求下列四阶行列式
> $$
> \begin{vmatrix}
> 1 & 2 & 0 & 0 \\
> 0 & 3 & 4 & 0 \\
> 0 & 0 & 5 & 6 \\
> 7 & 0 & 0 & 8
> \end{vmatrix}
> $$
>
> 只有两组取法不含零元素：
>
> $$
> \begin{aligned}
> 1\,2\,3\,4 \ (\tau=0,\ +) &\implies 1 \times 3 \times 5 \times 8 = +120 \\
> 2\,3\,4\,1 \ (\tau=3,\ -) &\implies -(2 \times 4 \times 6 \times 7) = -336
> \end{aligned}
> $$
>
> 求和得 $120 - 336 = -216$。

- **对角与三角行列式**：值等于主对角线元素的乘积。
  - 主对角线**下面**全是零，称为**上三角行列式**；
  - 主对角线**上面**全是零，称为**下三角行列式**；
  - 除了主对角线之外全是零，称为**对角行列式**。

### 1.2 行列式的性质

| 序号 | 性质名称 | 内容说明（对列同样成立） |
| :---: | :--- | :--- |
| 1 | **转置不变** | 将行列调换位置，行列式的值不变。 |
| 2 | **逐行保数乘** | 若某一行有公因数，可以提到行列式外面。 |
| 3 | **逐行保加** | 若将某一行拆成两个数的和，可据此拆成两个行列式的和。 |
| 4 | **交错性** | 交换行列式的任意两行或两列，行列式的值变成相反数。 |
| 5 | **倍加不变** | 把任意一行乘以任意数加到另一行上，行列式的值不变。 |
| 6 | **同比例化零** | 如果有两行成比例（含相等或存在全零行），整个行列式为 $0$。 |

- **打洞法计算行列式**：主要利用**倍加不变**对主对角线下方“打洞”，化为上三角行列式计算；过程中还常配合**逐行保数乘**与**交错性**简化数字。

> [!NOTE] [例] 求下列四阶行列式
> $$
> \begin{aligned}
> \begin{vmatrix}
> 3 & 0 & 6 & 3 \\
> 2 & 3 & 5 & 7 \\
> 2 & 6 & 4 & 0 \\
> 0 & 6 & 1 & 5
> \end{vmatrix}
> &= 3 \times 2 \begin{vmatrix}
> 1 & 0 & 2 & 1 \\
> 2 & 3 & 5 & 7 \\
> 1 & 3 & 2 & 0 \\
> 0 & 6 & 1 & 5
> \end{vmatrix}
> = 3 \times 2 \times 3 \begin{vmatrix}
> 1 & 0 & 2 & 1 \\
> 2 & 1 & 5 & 7 \\
> 1 & 1 & 2 & 0 \\
> 0 & 2 & 1 & 5
> \end{vmatrix} \\
> &= 18 \begin{vmatrix}
> 1 & 0 & 2 & 1 \\
> 0 & 1 & 1 & 5 \\
> 0 & 1 & 0 & -1 \\
> 0 & 2 & 1 & 5
> \end{vmatrix}
> = 18 \begin{vmatrix}
> 1 & 0 & 2 & 1 \\
> 0 & 1 & 1 & 5 \\
> 0 & 0 & -1 & -6 \\
> 0 & 0 & -1 & -5
> \end{vmatrix} \\
> &= 18 \begin{vmatrix}
> 1 & 0 & 2 & 1 \\
> 0 & 1 & 1 & 5 \\
> 0 & 0 & 1 & 6 \\
> 0 & 0 & 1 & 5
> \end{vmatrix}
> = 18 \begin{vmatrix}
> 1 & 0 & 2 & 1 \\
> 0 & 1 & 1 & 5 \\
> 0 & 0 & 1 & 6 \\
> 0 & 0 & 0 & -1
> \end{vmatrix}
> = 18 \times (-1) = -18
> \end{aligned}
> $$
>
> *注*：最后两步分别对第 3、4 行同时乘 $-1$，负号成对抵消，故外层系数保持 $18$。

- **小技巧（行和相等型）**：如果每一行的元素之和都相等，可以把所有列都加到第 1 列，再提取公因数。

> [!NOTE] [例] 求下列三阶行列式
> $$
> \begin{aligned}
> \begin{vmatrix}
> 123 & 122 & 124 \\
> 124 & 123 & 122 \\
> 122 & 124 & 123
> \end{vmatrix}
> &= \begin{vmatrix}
> 369 & 122 & 124 \\
> 369 & 123 & 122 \\
> 369 & 124 & 123
> \end{vmatrix}
> = 369 \begin{vmatrix}
> 1 & 122 & 124 \\
> 1 & 123 & 122 \\
> 1 & 124 & 123
> \end{vmatrix} \\
> &= 369 \begin{vmatrix}
> 1 & 122 & 124 \\
> 0 & 1 & -2 \\
> 0 & 2 & -1
> \end{vmatrix}
> = 369 \begin{vmatrix}
> 1 & 122 & 124 \\
> 0 & 1 & -2 \\
> 0 & 0 & 3
> \end{vmatrix} \\
> &= 369 \times (1 \times 1 \times 3) = 1107
> \end{aligned}
> $$

### 1.3 行列式展开定理

- **余子式与代数余子式**：对于元素 $a_{ij}$，把第 $i$ 行、第 $j$ 列元素去掉，剩下的行列式称为它的**余子式** $M_{ij}$；
- $A_{ij} = (-1)^{i+j} M_{ij}$ 称为它的**代数余子式**。

> [!NOTE] [例] 对于下列行列式，求余子式 $M_{23}$ 和代数余子式 $A_{23}$
> $$
> \begin{vmatrix}
> 1 & 2 & 0 & 1 \\
> -1 & 3 & -1 & -1 \\
> -1 & 0 & 2 & 1 \\
> 3 & -1 & 0 & 1
> \end{vmatrix}
> $$
>
> 划去第 2 行与第 3 列，得：
>
> $$
> \begin{aligned}
> M_{23} &= \begin{vmatrix}
> 1 & 2 & 1 \\
> -1 & 0 & 1 \\
> 3 & -1 & 1
> \end{vmatrix}
> = \begin{vmatrix}
> 1 & 2 & 1 \\
> 0 & 2 & 2 \\
> 0 & -7 & -2
> \end{vmatrix} \\
> &= (-2) \begin{vmatrix}
> 1 & 2 & 1 \\
> 0 & 1 & 1 \\
> 0 & 7 & 2
> \end{vmatrix}
> = (-2) \begin{vmatrix}
> 1 & 2 & 1 \\
> 0 & 1 & 1 \\
> 0 & 0 & -5
> \end{vmatrix}
> = (-2) \times \bigl(1 \times 1 \times (-5)\bigr) = 10
> \end{aligned}
> $$
>
> 因此 $A_{23} = (-1)^{2+3} M_{23} = -10$。

- **行列式展开定理**：
  - $n$ 阶行列式等于它任意一行的所有元素与对应代数余子式的乘积之和：

    $$
    D = a_{i1}A_{i1} + a_{i2}A_{i2} + \dots + a_{in}A_{in}
    $$

  - 如果把某一行的代数余子式乘到另一行元素上求和（$k \neq i$），结果为零：

    $$
    a_{k1}A_{i1} + a_{k2}A_{i2} + \dots + a_{kn}A_{in} = 0
    $$
  - *注*：以上两条按任意一列展开同样成立。

> [!NOTE] [例] 对于下列行列式，（1）按第 3 列展开，并求值；（2）求第 2 行元素余子式的和
> $$
> \begin{vmatrix}
> 2 & -5 & 1 \\
> -3 & 7 & -1 \\
> 5 & -9 & 2
> \end{vmatrix}
> $$
>
> **(1)** 按第 3 列展开：
>
> $$
> \begin{aligned}
> \text{原式} &= 1 \times (-1)^{1+3} \begin{vmatrix} -3 & 7 \\ 5 & -9 \end{vmatrix}
> + (-1) \times (-1)^{2+3} \begin{vmatrix} 2 & -5 \\ 5 & -9 \end{vmatrix}
> + 2 \times (-1)^{3+3} \begin{vmatrix} 2 & -5 \\ -3 & 7 \end{vmatrix} \\
> &= (27 - 35) + (-18 + 25) + 2 \times (14 - 15) \\
> &= (-8) + 7 + (-2) = -3
> \end{aligned}
> $$
>
> **(2)** 求 $M_{21} + M_{22} + M_{23}$：
>
> - **方法一（转化为代数余子式并替换行）**：
>   $$
>   \begin{aligned}
>   M_{21} + M_{22} + M_{23} &= -A_{21} + A_{22} - A_{23}
>   = \begin{vmatrix} 2 & -5 & 1 \\ -1 & 1 & -1 \\ 5 & -9 & 2 \end{vmatrix} \\
>   &= \begin{vmatrix} -3 & -5 & -4 \\ 0 & 1 & 0 \\ -4 & -9 & -7 \end{vmatrix}
>   = \begin{vmatrix} -3 & -4 \\ -4 & -7 \end{vmatrix} = 21 - 16 = 5
>   \end{aligned}
>   $$
> - **方法二（直接计算各余子式）**：
>   $$
>   \begin{aligned}
>   M_{21} + M_{22} + M_{23} &= \begin{vmatrix} -5 & 1 \\ -9 & 2 \end{vmatrix}
>   + \begin{vmatrix} 2 & 1 \\ 5 & 2 \end{vmatrix}
>   + \begin{vmatrix} 2 & -5 \\ 5 & -9 \end{vmatrix} \\
>   &= (-10 + 9) + (4 - 5) + (-18 + 25) = 5
>   \end{aligned}
>   $$

### 1.4 行列式的其他计算方法

- **范德蒙行列式**：

$$
\begin{vmatrix}
1 & 1 & 1 & \cdots & 1 \\
a_1 & a_2 & a_3 & \cdots & a_n \\
a_1^2 & a_2^2 & a_3^2 & \cdots & a_n^2 \\
\vdots & \vdots & \vdots & \ddots & \vdots \\
a_1^{n-1} & a_2^{n-1} & a_3^{n-1} & \cdots & a_n^{n-1}
\end{vmatrix}
= \prod_{1 \le i < j \le n} (a_j - a_i)
$$

> [!NOTE] [例] 求下列行列式
> $$
> \begin{vmatrix}
> 1 & 1 & 1 \\
> -1 & 2 & 3 \\
> 1 & 4 & 9
> \end{vmatrix}
> $$
>
> - **方法一（范德蒙公式）**：$[2 - (-1)][3 - (-1)](3 - 2) = 3 \times 4 \times 1 = 12$。
> - **方法二（打洞法）**：
>   $$
>   \text{原式} = \begin{vmatrix}
>   1 & 1 & 1 \\
>   0 & 3 & 4 \\
>   0 & 3 & 8
>   \end{vmatrix}
>   = \begin{vmatrix}
>   1 & 1 & 1 \\
>   0 & 3 & 4 \\
>   0 & 0 & 4
>   \end{vmatrix} = 3 \times 4 = 12
>   $$

- **分块行列式**（要求 $A$、$B$ 均为方阵）：

$$
\begin{vmatrix}
A & O \\
C & B
\end{vmatrix}
=
\begin{vmatrix}
A & C \\
O & B
\end{vmatrix}
= |A| \cdot |B|
$$

> [!NOTE] [例] 求下列行列式
> $$
> \begin{vmatrix}
> 1 & 0 & 0 & 2 \\
> 0 & 3 & 4 & 0 \\
> 0 & 5 & 6 & 0 \\
> 7 & 0 & 0 & 8
> \end{vmatrix}
> \xrightarrow{c_2 \leftrightarrow c_4}
> -\begin{vmatrix}
> 1 & 2 & 0 & 0 \\
> 0 & 0 & 4 & 3 \\
> 0 & 0 & 6 & 5 \\
> 7 & 8 & 0 & 0
> \end{vmatrix}
> \xrightarrow{r_1 \leftrightarrow r_3}
> \begin{vmatrix}
> 0 & 0 & 6 & 5 \\
> 0 & 0 & 4 & 3 \\
> 1 & 2 & 0 & 0 \\
> 7 & 8 & 0 & 0
> \end{vmatrix}
> = \begin{vmatrix} 1 & 2 \\ 7 & 8 \end{vmatrix} \times \begin{vmatrix} 6 & 5 \\ 4 & 3 \end{vmatrix}
> = (8 - 14)(18 - 20) = (-6)(-2) = 12
> $$
>
> *校注*：两次对换 $c_2 \leftrightarrow c_4$ 与 $r_1 \leftrightarrow r_3$ 的符号 $(-1)(-1) = +1$ 相互抵消；副对角分块行列式一般公式为 $\begin{vmatrix} O & B \\ A & O \end{vmatrix} = (-1)^{mn} |A|\,|B|$（其中 $A$ 为 $m$ 阶、$B$ 为 $n$ 阶），本题 $m = n = 2$ 故 $(-1)^4 = +1$。

---

## 第 2 课：矩阵

### 2.1 矩阵的概念与运算

- 由 $m \times n$ 个数排列成的矩形数表称为**矩阵**，记为 $A_{m \times n} = (a_{ij})_{m \times n}$。
- 形状相同（行数和列数都相同）且对应元素都相等的矩阵才相等。
- 行列式本质是一种运算，结果是一个**数**；矩阵是一个**数表**。

#### 特殊矩阵

- **方阵**：行数与列数相等的矩阵。只有方阵有对应的行列式。
- **向量**：只有 $1$ 行的矩阵称为行矩阵（行向量）；只有 $1$ 列的矩阵称为列矩阵（列向量）。
- **零矩阵**：所有元素都为 $0$，记为 $O$ 或 $O_{m \times n}$。注意：形状不同的零矩阵并不相等。
- **三角矩阵与对角矩阵**（针对方阵）：
  - 上三角矩阵：主对角线左下方元素都是 $0$；
  - 下三角矩阵：主对角线右上方元素都是 $0$；
  - 对角矩阵：主对角线以外元素都是 $0$，记为 $\mathrm{diag}(a_{11}, a_{22}, \dots, a_{nn})$。
- **单位矩阵 $I_n$（或 $E$）**：主对角线元素全是 $1$ 的对角矩阵。
- **数量矩阵**：主对角线元素都相等的对角矩阵。

#### 线性运算与矩阵乘法

- **同型矩阵的线性运算**：
  1. 矩阵的加法、减法、负矩阵：对应元素加减；
  2. 数乘：所有元素都乘以这个数。
- **矩阵乘法**：要求前矩阵列数等于后矩阵行数，$A_{m \times n} \times B_{n \times p} = C_{m \times p}$。

> [!NOTE] [例] 设矩阵 $A$、$B$ 如下，分别求 $AB$ 和 $BA$
> 1. $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$，$B = \begin{bmatrix} 5 & 6 \\ 7 & 8 \end{bmatrix}$：
>
>    $$
>    AB = \begin{bmatrix} 19 & 22 \\ 43 & 50 \end{bmatrix}, \qquad BA = \begin{bmatrix} 23 & 34 \\ 31 & 46 \end{bmatrix}
>    $$
>
> 2. $A = \begin{bmatrix} 1 & 2 & 3 \end{bmatrix}$，$B = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}$：
>
>    $$
>    AB = \begin{bmatrix} 14 \end{bmatrix}, \qquad BA = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 3 & 6 & 9 \end{bmatrix}
>    $$

- **矩阵乘法的性质**：
  - 零元：$AO = OA = O$
  - 单位元：$AI = IA = A$
  - 分配律：$(A + B)C = AC + BC$，$A(B + C) = AB + AC$
  - 结合律：$(AB)C = A(BC)$
- **矩阵乘法的反直觉特点**：
  - **没有交换律**：一般 $AB \neq BA$，甚至 $BA$ 可能不可乘；若 $AB = BA$，则称 $A$、$B$ 可交换。
  - **没有消去律**：$AC = BC$（$C \neq O$）不意味着 $A = B$。
  - **可能有零因子**：$AB = O$ 不意味着 $A = O$ 或 $B = O$。

> [!NOTE] [例] 若 $A$、$B$ 是 $n$ 阶方阵，判断下列命题是否成立
> - $(A + B)^2 = A^2 + 2AB + B^2$：**不成立**，因为 $(A + B)^2 = A^2 + AB + BA + B^2$，一般 $AB \neq BA$。
> - $(A + B)(A - B) = A^2 - B^2$：**不成立**，因为 $(A + B)(A - B) = A^2 - AB + BA - B^2$，一般 $AB \neq BA$。
> - 若 $A^2 = A$，则 $A = I$ 或 $A = O$：**不成立**，因为 $A^2 - A = A(A - I) = O$ 并不意味着 $A = O$ 或 $A = I$。

#### 矩阵的幂与转置

- **矩阵的幂**：只有 $A$ 为方阵时才有 $A^k$（$k$ 个 $A$ 相乘）；矩阵多项式 $f(A) = a_n A^n + \dots + a_1 A + a_0 I$。
- 幂的性质：$A^0 = I$，$A^k A^l = A^{k+l}$，$(A^k)^l = A^{kl}$，但一般 $(AB)^k \neq A^k B^k$。
- **矩阵的转置**：将行列互换记为 $A^T$，满足：

  $$
  (A^T)^T = A, \quad (A + B)^T = A^T + B^T, \quad (kA)^T = kA^T, \quad (AB)^T = B^T A^T
  $$
- **对称矩阵与反对称矩阵**：
  - 对称矩阵：$A^T = A$；
  - 反对称矩阵：$A^T = -A$（主对角线元素必然都是 $0$）；
  - 若 $A$、$B$ 是同阶对称（或反对称）矩阵，则 $A + B$、$kA$ 也是，但 $AB$ 不一定是。

> [!NOTE] [例] 证明：（1）$AA^T$ 是对称矩阵；（2）若 $A$ 是对称矩阵，则 $P^T A P$ 是对称矩阵
> **(1)** $(AA^T)^T = (A^T)^T A^T = AA^T$，故 $AA^T$ 是对称矩阵。
>
> **(2)** $(P^T A P)^T = [P^T (AP)]^T = (AP)^T (P^T)^T = P^T A^T P$。又因 $A^T = A$，故 $(P^T A P)^T = P^T A P$，即 $P^T A P$ 是对称矩阵。

#### 矩阵与行列式的关系

若 $A$ 为 $n$ 阶方阵，则有对应行列式 $|A|$ 或 $\det(A)$：

$$
|kA| = k^n |A|, \qquad |AB| = |A|\,|B|, \qquad |A^k| = |A|^k, \qquad |A^T| = |A|
$$

注意：一般 $|A + B| \neq |A| + |B|$。

*校注*：原手写稿第 7 页将 $|kA| = k^n |A|$ 漏写了行列式竖线写成 $k^n A$，此处已修正。

> [!NOTE] [例] 证明：若 $A$ 是 $n$ 阶反对称矩阵且 $n$ 为奇数，则 $|A| = 0$
> 因为 $A^T = -A$，所以 $|A^T| = |-A| = (-1)^n |A|$。
>
> 又因为 $|A^T| = |A|$ 且 $n$ 为奇数，故 $|A| = -|A|$，从而 $|A| = 0$。

### 2.2 矩阵的逆

- **定义**：若 $A$ 为方阵，且存在方阵 $B$ 使得 $AB = BA = I$，则称 $A$ **可逆**，$B$ 是 $A$ 的逆矩阵，记作 $A^{-1}$。

> [!NOTE] [例] 已知 $A^2 + 4A + 2I = O$，求 $A + I$ 和 $A + 2I$ 的逆矩阵
> - $(A + I)(A + 3I) = A^2 + 4A + 3I = (A^2 + 4A + 2I) + I = I$，所以 $(A + I)^{-1} = A + 3I$。
> - $(A + 2I)(A + 2I) = A^2 + 4A + 4I = (A^2 + 4A + 2I) + 2I = 2I$，两边同乘 $\frac{1}{2}$ 得 $(A + 2I)\left(\frac{A}{2} + I\right) = I$，所以 $(A + 2I)^{-1} = \frac{A}{2} + I$。

- **逆矩阵的性质**（与转置性质非常相似）：
  - 若 $A$ 可逆，则逆矩阵唯一；
  - $(A^{-1})^{-1} = A$；
  - $(AB)^{-1} = B^{-1} A^{-1}$；
  - $(A^T)^{-1} = (A^{-1})^T$；
  - $(kA)^{-1} = k^{-1} A^{-1}$（$k \neq 0$）；
  - $|A^{-1}| = |A|^{-1}$。
- **求逆矩阵的三种常用方法**：待定系数法、伴随矩阵法、初等变换法。

#### 伴随矩阵

- 由 $n$ 阶方阵各元素的**代数余子式**构成的矩阵的**转置**称为伴随矩阵 $A^*$，满足：

  $$
  AA^* = A^*A = |A|I
  $$

- 矩阵可逆等价于 $|A| \neq 0$，且逆矩阵公式为：

  $$
  A^{-1} = \frac{A^*}{|A|}
  $$

- **伴随矩阵的性质**（后式要求 $A$ 可逆）：

  $$
  |A^*| = |A|^{n-1}, \qquad (A^T)^* = (A^*)^T, \qquad (A^{-1})^* = (A^*)^{-1}
  $$
- **常用速算公式**：
  - 对角矩阵：$\mathrm{diag}(x_{11}, x_{22}, \dots, x_{nn})^{-1} = \mathrm{diag}\!\left(\frac{1}{x_{11}}, \frac{1}{x_{22}}, \dots, \frac{1}{x_{nn}}\right)$（各 $x_{ii} \neq 0$）；
  - 二阶矩阵：$\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$（$ad - bc \neq 0$）。

> [!NOTE] [例] 若 $A$、$B$ 均为 $n$ 阶方阵，且 $AB$ 可逆，求证 $A$、$B$ 都可逆
> 因为 $AB$ 可逆，所以 $|AB| \neq 0$。由 $|AB| = |A|\,|B|$ 知 $|A| \neq 0$ 且 $|B| \neq 0$，故 $A$、$B$ 都可逆。

> [!NOTE] [例] 已知 $A$ 为三阶方阵，$|A| = \frac{1}{2}$，$A^*$ 是 $A$ 的伴随矩阵，求 $|4A^* + (2A)^{-1}|$
> 由 $AA^* = |A|I$ 左乘 $A^{-1}$ 得 $A^* = |A| A^{-1} = \frac{1}{2} A^{-1}$。又 $(2A)^{-1} = \frac{1}{2} A^{-1}$，代入得：
>
> $$
> \left|4A^* + (2A)^{-1}\right|
> = \left|2A^{-1} + \frac{1}{2}A^{-1}\right|
> = \left|\frac{5}{2}A^{-1}\right|
> = \left(\frac{5}{2}\right)^3 |A^{-1}|
> = \frac{125}{8} \times |A|^{-1}
> = \frac{125}{8} \times 2
> = \frac{125}{4}
> $$
>
> *校注*：原手写稿第 9 页中间两处把 $|A^{-1}|$ 漏写了行列式竖线写成 $A^{-1}$，且第 2 行加号两侧项次顺序写为 $\frac{1}{2}A^{-1} + 2A^{-1}$，最终结果 $\frac{125}{4}$ 正确。

> [!NOTE] [例] 已知 $A$ 的伴随矩阵 $A^* = \mathrm{diag}(1, 1, 1, 8)$，求矩阵 $A$
> 由 $A A^* = |A| I$ 得 $A = |A| (A^*)^{-1}$。
>
> - 因为 $n = 4$，$|A^*| = |A|^{n-1} = |A|^3 = 8$，所以（在实数域内）$|A| = 2$；
> - $(A^*)^{-1} = \mathrm{diag}\!\left(1, 1, 1, \frac{1}{8}\right)$；
> - 故 $A = 2 \cdot \mathrm{diag}\!\left(1, 1, 1, \frac{1}{8}\right) = \mathrm{diag}\!\left(2, 2, 2, \frac{1}{4}\right)$。
>
> *校注*：原手写稿第 9 页末两行省略了 $\mathrm{diag}$ 记号，此处已补齐。

### 2.3 矩阵的初等变换

矩阵的 3 种初等行变换（初等列变换同理）：

1. **对换**：交换第 $i$、$j$ 两行的位置；
2. **倍乘**：将第 $i$ 行乘以非零常数 $c$（$c \neq 0$）；
3. **倍加**：将第 $i$ 行的 $k$ 倍加到第 $j$ 行。

**初等变换与初等矩阵的关系（左行右列）**：左乘初等矩阵相当于初等**行**变换，右乘初等矩阵相当于初等**列**变换。

### 2.4 利用初等变换求逆矩阵

*(原手写稿小节号为 `2.4 矩阵的逆`)*

- 对增广矩阵 $[A \mid I]$ 进行初等**行**变换，把左边化为 $I$，右边即为 $A^{-1}$：$[A \mid I] \to [I \mid A^{-1}]$。若变换中出现全零行，则 $A$ 不可逆。
- 推广：
  - $[A \mid B] \xrightarrow{\text{初等行变换}} [I \mid A^{-1}B]$；
  - $\begin{bmatrix} A \\ \hline B \end{bmatrix} \xrightarrow{\text{初等列变换}} \begin{bmatrix} I \\ \hline BA^{-1} \end{bmatrix}$。

> [!NOTE] [例] 判断下列矩阵是否可逆，若可逆则求出逆矩阵
> $$
> A = \begin{bmatrix} 1 & 2 & 3 \\ 1 & 3 & 3 \\ 2 & 4 & 3 \end{bmatrix}
> $$
>
> 对 $[A \mid I]$ 作初等行变换：
>
> $$
> \begin{aligned}
> \left[\begin{array}{ccc|ccc}
> 1 & 2 & 3 & 1 & 0 & 0 \\
> 1 & 3 & 3 & 0 & 1 & 0 \\
> 2 & 4 & 3 & 0 & 0 & 1
> \end{array}\right]
> &\longrightarrow
> \left[\begin{array}{ccc|ccc}
> 1 & 2 & 3 & 1 & 0 & 0 \\
> 0 & 1 & 0 & -1 & 1 & 0 \\
> 0 & 0 & -3 & -2 & 0 & 1
> \end{array}\right] \\
> &\longrightarrow
> \left[\begin{array}{ccc|ccc}
> 1 & 2 & 3 & 1 & 0 & 0 \\
> 0 & 1 & 0 & -1 & 1 & 0 \\
> 0 & 0 & 1 & \frac{2}{3} & 0 & -\frac{1}{3}
> \end{array}\right] \\
> &\longrightarrow
> \left[\begin{array}{ccc|ccc}
> 1 & 2 & 0 & -1 & 0 & 1 \\
> 0 & 1 & 0 & -1 & 1 & 0 \\
> 0 & 0 & 1 & \frac{2}{3} & 0 & -\frac{1}{3}
> \end{array}\right]
> \longrightarrow
> \left[\begin{array}{ccc|ccc}
> 1 & 0 & 0 & 1 & -2 & 1 \\
> 0 & 1 & 0 & -1 & 1 & 0 \\
> 0 & 0 & 1 & \frac{2}{3} & 0 & -\frac{1}{3}
> \end{array}\right]
> \end{aligned}
> $$
>
> 综上，$A$ 可逆且 $A^{-1} = \begin{bmatrix} 1 & -2 & 1 \\ -1 & 1 & 0 \\ \frac{2}{3} & 0 & -\frac{1}{3} \end{bmatrix}$。

> [!NOTE] [例] 已知矩阵 $A$ 满足 $AB = A + 2B$，求矩阵 $B$
> $$
> A = \begin{bmatrix} 0 & 3 & 3 \\ 1 & 1 & 0 \\ -1 & 2 & 3 \end{bmatrix}
> $$
>
> 移项得 $AB - 2B = A \implies (A - 2I)B = A \implies B = (A - 2I)^{-1}A$（**消去左侧矩阵只能用“左乘”**）。
>
> 其中 $A - 2I = \begin{bmatrix} -2 & 3 & 3 \\ 1 & -1 & 0 \\ -1 & 2 & 1 \end{bmatrix}$，对 $[A - 2I \mid A]$ 作初等行变换：
>
> $$
> \left[\begin{array}{ccc|ccc}
> -2 & 3 & 3 & 0 & 3 & 3 \\
> 1 & -1 & 0 & 1 & 1 & 0 \\
> -1 & 2 & 1 & -1 & 2 & 3
> \end{array}\right]
> \longrightarrow
> \left[\begin{array}{ccc|ccc}
> 1 & 0 & 0 & 0 & 3 & 3 \\
> 0 & 1 & 0 & -1 & 2 & 3 \\
> 0 & 0 & 1 & 1 & 1 & 0
> \end{array}\right]
> $$
>
> 故 $B = \begin{bmatrix} 0 & 3 & 3 \\ -1 & 2 & 3 \\ 1 & 1 & 0 \end{bmatrix}$。

### 2.5 矩阵的秩

- **$k$ 阶子式**：从矩阵 $A$ 中任取 $k$ 行 $k$ 列构成的行列式称为 $A$ 的 $k$ 阶子式。
- **秩的定义**：若存在 $r$ 阶子式不为零，但所有 $r + 1$ 阶子式都为零，则 $r$ 称为矩阵 $A$ 的**秩**，记为 $r(A)$。零矩阵的秩为 $0$。
- **求法**：对矩阵做**初等行变换**化为行阶梯形矩阵，数出非零行的行数（注意区分初等行变换与行列式运算，矩阵倍乘某行不需要向外提系数）。

> [!NOTE] [例] 求矩阵 $A$ 的秩
> $$
> \begin{aligned}
> A &= \begin{bmatrix}
> 1 & 2 & 0 & 3 & 4 \\
> -1 & 2 & -4 & 1 & 0 \\
> 2 & 1 & 3 & -2 & -10 \\
> -2 & 1 & -5 & 1 & 3
> \end{bmatrix}
> \xrightarrow[\substack{r_3 - 2r_1 \\ r_4 + 2r_1}]{r_2 + r_1}
> \begin{bmatrix}
> 1 & 2 & 0 & 3 & 4 \\
> 0 & 4 & -4 & 4 & 4 \\
> 0 & -3 & 3 & -8 & -18 \\
> 0 & 5 & -5 & 7 & 11
> \end{bmatrix}
> \xrightarrow{r_2 \div 4}
> \begin{bmatrix}
> 1 & 2 & 0 & 3 & 4 \\
> 0 & 1 & -1 & 1 & 1 \\
> 0 & -3 & 3 & -8 & -18 \\
> 0 & 5 & -5 & 7 & 11
> \end{bmatrix} \\
> &\xrightarrow[r_4 - 5r_2]{r_3 + 3r_2}
> \begin{bmatrix}
> 1 & 2 & 0 & 3 & 4 \\
> 0 & 1 & -1 & 1 & 1 \\
> 0 & 0 & 0 & -5 & -15 \\
> 0 & 0 & 0 & 2 & 6
> \end{bmatrix}
> \xrightarrow[r_4 \div 2]{r_3 \div (-5)}
> \begin{bmatrix}
> 1 & 2 & 0 & 3 & 4 \\
> 0 & 1 & -1 & 1 & 1 \\
> 0 & 0 & 0 & 1 & 3 \\
> 0 & 0 & 0 & 1 & 3
> \end{bmatrix}
> \xrightarrow{r_4 - r_3}
> \begin{bmatrix}
> 1 & 2 & 0 & 3 & 4 \\
> 0 & 1 & -1 & 1 & 1 \\
> 0 & 0 & 0 & 1 & 3 \\
> 0 & 0 & 0 & 0 & 0
> \end{bmatrix}
> \end{aligned}
> $$
>
> 化为行阶梯形后有 $3$ 个非零行，故 $r(A) = 3$。

> [!NOTE] [例] 讨论当 $k$ 取不同值时，$r(A)$ 的取值
> $$
> \begin{aligned}
> A &= \begin{bmatrix}
> 1 & -2 & 3k \\
> -1 & 2k & -3 \\
> k & -2 & 3
> \end{bmatrix}
> \xrightarrow[r_3 - k r_1]{r_2 + r_1}
> \begin{bmatrix}
> 1 & -2 & 3k \\
> 0 & 2k - 2 & 3k - 3 \\
> 0 & 2k - 2 & 3 - 3k^2
> \end{bmatrix}
> \xrightarrow{r_3 - r_2}
> \begin{bmatrix}
> 1 & -2 & 3k \\
> 0 & 2k - 2 & 3k - 3 \\
> 0 & 0 & -3k^2 - 3k + 6
> \end{bmatrix} \\
> &= \begin{bmatrix}
> 1 & -2 & 3k \\
> 0 & 2(k - 1) & 3(k - 1) \\
> 0 & 0 & -3(k + 2)(k - 1)
> \end{bmatrix}
> \end{aligned}
> $$
>
> 分类讨论：
> - 当 $k = 1$ 时，$r(A) = 1$；
> - 当 $k = -2$ 时，$r(A) = 2$；
> - 当 $k \neq 1$ 且 $k \neq -2$ 时，$r(A) = 3$。

#### 矩阵的秩的性质

- **基本性质**：$0 \le r(A_{m \times n}) \le \min\{m, n\}$。
- **满秩矩阵的性质**：
  - 可逆矩阵满秩 $r(A) = n$；不可逆矩阵不满秩 $r(A) < n$；
  - 初等变换不改变矩阵的秩；乘可逆矩阵不改变矩阵的秩；
  - 左乘列满秩矩阵、右乘行满秩矩阵，不改变矩阵的秩。
- **矩阵运算的秩**：
  - $r(A + B) \le r(A) + r(B)$
  - $r(kA) = r(A)$（$k \neq 0$）
  - $r(A) + r(B) - n \le r(AB) \le \min\{r(A), r(B)\}$（$n$ 为 $A$ 的列数、$B$ 的行数）
  - 若 $AB = O$，则 $r(A) + r(B) \le n$
  - 若 $AB = O$ 且 $A$ 列满秩，则 $B = O$；若 $B$ 行满秩，则 $A = O$
  - $r(A) = r(A^T) = r(AA^T) = r(A^T A)$
  - 对于 $n \ge 2$ 阶方阵，伴随矩阵的秩满足：

$$
r(A^*) = \begin{cases}
n, & r(A) = n \\
1, & r(A) = n - 1 \\
0, & r(A) \le n - 2
\end{cases}
$$

> [!NOTE] [例] 若 $A$ 为 $m \times n$ 矩阵，$B$ 为 $n \times m$ 矩阵，$n > m$，$AB = I_m$，求 $A$ 和 $B$ 的秩
> 由 $r(A) + r(B) - n \le r(AB) \le \min\{r(A), r(B)\}$ 以及 $r(AB) = r(I_m) = m$，得：
>
> $$
> m \le \min\{r(A), r(B)\} \implies r(A) \ge m,\ r(B) \ge m
> $$
>
> 又由 $0 \le r(A) \le \min\{m, n\} = m$ 及 $0 \le r(B) \le \min\{n, m\} = m$，得 $r(A) \le m$ 且 $r(B) \le m$。
>
> 综上，$r(A) = r(B) = m$。

> [!NOTE] [例] 设 $A$ 为 $n$ 阶方阵，$A^2 + A - 2I = O$，求证 $r(I - A) + r(2I + A) = n$
> 1. 由 $A^2 + A - 2I = O$ 得 $(A + 2I)(A - I) = O$，即 $(I - A)(2I + A) = O$。根据 $AB = O \implies r(A) + r(B) \le n$，有：
>
>    $$
>    r(I - A) + r(2I + A) \le n \tag{1}
>    $$
>
> 2. 注意 $(I - A) + (2I + A) = 3I$，且 $r(3I) = n$。由 $r(A) + r(B) \ge r(A + B)$，有：
>
>    $$
>    r(I - A) + r(2I + A) \ge r(3I) = n \tag{2}
>    $$
>
> 综合 (1)(2)，即证得 $r(I - A) + r(2I + A) = n$。
>
> *校注*：原手写稿第 13 页式 (2) 误将 $r(I - A)$ 写成了 $r(I + A)$，此处已修正。

### 2.6 分块矩阵

- **线性运算与乘法**：可以把每个子块看作普通元素进行计算（前提是分块方式匹配可乘）。
- **分块行列式**（$A$、$B$ 均为方阵）：

  $$
  \begin{vmatrix} A & O \\ C & B \end{vmatrix} = \begin{vmatrix} A & C \\ O & B \end{vmatrix} = |A|\,|B|
  $$

- **准对角矩阵的逆**（各对角方阵块 $A_{ii}$ 均可逆）：

  $$
  \mathrm{diag}(A_{11}, \dots, A_{nn})^{-1} = \mathrm{diag}(A_{11}^{-1}, \dots, A_{nn}^{-1})
  $$
- **分块矩阵的秩**：
  - $r\!\left(\begin{bmatrix} A & O \\ O & B \end{bmatrix}\right) = r(A) + r(B)$
  - $r\!\left(\begin{bmatrix} A & O \\ C & B \end{bmatrix}\right) \ge r(A) + r(B)$
  - $\max\{r(A), r(B)\} \le r\!\left(\begin{bmatrix} A & B \end{bmatrix}\right) \le r(A) + r(B)$

---

## 第 3 课：线性方程组

### 3.1 线性方程组的表现形式

1. **普通形式**：
   $$
   \begin{cases}
   a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n = b_1 \\
   a_{21}x_1 + a_{22}x_2 + \dots + a_{2n}x_n = b_2 \\
   \vdots \\
   a_{m1}x_1 + a_{m2}x_2 + \dots + a_{mn}x_n = b_m
   \end{cases}
   $$
   若 $b_1 = b_2 = \dots = b_m = 0$，称为**齐次线性方程组**；否则称为**非齐次线性方程组**。
2. **矩阵形式**：设 $A = (a_{ij})_{m \times n}$，$\vec{x} = (x_1, x_2, \dots, x_n)^T$，$\vec{b} = (b_1, b_2, \dots, b_m)^T$，方程组可化为：

   $$
   A\vec{x} = \vec{b}
   $$

   其中 $A$ 为系数矩阵，$[A \mid \vec{b}]$ 为增广矩阵。若 $A$ 为可逆方阵，可直接求解 $\vec{x} = A^{-1}\vec{b}$。
3. **向量形式**：设 $\vec{\alpha}_j = (a_{1j}, a_{2j}, \dots, a_{mj})^T$（$j = 1, \dots, n$），$\vec{b} = (b_1, b_2, \dots, b_m)^T$，可化为：

   $$
   x_1\vec{\alpha}_1 + x_2\vec{\alpha}_2 + \dots + x_n\vec{\alpha}_n = \vec{b}
   $$

*校注*：原手写稿第 13–14 页几处将右端项尾标 $b_m$ 误写为 $b_n$，此处已按 $m$ 个方程统一修正。

- **线性方程组的三个基本问题**：
  - **个数问题**：有没有解？有几个解？
  - **解法问题**：能否给出求解的算法？
  - **结构问题**：如果解不唯一，解集结构如何？

### 3.2 高斯消元法

利用初等行变换对增广矩阵“打洞”，化为简单的同解方程组：**先从上到下打左下角的洞，再从下到上打右上角的洞**。

> [!NOTE] [例] 解下列线性方程组
> $$
> \begin{cases}
> 2x_1 - x_2 + 3x_3 = 1 \\
> 4x_1 + 2x_2 + 5x_3 = 4 \\
> 2x_1 + 2x_3 = 6
> \end{cases}
> $$
>
> 对增广矩阵作初等行变换：
>
> $$
> \begin{aligned}
> \left[\begin{array}{ccc|c}
> 2 & -1 & 3 & 1 \\
> 4 & 2 & 5 & 4 \\
> 2 & 0 & 2 & 6
> \end{array}\right]
> &\xrightarrow{r_1 \leftrightarrow r_3}
> \left[\begin{array}{ccc|c}
> 2 & 0 & 2 & 6 \\
> 2 & -1 & 3 & 1 \\
> 4 & 2 & 5 & 4
> \end{array}\right]
> \xrightarrow{r_1 \div 2}
> \left[\begin{array}{ccc|c}
> 1 & 0 & 1 & 3 \\
> 2 & -1 & 3 & 1 \\
> 4 & 2 & 5 & 4
> \end{array}\right] \\
> &\xrightarrow[r_3 - 4r_1]{r_2 - 2r_1}
> \left[\begin{array}{ccc|c}
> 1 & 0 & 1 & 3 \\
> 0 & -1 & 1 & -5 \\
> 0 & 2 & 1 & -8
> \end{array}\right]
> \xrightarrow{r_3 + 2r_2}
> \left[\begin{array}{ccc|c}
> 1 & 0 & 1 & 3 \\
> 0 & -1 & 1 & -5 \\
> 0 & 0 & 3 & -18
> \end{array}\right]
> \xrightarrow{r_3 \div 3}
> \left[\begin{array}{ccc|c}
> 1 & 0 & 1 & 3 \\
> 0 & -1 & 1 & -5 \\
> 0 & 0 & 1 & -6
> \end{array}\right] \\
> &\xrightarrow[r_1 - r_3]{r_2 - r_3}
> \left[\begin{array}{ccc|c}
> 1 & 0 & 0 & 9 \\
> 0 & -1 & 0 & 1 \\
> 0 & 0 & 1 & -6
> \end{array}\right]
> \xrightarrow{-r_2}
> \left[\begin{array}{ccc|c}
> 1 & 0 & 0 & 9 \\
> 0 & 1 & 0 & -1 \\
> 0 & 0 & 1 & -6
> \end{array}\right]
> \end{aligned}
> $$
>
> 解得 $x_1 = 9$，$x_2 = -1$，$x_3 = -6$。

### 3.3 非齐次线性方程组的解与通解结构

将增广矩阵化为行阶梯形矩阵后，设系数矩阵只有前 $r$ 行非零（$r(A) = r$），阶梯拐角处的元素称为**主元素** $c_{ri}$，右端第 $r + 1$ 行为 $d_{r+1}$：

- 若 $d_{r+1} \neq 0$，即 $r(A, \vec{b}) = r + 1$：**无解**；
- 若 $d_{r+1} = 0$，即 $r(A, \vec{b}) = r$：**有解**
  - 若 $r = n$（方阵时即 $|A| \neq 0$）：**有唯一解**，直接回代写出即可；
  - 若 $r < n$（方阵时即 $|A| = 0$）：**有无穷多组解**，需要写出通解。

**速写通解步骤（化为行最简形，即主元为 $1$ 且主元所在列其余元素为 $0$）**：

1. 主元对应的未知量为**基本未知量**，其余为**自由未知量**（共 $n - r$ 个）；
2. **先写特解**：令所有自由未知量为 $0$，基本未知量等于变换后对应的右端常数；
3. **再写对应齐次方程组的基础解系与通解**：有几个自由未知量就写几个解向量，每次令其中一个自由未知量为 $1$、其余为 $0$，基本未知量取变换后对应列的**相反数**；
4. 完整解集为「特解 + 对应齐次方程组通解（基础解系的线性组合）」。

> [!NOTE] [例] 解下列线性方程组
> $$
> \begin{cases}
> x_1 - x_2 - x_3 + 3x_5 = -1 \\
> 2x_1 - 2x_2 - x_3 + 2x_4 + 4x_5 = -2 \\
> 3x_1 - 3x_2 - x_3 + 4x_4 + 5x_5 = -3 \\
> x_1 - x_2 + x_3 + x_4 + 8x_5 = 2
> \end{cases}
> $$
>
> 对增广矩阵作初等行变换（先阶梯形，再化行最简形）：
>
> $$
> \begin{aligned}
> \left[\begin{array}{ccccc|c}
> 1 & -1 & -1 & 0 & 3 & -1 \\
> 2 & -2 & -1 & 2 & 4 & -2 \\
> 3 & -3 & -1 & 4 & 5 & -3 \\
> 1 & -1 & 1 & 1 & 8 & 2
> \end{array}\right]
> &\xrightarrow[\substack{r_3 - 3r_1 \\ r_4 - r_1}]{r_2 - 2r_1}
> \left[\begin{array}{ccccc|c}
> 1 & -1 & -1 & 0 & 3 & -1 \\
> 0 & 0 & 1 & 2 & -2 & 0 \\
> 0 & 0 & 2 & 4 & -4 & 0 \\
> 0 & 0 & 2 & 1 & 5 & 3
> \end{array}\right] \\
> &\xrightarrow[r_4 - 2r_2]{r_3 - 2r_2}
> \left[\begin{array}{ccccc|c}
> 1 & -1 & -1 & 0 & 3 & -1 \\
> 0 & 0 & 1 & 2 & -2 & 0 \\
> 0 & 0 & 0 & 0 & 0 & 0 \\
> 0 & 0 & 0 & -3 & 9 & 3
> \end{array}\right]
> \longrightarrow
> \left[\begin{array}{ccccc|c}
> 1 & -1 & -1 & 0 & 3 & -1 \\
> 0 & 0 & 1 & 2 & -2 & 0 \\
> 0 & 0 & 0 & 1 & -3 & -1 \\
> 0 & 0 & 0 & 0 & 0 & 0
> \end{array}\right] \\
> &\longrightarrow
> \left[\begin{array}{ccccc|c}
> 1 & -1 & -1 & 0 & 3 & -1 \\
> 0 & 0 & 1 & 0 & 4 & 2 \\
> 0 & 0 & 0 & 1 & -3 & -1 \\
> 0 & 0 & 0 & 0 & 0 & 0
> \end{array}\right]
> \longrightarrow
> \left[\begin{array}{ccccc|c}
> 1 & -1 & 0 & 0 & 7 & 1 \\
> 0 & 0 & 1 & 0 & 4 & 2 \\
> 0 & 0 & 0 & 1 & -3 & -1 \\
> 0 & 0 & 0 & 0 & 0 & 0
> \end{array}\right]
> \end{aligned}
> $$
>
> 基本未知量为 $x_1, x_3, x_4$，自由未知量为 $x_2, x_5$。设 $x_2 = k_1$，$x_5 = k_2$（$k_1, k_2$ 为任意实数），得通解：
>
> $$
> \vec{x} = \begin{bmatrix} 1 \\ 0 \\ 2 \\ -1 \\ 0 \end{bmatrix}
> + k_1 \begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
> + k_2 \begin{bmatrix} -7 \\ 0 \\ -4 \\ 3 \\ 1 \end{bmatrix}
> \quad (k_1, k_2 \in \mathbb{R})
> $$

> [!NOTE] [例] 讨论下列方程组解的数量，有解时进行求解
> $$
> \begin{cases}
> -x_1 - 4x_2 + x_3 = 1 \\
> t x_2 - 3x_3 = 3 \\
> x_1 + 3x_2 + (t + 1)x_3 = 0
> \end{cases}
> $$
>
> 对增广矩阵作初等行变换（阶梯上的主元化为 $1$）：
>
> $$
> \begin{aligned}
> \left[\begin{array}{ccc|c}
> -1 & -4 & 1 & 1 \\
> 0 & t & -3 & 3 \\
> 1 & 3 & t + 1 & 0
> \end{array}\right]
> &\xrightarrow{r_3 + r_1}
> \left[\begin{array}{ccc|c}
> -1 & -4 & 1 & 1 \\
> 0 & t & -3 & 3 \\
> 0 & -1 & t + 2 & 1
> \end{array}\right]
> \longrightarrow
> \left[\begin{array}{ccc|c}
> 1 & 4 & -1 & -1 \\
> 0 & 1 & -t - 2 & -1 \\
> 0 & t & -3 & 3
> \end{array}\right] \\
> &\longrightarrow
> \left[\begin{array}{ccc|c}
> 1 & 4 & -1 & -1 \\
> 0 & 1 & -t - 2 & -1 \\
> 0 & 0 & t^2 + 2t - 3 & t + 3
> \end{array}\right]
> =
> \left[\begin{array}{ccc|c}
> 1 & 4 & -1 & -1 \\
> 0 & 1 & -(t + 2) & -1 \\
> 0 & 0 & (t + 3)(t - 1) & t + 3
> \end{array}\right]
> \end{aligned}
> $$
>
> 1. **当 $t = 1$ 时**：最后一行变为 $[0, 0, 0 \mid 4]$，方程组**无解**。
> 2. **当 $t = -3$ 时**：方程组**有无穷多组解**。代入继续化为行最简形：
>    $$
>    \left[\begin{array}{ccc|c}
>    1 & 4 & -1 & -1 \\
>    0 & 1 & 1 & -1 \\
>    0 & 0 & 0 & 0
>    \end{array}\right]
>    \longrightarrow
>    \left[\begin{array}{ccc|c}
>    1 & 0 & -5 & 3 \\
>    0 & 1 & 1 & -1 \\
>    0 & 0 & 0 & 0
>    \end{array}\right]
>    $$
>    得通解 $\vec{x} = \begin{bmatrix} 3 \\ -1 \\ 0 \end{bmatrix} + k \begin{bmatrix} 5 \\ -1 \\ 1 \end{bmatrix}$（$k$ 为任意实数）。
> 3. **当 $t \neq 1$ 且 $t \neq -3$ 时**：**有唯一解**，回代得：
>    $$
>    \begin{cases}
>    x_1 = \dfrac{-t - 10}{t - 1} \\[8pt]
>    x_2 = \dfrac{3}{t - 1} \\[8pt]
>    x_3 = \dfrac{1}{t - 1}
>    \end{cases}
>    $$
>
> *校注*：原手写稿第 16 页情况 3 中将 $x_1$ 的分子误写为 $-t + 10$；代回第 1、3 个方程及 SymPy 验算均确认正确分子应为 $-t - 10$。

**判别流程（增广矩阵经初等行变换化为行阶梯形）**：

```text
增广矩阵 [A | b]
    │  初等行变换
    ▼
行阶梯形矩阵
    ├── d_{r+1} ≠ 0  ──► 无解（齐次方程组不可能出现）
    └── d_{r+1} = 0
          ├── r = n（方阵时 |A| ≠ 0） ──► 唯一解（齐次方程组仅零解）
          └── r < n（方阵时 |A| = 0） ──► 无穷多组解（齐次方程组有非零解）
```

### 3.4 齐次线性方程组的解与总结

当 $b_1 = b_2 = \dots = b_m = 0$ 时称为**齐次线性方程组**，它一定有零解 $x_1 = x_2 = \dots = x_n = 0$。

> [!NOTE]
> 对于 $n$ 阶齐次线性方程组（系数矩阵 $A$ 为方阵）：**有非零解 $\iff$ 有无穷多组解 $\iff$ $|A| = 0$**。

> [!NOTE] [例] （1）若下列方程组有非零解，求 $\lambda$ 的值；（2）当 $\lambda = 0$ 时，进行求解
> $$
> \begin{cases}
> (1 - \lambda)x_1 - 2x_2 + 4x_3 = 0 \\
> 2x_1 + (3 - \lambda)x_2 + x_3 = 0 \\
> x_1 + x_2 + (1 - \lambda)x_3 = 0
> \end{cases}
> $$
>
> **(1)** 方程组有非零解当且仅当 $|A| = 0$。按第 1 列展开：
>
> $$
> \begin{aligned}
> |A| &= \begin{vmatrix}
> 1 - \lambda & -2 & 4 \\
> 2 & 3 - \lambda & 1 \\
> 1 & 1 & 1 - \lambda
> \end{vmatrix} \\
> &= (1 - \lambda)\begin{vmatrix} 3 - \lambda & 1 \\ 1 & 1 - \lambda \end{vmatrix}
> + 2(-1)^3 \begin{vmatrix} -2 & 4 \\ 1 & 1 - \lambda \end{vmatrix}
> + \begin{vmatrix} -2 & 4 \\ 3 - \lambda & 1 \end{vmatrix} \\
> &= -\lambda(\lambda - 2)(\lambda - 3)
> \end{aligned}
> $$
>
> 令 $|A| = 0$，得 $\lambda = 0$、$2$ 或 $3$。
>
> **(2)** 当 $\lambda = 0$ 时，对系数矩阵作初等行变换：
>
> $$
> \begin{bmatrix}
> 1 & -2 & 4 \\
> 2 & 3 & 1 \\
> 1 & 1 & 1
> \end{bmatrix}
> \longrightarrow
> \begin{bmatrix}
> 1 & -2 & 4 \\
> 0 & 1 & -1 \\
> 0 & 3 & -3
> \end{bmatrix}
> \longrightarrow
> \begin{bmatrix}
> 1 & -2 & 4 \\
> 0 & 1 & -1 \\
> 0 & 0 & 0
> \end{bmatrix}
> \longrightarrow
> \begin{bmatrix}
> 1 & 0 & 2 \\
> 0 & 1 & -1 \\
> 0 & 0 & 0
> \end{bmatrix}
> $$
>
> 设自由未知量 $x_3 = k$，得通解 $\vec{x} = k\begin{bmatrix} -2 \\ 1 \\ 1 \end{bmatrix}$（$k$ 为任意实数）。

#### 齐次与非齐次线性方程组对比总表

| 维度 | 齐次线性方程组 $A\vec{x} = \vec{0}$ | 非齐次线性方程组 $A\vec{x} = \vec{b}$ |
| :--- | :--- | :--- |
| **个数问题** | 若 $r(A) < n$，有非零解（无穷多）；若 $r(A) = n$，只有零解。 | 若 $r(A, \vec{b}) \neq r(A)$，无解；若 $r(A, \vec{b}) = r(A) = n$，唯一解；若 $r(A, \vec{b}) = r(A) < n$，无穷多组解。 |
| **解法问题** | 高斯消元法（对 $A$ 作初等行变换）。 | 高斯消元法（对 $[A \mid \vec{b}]$ 作初等行变换）。 |
| **结构问题** | 每次令一个自由未知量为 $1$、其余为 $0$ 得解向量；共 $n - r$ 个解向量构成**基础解系**，它们是解空间的极大无关组，线性组合即通解。 | 令所有自由未知量为 $0$ 求得一个**特解**；非齐次通解 = 对应齐次通解 + 该特解。 |

---

## 第 4 课：向量

### 4.1 向量的概念与运算

- **$n$ 维向量**：$n \times 1$ 矩阵称为列向量，$1 \times n$ 矩阵称为行向量。一般默认 $\vec{\alpha} = (a_1, a_2, \dots, a_n)^T$ 为列向量，行向量记为其转置 $\vec{\alpha}^T$。
- **长度（模）**：$|\vec{\alpha}| = \sqrt{a_1^2 + a_2^2 + \dots + a_n^2}$。分量全为 $0$ 的向量称为**零向量**，长度为 $1$ 的向量称为**单位向量**。
- **矩阵与向量的关系**：一个 $m \times n$ 矩阵既可看作由 $n$ 个列向量组成，也可看作由 $m$ 个行向量组成：

$$
A = \begin{bmatrix}
a_{11} & a_{12} & a_{13} & a_{14} \\
a_{21} & a_{22} & a_{23} & a_{24} \\
a_{31} & a_{32} & a_{33} & a_{34}
\end{bmatrix}
= \begin{bmatrix} \vec{\alpha}_1 & \vec{\alpha}_2 & \vec{\alpha}_3 & \vec{\alpha}_4 \end{bmatrix}
= \begin{bmatrix} \vec{\beta}_1^T \\ \vec{\beta}_2^T \\ \vec{\beta}_3^T \end{bmatrix}
$$

- **向量的内积**：设 $\vec{\alpha} = (a_1, \dots, a_n)^T$，$\vec{\beta} = (b_1, \dots, b_n)^T$，内积定义为：

  $$
  (\vec{\alpha}, \vec{\beta}) = \vec{\alpha}^T \vec{\beta} = a_1 b_1 + a_2 b_2 + \dots + a_n b_n
  $$
  若 $\vec{\alpha}^T \vec{\beta} = 0$，则称 $\vec{\alpha}$ 与 $\vec{\beta}$ **正交（垂直）**。
- **内积的四条性质**：
  - 对称性：$(\vec{\alpha}, \vec{\beta}) = (\vec{\beta}, \vec{\alpha})$
  - 分配律：$(\vec{\alpha} + \vec{\beta}, \vec{\gamma}) = (\vec{\alpha}, \vec{\gamma}) + (\vec{\beta}, \vec{\gamma})$
  - 数乘：$(k\vec{\alpha}, \vec{\beta}) = (\vec{\alpha}, k\vec{\beta}) = k(\vec{\alpha}, \vec{\beta})$
  - 正定性：$(\vec{\alpha}, \vec{\alpha}) = |\vec{\alpha}|^2 \ge 0$

### 4.2 向量的线性相关性

#### 线性方程组的向量形式

$$
x_1 \begin{bmatrix} a_{11} \\ a_{21} \\ \vdots \\ a_{m1} \end{bmatrix}
+ x_2 \begin{bmatrix} a_{12} \\ a_{22} \\ \vdots \\ a_{m2} \end{bmatrix}
+ \dots
+ x_n \begin{bmatrix} a_{1n} \\ a_{2n} \\ \vdots \\ a_{mn} \end{bmatrix}
= \begin{bmatrix} b_1 \\ b_2 \\ \vdots \\ b_m \end{bmatrix}
\iff x_1\vec{\alpha}_1 + x_2\vec{\alpha}_2 + \dots + x_n\vec{\alpha}_n = \vec{b}
$$

#### 线性组合与线性表出

- 对 $s$ 个 $n$ 维向量 $\vec{\alpha}_1, \vec{\alpha}_2, \dots, \vec{\alpha}_s$，$k_1\vec{\alpha}_1 + k_2\vec{\alpha}_2 + \dots + k_s\vec{\alpha}_s$ 称为它们的一个**线性组合**。
- 若 $\vec{\beta} = k_1\vec{\alpha}_1 + k_2\vec{\alpha}_2 + \dots + k_s\vec{\alpha}_s$，则称 $\vec{\beta}$ 能被 $\vec{\alpha}_1, \dots, \vec{\alpha}_s$ **线性表出**。
- 将向量拼成矩阵 $A = [\vec{\alpha}_1, \dots, \vec{\alpha}_s]$，线性表出等价于方程组 $A\vec{x} = \vec{\beta}$ 有解，即 **$r(A) = r(A, \vec{\beta})$**。
- 若矩阵 $B$ 的所有列向量都能被 $A$ 的列向量线性表出，则 **$r(B) \le r(A)$**。

> [!NOTE] [例] 判断 $\vec{b} = (1, 0, 3, 1)^T$ 能否被 $\vec{\alpha}_1 = (1, 1, 2, 2)^T$、$\vec{\alpha}_2 = (1, 2, 1, 3)^T$、$\vec{\alpha}_3 = (1, -1, 4, 0)^T$ 线性表出；若可以，给出表达式
> 对增广矩阵 $[A \mid \vec{b}]$ 作初等行变换：
>
> $$
> \left[\begin{array}{ccc|c}
> 1 & 1 & 1 & 1 \\
> 1 & 2 & -1 & 0 \\
> 2 & 1 & 4 & 3 \\
> 2 & 3 & 0 & 1
> \end{array}\right]
> \longrightarrow
> \left[\begin{array}{ccc|c}
> 1 & 1 & 1 & 1 \\
> 0 & 1 & -2 & -1 \\
> 0 & -1 & 2 & 1 \\
> 0 & 1 & -2 & -1
> \end{array}\right]
> \longrightarrow
> \left[\begin{array}{ccc|c}
> 1 & 1 & 1 & 1 \\
> 0 & 1 & -2 & -1 \\
> 0 & 0 & 0 & 0 \\
> 0 & 0 & 0 & 0
> \end{array}\right]
> \longrightarrow
> \left[\begin{array}{ccc|c}
> 1 & 0 & 3 & 2 \\
> 0 & 1 & -2 & -1 \\
> 0 & 0 & 0 & 0 \\
> 0 & 0 & 0 & 0
> \end{array}\right]
> $$
>
> 因为 $r(A) = r(A, \vec{b}) = 2$，所以可以表出。解得 $\vec{x} = \begin{bmatrix} 2 \\ -1 \\ 0 \end{bmatrix} + k \begin{bmatrix} -3 \\ 2 \\ 1 \end{bmatrix}$（$k \in \mathbb{R}$），即：
>
> $$
> \vec{b} = (2 - 3k)\vec{\alpha}_1 + (2k - 1)\vec{\alpha}_2 + k\vec{\alpha}_3 \quad (k \in \mathbb{R})
> $$

#### 向量组的等价

- 若两个 $n$ 维向量组 $A$、$B$ 中任意一个向量都能被另一个向量组线性表出，则称 $A$ 和 $B$ **等价**，记为 $A \sim B$。
- **充要条件**：$r(A) = r(B) = r([A, B])$。
- *类比*：在三维空间中，若 $A$、$B$ 各由两个不共线的向量组成，则各能张成一个平面；如果张成的是**同一个平面**，它们就是等价的。

> [!NOTE] [例] 判断向量组 $\vec{\alpha}_1 = (1, -1, 1, -1)^T, \vec{\alpha}_2 = (3, 1, 1, 3)^T$ 与 $\vec{\beta}_1 = (2, 0, 1, 1)^T, \vec{\beta}_2 = (1, 1, 0, 2)^T, \vec{\beta}_3 = (3, -1, 2, 0)^T$ 是否等价
> 分别求 $r(A)$、$r(B)$ 与 $r([A, B])$：
>
> $$
> A = \begin{bmatrix} 1 & 3 \\ -1 & 1 \\ 1 & 1 \\ -1 & 3 \end{bmatrix}
> \longrightarrow \begin{bmatrix} 1 & 3 \\ 0 & 4 \\ 0 & -2 \\ 0 & 4 \end{bmatrix}
> \longrightarrow \begin{bmatrix} 1 & 3 \\ 0 & 1 \\ 0 & 0 \\ 0 & 0 \end{bmatrix}
> \implies r(A) = 2
> $$
>
> $$
> B = \begin{bmatrix} 2 & 1 & 3 \\ 0 & 1 & -1 \\ 1 & 0 & 2 \\ 1 & 2 & 0 \end{bmatrix}
> \longrightarrow \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ 2 & 1 & 3 \\ 1 & 2 & 0 \end{bmatrix}
> \longrightarrow \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ 0 & 1 & -1 \\ 0 & 2 & -2 \end{bmatrix}
> \longrightarrow \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}
> \implies r(B) = 2
> $$
>
> $$
> [A, B] = \begin{bmatrix}
> 1 & 3 & 2 & 1 & 3 \\
> -1 & 1 & 0 & 1 & -1 \\
> 1 & 1 & 1 & 0 & 2 \\
> -1 & 3 & 1 & 2 & 0
> \end{bmatrix}
> \longrightarrow \begin{bmatrix}
> 1 & 3 & 2 & 1 & 3 \\
> 0 & 4 & 2 & 2 & 2 \\
> 0 & -2 & -1 & -1 & -1 \\
> 0 & 6 & 3 & 3 & 3
> \end{bmatrix}
> \longrightarrow \begin{bmatrix}
> 1 & 3 & 2 & 1 & 3 \\
> 0 & 2 & 1 & 1 & 1 \\
> 0 & 0 & 0 & 0 & 0 \\
> 0 & 0 & 0 & 0 & 0
> \end{bmatrix}
> \implies r([A, B]) = 2
> $$
>
> 因为 $r(A) = r(B) = r([A, B]) = 2$，所以两个向量组**等价**。

#### 线性相关性

- 对于 $s$ 个 $n$ 维向量 $\vec{\alpha}_1, \vec{\alpha}_2, \dots, \vec{\alpha}_s$，若存在**不全为零**的实数 $k_1, \dots, k_s$ 使得 $k_1\vec{\alpha}_1 + k_2\vec{\alpha}_2 + \dots + k_s\vec{\alpha}_s = \vec{0}$，则称它们**线性相关**；否则称为**线性无关**（即 $k_1\vec{\alpha}_1 + \dots + k_s\vec{\alpha}_s = \vec{0}$ 只有零解）。
- 线性相关等价于**其中至少有一个向量能被其余向量线性表出**。
- 将所有向量拼成矩阵 $A$：
  - 线性相关 $\iff$ $A\vec{x} = \vec{0}$ 有非零解 $\iff$ $r(A) < s$；
  - 线性无关 $\iff$ $A\vec{x} = \vec{0}$ 只有零解 $\iff$ $r(A) = s$。
- *类比*：三维空间中，3 个不共面的向量线性无关，3 个共面的向量线性相关；超过 3 个向量则肯定线性相关。

> [!NOTE] [例] $a$ 取何值时，$\vec{\beta}_1 = (1, 3, 6, 2)^T$、$\vec{\beta}_2 = (2, 1, 2, -1)^T$、$\vec{\beta}_3 = (1, -1, a, -2)^T$ 线性无关？
> $$
> \begin{bmatrix}
> 1 & 2 & 1 \\
> 3 & 1 & -1 \\
> 6 & 2 & a \\
> 2 & -1 & -2
> \end{bmatrix}
> \longrightarrow \begin{bmatrix}
> 1 & 2 & 1 \\
> 0 & -5 & -4 \\
> 0 & -10 & a - 6 \\
> 0 & -5 & -4
> \end{bmatrix}
> \longrightarrow \begin{bmatrix}
> 1 & 2 & 1 \\
> 0 & 5 & 4 \\
> 0 & 10 & 6 - a \\
> 0 & 0 & 0
> \end{bmatrix}
> \xrightarrow{-(r_3 - 2r_2)} \begin{bmatrix}
> 1 & 2 & 1 \\
> 0 & 5 & 4 \\
> 0 & 0 & a + 2 \\
> 0 & 0 & 0
> \end{bmatrix}
> $$
>
> 要使 $r(A) = 3$，只需 $a + 2 \neq 0$，即当 **$a \neq -2$** 时，$\vec{\beta}_1, \vec{\beta}_2, \vec{\beta}_3$ 线性无关。

> [!NOTE] [例] 已知 $\vec{a}_1, \vec{a}_2, \vec{a}_3$ 线性无关，判断下列两组向量线性相关还是线性无关
> **(1)** $\vec{b}_1 = \vec{a}_1 - \vec{a}_2$，$\vec{b}_2 = \vec{a}_2 - \vec{a}_3$，$\vec{b}_3 = \vec{a}_3 - \vec{a}_1$：
>
> 因为 $\vec{b}_1 + \vec{b}_2 + \vec{b}_3 = \vec{0}$（存在不全为零的系数 $1, 1, 1$），所以**线性相关**。
>
> *校注*：原手写稿第 22 页将 $\vec{b}_2$ 笔误写成 $\vec{b}_3$，下一行仍写作 $\vec{b}_1 + \vec{b}_2 + \vec{b}_3 = \vec{0}$，此处已统一为 $\vec{b}_2$。
>
> **(2)** $\vec{c}_1 = \vec{a}_1 + \vec{a}_2$，$\vec{c}_2 = \vec{a}_2 + \vec{a}_3$，$\vec{c}_3 = \vec{a}_3 + \vec{a}_1$：
>
> 设 $k_1\vec{c}_1 + k_2\vec{c}_2 + k_3\vec{c}_3 = \vec{0}$，展开合并得：
>
> $$
> (k_1 + k_3)\vec{a}_1 + (k_1 + k_2)\vec{a}_2 + (k_2 + k_3)\vec{a}_3 = \vec{0}
> $$
>
> 因为 $\vec{a}_1, \vec{a}_2, \vec{a}_3$ 线性无关，故 $k_1 + k_3 = k_1 + k_2 = k_2 + k_3 = 0$，解得 $k_1 = k_2 = k_3 = 0$，所以**线性无关**。

#### 线性相关性的常用结论

- 只要含零向量，就线性相关；
- 成比例的两个向量线性相关；
- $n$ 维空间中任意 $n + 1$ 个向量一定线性相关；
- **部分相关，则整体相关**；
- **整体无关，则部分无关**（*注*：原手写稿写作“部分分量无关，则整体无关”，数学上正确表述为：若向量组的**部分向量**无关，未必推出整体无关；反之**部分向量相关 $\implies$ 整体相关**，**整体无关 $\implies$ 部分无关**；若是指**缩短后**的分量向量无关，则**延伸后**的整体向量确实无关——即“短无关则长无关”）；
- 原本无关的向量组，加入一个新向量后变成相关，说明新加入向量能被原向量组线性表出。

#### 极大无关组

- 在向量组中取出 $r$ 个线性无关的向量，若再加入该组中任意一个向量就变成线性相关，则这 $r$ 个向量构成一个**极大无关组**，$r$ 就是向量组的秩。
- 矩阵各行向量的秩（行秩）等于各列向量的秩（列秩），就等于矩阵的秩。
- 向量组的极大无关组**不唯一**，且各极大无关组之间**互相等价**。
- 若极大无关组的向量个数 $r$ 等于原向量组向量个数 $s$，说明该向量组本身线性无关。

---

## 附：原手写笔记笔误校对一览

| 页码 | 位置 | 原手写稿写法 | 校对结果 |
| :---: | :--- | :--- | :--- |
| P5 | 分块行列式例题 | 未显式写出副对角分块符号 $(-1)^{mn}$ | 本题 $m = n = 2$ 故符号为 $+1$，结果 $12$ 正确；一般情形需带 $(-1)^{mn}$。 |
| P7 | 矩阵与行列式关系 | `\|kA\| = k^n A` | 应为 $\lvert kA \rvert = k^n \lvert A \rvert$（补漏行列式竖线）。 |
| P9 | 例题 `\|4A* + (2A)^{-1}\|` | 写为 `A^{-1} = \|A\|^{-1} = 2` | 漏写行列式竖线，应为 $\lvert A^{-1} \rvert = \lvert A \rvert^{-1} = 2$；结果 $\frac{125}{4}$ 正确。 |
| P9 | 例题已知 $A^*$ 求 $A$ | 省略 `diag(...)` | 补全为 $(A^*)^{-1} = \mathrm{diag}(1, 1, 1, \frac{1}{8})$ 与 $A = \mathrm{diag}(2, 2, 2, \frac{1}{4})$。 |
| P13 | 例题证明秩不等式 (2) | `r(I+A) + r(2I+A) >= n` | 应为 $r(I - A) + r(2I + A) \ge n$。 |
| P13–14, P20 | 方程组右端项 / 列向量 | `b_n`、`a_{n1}` | 含 $m$ 个方程时应为 $b_m$、$a_{m1}$。 |
| P16 | 含参方程组情况 3（$t \neq 1, -3$） | $x_1 = \dfrac{-t + 10}{t - 1}$ | **实质符号错误**：代回与 SymPy 验算确认应为 $x_1 = \dfrac{-t - 10}{t - 1}$。 |
| P22 | 例题 (1) 题干 | 两个都写成 $\vec{b}_3$ | 第二个应为 $\vec{b}_2 = \vec{a}_2 - \vec{a}_3$。 |
| P22 | 线性相关性结论第 5 条 | “部分分量无关，则整体无关” | 补充区分“短向量无关 $\implies$ 延伸向量无关”与“整体无关 $\implies$ 部分向量无关”。 |

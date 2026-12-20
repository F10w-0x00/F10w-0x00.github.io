---
title: "《线性代数》3 小时突击课完整笔记：行列式、矩阵、方程组、向量、特征值与二次型"
date: 2026-12-19
category: "学习"
cover: ./assets/cover.png
---

## 第 1 课：行列式

### 1.1 行列式的概念

- **逆序数**：将 $1 \sim n$ 进行排列，枚举每对数字，若大数在小数前面，则出现一个逆序，逆序的总数量称为逆序数（记作 $\tau(\cdot)$）
  - 根据逆序数的奇偶分为**奇排列**和**偶排列**。

> [!NOTE] [例] $2\,3\,5\,4\,1$ 是奇排列还是偶排列？
> 枚举每对数字（加粗为逆序）：
>
> - $2$ 与后面：$(2, 3)$、$(2, 5)$、$(2, 4)$、**$(2, 1)$**
> - $3$ 与后面：$(3, 5)$、$(3, 4)$、**$(3, 1)$**
> - $5$ 与后面：**$(5, 4)$**、**$(5, 1)$**
> - $4$ 与后面：**$(4, 1)$**
>
> 共 $5$ 个逆序，即 $\tau(2\,3\,5\,4\,1) = 5$，因此是**奇排列**。

- **$n$ 阶行列式定义**：$n \times n$ 的数表，运算结果是一个数：

$$
\begin{vmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{n1} & a_{n2} & \cdots & a_{nn}
\end{vmatrix}
= \sum (-1)^{\tau(j_1 j_2 \cdots j_n)} a_{1 j_1} a_{2 j_2} \cdots a_{n j_n}
$$

- **求行列式的步骤**（共 $n!$ 项）：
  1. 可以这样解读：从每行当中取一个元素，所有元素都不同列，求出乘积；
  2. 如果列标号是奇排列则加负号（偶排列加正号）；
  3. 把所有情况求和，就是行列式的结果。

> [!NOTE] [例] 求下列三阶行列式
> $$
> \begin{vmatrix}
> 1 & 2 & 3 \\
> 4 & 5 & 6 \\
> 7 & 8 & 9
> \end{vmatrix}
> $$
>
> 共 $3! = 6$ 种取法（按列标排列与逆序数展开）：
>
> $$
> \begin{aligned}
> 1\,2\,3 \ (\tau=0,\ +) &\implies 1 \times 5 \times 9 = +45 \\
> 1\,3\,2 \ (\tau=1,\ -) &\implies 1 \times 6 \times 8 = -48 \\
> 2\,1\,3 \ (\tau=1,\ -) &\implies 2 \times 4 \times 9 = -72 \\
> 2\,3\,1 \ (\tau=2,\ +) &\implies 2 \times 6 \times 7 = +84 \\
> 3\,1\,2 \ (\tau=2,\ +) &\implies 3 \times 4 \times 8 = +96 \\
> 3\,2\,1 \ (\tau=3,\ -) &\implies 3 \times 5 \times 7 = -105
> \end{aligned}
> $$
>
> 求和：$45 - 48 - 72 + 84 + 96 - 105 = 0$。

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

- **遍地飘零的行列式可以用定义计算**（只保留不含零的排列）：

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
> 求和：$120 - 336 = -216$。

- **对角、上/下三角行列式，等于主对角元素的乘积**：

$$
\begin{vmatrix}
a_{11} & 0 & \cdots & 0 \\
0 & a_{22} & \cdots & 0 \\
\vdots & \vdots & \ddots & \vdots \\
0 & 0 & \cdots & a_{nn}
\end{vmatrix}
=
\begin{vmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
0 & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
0 & 0 & \cdots & a_{nn}
\end{vmatrix}
=
\begin{vmatrix}
a_{11} & 0 & \cdots & 0 \\
a_{21} & a_{22} & \cdots & 0 \\
\vdots & \vdots & \ddots & \vdots \\
a_{n1} & a_{n2} & \cdots & a_{nn}
\end{vmatrix}
= \prod_{i=1}^{n} a_{ii}
$$

### 1.2 行列式的性质

简便起见，记行列式 $D = |\alpha_1\ \alpha_2\ \cdots\ \alpha_n|$，其中 $\alpha_i$ 表示第 $i$ 列（以下性质对**行**和**列**均成立）：

- **① 转置不变**：将行列调换位置，行列式的值不变

  $$
  D = D^T
  $$

- **② 逐行保数乘**：若某一行有公因数，可以提到行列式外面

  $$
  |\alpha_1\ k\alpha_2\ \cdots\ \alpha_n| = k\,|\alpha_1\ \alpha_2\ \cdots\ \alpha_n|
  $$

  注意：如果整个行列式都有公因数 $k$，提到行列式外面将变成 **$k^n$**

  $$
  |k\alpha_1\ k\alpha_2\ \cdots\ k\alpha_n| = k^n\,|\alpha_1\ \alpha_2\ \cdots\ \alpha_n|
  $$

- **③ 逐行保加**：将某一行拆成两个数的和，则可据此拆成两个行列式的和

  $$
  |\alpha_1\ x+y\ \cdots\ \alpha_n| = |\alpha_1\ x\ \cdots\ \alpha_n| + |\alpha_1\ y\ \cdots\ \alpha_n|
  $$

- **④ 交错性**：交换行列式的任意两行或两列，行列式的值变成相反数

  $$
  |\alpha_1\ \alpha_2\ \cdots\ \alpha_n| = -|\alpha_2\ \alpha_1\ \cdots\ \alpha_n|
  $$

- **⑤ 倍加不变**：把任意一行乘以任意数加到另一行上，行列式的值不变

  $$
  |\alpha_1\ \alpha_2\ \cdots\ \alpha_n| = |\alpha_1 + k\alpha_2\ \alpha_2\ \cdots\ \alpha_n|
  $$

- **⑥ 同比化零**：如果有两行成比例，整个行列式为零

  $$
  |\alpha_1\ k\alpha_1\ \cdots\ \alpha_n| = 0
  $$

*注：板书重点标记——②④⑤常用（⑤为核心）；③⑥较少直接使用。*

- **打洞法计算行列式**：
  - 主要利用 **⑤倍加不变的性质** 对行列式打洞，化为三角行列式计算；
  - 过程中还可能会用到性质 **②逐行保数乘**、**④交错性**。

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
> *注*：倒数第二步分别对第 3、4 行同时提取 $-1$，负号成对抵消，外层系数保持 $18$。

- **打洞法计算行列式**
  - **小技巧**：如果每行的和都相等，可以先把所有列都加到第一列，再提公因数。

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
> \end{vmatrix}
> = 369 \times 3 = 1107
> \end{aligned}
> $$
>
> （最后右下角：$-1 - (-2) \times 2 = 3$。）
>
> *注：原视频截帧末位显示 `= 110`，漏写末位 `7`，实为 $369 \times 3 = 1107$。*

### 1.3 行列式展开定理

- **余子式与代数余子式**：
  - 对于元素 $a_{ij}$，把同行、同列元素去掉，剩下的行列式称为它的**余子式** $M_{ij}$；
  - $A_{ij} = (-1)^{i+j} M_{ij}$ 称为它的**代数余子式**。

> [!NOTE] [例] 对于下列行列式，求余子式 $M_{23}$ 和代数余子式 $A_{23}$
> $$
> \begin{vmatrix}
> 1 & 2 & 0 & 1 \\
> 1 & 3 & 1 & -1 \\
> -1 & 0 & 2 & 1 \\
> 3 & -1 & 0 & 1
> \end{vmatrix}
> $$
>
> 去掉第 2 行、第 3 列（元素 $a_{23} = 1$）：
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
> &= -2 \begin{vmatrix}
> 1 & 2 & 1 \\
> 0 & 1 & 1 \\
> 0 & 7 & 2
> \end{vmatrix}
> = -2 \begin{vmatrix}
> 1 & 2 & 1 \\
> 0 & 1 & 1 \\
> 0 & 0 & -5
> \end{vmatrix}
> = 10
> \end{aligned}
> $$
>
> $$
> A_{23} = (-1)^{2+3} M_{23} = -10
> $$

- **行列式展开定理**（对列同样成立）：
  - $n$ 阶行列式等于它任意一行的所有元素与对应代数余子式的乘积之和：

    $$
    D = a_{i1}A_{i1} + a_{i2}A_{i2} + \cdots + a_{in}A_{in}
    $$

  - 如果把余子式（代数余子式）相应乘到另一行上，结果为 $0$（$i \neq k$）：

    $$
    a_{k1}A_{i1} + a_{k2}A_{i2} + \cdots + a_{kn}A_{in} = 0
    $$

    *注：原课件第二式左端误印为 $D=$，且正文误写“余子式”（实为代数余子式），此处已按定理修正。*

> [!NOTE] [例] 对于下列行列式，（1）按第 3 列展开，并求出行列式的值；（2）求第 2 行元素余子式的和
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
> \text{原式} &= 1 \times \begin{vmatrix} -3 & 7 \\ 5 & -9 \end{vmatrix}
> + (+1) \times \begin{vmatrix} 2 & -5 \\ 5 & -9 \end{vmatrix}
> + 2 \times \begin{vmatrix} 2 & -5 \\ -3 & 7 \end{vmatrix} \\
> &= (27 - 35) + (-18 + 25) + 2 \times (14 - 15) \\
> &= -8 + 7 - 2 = -3
> \end{aligned}
> $$
>
> **(2)** 求 $M_{21} + M_{22} + M_{23}$：
>
> $$
> \begin{aligned}
> M_{21} + M_{22} + M_{23} &= (-1)A_{21} + 1 \cdot A_{22} + (-1)A_{23}
> = \begin{vmatrix} 2 & -5 & 1 \\ -1 & 1 & -1 \\ 5 & -9 & 2 \end{vmatrix} \\
> &= \begin{vmatrix} -3 & -5 & -4 \\ 0 & 1 & 0 \\ -4 & -9 & -7 \end{vmatrix}
> = 1 \times \begin{vmatrix} -3 & -4 \\ -4 & -7 \end{vmatrix}
> = 21 - 16 = 5
> \end{aligned}
> $$
>
> *注：第 1、3 列分别加上第 2 列得 $-3, -4, -4, -7$（原视频板书误写为 $+3, +4, +4, +7$，两列同时反号、负号成对抵消，结果同为 $5$）。*

- **行列式展开定理**
  - 利用行列式展开定理可以方便计算**某行/列出现大量零**的行列式。

> [!NOTE] [例] 求下列四阶行列式
> $$
> \begin{aligned}
> \begin{vmatrix}
> 3 & 1 & 2 & 6 \\
> 0 & 2 & 0 & 0 \\
> 0 & 5 & 0 & 3 \\
> 4 & 8 & 5 & 7
> \end{vmatrix}
> &= 2 \times \begin{vmatrix}
> 3 & 2 & 6 \\
> 0 & 0 & 3 \\
> 4 & 5 & 7
> \end{vmatrix}
> = 2 \times 3 \times (-1) \times \begin{vmatrix}
> 3 & 2 \\
> 4 & 5
> \end{vmatrix} \\
> &= -2 \times 3 \times 7 = -42
> \end{aligned}
> $$
>
> *注*：先按第 2 行展开（$a_{22}=2$，符号 $(-1)^{2+2}=+1$）；再按新行列式第 2 行展开（位于 $(2,3)$ 的 $3$，符号 $(-1)^{2+3}=-1$）。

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
> = [2 - (-1)][3 - (-1)](3 - 2) = 12
> $$

- **分块行列式**（$A$、$B$ 均为方阵）：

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
= |A| \times |B|
$$

> [!NOTE] [例] 求下列行列式
> $$
> \begin{aligned}
> \begin{vmatrix}
> 1 & 0 & 0 & 2 \\
> 0 & 3 & 4 & 0 \\
> 0 & 5 & 6 & 0 \\
> 7 & 0 & 0 & 8
> \end{vmatrix}
> &\xrightarrow{c_2 \leftrightarrow c_4}
> -\begin{vmatrix}
> 1 & 2 & 0 & 0 \\
> 0 & 0 & 4 & 3 \\
> 0 & 0 & 6 & 5 \\
> 7 & 8 & 0 & 0
> \end{vmatrix}
> \xrightarrow{r_2 \leftrightarrow r_4}
> \begin{vmatrix}
> 1 & 2 & 0 & 0 \\
> 7 & 8 & 0 & 0 \\
> 0 & 0 & 6 & 5 \\
> 0 & 0 & 4 & 3
> \end{vmatrix} \\
> &= \begin{vmatrix} 1 & 2 \\ 7 & 8 \end{vmatrix} \times \begin{vmatrix} 6 & 5 \\ 4 & 3 \end{vmatrix}
> = (-6) \times (-2) = 12
> \end{aligned}
> $$

### 本章小结

- 逆序数、奇排列与偶排列
- 定义法求二阶行列式、遍地飘零行列式、三角行列式
- 行列式的六条性质，打洞法求行列式
- 余子式与代数余子式、行列式展开定理
- 利用展开定理求行列式，求某行元素余子式的线性组合
- 范德蒙行列式、分块行列式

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
- **三角矩阵（针对方阵）**：
  - **上三角矩阵**：方阵主对角线左下方元素都是 $0$。
  - **下三角矩阵**：方阵主对角线右上方元素都是 $0$。
  - **对角矩阵**：主对角线以外元素都是 $0$，记为 $\mathrm{diag}(a_{11}, a_{22}, \dots, a_{nn})$。
  - *注：原课件对角矩阵写作“只有对角线元素不是 $0$”，严格说主对角元也可为 $0$。*
- **单位矩阵 $I_n$（或 $E$）**：主对角线元素全是 $1$ 的对角矩阵。
- **数量矩阵**：主对角线元素都相等的对角矩阵（如 $\mathrm{diag}(2, 2, 2)$）。

#### 线性运算与矩阵乘法

- **同型矩阵的线性运算**：
  1. 矩阵的加法、减法、负矩阵：对应元素加减；
  2. 数乘：所有元素都乘以这个数。

  $$
  k(a_{ij})_{m \times n} + l(b_{ij})_{m \times n} = (ka_{ij} + lb_{ij})_{m \times n}
  $$

  线性运算满足交换律、结合律、分配律：
  - 交换律：$A + B = B + A$
  - 结合律：$(A + B) + C = A + (B + C)$，$k(lA) = klA$
  - 分配律：$k(A + B) = kA + kB$，$(k + l)A = kA + lA$

- **矩阵的乘法**：
  - 可乘原则：前列数 = 后行数
  - 乘积阶数：前行数 × 后列数（左行右列中相等）
  - 乘积元素：$c_{ij}$ 是 $A$ 的第 $i$ 行和 $B$ 的第 $j$ 列对应元素乘积之和（左行右列中求和）

  $$
  AB = (a_{ij})_{m \times s} \cdot (b_{ij})_{s \times n} = (c_{ij})_{m \times n} = C, \qquad c_{ij} = \sum_{k=1}^{s} a_{ik}b_{kj}
  $$

  *板书简记：$A_{m \times n} \times B_{n \times p} = C_{m \times p}$。*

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
- **注意矩阵乘法的反直觉特点**：
  - **没有交换律**：一般 $AB \neq BA$，甚至 $BA$ 可能不可乘；若 $AB = BA$，则称 $A$、$B$ 可交换。
  - **没有消去律**：$AC = BC$（$C \neq O$）不意味着 $A = B$。
  - **可能有零因子**：$AB = O$ 不意味着 $A = O$ 或 $B = O$。

> [!NOTE] [例] 若 $A$、$B$ 是 $n$ 阶方阵，判断下列命题是否成立
> - $(A + B)^2 = A^2 + 2AB + B^2$：**不成立**，因为 $(A + B)^2 = A^2 + AB + BA + B^2$，一般 $AB \neq BA$。
> - $(A + B)(A - B) = A^2 - B^2$：**不成立**，因为 $(A + B)(A - B) = A^2 - AB + BA - B^2$，一般 $AB \neq BA$。
> - 若 $A^2 = A$，则 $A = I$ 或 $A = O$：**不成立**，因为 $A^2 - A = A(A - I) = O$ 并不意味着 $A = O$ 或 $A = I$。

#### 矩阵的幂与转置

- **矩阵的幂与多项式**：
  - 只有 $A$ 为方阵时才有 $A^k$（$k$ 个 $A$ 相乘）
  - 矩阵多项式：$f(A) = a_n A^n + \dots + a_1 A + a_0 I$
  - *注：原课件一次项误印为 $a_1 A_1$，此处修正为 $a_1 A$。*
  - 方阵的幂的性质与实数幂的性质类似：$A^0 = I$，$A^k A^l = A^{k+l}$，$(A^k)^l = A^{kl}$，但一般 $(AB)^k \neq A^k B^k$（如 $(AB)^2 = ABAB \neq A^2 B^2$）。
- **矩阵的转置**：将行列互换记为 $A^T$，矩阵转置的运算性质与乘方类似：

  $$
  (A^T)^T = A, \quad (A + B)^T = A^T + B^T, \quad (kA)^T = kA^T, \quad (AB)^T = B^T A^T
  $$
- **根据转置的结果，有以下特殊矩阵（均为方阵）**：
  - 对称矩阵：$A^T = A$（转置不变）；
  - 反对称矩阵：$A^T = -A$（转置后所有元素变为相反数；主对角线元素必然都是 $0$）；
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

> [!NOTE] [例] 证明：若 $A$ 是 $n$ 阶反对称矩阵且 $n$ 为奇数，则 $|A| = 0$
> 因为 $A^T = -A$，所以 $|A^T| = |-A| = (-1)^n |A|$。
>
> 又因为 $|A^T| = |A|$ 且 $n$ 为奇数，故 $|A| = -|A|$，从而 $|A| = 0$。

### 2.2 矩阵的逆

- **定义**：若 $A$ 为方阵，且存在方阵 $B$ 使得 $AB = BA = I$，则称 $A$ **可逆**，$B$ 是 $A$ 的逆矩阵，记作 $A^{-1}$。

> [!NOTE] [例] 已知 $A^2 + 4A + 2I = O$，求 $A + I$ 和 $A + 2I$ 的逆矩阵
> - $(A + I)(A + 3I) = A^2 + 4A + 3I = (A^2 + 4A + 2I) + I = I$，所以 $(A + I)^{-1} = A + 3I$。
> - $(A + 2I)(A + 2I) = A^2 + 4A + 4I = (A^2 + 4A + 2I) + 2I = 2I$，两边同乘 $\frac{1}{2}$ 得 $(A + 2I)\left(\frac{A}{2} + I\right) = I$，所以 $(A + 2I)^{-1} = \frac{A}{2} + I$。

- **逆矩阵的性质**：
  - 若 $A$ 可逆，则逆矩阵唯一；
  - 若 $A$ 可逆，则 $A^{-1}$ 也可逆，$(A^{-1})^{-1} = A$；
  - $(AB)^{-1} = B^{-1} A^{-1}$；
  - $(A^T)^{-1} = (A^{-1})^T$；
  - $(kA)^{-1} = k^{-1} A^{-1}$（$k \neq 0$）；
  - $|A^{-1}| = |A|^{-1}$。
  - *注：与矩阵转置的性质很像。*
- **求逆矩阵的方法**：
  - 待定系数法：麻烦死了，没人用
  - 伴随矩阵法
  - 初等变换法

#### 伴随矩阵

- 由 $n$ 阶方阵各元素的**代数余子式**构成的矩阵的**转置**称为伴随矩阵 $A^*$，满足：

  $$
  A^* = \begin{bmatrix} A_{11} & A_{21} & \cdots & A_{n1} \\ A_{12} & A_{22} & \cdots & A_{n2} \\ \vdots & \vdots & \ddots & \vdots \\ A_{1n} & A_{2n} & \cdots & A_{nn} \end{bmatrix}, \qquad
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
  - 二阶矩阵：$\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$（$ad - bc \neq 0$，主对角互换、副对角变号）。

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

> [!NOTE] [例] 已知 $A$ 的伴随矩阵 $A^* = \mathrm{diag}(1, 1, 1, 8)$，求矩阵 $A$
> 由 $A A^* = |A| I$ 得 $A = |A| (A^*)^{-1}$。
>
> - 因为 $n = 4$，$|A^*| = |A|^{n-1} = |A|^3 = 8$，所以（在实数域内）$|A| = 2$；
> - $(A^*)^{-1} = \mathrm{diag}\!\left(1, 1, 1, \frac{1}{8}\right)$；
> - 故 $A = 2 \cdot \mathrm{diag}\!\left(1, 1, 1, \frac{1}{8}\right) = \mathrm{diag}\!\left(2, 2, 2, \frac{1}{4}\right)$。

### 2.3 矩阵的初等变换

矩阵的 3 种初等行变换（初等列变换同理）：

1. **对换**：交换第 $i$、$j$ 两行的位置；
2. **倍乘**：将第 $i$ 行乘以非零常数 $c$（$c \neq 0$）；
3. **倍加**：将第 $i$ 行的 $k$ 倍加到第 $j$ 行。

- **三种初等矩阵**：单位矩阵经过一次初等变换所得的矩阵称为**初等矩阵**，初等矩阵都是可逆矩阵；任意可逆矩阵都可以分解为若干个初等矩阵的乘积。

| 初等矩阵 | 形式 | 举例 | 逆矩阵 | 行列式 |
| :---: | :--- | :---: | :---: | :---: |
| 对换矩阵 $E_{ij}$ | 将单位矩阵的 $i, j$ 两行交换 | $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$ | $E_{ij}$ | $-1$ |
| 倍乘矩阵 $E_i(c)$ | 将单位矩阵的第 $i$ 行乘以 $c$ | $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ | $E_i\!\left(\frac{1}{c}\right)$ | $c$ |
| 倍加矩阵 $E_{ij}(k)$ | 在单位矩阵基础上，令 $a_{ij} = k$ | $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 3 & 0 & 1 \end{bmatrix}$ | $E_{ij}(-k)$ | $1$ |

- **初等变换与初等矩阵的关系（左行右列）**：左乘初等矩阵相当于初等**行**变换，右乘初等矩阵相当于初等**列**变换。
- **矩阵的相抵（等价）**：
  - 若 $A$ 通过一系列行、列初等变换能变成 $B$，则称 $A$ 和 $B$ **相抵（等价）**，记为 $A \simeq B$；
  - 若 $A \simeq B$，则存在可逆矩阵 $P, Q$，使 $PAQ = B$；
  - 自反性：$A \simeq A$；
  - 对称性：若 $A \simeq B$，则 $B \simeq A$；
  - 传递性：若 $A \simeq B$、$B \simeq C$，则 $A \simeq C$。
- **相抵标准型**：
  - 任意矩阵都可经一系列初等变换化为相抵标准型 $U = \begin{bmatrix} I_r & O \\ O & O \end{bmatrix}$；
  - 存在可逆矩阵 $P, Q$，使 $PAQ = U = \begin{bmatrix} I_r & O \\ O & O \end{bmatrix}$；
  - 注：其中 $P$ 是所有行变换矩阵的积，$Q$ 是所有列变换矩阵的积；
  - $r$ 称为矩阵 $A$ 的秩。

### 2.4 利用初等变换求逆矩阵

- 对矩阵 $[A \mid I]$ 进行初等行变换，把左边变成单位阵，变换的结果就是 $[I \mid A^{-1}]$。
- 如果变换过程中出现全零行，说明矩阵 $A$ 不可逆。
- 对矩阵 $[A \mid B]$ 进行初等行变换，把左边变成单位阵，变换的结果就是 $[I \mid A^{-1}B]$。
- 对矩阵 $\begin{bmatrix} A \\ \hline B \end{bmatrix}$ 进行初等列变换，把上边变成单位阵，变换的结果就是 $\begin{bmatrix} I \\ \hline BA^{-1} \end{bmatrix}$。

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
> 移项得 $AB - 2B = A \implies (A - 2I)B = A$。对 $[A - 2I \mid A]$ 作初等行变换（左侧化为 $I$ 即同时验证 $A - 2I$ 可逆）：
>
> $$
> \begin{aligned}
> \left[\begin{array}{ccc|ccc}
> -2 & 3 & 3 & 0 & 3 & 3 \\
> 1 & -1 & 0 & 1 & 1 & 0 \\
> -1 & 2 & 1 & -1 & 2 & 3
> \end{array}\right]
> &\xrightarrow{r_1 \leftrightarrow r_2}
> \left[\begin{array}{ccc|ccc}
> 1 & -1 & 0 & 1 & 1 & 0 \\
> -2 & 3 & 3 & 0 & 3 & 3 \\
> -1 & 2 & 1 & -1 & 2 & 3
> \end{array}\right] \\
> &\xrightarrow[r_3 + r_1]{r_2 + 2r_1}
> \left[\begin{array}{ccc|ccc}
> 1 & -1 & 0 & 1 & 1 & 0 \\
> 0 & 1 & 3 & 2 & 5 & 3 \\
> 0 & 1 & 1 & 0 & 3 & 3
> \end{array}\right]
> \xrightarrow{(r_3 - r_2) \div (-2)}
> \left[\begin{array}{ccc|ccc}
> 1 & -1 & 0 & 1 & 1 & 0 \\
> 0 & 1 & 3 & 2 & 5 & 3 \\
> 0 & 0 & 1 & 1 & 1 & 0
> \end{array}\right] \\
> &\xrightarrow{r_2 - 3r_3}
> \left[\begin{array}{ccc|ccc}
> 1 & -1 & 0 & 1 & 1 & 0 \\
> 0 & 1 & 0 & -1 & 2 & 3 \\
> 0 & 0 & 1 & 1 & 1 & 0
> \end{array}\right]
> \xrightarrow{r_1 + r_2}
> \left[\begin{array}{ccc|ccc}
> 1 & 0 & 0 & 0 & 3 & 3 \\
> 0 & 1 & 0 & -1 & 2 & 3 \\
> 0 & 0 & 1 & 1 & 1 & 0
> \end{array}\right]
> \end{aligned}
> $$
>
> 故 $B = \begin{bmatrix} 0 & 3 & 3 \\ -1 & 2 & 3 \\ 1 & 1 & 0 \end{bmatrix}$。

### 2.3 矩阵的初等变换

矩阵的 3 种初等行变换（初等列变换同理）：

1. **对换**：交换第 $i$、$j$ 两行的位置；
2. **倍乘**：将第 $i$ 行乘以非零常数 $c$（$c \neq 0$）；
3. **倍加**：将第 $i$ 行的 $k$ 倍加到第 $j$ 行。

- **三种初等矩阵**：单位矩阵经过一次初等变换所得的矩阵称为**初等矩阵**，初等矩阵都是可逆矩阵；任意可逆矩阵都可以分解成若干个初等矩阵的乘积。

| 初等矩阵 | 形式 | 举例 | 逆矩阵 | 行列式 |
| :---: | :--- | :---: | :---: | :---: |
| 对换矩阵 $E_{ij}$ | 将单位矩阵的 $i, j$ 两行交换 | $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$ | $E_{ij}$ | $-1$ |
| 倍乘矩阵 $E_i(c)$ | 将单位矩阵的第 $i$ 行乘以 $c$ | $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ | $E_i\!\left(\frac{1}{c}\right)$ | $c$ |
| 倍加矩阵 $E_{ij}(k)$ | 在单位矩阵基础上，令 $a_{ij} = k$ | $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 3 & 0 & 1 \end{bmatrix}$ | $E_{ij}(-k)$ | $1$ |

*注：倍乘要求 $c \neq 0$，倍加要求 $i \neq j$。按“左行右列”，$a_{ij} = k$ 的 $E_{ij}(k)$ 左乘是将第 $j$ 行的 $k$ 倍加到第 $i$ 行，右乘是将第 $i$ 列的 $k$ 倍加到第 $j$ 列。*

- **初等变换与初等矩阵的关系（左行右列）**：左乘初等矩阵相当于初等**行**变换，右乘初等矩阵相当于初等**列**变换。
- **矩阵的相抵**：
  - 若 $A$ 通过一系列行、列初等变换能变成 $B$，则称 $A$ 和 $B$ **相抵（等价）**，记为 $A \cong B$；
  - 若 $A \cong B$，则存在可逆矩阵 $P, Q$，使 $PAQ = B$；
  - 自反性：$A \cong A$；
  - 对称性：若 $A \cong B$，则 $B \cong A$；
  - 传递性：若 $A \cong B$、$B \cong C$，则 $A \cong C$。
- **相抵标准型**：
  - 任意矩阵都可经一系列初等变换化为相抵标准型 $U = \begin{bmatrix} I_r & O \\ O & O \end{bmatrix}$；
  - 存在可逆矩阵 $P, Q$，使 $PAQ = U = \begin{bmatrix} I_r & O \\ O & O \end{bmatrix}$；
  - 注：其中 $P$ 是所有行变换矩阵的积，$Q$ 是所有列变换矩阵的积；
  - $r$ 称为矩阵 $A$ 的秩。

### 2.4 矩阵的秩

- **矩阵的秩的概念**：
  - **$k$ 阶子式**：从矩阵 $A$ 中任取 $k$ 行 $k$ 列构成的行列式称为 $A$ 的 $k$ 阶子式。
  - 对于矩阵 $A$，若存在 $r$ 阶子式不为零，但所有 $r + 1$ 阶子式都为零，则 $r$ 称为矩阵 $A$ 的**秩**，记为 $r(A)$。
  - 零矩阵的秩为零。
- **矩阵的秩的求法**：
  - 对矩阵做初等行变换，看最多能把多少行消成 $0$。
  - *注：即化为行阶梯形矩阵后数非零行的行数；注意区分初等行变换与行列式运算，矩阵倍乘某行不需要向外提系数。*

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
- **矩阵运算的秩的性质**：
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

### 2.5 分块矩阵

- **分块矩阵的概念**：将大矩阵用横线或纵线分成若干小矩阵，称为**分块矩阵**（其中的小矩阵称为子块）。
  - 常用分块方式：
    - 分成四块
    - 按行或列分块
- **分块矩阵的计算**：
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

### 本章小结

- 矩阵的概念，矩阵的线性运算，矩阵乘法及其性质
- 方阵的幂与多项式，矩阵的转置及其性质
- 求矩阵逆的方法，伴随矩阵及其性质
- 矩阵与行列式的关系
- 矩阵的初等变换、初等矩阵，矩阵的相抵（等价）
- 矩阵的秩、求矩阵秩的方法、矩阵秩的性质
- 分块矩阵的概念与运算

---

## 第 3 课：线性方程组

### 3.1 线性方程组的表示形式

1. **普通形式**：
   $$
   \begin{cases}
   a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n = b_1 \\
   a_{21}x_1 + a_{22}x_2 + \dots + a_{2n}x_n = b_2 \\
   \vdots \\
   a_{m1}x_1 + a_{m2}x_2 + \dots + a_{mn}x_n = b_m
   \end{cases}
   $$
   如果 $b_1 = b_2 = \dots = b_m = 0$，则称为**齐次线性方程组**，否则称为**非齐次线性方程组**。
2. **矩阵形式**：设 $A = (a_{ij})_{m \times n}$，$\vec{X} = (x_1, x_2, \dots, x_n)^T$，$\vec{b} = (b_1, b_2, \dots, b_m)^T$，线性方程组可化为：

   $$
   A\vec{X} = \vec{b}
   $$

   其中，$A$ 称为系数矩阵，$[A \mid \vec{b}]$ 称为增广矩阵。如果 $A$ 可逆（方阵），当然可以直接求解 $\vec{X} = A^{-1}\vec{b}$。
3. **向量形式**：设 $\vec{\alpha}_j = (a_{1j}, a_{2j}, \dots, a_{mj})^T$（$j = 1, \dots, n$），$\vec{b} = (b_1, b_2, \dots, b_m)^T$，则可化为：

   $$
   x_1\vec{\alpha}_1 + x_2\vec{\alpha}_2 + \dots + x_n\vec{\alpha}_n = \vec{b}
   $$

*注：原课件 #02 三处误印为 $b_n$，因共 $m$ 个方程，此处统一修正为 $b_m$。*

【类比】以二元一次方程组为例：两个方程一定能解两个未知数吗？

- **唯一解**：$\begin{cases} x + 2y = 2 \\ -x + y = 4 \end{cases}$ $\implies$ $x = -2,\ y = 2$
- **无解**：$\begin{cases} x + 2y = 2 \\ 2x + 4y = 2 \end{cases}$
- **无穷多组解**：$\begin{cases} x + 2y = 2 \\ 2x + 4y = 4 \end{cases}$

- **线性方程组的基本问题**：
  - **个数问题**：有没有解？有几个解？
  - **解法问题**：能否给出求解的算法？
  - **结构问题**：如果解不唯一，解集结构如何？

- **克莱默法则**：
  - 如果未知数的数量和方程数量相等，而且方程组有唯一解（$|A| \neq 0$），则解为 $x_i = \dfrac{D_i}{D}$：
    - $D$ 表示系数矩阵的行列式；
    - $D_i$ 是把 $\vec{b}$ 替换到系数矩阵的第 $i$ 列后的行列式。
  - 但是克莱默法则的应用范围太局限，也太麻烦，没人用。

### 3.2 高斯消元法

- 高斯消元法就是利用初等行变换，将增广矩阵打洞，化为简单的同解方程组
- 先从上到下打左下角的洞，再从下到上打右上角的洞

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
> &\xrightarrow[\text{再 } r_2 \leftrightarrow r_3]{r_1 \leftrightarrow r_3}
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

利用初等行变换，可将增广矩阵变换成阶梯型矩阵：

$$
\left[\begin{array}{ccccccc|c}
c_{11} & \cdots & 0 & 0 & c_{1,i_r+1} & \cdots & c_{1n} & d_1 \\
0 & \cdots & c_{2i_2} & \cdots & c_{2,i_r+1} & \cdots & c_{2n} & d_2 \\
\vdots & \cdots & \cdots & \cdots & \cdots & \cdots & \cdots & \vdots \\
0 & 0 & \cdots & c_{ri_r} & c_{r,i_r+1} & \cdots & c_{rn} & d_r \\
0 & 0 & \cdots & 0 & 0 & \cdots & 0 & d_{r+1} \\
\vdots & \vdots & & \vdots & \cdots & \cdots & \cdots & \vdots \\
0 & 0 & \cdots & 0 & 0 & \cdots & 0 & 0
\end{array}\right]
$$

化为阶梯型矩阵之后，系数矩阵只有前 $r$ 行不是零，$r(A) = r$，阶梯处的 $c_{ri}$ 称为主元素：

- 若 $d_{r+1} \neq 0$，即 $r(A, b) = r + 1$：**无解**
- 若 $d_{r+1} = 0$，即 $r(A, b) = r$ 时**有解**
  - 若 $r = n$（$|A| \neq 0$），**有唯一解**，直接写出即可
  - 若 $r < n$（$|A| = 0$），**有无数组解**，需要写出通解

- **如果有无数组解，如何写出通解？**
  - 主元素对应的未知量为**基本未知量**，其余为**自由未知量**
  - 令自由未知量取任意值（$k_1, k_2, \cdots$），代回化简后方程，即可得到通解
- **有没有更快的方法？**
  - 先写特解：令所有自由未知量为零，基本未知量等于变换后的 $b$
  - 再写通解
    - 有几个自由未知量，就要写几个解
    - 每个解令其中一个自由未知量为 $1$，其余为 $0$
    - 基本未知量是变换后对应列的相反数
  - 解集是特解加通解的线性组合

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
> \vec{x} = \underbrace{\begin{bmatrix} 1 \\ 0 \\ 2 \\ -1 \\ 0 \end{bmatrix}}_{\text{特}}
> + \underbrace{k_1 \begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
> + k_2 \begin{bmatrix} -7 \\ 0 \\ -4 \\ 3 \\ 1 \end{bmatrix}}_{\text{通}}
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

**判别流程图（一般线性方程组）：**

```mermaid
flowchart TD
  A["增广矩阵"] -->|"初等行变换"| B["阶梯型矩阵"]
  B --> C{"dᵣ₊₁ ≠ 0"}
  C -->|"Y"| D["无解"]
  C -->|"N"| E{"r = n 或 |A| ≠ 0"}
  E -->|"Y"| F["唯一解"]
  E -->|"N"| G["无数组解"]
```

### 3.3 齐次线性方程组的解与总结

- **齐次线性方程组的解**
  - 如果 $b_1 = b_2 = \dots = b_m = 0$，则称为**齐次线性方程组**
  - 齐次方程组一定有解：$x_1 = x_2 = \dots = x_n = 0$，称为**零解**

```mermaid
flowchart TD
  C{"dᵣ₊₁ ≠ 0"}
  C -->|"Y"| D["无解"]
  D -.-> D2["不可能"]
  C -->|"N"| E{"r = n 或 |A| ≠ 0"}
  E -->|"Y"| F["唯一解"]
  F -.-> F2["只有零解"]
  E -->|"N"| G["无数组解"]
  G -.-> G2["有非零解"]
```

*注：齐次方阵有无数组解 $\iff |A| = 0$。*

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

#### 齐次线性方程组

- **个数问题**
  - 若 $r(A) < n$，则方程组有非零解
  - 若 $r(A) = n$，则方程组只有零解
- **解法问题**：高斯消元法
- **结构问题**
  - 每次令其中一个自由未知数为 $1$，其余为 $0$，可得一个解向量
  - 自由未知数一共有 $n - r$ 个，这些解向量构成**基础解系**
  - 通解就是基础解系的线性组合，**基础解系可以张成解空间**
  - 基础解系是解空间的极大无关组

#### 非齐次线性方程组

- **个数问题**
  - 若 $r(A, b) \neq r(A)$，则方程组无解
  - 若 $r(A, b) = r(A) = n$，则方程组有唯一解
  - 若 $r(A, b) = r(A) < n$，则方程组有无穷组解
- **解法问题**：高斯消元法
- **结构问题**
  - 令所有自由未知量为 $0$，求出一个**特解**
  - 非齐次方程组的通解，是齐次方程组的通解加这个特解

### 本章小结

- 齐次与非齐次线性方程组的：
  - 个数问题
  - 解法问题
  - 结构问题

---

## 第 4 课：向量

### 4.1 向量的概念与运算

- **$n$ 维向量的概念**：
  - $n \times 1$ 矩阵称为列向量；$1 \times n$ 矩阵称为行向量：

    $$
    \vec{\alpha} = (a_1, a_2, \dots, a_n)^T, \qquad \vec{\beta} = (b_1, b_2, \dots, b_n)
    $$

  - 向量 $\vec{\alpha}$ 一般认为是列向量，行向量用其转置表示 $\vec{\alpha}^T$；
  - 向量 $\vec{\alpha}$ 的长度 $|\vec{\alpha}| = \sqrt{a_1^2 + a_2^2 + \dots + a_n^2}$；
  - 所有分量全为零的向量称为**零向量**，长度为 $1$ 的向量称为**单位向量**；
  - 一个 $m \times n$ 矩阵可看做由 $m$ 个行向量组成，也可以看做由 $n$ 个列向量组成：

    $$
    A = \begin{bmatrix}
    a_{11} & a_{12} & a_{13} & a_{14} \\
    a_{21} & a_{22} & a_{23} & a_{24} \\
    a_{31} & a_{32} & a_{33} & a_{34}
    \end{bmatrix}
    = \begin{bmatrix} \vec{\alpha}_1 & \vec{\alpha}_2 & \vec{\alpha}_3 & \vec{\alpha}_4 \end{bmatrix}
    = \begin{bmatrix} \vec{\beta}_1^T \\ \vec{\beta}_2^T \\ \vec{\beta}_3^T \end{bmatrix}
    $$

- **向量的线性运算**：
  $n$ 维向量的加法和数乘只需逐元素运算，具有以下运算性质：
  - 交换律：$\vec{\alpha} + \vec{\beta} = \vec{\beta} + \vec{\alpha}$
  - 结合律：$(\vec{\alpha} + \vec{\beta}) + \vec{\gamma} = \vec{\alpha} + (\vec{\beta} + \vec{\gamma})$，$k(h\vec{\alpha}) = kh\vec{\alpha}$
  - 分配律：$(k + h)\vec{\alpha} = k\vec{\alpha} + h\vec{\alpha}$，$k(\vec{\alpha} + \vec{\beta}) = k\vec{\alpha} + k\vec{\beta}$

- **向量的内积**：
  向量 $\vec{\alpha} = (a_1, a_2, \dots, a_n)^T$，$\vec{\beta} = (b_1, b_2, \dots, b_n)^T$ 的内积定义为

  $$
  (\vec{\alpha}, \vec{\beta}) = \vec{\alpha}^T \vec{\beta} = a_1 b_1 + a_2 b_2 + \dots + a_n b_n
  $$

  若 $\vec{\alpha}^T \vec{\beta} = 0$，则称 $\vec{\alpha}$ 与 $\vec{\beta}$ **正交（垂直）**。

  向量内积具有以下性质：
  - 对称：$(\vec{\alpha}, \vec{\beta}) = (\vec{\beta}, \vec{\alpha})$
  - 分配：$(\vec{\alpha} + \vec{\beta}, \vec{\gamma}) = (\vec{\alpha}, \vec{\gamma}) + (\vec{\beta}, \vec{\gamma})$
  - 数乘：$(k\vec{\alpha}, \vec{\beta}) = (\vec{\alpha}, k\vec{\beta}) = k(\vec{\alpha}, \vec{\beta})$
  - 正定：$(\vec{\alpha}, \vec{\alpha}) = |\vec{\alpha}|^2 \ge 0$

### 4.2 向量的线性相关性

#### 线性方程组的向量形式

$$
\begin{cases}
a_{11}x_1 + a_{12}x_2 + \dots + a_{1n}x_n = b_1 \\
a_{21}x_1 + a_{22}x_2 + \dots + a_{2n}x_n = b_2 \\
\vdots \\
a_{m1}x_1 + a_{m2}x_2 + \dots + a_{mn}x_n = b_m
\end{cases}
\iff
x_1 \begin{bmatrix} a_{11} \\ a_{21} \\ \vdots \\ a_{m1} \end{bmatrix}
+ x_2 \begin{bmatrix} a_{12} \\ a_{22} \\ \vdots \\ a_{m2} \end{bmatrix}
+ \dots
+ x_n \begin{bmatrix} a_{1n} \\ a_{2n} \\ \vdots \\ a_{mn} \end{bmatrix}
= \begin{bmatrix} b_1 \\ b_2 \\ \vdots \\ b_m \end{bmatrix}
$$

设 $\vec{\alpha}_j = (a_{1j}, a_{2j}, \dots, a_{mj})^T$，$\vec{b} = (b_1, b_2, \dots, b_m)^T$，则可化为：

$$
x_1\vec{\alpha}_1 + x_2\vec{\alpha}_2 + \dots + x_n\vec{\alpha}_n = \vec{b}
$$

*注：原课件向量 $\vec{b}$ 末项误印为 $b_n$，应为 $b_m$。*

#### 线性组合与线性表出

- 对于 $s$ 个 $n$ 维向量 $\vec{\alpha}_1, \vec{\alpha}_2, \dots, \vec{\alpha}_s$，$k_1\vec{\alpha}_1 + k_2\vec{\alpha}_2 + \dots + k_s\vec{\alpha}_s$ 称为他们的一个**线性组合**。
- 若向量 $\vec{\beta}$ 是 $\vec{\alpha}_1, \vec{\alpha}_2, \dots, \vec{\alpha}_s$ 的一个线性组合，$\vec{\beta} = k_1\vec{\alpha}_1 + k_2\vec{\alpha}_2 + \dots + k_s\vec{\alpha}_s$，则称 $\vec{\beta}$ 能被 $\vec{\alpha}_1, \vec{\alpha}_2, \dots, \vec{\alpha}_s$ **线性表出**。
- 将所有向量拼成矩阵 $A$，则线性表出问题等价于解方程组 $A\vec{X} = \vec{\beta}$：
  - $\vec{\beta}$ 能被 $\vec{\alpha}_1, \vec{\alpha}_2, \dots, \vec{\alpha}_s$ 线性表出的条件是 **$r(A) = r(A, \vec{\beta})$**；
  - 若 $B$ 的所有列向量能被 $A$ 的列向量线性表出，则 **$r(B) \le r(A)$**。

【类比】在三维空间中，若选择两个不共线的向量，则它们的线性组合在同一平面上\
这个平面上的向量可以被它们线性表出，不在这个平面上的向量不能被它们线性表出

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

- 对于两个 $n$ 维向量组 $A, B$，如果任何一个向量都能被另一个向量组线性表出，则称 $A$ 和 $B$ **等价**，记为 $A \sim B$。
- 向量组 $A, B$ 等价的条件是 $r(A) = r(B) = r([A\ B])$。

【类比】在三维空间中，如果 $A, B$ 各由两个不共线向量组成，则 $A, B$ 各能张成一个平面\
如果它们张成的是同一个平面，则它们是等价的

> [!NOTE] [例] 判断向量组 $\vec{\alpha}_1 = (1, -1, 1, -1)^T, \vec{\alpha}_2 = (3, 1, 1, 3)^T$ 与 $\vec{\beta}_1 = (2, 0, 1, 1)^T, \vec{\beta}_2 = (1, 1, 0, 2)^T, \vec{\beta}_3 = (3, -1, 2, 0)^T$ 是否等价
> 分别求 $r(A)$、$r(B)$ 与 $r([A, B])$：
>
> $$
> A = \begin{bmatrix} 1 & 3 \\ -1 & 1 \\ 1 & 1 \\ -1 & 3 \end{bmatrix}
> \longrightarrow \begin{bmatrix} 1 & 3 \\ 0 & 4 \\ 0 & -2 \\ 0 & 6 \end{bmatrix}
> \longrightarrow \begin{bmatrix} 1 & 3 \\ 0 & 1 \\ 0 & 0 \\ 0 & 0 \end{bmatrix}
> \implies r(A) = 2
> $$
>
> *注：原板书 $A$ 变换第二步第 4 行误写为 $(0, 4)$，应为 $(0, 6)$。*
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

- 对于 $s$ 个 $n$ 维向量 $\vec{\alpha}_1, \vec{\alpha}_2, \dots, \vec{\alpha}_s$，若存在**不全为零**的实数使 $k_1\vec{\alpha}_1 + k_2\vec{\alpha}_2 + \dots + k_s\vec{\alpha}_s = \vec{0}$，则称他们**线性相关**，否则称为**线性无关**。
- 线性相关等价于其中存在向量能被其他向量线性表出。
- 将所有向量拼成矩阵 $A$，则线性相关等价于方程组 $A\vec{X} = \vec{0}$ 有非零解。
- $\vec{\alpha}_1, \vec{\alpha}_2, \dots, \vec{\alpha}_s$ 线性相关的条件是 $r(A) < s$；线性无关的条件是 $r(A) = s$。

【类比】在三维空间中，3 个不共面的向量是线性无关的，但是 3 个共面的向量是线性相关的\
如果超过 3 个向量，那么肯定线性相关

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

- 只要有零向量，就线性相关；
- 成比例的向量线性相关；
- 任意 $n + 1$ 个向量（$n$ 维空间中）一定线性相关；
- **部分向量相关，则整体相关**；
- **部分分量无关，则整体无关**（即“短无关则长无关”）；
- 原本无关的向量组，加入一个向量变成相关，说明新加入向量能被原向量组线性表出。

#### 极大无关组

- 在向量组中，取出 $r$ 个线性无关的向量，若再加入任何一个就线性相关，则这 $r$ 个向量是**极大无关组**，其中 $r$ 就是向量组的秩。
- 矩阵各行向量的秩（行秩）等于各列向量的秩（列秩），就等于矩阵的秩。
- 向量组的极大无关组**不唯一**，且都**互相等价**。
- 若 $r = s$（原向量个数），说明向量组本身线性无关。*（注：原课件此处误印为 $r = n$，实指向量个数 $s$。）*

【类比】\
在三维空间中，如果所有向量都共线，则秩为 $1$\
如果所有向量不共线但共面，则秩为 $2$\
如果这些向量不共面，则秩为 $3$

- **极大无关组的求法**：将向量组按列拼接成矩阵，做行变换形成阶梯型矩阵，阶梯处对应的原向量构成极大无关组。

> [!NOTE] [例] 求下列向量的一个极大无关组，并将其他向量用极大无关组中的向量线性表示
> $$
> \vec{\alpha}_1 = \begin{bmatrix} 1 \\ -2 \\ 0 \\ 3 \end{bmatrix},\quad
> \vec{\alpha}_2 = \begin{bmatrix} 2 \\ -5 \\ -3 \\ 6 \end{bmatrix},\quad
> \vec{\alpha}_3 = \begin{bmatrix} 0 \\ 1 \\ 3 \\ 0 \end{bmatrix},\quad
> \vec{\alpha}_4 = \begin{bmatrix} 2 \\ -1 \\ 4 \\ -7 \end{bmatrix},\quad
> \vec{\alpha}_5 = \begin{bmatrix} 5 \\ -8 \\ 1 \\ 2 \end{bmatrix}
> $$
>
> 按列拼成矩阵作初等行变换并化为行最简形：
>
> $$
> \begin{bmatrix}
> 1 & 2 & 0 & 2 & 5 \\
> -2 & -5 & 1 & -1 & -8 \\
> 0 & -3 & 3 & 4 & 1 \\
> 3 & 6 & 0 & -7 & 2
> \end{bmatrix}
> \longrightarrow
> \begin{bmatrix}
> 1 & 2 & 0 & 2 & 5 \\
> 0 & -1 & 1 & 3 & 2 \\
> 0 & -3 & 3 & 4 & 1 \\
> 0 & 0 & 0 & 1 & 1
> \end{bmatrix}
> \longrightarrow
> \begin{bmatrix}
> 1 & 0 & 2 & 0 & 1 \\
> 0 & 1 & -1 & 0 & 1 \\
> 0 & 0 & 0 & 1 & 1 \\
> 0 & 0 & 0 & 0 & 0
> \end{bmatrix}
> $$
>
> 主元位于第 1、2、4 列，故一个极大无关组为 $\{\vec{\alpha}_1, \vec{\alpha}_2, \vec{\alpha}_4\}$。其余向量由对应列系数直接读出：
>
> $$
> \vec{\alpha}_3 = 2\vec{\alpha}_1 - \vec{\alpha}_2, \qquad \vec{\alpha}_5 = \vec{\alpha}_1 + \vec{\alpha}_2 + \vec{\alpha}_4
> $$
>
> *注*：原视频板书误将 $\vec{\alpha}_5$ 写为 $\vec{\alpha}_1 + \vec{\alpha}_3 + \vec{\alpha}_4$，经核对 $\vec{\alpha}_1 + \vec{\alpha}_2 + \vec{\alpha}_4 = (5, -8, 1, 2)^T = \vec{\alpha}_5$。

### 4.3 向量空间

- **向量空间的概念**：
  - 设 $V$ 为 $n$ 维向量的集合，如果 $V$ 非空，且对加法和数乘封闭，则 $V$ 称为**向量空间**；
  - 注：向量空间必须含零向量；
  - 若向量空间 $V_1 \subseteq V_2$，则 $V_1$ 称为 $V_2$ 的子空间。

【类比】过原点的平面内的所有向量构成一个线性空间\
这个平面内过原点的一条直线上的向量是它的子空间

- **向量空间的基**：
  - 向量空间中的极大无关组就是向量的一组**基**，其中向量的数量称为线性空间的维数 $\dim V = n$；
  - 判定基的步骤：
    - 所有基线性无关；
    - 向量空间中所有向量都能被这组基表示，或这组基的秩等于向量空间维数。
  - 对于一组基 $\vec{a}_1, \vec{a}_2, \dots, \vec{a}_n$，向量空间中任意向量 $\vec{\alpha}$ 都能被其唯一地线性表出：

    $$
    \vec{\alpha} = x_1\vec{a}_1 + x_2\vec{a}_2 + \dots + x_n\vec{a}_n
    $$

    其中 $(x_1, x_2, \dots, x_n)$ 称为向量 $\vec{\alpha}$ 在这组基下的**坐标**。

> [!NOTE] [例] 设 $\vec{\alpha}_1 = (0, 1, -1)^T$、$\vec{\alpha}_2 = (2, 1, -1)^T$、$\vec{\alpha}_3 = (-1, 2, -1)^T$、$\vec{\beta} = (1, 1, 1)^T$，求 $\vec{\beta}$ 在这组基下的坐标
> 对增广矩阵 $[A \mid \vec{\beta}]$ 作初等行变换：
>
> $$
> \left[\begin{array}{ccc|c}
> 0 & 2 & -1 & 1 \\
> 1 & 1 & 2 & 1 \\
> -1 & -1 & -1 & 1
> \end{array}\right]
> \longrightarrow
> \left[\begin{array}{ccc|c}
> 1 & 0 & 0 & -\frac{9}{2} \\
> 0 & 1 & 0 & \frac{3}{2} \\
> 0 & 0 & 1 & 2
> \end{array}\right]
> $$
>
> 因此 $\vec{\beta}$ 在这组基下的坐标为 $(-4.5,\ 1.5,\ 2)$。

- **过渡矩阵与坐标变换**：
  - 如果 $\vec{a}_1, \vec{a}_2, \dots, \vec{a}_n$ 和 $\vec{b}_1, \vec{b}_2, \dots, \vec{b}_n$ 都是线性空间 $V$ 的一组基，则它们可以相互线性表出，满足下列关系的矩阵 $C$ 称为**过渡矩阵**：

    $$
    \begin{bmatrix} \vec{b}_1 & \vec{b}_2 & \dots & \vec{b}_n \end{bmatrix}
    = \begin{bmatrix} \vec{a}_1 & \vec{a}_2 & \dots & \vec{a}_n \end{bmatrix} C, \qquad C = A^{-1}B
    $$

  - 过渡矩阵就是 $B$ 如何用 $A$ 线性表出；
  - 若向量在两组基下的坐标分别是 $X, Y$，则有 $X = CY$ 或 $Y = C^{-1}X$。

> [!NOTE] [例] 设 $\vec{\alpha}_1 = (1, 0, 0)^T, \vec{\alpha}_2 = (1, 1, 0)^T, \vec{\alpha}_3 = (1, 1, 1)^T$，$\vec{\beta}_1 = (1, 2, 1)^T, \vec{\beta}_2 = (2, 3, 3)^T, \vec{\beta}_3 = (3, 7, 1)^T$
> **(1)** 求 $\vec{\alpha}_1, \vec{\alpha}_2, \vec{\alpha}_3$ 到 $\vec{\beta}_1, \vec{\beta}_2, \vec{\beta}_3$ 的过渡矩阵 $C = A^{-1}B$：
>
> $$
> \left[\begin{array}{ccc|ccc}
> 1 & 1 & 1 & 1 & 2 & 3 \\
> 0 & 1 & 1 & 2 & 3 & 7 \\
> 0 & 0 & 1 & 1 & 3 & 1
> \end{array}\right]
> \longrightarrow
> \left[\begin{array}{ccc|ccc}
> 1 & 0 & 0 & -1 & -1 & -4 \\
> 0 & 1 & 0 & 1 & 0 & 6 \\
> 0 & 0 & 1 & 1 & 3 & 1
> \end{array}\right]
> \implies C = \begin{bmatrix} -1 & -1 & -4 \\ 1 & 0 & 6 \\ 1 & 3 & 1 \end{bmatrix}
> $$
>
> **(2)** 某向量在基 $\vec{\alpha}$ 中的坐标为 $X = (-2, 1, 2)^T$，求它在基 $\vec{\beta}$ 中的坐标 $Y = C^{-1}X$：
>
> $$
> \left[\begin{array}{ccc|c}
> -1 & -1 & -4 & -2 \\
> 1 & 0 & 6 & 1 \\
> 1 & 3 & 1 & 2
> \end{array}\right]
> \longrightarrow
> \left[\begin{array}{ccc|c}
> 1 & 0 & 0 & 13 \\
> 0 & 1 & 0 & -3 \\
> 0 & 0 & 1 & -2
> \end{array}\right]
> \implies Y = \begin{bmatrix} 13 \\ -3 \\ -2 \end{bmatrix}
> $$

- **标准正交基**：
  - 一组两两正交的非零向量构成的向量组称为正交向量组；
  - 在 $\mathbb{R}^n$ 中，$n$ 个正交向量构成正交基，由单位向量组成的正交基称为**标准正交基**；
  - 正交向量组线性无关。
- **施密特正交化**：
  - 将 $\vec{a}_1, \vec{a}_2, \dots, \vec{a}_n$ 转化为标准正交向量组的方法是：

  $$
  \vec{b}_1 = \vec{a}_1, \qquad
  \vec{b}_2 = \vec{a}_2 - \frac{(\vec{a}_2, \vec{b}_1)}{(\vec{b}_1, \vec{b}_1)}\vec{b}_1, \qquad
  \vec{b}_3 = \vec{a}_3 - \frac{(\vec{a}_3, \vec{b}_1)}{(\vec{b}_1, \vec{b}_1)}\vec{b}_1 - \frac{(\vec{a}_3, \vec{b}_2)}{(\vec{b}_2, \vec{b}_2)}\vec{b}_2, \ \dots
  $$

  - 然后再做单位化即可：$\vec{c}_i = \dfrac{\vec{b}_i}{|\vec{b}_i|}$。
  - *注：上述公式本身得到的是正交向量组（老师已在板书旁补注“正交”），再经单位化才得标准正交向量组；原课件下例小标题误印为“过渡矩阵与坐标变换”。*

> [!NOTE] [例] 将 $\mathbb{R}^3$ 的一组基 $\vec{\alpha}_1 = (1, 1, 1)^T$、$\vec{\alpha}_2 = (-1, 0, -1)^T$、$\vec{\alpha}_3 = (-1, 2, 3)^T$ 化为标准正交基
> - $\vec{b}_1 = \vec{\alpha}_1 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}$，单位化得 $\vec{c}_1 = \dfrac{1}{\sqrt{3}}\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}$；
> - $\vec{b}_2 = \begin{bmatrix} -1 \\ 0 \\ -1 \end{bmatrix} - \dfrac{-2}{3}\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} = \dfrac{1}{3}\begin{bmatrix} -1 \\ 2 \\ -1 \end{bmatrix}$，单位化得 $\vec{c}_2 = \dfrac{1}{\sqrt{6}}\begin{bmatrix} -1 \\ 2 \\ -1 \end{bmatrix}$；
> - $\vec{b}_3 = \begin{bmatrix} -1 \\ 2 \\ 3 \end{bmatrix} - \dfrac{4}{3}\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} - \dfrac{2/3}{2/3}\cdot\dfrac{1}{3}\begin{bmatrix} -1 \\ 2 \\ -1 \end{bmatrix} = \begin{bmatrix} -2 \\ 0 \\ 2 \end{bmatrix}$，单位化得 $\vec{c}_3 = \dfrac{1}{\sqrt{2}}\begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix}$。

- **正交矩阵**：
  - 对于 $n$ 阶实矩阵，若 $Q^T Q = I$，则 $Q$ 称为**正交矩阵**；
  - $Q$ 的行、列向量组是标准正交向量组，可看做标准正交基；
  - $Q^{-1} = Q^T$，仍是正交矩阵；
  - $|Q| = \pm 1$；
  - 正交矩阵的乘积仍然是正交矩阵。

### 本章小结

- 向量的概念、线性运算、内积
- 求线性表出，判断向量组等价，判断线性相关和无关，求极大无关组
- 求某组基下的坐标，求过渡矩阵，基变换
- 施密特正交化，标准正交基
- 正交矩阵的概念和性质

---

## 第 5 课：特征值与特征向量

### 5.1 特征值与特征向量

- **特征值与特征向量的概念**：
  - 对于 $n$ 阶方阵 $A$，若存在数 $\lambda$ 和非零向量 $X$，使 $AX = \lambda X$；
  - 则称 $\lambda$ 是 $A$ 的**特征值**，$X$ 是 $A$ 的属于特征值 $\lambda$ 的**特征向量**。
- **特征值与特征向量的计算**：
  - 计算矩阵的特征多项式 $f_A(\lambda) = |\lambda I - A|$；
  - 求出 $f_A(\lambda)$ 的所有根，这就是 $A$ 的全部特征值；
  - 特征方程 $(\lambda I - A)X = 0$ 的解就是特征向量：
    - 需将每个特征值依次代入方程组，并求出基础解系；
    - 基础解系的所有**非零线性组合**都是 $A$ 的属于特征值 $\lambda$ 的特征向量。

> [!NOTE] [例] 求下列矩阵的特征值和对应的特征向量
> $$
> A = \begin{bmatrix} -1 & 1 & 0 \\ -4 & 3 & 0 \\ 1 & 0 & 2 \end{bmatrix}
> $$
>
> **特征多项式**：
>
> $$
> f_A(\lambda) = |\lambda I - A|
> = \begin{vmatrix} \lambda + 1 & -1 & 0 \\ 4 & \lambda - 3 & 0 \\ -1 & 0 & \lambda - 2 \end{vmatrix}
> = (\lambda - 2)\begin{vmatrix} \lambda + 1 & -1 \\ 4 & \lambda - 3 \end{vmatrix}
> = (\lambda - 2)(\lambda - 1)^2
> $$
>
> 令 $f_A(\lambda) = 0$，得特征值 $\lambda_1 = \lambda_2 = 1$，$\lambda_3 = 2$。
>
> - **当 $\lambda = 1$ 时**：
>   $$
>   I - A = \begin{bmatrix} 2 & -1 & 0 \\ 4 & -2 & 0 \\ -1 & 0 & -1 \end{bmatrix}
>   \longrightarrow \begin{bmatrix} 2 & -1 & 0 \\ 1 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}
>   \implies \vec{x} = k\begin{bmatrix} 1 \\ 2 \\ -1 \end{bmatrix}\ (k \neq 0)
>   $$
> - **当 $\lambda = 2$ 时**：
>   $$
>   2I - A = \begin{bmatrix} 3 & -1 & 0 \\ 4 & -1 & 0 \\ -1 & 0 & 0 \end{bmatrix}
>   \longrightarrow \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}
>   \implies \vec{x} = k\begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}\ (k \neq 0)
>   $$
>
> *注：原视频板书误将 $\lambda = 2$ 对应的特征向量写成 $k(1, -1, 0)^T$；验算 $A(0, 0, 1)^T = (0, 0, 2)^T = 2(0, 0, 1)^T$，自由元为 $x_3$。另外板书验算迹：$\mathrm{tr}(A) = -1 + 3 + 2 = 4 = 2 + 1 + 1$（重根 $1$ 计两次）。*

- **特征值与特征向量的性质**：
  - 特征值的和等于迹，特征值的乘积等于行列式：

    $$
    \mathrm{tr}\,A = \sum \lambda_i, \qquad |A| = \prod \lambda_i \quad (\text{需考虑重数})
    $$

  - 同一特征值的特征向量，非零线性组合也是特征向量；
  - 不同特征值的特征向量线性无关（注：原 PPT 印为“正交”，老师课上已改写为“线性无关”）；
  - 若 $\lambda$ 是 $A$ 的特征值，则相关矩阵的特征值如下，特征向量都不变：

| 矩阵 | $f(A)$ | $A^{-1}$ | $A^*$ |
| :---: | :---: | :---: | :---: |
| **特征值** | $f(\lambda)$ | $\lambda^{-1}$ | $\lambda^{-1}\lvert A\rvert$ |

*注：同一特征值原课件未写“非零”；不同特征值原课件误印为“正交”，老师课上已改写为“线性无关”；表格后两列要求 $A$ 可逆（$\lambda \neq 0$）；板书举例：$A^2 \to \lambda^2$，$A + I \to \lambda + 1$。*

> [!NOTE] [例] 若 $2A + 3I$ 不可逆，求 $A$ 的一个特征值
> 因为 $2A + 3I$ 不可逆，所以 $0$ 是 $2A + 3I$ 的一个特征值。由相关矩阵特征值关系得 $2\lambda + 3 = 0$，即 $\lambda = -\dfrac{3}{2}$。

> [!NOTE] [例] 设 $A$ 是三阶方阵，特征值为 $1, 2, -1$，求 $|A^3 - 5A^2 + A^*|$
> 先求 $|A| = 1 \times 2 \times (-1) = -2$。记 $f(\lambda) = \lambda^3 - 5\lambda^2 + |A|\lambda^{-1} = \lambda^3 - 5\lambda^2 - 2\lambda^{-1}$，依次代入三个特征值：
>
> - $\lambda = 1$：$1 - 5 - 2 = -6$
> - $\lambda = 2$：$8 - 20 - 1 = -13$
> - $\lambda = -1$：$-1 - 5 + 2 = -4$
>
> 故 $|A^3 - 5A^2 + A^*| = (-6) \times (-13) \times (-4) = -312$。
>
> *注*：原视频板书计算 $\lambda = 2$ 时误得 $-3$（算出 $-72$），经逐项核对 $2^3 - 5 \times 2^2 + (-2)/2 = -13$，正确结果为 $-312$。

### 5.2 相似矩阵

- **矩阵相似的概念**：
  - 对于 $n$ 阶方阵 $A, B$，若存在可逆方阵 $P$ 使 $B = P^{-1}AP$，则 $A$ 与 $B$ **相似**，记为 $A \sim B$；
  - 自反性：$A \sim A$；
  - 对称性：若 $A \sim B$，则 $B \sim A$；
  - 传递性：若 $A \sim B$、$B \sim C$，则 $A \sim C$。
- **相似矩阵的性质**：
  - 相似矩阵的特征值相同，迹和行列式当然相同；
  - 秩相同，可逆性相同，若可逆则 $A^{-1} \sim B^{-1}$；
  - $f(A) \sim f(B)$。

> [!NOTE] [例] 已知下列矩阵 $A, B$ 相似，求 $a, b$ 的值
> $$
> A = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 0 & 2 \\ 0 & 2 & a \end{bmatrix}, \qquad
> B = \begin{bmatrix} 2 & 0 & 0 \\ 0 & b & 0 \\ 0 & 0 & -1 \end{bmatrix}
> $$
>
> 由迹与行列式相等列方程组：
>
> $$
> \begin{cases}
> \mathrm{tr}(A) = \mathrm{tr}(B) \implies 2 + a = 2 + b - 1 \\
> |A| = |B| \implies -8 = -2b
> \end{cases}
> \implies
> \begin{cases}
> a = 3 \\
> b = 4
> \end{cases}
> $$

- **相似对角化**：
  - 对于矩阵 $A$，若存在可逆矩阵 $P$ 使 $P^{-1}AP$ 是对角矩阵，则 $A$ 可相似对角化；
  - 可相似对角化的条件：$n$ 阶方阵 $A$ 有 $n$ 个**线性无关**的特征向量；
  - 可逆矩阵 $P$ 就由这 $n$ 个向量拼成，所得对角矩阵就是 $\mathrm{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$。

> [!NOTE] [例] 判断下列矩阵能否相似对角化；如果能，求出一个可逆矩阵 $P$ 使 $P^{-1}AP$ 为对角矩阵
> $$
> A = \begin{bmatrix} -2 & 1 & 1 \\ 0 & 2 & 0 \\ -4 & 1 & 3 \end{bmatrix}
> $$
>
> $$
> f_A(\lambda) = |\lambda I - A| = (\lambda - 2)\begin{vmatrix} \lambda + 2 & -1 \\ 4 & \lambda - 3 \end{vmatrix} = (\lambda - 2)^2(\lambda + 1) \implies \lambda = 2, 2, -1
> $$
>
> - **$\lambda = 2$**：$2I - A = \begin{bmatrix} 4 & -1 & -1 \\ 0 & 0 & 0 \\ 4 & -1 & -1 \end{bmatrix} \to \begin{bmatrix} 4 & -1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$，得 $\vec{x} = k_1\begin{bmatrix} 1 \\ 4 \\ 0 \end{bmatrix} + k_2\begin{bmatrix} 1 \\ 0 \\ 4 \end{bmatrix}$；
> - **$\lambda = -1$**：$-I - A = \begin{bmatrix} 1 & -1 & -1 \\ 0 & -3 & 0 \\ 4 & -1 & -4 \end{bmatrix} \to \begin{bmatrix} 1 & 0 & -1 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}$，得 $\vec{x} = k\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}$。
>
> 共有 $3$ 个线性无关的特征向量，故可相似对角化。取 $P = \begin{bmatrix} 1 & 1 & 1 \\ 4 & 0 & 0 \\ 0 & 4 & 1 \end{bmatrix}$，则 $P^{-1}AP = \mathrm{diag}(2, 2, -1)$。

### 5.3 实对称矩阵的相似对角化

- 实对称矩阵 $A$ 的特征值**都是实数**，不同特征值的特征向量**一定正交**。
- 一定存在正交阵 $Q$，使得 $Q^{-1}AQ = Q^T AQ = \mathrm{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$ 是对角阵（其中 $QQ^T = I,\ Q^{-1} = Q^T$）。
- **求解步骤**：
  - 先求 $A$ 的特征值 $\lambda_1, \lambda_2, \dots, \lambda_n$；
  - 对于每一个特征值，求 $(\lambda_i I - A)X = 0$ 的基础解系，得到特征向量；
  - 对**同一特征值**的特征向量进行**施密特正交化**，得到标准正交特征向量组（不同特征值的只需单位化）；
  - 把所有特征向量拼接起来就得到矩阵 $Q$，特征值构成对角阵。

> [!NOTE] [例] 求正交矩阵 $Q$，使 $Q^{-1}AQ = Q^T AQ$ 为对角矩阵
> $$
> A = \begin{bmatrix} 0 & -1 & 1 \\ -1 & 0 & 1 \\ 1 & 1 & 0 \end{bmatrix}
> $$
>
> $f_A(\lambda) = (\lambda - 1)^2(\lambda + 2) \implies \lambda = 1, 1, -2$。
>
> - **$\lambda = 1$**：$I - A = \begin{bmatrix} 1 & 1 & -1 \\ 1 & 1 & -1 \\ -1 & -1 & 1 \end{bmatrix} \to \begin{bmatrix} 1 & 1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$，基础解系 $\vec{a}_1 = \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}, \vec{a}_2 = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}$。
>   施密特正交化：$\vec{b}_1 = \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} \implies \vec{c}_1 = \dfrac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}$；$\vec{b}_2 = \vec{a}_2 - \dfrac{1}{2}\vec{b}_1 = \dfrac{1}{2}\begin{bmatrix} 1 \\ 1 \\ 2 \end{bmatrix} \implies \vec{c}_2 = \dfrac{1}{\sqrt{6}}\begin{bmatrix} 1 \\ 1 \\ 2 \end{bmatrix}$。
> - **$\lambda = -2$**：$-2I - A \to \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$，得 $\vec{x} = k\begin{bmatrix} 1 \\ 1 \\ -1 \end{bmatrix}$，单位化得 $\vec{c}_3 = \dfrac{1}{\sqrt{3}}\begin{bmatrix} 1 \\ 1 \\ -1 \end{bmatrix}$。
>
> 故 $Q = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{3}} \\ -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{3}} \\ 0 & \frac{2}{\sqrt{6}} & -\frac{1}{\sqrt{3}} \end{bmatrix}$，且 $Q^{-1}AQ = Q^T AQ = \mathrm{diag}(1, 1, -2)$。

> [!NOTE] [例] 设 $A = \begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}$，求 $A^n$
> $f_A(\lambda) = (\lambda - 1)(\lambda - 3) \implies \lambda_1 = 1, \lambda_2 = 3$。
>
> 对应单位特征向量为 $\vec{c}_1 = \dfrac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}$、$\vec{c}_2 = \dfrac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \end{bmatrix}$，即 $Q = \dfrac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$，满足 $Q^T A Q = \Lambda = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$。
>
> $$
> A^n = (Q\Lambda Q^{-1})(Q\Lambda Q^{-1})\cdots(Q\Lambda Q^{-1}) = Q\Lambda^n Q^{-1} = Q\Lambda^n Q^T
> = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 3^n \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
> = \frac{1}{2}\begin{bmatrix} 1 + 3^n & 1 - 3^n \\ 1 - 3^n & 1 + 3^n \end{bmatrix}
> $$

- **【整理】矩阵 $A$ 可逆的等价条件**：
  - $|A| \neq 0$；
  - $A$ 可通过**一系列**初等变换化为 $I$，可分解为一系列初等矩阵的乘积；
  - $r(A) = n$；
  - $Ax = 0$ 只有零解，$Ax = b$ 有唯一解；
  - $A$ 的所有行向量线性无关，列向量线性无关；
  - $\mathbb{R}^n$ 中任意向量可由 $A$ 的行向量或列向量线性表出；
  - $A$ 的所有特征值不为零。

### 本章小结

- 特征值和特征向量的概念和求法
- 特征值和特征向量的性质
- 相似矩阵的概念和性质
- 矩阵能相似对角化的条件
- 相似对角化的方法，实对称矩阵正交对角化的方法
- 矩阵可逆的等价条件

---

## 第 6 课：二次型

### 6.1 二次型的概念

- **二次型**：
  - $n$ 个变量 $x_1, x_2, \dots, x_n$ 的二次齐次多项式函数 $Q(x_1, x_2, \dots, x_n) = \sum\sum a_{ij}x_i x_j$ 称为 $n$ 元**二次型**；
  - 若记对称矩阵 $A = (a_{ij})_{n \times n}$，$\vec{X} = (x_1, x_2, \dots, x_n)^T$，则二次型可写成 $X^T A X$；
    - *注：原课件误印为 $(a_{ij})_{m \times n}$，对称矩阵必为方阵。*
    - 其中对称矩阵 $A$ 称为**二次型的矩阵**，二次型与矩阵是一一对应的；
    - **写法**：平方项系数写在对角线上，**交叉项系数除以 $2$ 写在两边**。

> [!NOTE] [例] 写出 $Q(x_1, x_2, x_3) = 3x_1^2 + x_2^2 - x_3^2 + 2x_1x_2 - x_1x_3 + 4x_2x_3$ 的二次型矩阵
> $$
> A = \begin{bmatrix} 3 & 1 & -0.5 \\ 1 & 1 & 2 \\ -0.5 & 2 & -1 \end{bmatrix}
> $$

### 6.2 二次型的标准形

- **矩阵的合同（相合）**：
  - 对于 $n$ 阶方阵 $A, B$，若存在可逆方阵 $P$ 使 $B = P^T A P$，则 $A$ 与 $B$ **相合（合同）**；
  - 合同变换相当于进行相同的行变换和列变换。
- **二次型的标准形**：
  - 只含平方项的二次型称为二次型的**标准形**；
  - 任意实二次型 $Q = X^T A X$ 经过可逆线性变换 $X = PY$，可化简成标准形：

    $$
    Y^T(P^T A P)Y = Y^T \mathrm{diag}(d_1, d_2, \dots, d_n) Y = d_1 y_1^2 + d_2 y_2^2 + \dots + d_n y_n^2
    $$

    注意：这个标准形不是唯一的；
  - 相应地，任何实对称矩阵都能合同为一个对角矩阵；
  - 相合变换不改变矩阵的秩。
- **求二次型标准形的方法**：
  1. **配方法**：
     - 针对每一个含平方项的未知数进行归集配方；
     - 如果原二次型没有平方项，先做线性变换 $x_1 = z_1,\ x_2 = z_1 + z_2$ 凑出平方项；
  2. **初等变换法**：
     - 对 $\begin{bmatrix} A \\ \hline I \end{bmatrix}$ 进行列变换，同时就（对上块 $A$）进行一次相同的行变换，变换的结果是 $\begin{bmatrix} P^T A P \\ \hline P \end{bmatrix}$；
  3. **正交变换法**：
     - 如果规定变换矩阵为正交矩阵，则 $P^T A P = P^{-1} A P$；
     - 这和实对称矩阵的相似对角化完全相同。

> [!NOTE] [例] 将下列二次型化为标准形：$Q = x_1^2 + x_2^2 + x_3^2 + 4x_1x_2 + 4x_1x_3 + 4x_2x_3$
> 对 $\begin{bmatrix} A \\ \hline I \end{bmatrix}$ 同步作相同的行、列变换（下块只作列变换）：
>
> $$
> \left[\begin{array}{ccc}
> 1 & 2 & 2 \\ 2 & 1 & 2 \\ 2 & 2 & 1 \\ \hline 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1
> \end{array}\right]
> \xrightarrow[r_2-2r_1,\; r_3-2r_1]{c_2-2c_1,\; c_3-2c_1}
> \left[\begin{array}{ccc}
> 1 & 0 & 0 \\ 0 & -3 & -2 \\ 0 & -2 & -3 \\ \hline 1 & -2 & -2 \\ 0 & 1 & 0 \\ 0 & 0 & 1
> \end{array}\right]
> \xrightarrow[r_3 - \frac{2}{3}r_2]{c_3 - \frac{2}{3}c_2}
> \left[\begin{array}{ccc}
> 1 & 0 & 0 \\ 0 & -3 & 0 \\ 0 & 0 & -\frac{5}{3} \\ \hline 1 & -2 & -\frac{2}{3} \\ 0 & 1 & -\frac{2}{3} \\ 0 & 0 & 1
> \end{array}\right]
> $$
>
> （最后一步：对第 2、3 行/列分别用 $r_3 - \frac{2}{3}r_2$ 与 $c_3 - \frac{2}{3}c_2$，右下角 $-3 - (-2)\times\frac{2}{3} = -\frac{5}{3}$。）
>
> 因此：
>
> $$
> P^T A P = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -3 & 0 \\ 0 & 0 & -\frac{5}{3} \end{bmatrix}, \qquad
> P = \begin{bmatrix} 1 & -2 & -\frac{2}{3} \\ 0 & 1 & -\frac{2}{3} \\ 0 & 0 & 1 \end{bmatrix}
> $$
>
> 即标准形 $Q = y_1^2 - 3y_2^2 - \dfrac{5}{3}y_3^2$。

### 6.3 二次型的规范形

- **二次型的规范形**：
  - 实系数二次型的规范形是：

    $$
    Q = z_1^2 + z_2^2 + \dots + z_p^2 - z_{p+1}^2 - \dots - z_r^2
    $$

    - 其中，$r$ 是二次型的秩，$p, q = r - p$ 称为**正惯性指数**和**负惯性指数**，$p - q$ 称为**符号差**；
    - *注：原课件误印为 $q = r - q$。*
  - **惯性定理**：任意实系数二次型，总能经过可逆线性变换，化为规范形，且规范形是**唯一**的；
    - 正惯性指数就是正特征值的数量，负惯性指数就是负特征值的数量；
    - 二次型的规范形矩阵是 $\mathrm{diag}(I_p, -I_q, O)$；
    - 相合变换不会改变正、负惯性指数。

> [!NOTE] [例] 写出二次型 $Q = x_1^2 + x_2^2 + x_3^2 + 4x_1x_2 + 4x_1x_3 + 4x_2x_3$ 的正、负惯性指数和符号差。
> *注：原课件题干误作“写出标准形”。*
>
> 由上例标准形 $Q = y_1^2 - 3y_2^2 - \frac{5}{3}y_3^2$（有 1 个正系数、2 个负系数；亦可用特征值 $5, -1, -1$ 核对）得规范形矩阵为 $\mathrm{diag}(1, -1, -1)$：
>
> - 正惯性指数 $p = 1$
> - 负惯性指数 $q = 2$
> - 符号差 $p - q = -1$

- **有定二次型**：
  若对于任意非零向量 $x$：
  - $x^T A x > 0$，则**正定**，特征值全为正；
  - $x^T A x \ge 0$，则**半正定**，特征值全非负；
  - $x^T A x < 0$，则**负定**，特征值全为负；
  - $x^T A x \le 0$，则**半负定**，特征值全非正；
  - 可能 $x^T A x > 0$、也可能 $x^T A x < 0$，则**不定**，特征值有正有负。

  相合矩阵的正定性不变。

- **正定矩阵的等价条件**：
  - 与 $I$ 相合，存在可逆矩阵 $P$ 使得 $A = P^T P$；
  - 特征值全为正，正惯性指数 $p = n$；
  - 各级顺序主子式均为正；
    其中，$k$ 级顺序主子式是指取前 $k$ 行 $k$ 列所构成的行列式。

- **正定矩阵的判断方法**：
  - 定义法 ✓
  - 特征值法 ✓
  - 顺序主子式法（首选）

> [!NOTE] [例] 要使 $Q = 2x_1^2 + 2x_2^2 + 2x_3^2 - 2tx_1x_2 - 2tx_1x_3 - 2tx_2x_3$ 为正定二次型，求 $t$ 的取值范围
> 写出二次型矩阵 $A = \begin{bmatrix} 2 & -t & -t \\ -t & 2 & -t \\ -t & -t & 2 \end{bmatrix}$，要求各级顺序主子式均大于 $0$：
>
> 1. 一阶：$2 > 0$（恒成立）；
> 2. 二阶：$\begin{vmatrix} 2 & -t \\ -t & 2 \end{vmatrix} = 4 - t^2 > 0 \implies -2 < t < 2$；
> 3. 三阶：$\begin{vmatrix} 2 & -t & -t \\ -t & 2 & -t \\ -t & -t & 2 \end{vmatrix} = 2(t + 2)^2(1 - t) > 0 \implies t < 1$ 且 $t \neq -2$。
>
> 取交集得 **$-2 < t < 1$**。

#### 【对比】矩阵的相抵（等价）、相似、相合（合同）

| | 相抵（等价） | 相似 | 相合（合同） |
| :---: | :---: | :---: | :---: |
| **定义** | $B = PAQ$ | $B = P^{-1}AP$ | $B = P^T AP$ |
| **不变量** | 秩（非零特征值个数） | 特征值 | 特征值的符号 |
| **标准形** | $\begin{bmatrix} I_r & O \\ O & O \end{bmatrix}$ | 实对称矩阵 $\mathrm{diag}(\lambda_1, \dots, \lambda_n)$ | $\begin{bmatrix} I_p & & \\ & -I_q & \\ & & O \end{bmatrix}$ |

由此可见，相似最严格。对实对称矩阵：相似一定相合，相合一定相抵。

*注：原课件表格及结论省略了“实对称矩阵”前提；“秩 = 非零特征值个数”仅适用于可对角化矩阵（如实对称矩阵）。*

### 本章小结

- 二次型的概念、二次型矩阵
- 二次型标准形的求法
- 矩阵合同的含义，相抵、相似、相合的对比
- 二次型规范形的含义，惯性指数
- 正定二次型的判断

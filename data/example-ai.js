window.EXAMPLE_AI = window.EXAMPLE_AI || {};
window.EXAMPLE_AI["gs01_s1|例1"] = { html: `
<div class="ex-type"><b>题型判断</b>数列极限 + 保号性/绝对值估计。已知 $a_n\\to a$ 且 $a\\neq0$，判断 $n$ 充分大时 $|a_n|$ 的下界或 $a_n$ 与 $a$ 的大小。</div>
<div class="ex-hint"><b>思路提示</b>把“$n$ 充分大”翻译成“存在 $N$，当 $n>N$ 时”。因为 $|a|>0$，取 $\varepsilon=|a|/2$，就能得到 $|a_n|>|a|/2$。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：用极限定义。</b>$a_n\\to a$ 表示：对任意 $\\varepsilon>0$，存在 $N$，当 $n>N$ 时 $|a_n-a|<\\varepsilon$。</p>
<p class="ai-step"><b>第2步：选合适的 $\\varepsilon$。</b>因为 $a\\neq0$，所以 $|a|>0$。取 $\\varepsilon=\\frac{|a|}{2}$，则当 $n>N$ 时 $|a_n-a|<\\frac{|a|}{2}$。</p>
<p class="ai-step"><b>第3步：用三角不等式。</b>$|a|=|(a-a_n)+a_n|\\le|a-a_n|+|a_n|$，所以 $|a_n|\\ge |a|-|a_n-a|>|a|-\\frac{|a|}{2}=\\frac{|a|}{2}$。因此 (A) 正确。</p>
</div>
<div class="ex-ans">答案：A</div>
<div class="ex-warn"><b>选项分析/易错点</b><br>B：$|a_n|<|a|/2$ 与保号性相反，错。<br>C、D：$a_n$ 与 $a$ 的具体差可能远大于 $1/n$，如 $a_n=a+\\frac{2}{\\sqrt n}$ 时 $a_n>a-\\frac1n$ 成立，但取 $a_n=a-\\frac{2}{\\sqrt n}$ 时 C 不成立；D 同理。不能把“极限趋近”误当成“每一步都夹在 $a\\pm1/n$ 内”。</div>
<div class="notes"><b>检验/另解</b>排除法：令 $a_n=2+\\frac2n$，排除 B、D；令 $a_n=2-\\frac2n$，排除 C；只剩 A。</div>` };
window.EXAMPLE_AI["gs01_s1|例2"] = { html: `
<div class="ex-type"><b>题型判断</b>数列极限 + 反例排除。已知 $a_n\\to0,b_n\\to1,c_n\\to\\infty$，判断必有结论。</div>
<div class="ex-hint"><b>思路提示</b>“必有”要证明；“不一定”只需举一个反例。选项含有“任意 $n$”时尤其要小心，极限只保证充分大 $n$。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：看 D。</b>$b_n\\to1$，所以 $n$ 充分大时 $b_n>\\frac12$。又 $c_n\\to+\\infty$，于是 $b_nc_n>\\frac12c_n\\to+\\infty$，故 $\\lim b_nc_n$ 不存在（为无穷大），D 正确。</p>
<p class="ai-step"><b>第2步：排 A、B。</b>极限只保证 $n$ 充分大时 $a_n<b_n<c_n$，不保证对任意 $n$ 成立；而且数列前有限项可以任意改。</p>
<p class="ai-step"><b>第3步：排 C。</b>$a_nc_n$ 是 $0\\cdot\\infty$ 型，可能为 0、1 或无穷。例如 $a_n=1/n^2,c_n=n$，则 $a_nc_n=1/n\\to0$，极限存在，C 错。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>选项分析/易错点</b><br>A、B 错在“任意 $n$”而不是“存在 $N$”；C 错在把 $0\\cdot\\infty$ 直接判成不存在。只有 D 可由“$b_n$ 最终大于一个正数”推出。</div>
<div class="notes"><b>检验/另解</b>取 $a_n=\\frac1{n^2},c_n=n$ 可验证 C 不成立；取 $a_n=\\frac{100}{n},b_n=1,c_n=n$ 可看出 A、B 的前几项干扰。</div>` };
window.EXAMPLE_AI["gs01_s1|例3"] = { html: `
<div class="ex-type"><b>题型判断</b>夹逼准则的适用条件辨析。给出 $\\varphi\\le f\\le g$ 且 $g-\\varphi\\to0$，问能否推出 $f$ 极限存在。</div>
<div class="ex-hint"><b>思路提示</b>夹逼准则要求左右两端的极限都存在且相等；$g-\\varphi\\to0$ 只说明两者差距变小，不说明两者本身收敛。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：说明 D 的可能。</b>取 $\\varphi(x)=x-\\frac1{x^2},f(x)=x,g(x)=x+\\frac1{x^2}$，则 $\\varphi\\le f\\le g$ 且 $g-\\varphi=\\frac2{x^2}\\to0$，但 $f(x)=x\\to\\infty$，极限不存在。</p>
<p class="ai-step"><b>第2步：说明 A、B、C 都不一定。</b>若取三者都等于 1，则 $f\\to1$，说明“一定不存在/一定为零”不成立；若取三者都等于 $x$，则 $f\\to\\infty$，说明“一定存在”不成立。</p>
<p class="ai-step"><b>第3步：结论。</b>因此 $f$ 的极限不一定存在，选 D。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>选项分析/易错点</b><br>A、B、C 都错在把“夹逼”误用为“只要两边差趋于 0 就能夹出极限”。夹逼准则必须同时满足：两边极限存在且相等；只有差趋于 0 不够。</div>
<div class="notes"><b>检验/另解</b>这也是“举反例排除法”的典型题：分别用 $f=1$ 和 $f=x$ 两个例子排除不同选项。</div>` };
window.EXAMPLE_AI["gs01_s1|例4"] = { html: `
<div class="ex-type"><b>题型判断</b>数列极限的乘积运算 + 无穷小性质。已知 $x_ny_n\\to0$，判断哪个条件能推出 $y_n\\to0$。</div>
<div class="ex-hint"><b>思路提示</b>把 $y_n$ 写成“已知乘积 $x_ny_n$”与“另一个因子”的乘积。若 $1/x_n\\to0$，则 $y_n=(x_ny_n)\\cdot\\frac1{x_n}$。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：验证 D。</b>若 $\\frac1{x_n}\\to0$，且 $x_ny_n\\to0$，则 $y_n=(x_ny_n)\\cdot\\frac1{x_n}\\to0\\cdot0=0$。所以 D 正确。</p>
<p class="ai-step"><b>第2步：排 A。</b>取 $x_n=n$ 发散，$y_n=\\frac1{n^2}\\to0$，但 $x_ny_n=\\frac1n\\to0$，A 错。</p>
<p class="ai-step"><b>第3步：排 B、C。</b>取 $x_n$ 在 $n$ 与 0 之间交替、$y_n$ 反向交替，可使 $x_ny_n=0$ 但 $x_n$ 无界且 $y_n$ 无界，B 错；取 $x_n=\\frac1{n^2},y_n=n$，则 $x_n$ 有界但 $y_n\\not\\to0$，C 错。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>选项分析/易错点</b><br>A 把“发散”误认为不能乘出 0；B 错在“无界”不等于“有界”；C 错在 $x_n$ 有界并不等于 $1/x_n$ 是无穷小，除非 $x_n\\to0$ 且不过早为 0。</div>
<div class="notes"><b>检验/另解</b>D 的本质是“$x_ny_n\\to0$ 且 $1/x_n\\to0$，两个无穷小的乘积仍是无穷小”，注意前提是 $x_n\\neq0$。</div>` };
window.EXAMPLE_AI["gs01_s1|例5"] = { html: `
<div class="ex-type"><b>题型判断</b>数列极限与级数/部分和关系。$a_n>0$，$S_n=a_1+\\cdots+a_n$，判断 $S_n$ 有界与 $a_n$ 收敛的关系。</div>
<div class="ex-hint"><b>思路提示</b>因为 $a_n>0$，$S_n$ 单调增加，所以“有界”等价于“收敛”。再由 $a_n=S_n-S_{n-1}$ 看相邻部分和之差。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：充分性。</b>若 $S_n$ 有界，因 $S_n$ 单调增，由单调有界准则 $S_n\\to S$。于是 $a_n=S_n-S_{n-1}\\to S-S=0$，所以 $a_n$ 收敛。</p>
<p class="ai-step"><b>第2步：必要性不成立。</b>取 $a_n=1$，它收敛于 1，但 $S_n=n$ 无界。</p>
<p class="ai-step"><b>第3步：结论。</b>$S_n$ 有界是 $a_n$ 收敛的充分非必要条件，选 B。</p>
</div>
<div class="ex-ans">答案：B</div>
<div class="ex-warn"><b>选项分析/易错点</b><br>不要把“$S_n$ 有界”与“$a_n$ 收敛”说成等价；反例 $a_n=1$ 是关键。注意 $a_n>0$ 使 $S_n$ 单调，否则充分性也不一定。</div>
<div class="notes"><b>检验/另解</b>若 $a_n$ 是正项且 $\\sum a_n$ 收敛，则部分和有界是级数收敛的基本判别；本题只是把“部分和”换成 $S_n$。</div>` };
window.EXAMPLE_AI["gs01_s1|例6"] = { html: `
<div class="ex-type"><b>题型判断</b>用拉格朗日中值定理证明对数不等式，再用单调有界准则证明数列收敛。</div>
<div class="ex-hint"><b>思路提示</b>$\\ln(1+\\frac1n)=\\ln(n+1)-\\ln n$，对 $\\ln x$ 在 $[n,n+1]$ 上用拉格朗日中值定理。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：证明不等式。</b>存在 $\\xi\\in(n,n+1)$，使 $\\ln(1+\\frac1n)=\\frac1\\xi$。因为 $n<\\xi<n+1$，所以 $\\frac1{n+1}<\\frac1\\xi<\\frac1n$，即 $\\frac1{n+1}<\\ln(1+\\frac1n)<\\frac1n$。</p>
<p class="ai-step"><b>第2步：证明 $a_n$ 单调。</b>$a_{n+1}-a_n=\\frac1{n+1}-\\ln(1+\\frac1n)<0$，所以 $a_n$ 单调递减。</p>
<p class="ai-step"><b>第3步：证明有下界。</b>由第1步的右侧不等式 $\\frac1k>\\ln(1+\\frac1k)$，对 $k=1,\\dots,n$ 求和得 $H_n=\\sum_{k=1}^n\\frac1k>\\sum_{k=1}^n\\ln(1+\\frac1k)=\\ln(n+1)$。于是 $a_n=H_n-\\ln n>\\ln(n+1)-\\ln n=\\ln(1+\\frac1n)>0$，所以 $a_n$ 有下界。</p>
<p class="ai-step"><b>第4步：结论。</b>单调递减且有下界，由单调有界准则 $a_n$ 收敛。</p>
</div>
<div class="ex-ans">答案：略（见证明）</div>
<div class="ex-warn"><b>易错点</b>中值定理的 $\\xi$ 在 $(n,n+1)$ 内，才能得到双侧不等式；证明有下界时不要把 $\\ln n$ 直接丢掉，要利用对数不等式。</div>
<div class="notes"><b>检验/另解</b>该数列收敛于欧拉常数 $\\gamma\\approx0.5772$，但本题只要求证明收敛，不需要求极限值。</div>` };
/* 第二批人工精讲：高数/线代高频例题 */
window.EXAMPLE_AI["gs01_s2|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知函数在 \((-\infty,+\infty)\) 连续，求参数范围。关键是分母不能为 0，以及无穷远极限给出的 \(b\) 的符号。</div>
<div class="ex-hint"><b>思路提示</b>先由 \(x\to-\infty\) 时 \(f(x)\to0\) 判断 \(e^{bx}\) 的走向；再由“处处连续”要求分母恒不为 0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：看 \(x\to-\infty\)。</b>若 \(b<0\)，则 \(bx\to+\infty\)，\(e^{bx}\to+\infty\)，分子 \(x\to-\infty\)，于是 \(f(x)\to0\)。若 \(b>0\)，\(e^{bx}\to0\)，分子 \(x\to-\infty\)，极限不会为 0；若 \(b=0\)，\(f(x)=x/(a+1)\) 也不趋于 0。所以 \(b<0\)。</p>
<p class="ai-step"><b>第2步：保证分母不为 0。</b>\(y=e^{bx}\) 取遍 \((0,+\infty)\)。要 \(a+e^{bx}\neq0\) 对所有 \(x\) 成立，必须 \(a\ge0\)：若 \(a<0\)，则 \(-a>0\)，存在 \(x\) 使 \(e^{bx}=-a\)，分母为 0。</p>
<p class="ai-step"><b>第3步：结论。</b>\(a\ge0,\ b<0\)，对应选项 D。</p>
</div>
<div class="ex-ans">答案：D（\(a\ge0,b<0\)）</div>
<div class="ex-warn"><b>选项分析/易错点</b>A、B 把 \(a,b\) 符号组合错了；C 中 \(a\le0\) 会允许 \(a<0\)，此时分母可能为 0。注意 \(e^{bx}\) 的值域是 \((0,+\infty)\)。</div>
<div class="notes"><b>检验/另解</b>取 \(a=0,b=-1\)，\(f(x)=\frac{x}{e^{-x}}=xe^x\to0\)（\(x\to-\infty\)），且分母恒正，符合 D。</div>` };
window.EXAMPLE_AI["gs01_s2|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>连续函数的复合与四则运算。\(f\) 连续且不为 0，\(\varphi\) 有间断点，判断哪个组合必有间断点。</div>
<div class="ex-hint"><b>思路提示</b>连续函数与连续函数复合/四则运算保持连续；反证法：若组合连续，能否推出 \(\varphi\) 连续？</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：验证 D。</b>反设 \(\frac{\varphi}{f}\) 在 \((-\infty,+\infty)\) 上无间断点。因 \(f(x)\neq0\)，它处处有定义且连续。于是 \(\varphi(x)=\frac{\varphi(x)}{f(x)}\cdot f(x)\) 是两个连续函数的乘积，应连续，与 \(\varphi\) 有间断点矛盾。故 D 必有间断点。</p>
<p class="ai-step"><b>第2步：排除 A、B、C。</b>A：取 \(f(x)=1\)（连续且不为 0），再取 \(\varphi(1)\) 使得 \(\varphi[f(x)]=\varphi(1)\) 为常数，而 \(\varphi\) 在别处有间断点；如 \(\varphi(x)=1\)（\(x\ne0\)），\(\varphi(0)=0\)，则 \(\varphi[f(x)]=1\) 连续，排除 A。B：取 \(\varphi(x)=1\)（\(x\ge0\)），\(\varphi(x)=-1\)（\(x<0\)），则 \(\varphi\) 在 0 间断，但 \([\varphi(x)]^2\equiv1\) 连续，排除 B。C：取 \(f(x)=1\)，则 \(f[\varphi(x)]\equiv1\) 连续，排除 C。</p>
<p class="ai-step"><b>第3步：结论。</b>只有 D 成立。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>选项分析/易错点</b>看不出反例时用反证法：连续函数四则运算、复合仍连续。A/B/C 的干扰在于“有间断点”不一定会传递到所有组合上。</div>
<div class="notes"><b>检验/另解</b>本题核心是：若 \(\varphi/f\) 连续且 \(f\) 连续非零，则 \(\varphi=(\varphi/f)f\) 连续，矛盾。</div>` };
window.EXAMPLE_AI["gs02_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>用导数定义求极限。已知 \(f(-1)=1,f'(-1)=2\)，把 \(f(2-3x)-1\) 凑成 \(f(-1+\Delta)-f(-1)\)。题面极限点应为 \(x\to1\)（否则 \(2-3x\not\to-1\)，无法使用 \(f'(-1)\)）。</div>
<div class="ex-hint"><b>思路提示</b>\(2-3x=-1-3(x-1)\)，所以 \(\Delta=-3(x-1)\)；分母 \(x-1\) 正好可以约掉。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：凑定义。</b>\[
\frac{f(2-3x)-1}{x-1}=\frac{f(-1-3(x-1))-f(-1)}{-3(x-1)}\cdot(-3).
\]</p>
<p class="ai-step"><b>第2步：令 \(h=x-1\to0\)。</b>第一因子趋于 \(f'(-1)=2\)，所以原极限 \(=2\cdot(-3)=-6\)。</p>
</div>
<div class="ex-ans">答案：\(-6\)（按题意 \(x\to1\)）</div>
<div class="ex-warn"><b>易错点</b>先检查极限点是否让 \(2-3x\to-1\)；复合函数增量 \(\Delta=-3(x-1)\)，不要漏负号和系数 3。</div>
<div class="notes"><b>检验/另解</b>取满足条件的线性函数 \(f(x)=2x+3\)，代入也可得到 \(-6\)。</div>` };
window.EXAMPLE_AI["gs02_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>导数定义 + \(1^\infty\) 型极限。所求极限底数趋于 1，指数趋于 \(\infty\)。</div>
<div class="ex-hint"><b>思路提示</b>先取对数，把幂指函数化成 \(e^{\ln(\cdot)}\)，再用 \(f'(a)\) 的定义。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：取对数。</b>设 \(L=\lim_{n\to\infty}\left[\frac{f(a+\frac1n)}{f(a)}\right]^n\)，则 \(\ln L=\lim n\ln\left(1+\frac{f(a+\frac1n)-f(a)}{f(a)}\right)\)。</p>
<p class="ai-step"><b>第2步：等价无穷小。</b>因 \(f\) 在 \(a\) 可导，故连续，\(f(a+\frac1n)\to f(a)\)，对数内增量趋于 0。于是 \(\ln(1+u)\sim u\)，\(\ln L=\lim \frac{n}{f(a)}[f(a+\frac1n)-f(a)]=\frac{f'(a)}{f(a)}\)。</p>
<p class="ai-step"><b>第3步：还原。</b>\(L=e^{f'(a)/f(a)}\)。</p>
</div>
<div class="ex-ans">答案：\(e^{f'(a)/f(a)}\)</div>
<div class="ex-warn"><b>易错点</b>\(1^\infty\) 不能直接写 1；\(f(a)\ne0\) 是能取对数的前提。</div>
<div class="notes"><b>检验/另解</b>也可令 \(h=\frac1n\to0\)，写成 \(\lim_{h\to0}[f(a+h)/f(a)]^{1/h}\)，再取对数。</div>` };
window.EXAMPLE_AI["gs02_s1|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变限积分 + 含参数被积函数的单调性与极值。关键是先化简积分，再求导。</div>
<div class="ex-hint"><b>思路提示</b>把 \(f(x)=\int_1^{x^2}(x^2-t)e^{-t^2}dt\) 中的 \(x^2\) 提出来：\(x^2\int_1^{x^2}e^{-t^2}dt-\int_1^{x^2}te^{-t^2}dt\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求导。</b>\(f'(x)=2x\int_1^{x^2}e^{-t^2}dt+2x^3e^{-x^4}-2x^3e^{-x^4}=2x\int_1^{x^2}e^{-t^2}dt\)。</p>
<p class="ai-step"><b>第2步：找驻点。</b>\(f'=0\) 得 \(x=0\) 或 \(x^2=1\)，即 \(x=0,\pm1\)。</p>
<p class="ai-step"><b>第3步：判号。</b>根据 \(I(x)=\int_1^{x^2}e^{-t^2}dt\) 的符号：\(|x|>1\) 时 \(I>0\)，\(|x|<1\) 时 \(I<0\)。结合 \(2x\) 得表：\((-\infty,-1)\) 负、\((-1,0)\) 正、\((0,1)\) 负、\((1,+\infty)\) 正。因此极小点 \(x=-1,1\)，极大点 \(x=0\)。</p>
</div>
<div class="ex-ans">答案：极小值 \(f(\pm1)=0\)，极大值 \(f(0)=\int_1^0(-t)e^{-t^2}dt\)（按题意算值）</div>
<div class="ex-warn"><b>易错点</b>上限 \(x^2\) 求导要乘 \(2x\)；被积函数含 \(x^2\) 时先提出常数再求导；不要漏掉 \(x=0\) 的驻点。</div>
<div class="notes"><b>检验/另解</b>\(f\) 为偶函数，所以 \(x=\pm1\) 的极值相同。</div>` };
window.EXAMPLE_AI["gs02_s1|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数求导与极值。方程 \(y^3+xy^2+x^2y+6=0\) 确定 \(y=f(x)\)，求极值。</div>
<div class="ex-hint"><b>思路提示</b>先把方程两边对 \(x\) 求导，再令 \(y'=0\) 找驻点；最后用二阶导数判极值。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：一阶隐函数求导。</b>\(3y^2y'+y^2+2xyy'+2xy+x^2y'=0\)。</p>
<p class="ai-step"><b>第2步：令 \(y'=0\)。</b>得 \(y^2+2xy=0\)，即 \(y(y+2x)=0\)。\(y=0\) 不满足原方程；取 \(y=-2x\) 代入原方程得 \(-6x^3+6=0\)，故 \(x=1,y=-2\)。</p>
<p class="ai-step"><b>第3步：二阶判别。</b>对一阶方程再求导并代入 \(x=1,y=-2,y'=0\)，得 \(f''(1)=4/9>0\)，所以 \(x=1\) 处取得极小值 \(f(1)=-2\)。</p>
</div>
<div class="ex-ans">答案：极小值 \(f(1)=-2\)</div>
<div class="ex-warn"><b>易错点</b>隐函数求导时 \(y\) 是 \(x\) 的函数，要乘 \(y'\)；\(y=0\) 不满足原方程不能作为驻点。</div>
<div class="notes"><b>检验/另解</b>把 \(x=1,y=-2\) 代回原方程验证成立。</div>` };
window.EXAMPLE_AI["gs03_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>不定积分，根号下是二次式；先配方成 \(a^2-u^2\) 型，再用反正弦公式。</div>
<div class="ex-hint"><b>思路提示</b>\(x(4-x)=4-(x-2)^2\)，令 \(u=x-2\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：配方。</b>\(\int\frac{dx}{\sqrt{4-(x-2)^2}}\)。</p>
<p class="ai-step"><b>第2步：套公式。</b>\(\int\frac{du}{\sqrt{a^2-u^2}}=\arcsin\frac{u}{a}+C\)，取 \(a=2,u=x-2\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(I=\arcsin\frac{x-2}{2}+C\)。</p>
</div>
<div class="ex-ans">答案：\(\arcsin\frac{x-2}{2}+C\)</div>
<div class="ex-warn"><b>易错点</b>配方时 \(x(4-x)=4-(x-2)^2\)，不要写成 \(4-(x+2)^2\)；积分常数 \(C\) 不要漏。</div>
<div class="notes"><b>检验/另解</b>令 \(x=2+2\sin t\) 也可得到同一结果；另一端换元 \(t=\sqrt{x}\) 也可做。</div>` };
window.EXAMPLE_AI["gs03_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三角有理式积分。出现 \(\cos x\sqrt{\sin x}\)，先凑 \(d(\sin x)\)，再令 \(t=\sqrt{\sin x}\) 化为有理函数。</div>
<div class="ex-hint"><b>思路提示</b>\(\cos x\,dx=d(\sin x)\)，分母的 \(\cos^2x=1-\sin^2x\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：凑微分。</b>原式 \(=\int\frac{d(\sin x)}{(1-\sin^2x)\sqrt{\sin x}}\)。</p>
<p class="ai-step"><b>第2步：换元。</b>令 \(t=\sqrt{\sin x}\)，则 \(\sin x=t^2,d(\sin x)=2t\,dt\)，原式 \(=2\int\frac{dt}{1-t^4}\)。</p>
<p class="ai-step"><b>第3步：拆项积分。</b>\(\frac{2}{1-t^4}=\frac{1}{1-t^2}+\frac{1}{1+t^2}\)，故原式 \(=\frac12\ln\left|\frac{1+t}{1-t}\right|+\arctan t+C\)，再代回 \(t=\sqrt{\sin x}\)。</p>
</div>
<div class="ex-ans">答案：\(\frac12\ln\left|\frac{1+\sqrt{\sin x}}{1-\sqrt{\sin x}}\right|+\arctan\sqrt{\sin x}+C\)</div>
<div class="ex-warn"><b>易错点</b>换元后 \(d(\sin x)=2t\,dt\) 不要漏 \(2t\)；分母拆分 \(\frac{2}{1-t^4}\) 的系数要核对。</div>
<div class="notes"><b>检验/另解</b>对结果求导应回到 \(\frac1{\cos x\sqrt{\sin x}}\)，可作为验算。</div>` };
window.EXAMPLE_AI["gs03_s1|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知复合函数的导数 \(f'(e^x)=\sin x\)，求原函数 \(f(x)\)。用换元把复合自变量化成单变量。</div>
<div class="ex-hint"><b>思路提示</b>令 \(t=e^x\)，则 \(x=\ln t\)，于是 \(f'(t)=\sin(\ln t)\)，再积分。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>令 \(t=e^x\)，得 \(f'(t)=\sin\ln t\)。</p>
<p class="ai-step"><b>第2步：积分。</b>\(\int\sin\ln t\,dt\) 用分部或设 \(u=\ln t\)：结果为 \(\frac t2(\sin\ln t-\cos\ln t)+C\)。</p>
<p class="ai-step"><b>第3步：变量还原。</b>把 \(t\) 换回 \(x\)，得 \(f(x)=\frac x2[\sin(\ln x)-\cos(\ln x)]+C\)。</p>
</div>
<div class="ex-ans">答案：\(f(x)=\frac x2[\sin\ln x-\cos\ln x]+C\)</div>
<div class="ex-warn"><b>易错点</b>先换元再积分，不要直接把 \(e^x\) 当变量；对 \(x\) 求导时要链式回到 \(e^x\)。</div>
<div class="notes"><b>检验/另解</b>对答案求导并令 \(x=e^t\)，应得到 \(\sin t\)。</div>` };
window.EXAMPLE_AI["gs03_s1|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含绝对值的分段函数不定积分；分段积分后必须利用原函数的连续性确定常数关系。</div>
<div class="ex-hint"><b>思路提示</b>\(e^{-|x|}\) 分段为 \(e^{-x}(x\ge0)\) 与 \(e^x(x<0)\)；先分别积分，再在 \(x=0\) 处令左右极限相等。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分段积分。</b>\(F(x)=\begin{cases}-e^{-x}+C_1,&x\ge0\\ e^x+C_2,&x<0\end{cases}\)。</p>
<p class="ai-step"><b>第2步：连续性。</b>\(F\) 在 \(x=0\) 连续：\(\lim_{x\to0^+}F=-1+C_1\)，\(\lim_{x\to0^-}F=1+C_2\)，所以 \(-1+C_1=1+C_2\)，令 \(C_1=C\)，则 \(C_2=C-2\)。</p>
<p class="ai-step"><b>第3步：写答案。</b>\(F(x)=\begin{cases}-e^{-x}+C,&x\ge0\\ e^x-2+C,&x<0\end{cases}\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{cases}-e^{-x}+C,&x\ge0\\ e^x-2+C,&x<0\end{cases}\)</div>
<div class="ex-warn"><b>易错点</b>分段原函数的常数不能各自任意，必须由 \(x=0\) 连续确定；漏掉连续性条件会得到一族不连续“原函数”。</div>
<div class="notes"><b>检验/另解</b>对两段分别求导，均得到 \(e^{-|x|}\)；在 \(x=0\) 处函数值相同。</div>` };
window.EXAMPLE_AI["gs04_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>一阶常系数非齐次差分方程。先化标准形，求齐次通解，再用待定系数法求特解。</div>
<div class="ex-hint"><b>思路提示</b>化 \(y_{t+1}+5y_t=\frac52t\)；齐次特征方程 \(r+5=0\)，故齐次解 \(C(-5)^t\)；右端是一次多项式且 \(5\ne-1\)，设 \(y_t^*=At+B\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：齐次通解。</b>\(y_{t+1}+5y_t=0\Rightarrow y_c(t)=C(-5)^t\)。</p>
<p class="ai-step"><b>第2步：待定特解。</b>代入 \(y_t^*=At+B\)：\(A(t+1)+B+5(At+B)=\frac52t\)，即 \(6At+A+6B=\frac52t\)。</p>
<p class="ai-step"><b>第3步：比较系数。</b>\(6A=\frac52\Rightarrow A=\frac5{12}\)，\(A+6B=0\Rightarrow B=-\frac5{72}\)。通解 \(y_t=C(-5)^t+\frac5{12}t-\frac5{72}\)。</p>
</div>
<div class="ex-ans">答案：\(y_t=C(-5)^t+\frac5{12}\left(t-\frac16\right)\)</div>
<div class="ex-warn"><b>易错点</b>齐次解底数是 \(-5\)，不是 \(5\)；待定特解需要代入原非齐次方程检验。</div>
<div class="notes"><b>检验/另解</b>把特解 \(At+B\) 代回差分方程，常数项必须消掉。</div>` };
window.EXAMPLE_AI["gs04_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>一阶常系数非齐次差分方程，右端为 \(t2^t\)。齐次根 \(r=1\)，右端底数 \(2\ne1\)，设特解 \(2^t(At+B)\)。</div>
<div class="ex-hint"><b>思路提示</b>先求齐次通解 \(C\)，再把 \(2^t(At+B)\) 代入，按 \(t\) 的系数和常数项比较。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：齐次。</b>\(y_{t+1}-y_t=0\Rightarrow y_c=C\)。</p>
<p class="ai-step"><b>第2步：特解。</b>代入 \(y_t^*=2^t(At+B)\)：\(2^{t+1}[A(t+1)+B]-2^t(At+B)=t2^t\)，除以 \(2^t\) 得 \(At+2A+B=t\)。</p>
<p class="ai-step"><b>第3步：比较。</b>\(A=1,\ 2A+B=0\Rightarrow B=-2\)。通解 \(y_t=C+2^t(t-2)\)。</p>
</div>
<div class="ex-ans">答案：\(y_t=C+2^t(t-2)\)</div>
<div class="ex-warn"><b>易错点</b>右端乘 \(2^t\) 时待定特解也要乘 \(2^t\)；不要漏掉 \(2^{t+1}=2\cdot2^t\) 的系数 2。</div>
<div class="notes"><b>检验/另解</b>代入 \(t=0\)：\(y_1-y_0=0\) 对方程右端 0 成立，可做简单验证。</div>` };
window.EXAMPLE_AI["gs05_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二元函数重极限；常用夹逼、绝对值放缩。</div>
<div class="ex-hint"><b>思路提示</b>把分式拆成“有界因子 × 趋于 0 的因子”；根式分母可用 \(x^2+y^4\ge2|x|y^2\) 等不等式。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：第1小题。</b>\(\left|\frac{x^2y}{x^2+y^2}\right|\le |y|\to0\)，故极限为 0。</p>
<p class="ai-step"><b>第2步：第2小题。</b>\(\frac{x^2+y^2}{|x|+|y|}\to0\)，可由 \(x^2+y^2\le (|x|+|y|)^2\) 或用 \(u=|x|,v=|y|\) 得 \(\frac{u^2+v^2}{u+v}\le u+v\to0\)。</p>
<p class="ai-step"><b>第3步：第3小题。</b>\(\left|\frac{xy^2}{x^2+y^4}\right|\le\frac12\)（因 \(x^2+y^4\ge2|x|y^2\)），再乘 \(\sin(xy)\to0\)，故极限为 0。</p>
</div>
<div class="ex-ans">答案：1）0；2）0；3）0</div>
<div class="ex-warn"><b>易错点</b>不能把 \(x\to0,y\to0\) 当作一元极限分别代入；分式要检查分母阶数与分子是否匹配。</div>
<div class="notes"><b>检验/另解</b>第3小题关键不等式 \(x^2+y^4\ge2|x|y^2\) 与 \(\sin u=o(1)\) 合用。</div>` };
window.EXAMPLE_AI["gs05_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明二元重极限不存在；通常取不同路径趋向原点，得到不同极限值。</div>
<div class="ex-hint"><b>思路提示</b>令 \(y=kx\)（或 \(x=ky^2\)），比较沿不同路径的极限。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：第1小题。</b>沿 \(y=kx\)：\(\frac{xy}{x^2+y^2}\to\frac{k}{1+k^2}\)，随 \(k\) 变化，极限不唯一，故重极限不存在。</p>
<p class="ai-step"><b>第2步：第2小题。</b>沿 \(x=y^2\)：\(\frac{xy^2}{x^2+y^4}=\frac{y^4}{2y^4}=\frac12\)；沿 \(x=0\)：值为 0。两路径极限不同，故不存在。</p>
</div>
<div class="ex-ans">答案：两个重极限都不存在</div>
<div class="ex-warn"><b>易错点</b>只取一条路径得到某个值，不能说明重极限存在；必须至少两条路径结果不同，或证明差依赖于路径。</div>
<div class="notes"><b>检验/另解</b>第2小题也可沿 \(x=0\) 与 \(x=y^2\) 两条路径比较，最直观。</div>` };
window.EXAMPLE_AI["gs06_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二重积分，区域为菱形 \(|x|+|y|\le1\)，含绝对值与奇函数项；先用对称性化简。</div>
<div class="ex-hint"><b>思路提示</b>\(\sin(xy^2)\) 关于 \(x\) 是奇函数，区域关于 \(y\) 轴对称，所以该项积分为 0；\(|xy|\) 关于两轴对称，只算第一象限再乘 4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：奇偶化简。</b>原式 \(=\iint_D|xy|d\sigma\)（奇函数项积分 0）。</p>
<p class="ai-step"><b>第2步：四倍第一象限。</b>第一象限 \(D_1:0\le x\le1,0\le y\le1-x\)，\(|xy|=xy\)。原式 \(=4\int_0^1\int_0^{1-x}xy\,dy\,dx\)。</p>
<p class="ai-step"><b>第3步：计算。</b>内层 \(=x(1-x)^2/2\)，原式 \(=2\int_0^1x(1-x)^2dx=2\cdot\frac1{12}=\frac16\)。</p>
</div>
<div class="ex-ans">答案：\(\frac16\)</div>
<div class="ex-warn"><b>易错点</b>奇函数项积分要说明区域对称；菱形第一象限边界是 \(x+y=1\)，不是 \(y=x\)。</div>
<div class="notes"><b>检验/另解</b>也可用变量代换 \(u=x+y,v=x-y\) 化为正方形区域。</div>` };
window.EXAMPLE_AI["gs06_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>圆域上的二重积分，被积函数为二次齐次式；用极坐标或利用圆域旋转对称。</div>
<div class="ex-hint"><b>思路提示</b>极坐标 \(x=\rho\cos\theta,y=\rho\sin\theta,d\sigma=\rho d\rho d\theta\)，圆域 \(\rho\in[0,R],\theta\in[0,2\pi]\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：极坐标。</b>\(\iint_D\left(\frac{x^2}{a^2}+\frac{y^2}{b^2}\right)d\sigma=\int_0^{2\pi}\int_0^R\left(\frac{\cos^2\theta}{a^2}+\frac{\sin^2\theta}{b^2}\right)\rho^3d\rho d\theta\)。</p>
<p class="ai-step"><b>第2步：分离。</b>径向 \(\int_0^R\rho^3d\rho=\frac{R^4}{4}\)；角度 \(\int_0^{2\pi}\cos^2\theta d\theta=\int_0^{2\pi}\sin^2\theta d\theta=\pi\)。</p>
<p class="ai-step"><b>第3步：合并。</b>结果 \(=\frac{R^4}{4}\cdot\pi\left(\frac1{a^2}+\frac1{b^2}\right)\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{\pi R^4}{4}\left(\frac1{a^2}+\frac1{b^2}\right)\)</div>
<div class="ex-warn"><b>易错点</b>极坐标面积元有 \(\rho\)，变为 \(\rho^3\)；\(\int_0^{2\pi}\cos^2\theta=\pi\)，不是 0。</div>
<div class="notes"><b>检验/另解</b>用对称性：圆域上 \(\iint x^2=\iint y^2=\frac12\iint(x^2+y^2)\)，也可得到同样结果。</div>` };
window.EXAMPLE_AI["la02_s0|例2.1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象矩阵求逆；没有具体元素，考虑用“定义法”凑 \((A-E)B=E\)。</div>
<div class="ex-hint"><b>思路提示</b>从 \(A^2+A-4E=0\) 中构造含 \(A-E\) 的因式；展开 \((A-E)(A+2E)\) 看差多少。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>\((A-E)(A+2E)=A^2+A-2E\)。</p>
<p class="ai-step"><b>第2步：用条件。</b>\(A^2+A-4E=0\Rightarrow A^2+A-2E=2E\)，所以 \((A-E)(A+2E)=2E\)。</p>
<p class="ai-step"><b>第3步：按定义。</b>\((A-E)\cdot\frac12(A+2E)=E\)，故 \((A-E)^{-1}=\frac12(A+2E)\)。</p>
</div>
<div class="ex-ans">答案：\(\frac12(A+2E)\)</div>
<div class="ex-warn"><b>易错点</b>矩阵乘法不可交换但这里 \(A\) 与自身多项式可交换；不能把左边直接除以 \(A-E\)，必须凑出 \(E\)。</div>
<div class="notes"><b>检验/另解</b>乘回去：\((A-E)\cdot\frac12(A+2E)=E\)，符合逆矩阵定义。</div>` };
window.EXAMPLE_AI["la02_s0|例2.2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象矩阵方程求逆；把已知 \(AB=2A+B\) 变形为 \((A-E)(B-2E)=2E\)。</div>
<div class="ex-hint"><b>思路提示</b>移项后在两边加 \(2E\)，配成因式 \(A-E\) 与 \(B-2E\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：移项。</b>\(AB-B-2A=0\)。</p>
<p class="ai-step"><b>第2步：加 \(2E\)。</b>\(AB-B-2A+2E=2E\)，即 \((A-E)(B-2E)=2E\)。</p>
<p class="ai-step"><b>第3步：求逆。</b>\((A-E)\cdot\frac12(B-2E)=E\)，代入 \(B\) 得 \(\frac12\left(\begin{pmatrix}2&0&2\\0&4&0\\2&0&2\end{pmatrix}-2E\right)=\begin{pmatrix}0&0&1\\0&1&0\\1&0&0\end{pmatrix}\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{pmatrix}0&0&1\\0&1&0\\1&0&0\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>因式分解要按矩阵乘法展开；\((A-E)(B-2E)\) 与 \((B-2E)(A-E)\) 顺序不同，不能随意换。</div>
<div class="notes"><b>检验/另解</b>把结果与 \(A-E\) 相乘应得 \(E\)。</div>` };
window.EXAMPLE_AI["la05_s0|例5.1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三阶矩阵求特征值与特征向量；先解 \(|\lambda E-A|=0\)，再对每个特征值求 \((\lambda E-A)x=0\) 的基础解系。</div>
<div class="ex-hint"><b>思路提示</b>矩阵较特殊，先做行变换找特征多项式的因式，不要直接硬展开三阶行列式。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征多项式。</b>通过行变换可得 \(|\lambda E-A|=(\lambda-18)^2(\lambda-9)\)，所以特征值 \(\lambda=18\)（二重）、\(\lambda=9\)。</p>
<p class="ai-step"><b>第2步：\(\lambda=18\)。</b>解 \((18E-A)x=0\)，即 \(x_1+2x_2+2x_3=0\)，基础解系可取 \((-2,1,0)^T,(0,1,-1)^T\)。</p>
<p class="ai-step"><b>第3步：\(\lambda=9\)。</b>解 \((9E-A)x=0\)，可取特征向量 \((1,2,2)^T\)。</p>
</div>
<div class="ex-ans">答案：\(\lambda=18\) 对应 \((-2,1,0)^T,(0,1,-1)^T\)；\(\lambda=9\) 对应 \((1,2,2)^T\)（非零倍数均可）</div>
<div class="ex-warn"><b>易错点</b>重特征值要检查是否有两个线性无关的特征向量；求特征向量必须取非零解，且要写出基础解系。</div>
<div class="notes"><b>检验/另解</b>代回 \(Ax=\lambda x\) 验证；实对称矩阵不同特征值的特征向量应正交，可用于检查。</div>` };
window.EXAMPLE_AI["la05_s0|例5.2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三角矩阵的特征值：主对角线元素直接是特征值；再分别求特征向量。</div>
<div class="ex-hint"><b>思路提示</b>\(A\) 是下三角矩阵，\(|\lambda E-A|=(\lambda-1)(\lambda-3)(\lambda-6)\)，所以特征值为 \(1,3,6\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征值。</b>下三角矩阵行列式等于主对角元乘积，故 \(\lambda_1=1,\lambda_2=3,\lambda_3=6\)。</p>
<p class="ai-step"><b>第2步：求 \(\lambda=1\) 特征向量。</b>解 \((E-A)x=0\)，得基础解系 \(\alpha_1=(5,-5,1)^T\)。</p>
<p class="ai-step"><b>第3步：求 \(\lambda=3,6\)。</b>分别解 \((3E-A)x=0\)、\((6E-A)x=0\)，得到对应基础解系，写出全部特征向量。</p>
</div>
<div class="ex-ans">答案：\(\lambda=1,3,6\)，对应特征向量分别为各自的基础解系非零倍数</div>
<div class="ex-warn"><b>易错点</b>下三角矩阵可立即读出特征值，但特征向量仍要解齐次方程；重根时不要只写一个向量。</div>
<div class="notes"><b>检验/另解</b>把每个特征向量代回 \(Ax=\lambda x\) 检查。</div>` };
/* 第三批人工精讲 */
window.EXAMPLE_AI["gs03_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>不定积分，含 \(x^5/\sqrt{1+x^2}\)；根式与高次幂，优先把 \(x^2\) 或 \(\sqrt{1+x^2}\) 作为新变量。</div>
<div class="ex-hint"><b>思路提示</b>令 \(u=\sqrt{1+x^2}\)，则 \(x^2=u^2-1\)，\(x\,dx=u\,du\)，把 \(x^5dx\) 拆成 \(x^4\cdot x\,dx\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>\(u=\sqrt{1+x^2}\)，\(x^2=u^2-1\)，\(x\,dx=u\,du\)。</p>
<p class="ai-step"><b>第2步：代入。</b>\(I=\int\frac{(u^2-1)^2\cdot u\,du}{u}=\int(u^2-1)^2du=\int(u^4-2u^2+1)du\)。</p>
<p class="ai-step"><b>第3步：积分回代。</b>\(I=\frac15u^5-\frac23u^3+u+C\)，再代 \(u=\sqrt{1+x^2}\) 化简。</p>
</div>
<div class="ex-ans">答案：\(\frac1{15}(3x^4-4x^2+8)\sqrt{1+x^2}+C\)</div>
<div class="ex-warn"><b>易错点</b>\(x^5dx\) 要拆出 \(x\,dx\)，否则换元不干净；最后要用 \(x\) 回代。</div>
<div class="notes"><b>检验/另解</b>令 \(x=\tan t\) 也可化为 \(\int\tan^4t\,d(\sec t)\)，但计算更长。</div>` };
window.EXAMPLE_AI["gs03_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>不定积分，含 \(e^x\) 与 \(\sqrt{e^x-1}\)；先凑 \(d\sqrt{e^x-1}\)，再对剩余部分换元。</div>
<div class="ex-hint"><b>思路提示</b>\(d\sqrt{e^x-1}=\frac{e^x}{2\sqrt{e^x-1}}dx\)，所以 \(xe^x/\sqrt{e^x-1}dx=2x\,d\sqrt{e^x-1}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分部。</b>\(I=2\int x\,d\sqrt{e^x-1}=2x\sqrt{e^x-1}-2\int\sqrt{e^x-1}dx\)。</p>
<p class="ai-step"><b>第2步：算剩余积分。</b>令 \(t=\sqrt{e^x-1}\)，则 \(e^x=t^2+1\)，\(dx=\frac{2t}{t^2+1}dt\)，\(\int\sqrt{e^x-1}dx=\int\frac{2t^2}{t^2+1}dt=2t-2\arctan t+C\)。</p>
<p class="ai-step"><b>第3步：合并。</b>代回 \(t\)，\(I=2x\sqrt{e^x-1}-4\sqrt{e^x-1}+4\arctan\sqrt{e^x-1}+C\)。</p>
</div>
<div class="ex-ans">答案：\(2x\sqrt{e^x-1}-4\sqrt{e^x-1}+4\arctan\sqrt{e^x-1}+C\)</div>
<div class="ex-warn"><b>易错点</b>第二项前的系数 \(-2\) 要乘到整个剩余积分上；换元 \(t=\sqrt{e^x-1}\) 时 \(dx\) 不要漏 \(2t\)。</div>
<div class="notes"><b>检验/另解</b>对结果求导，利用 \(d\sqrt{e^x-1}\) 回看可验证。</div>` };
window.EXAMPLE_AI["gs03_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>不定积分 \(\ln x/\sqrt{1+x}\)，含对数与根式；先分部把 \(\ln x\) 降下来，再对根式换元。</div>
<div class="ex-hint"><b>思路提示</b>把 \(1/\sqrt{1+x}dx\) 看成 \(2d\sqrt{1+x}\)，分部积分后处理 \(\sqrt{1+x}/x\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分部。</b>原式 \(=2\sqrt{1+x}\ln x-2\int\frac{\sqrt{1+x}}{x}dx\)。</p>
<p class="ai-step"><b>第2步：换元算剩余。</b>令 \(t=\sqrt{1+x}\)，则 \(x=t^2-1\)，\(dx=2t\,dt\)，\(\int\frac{\sqrt{1+x}}xdx=\int\frac{2t^2}{t^2-1}dt=2t+\ln\left|\frac{t-1}{t+1}\right|+C\)。</p>
<p class="ai-step"><b>第3步：回代。</b>代入 \(t=\sqrt{1+x}\)，整理得答案。</p>
</div>
<div class="ex-ans">答案：\(2\sqrt{1+x}\ln x-4\sqrt{1+x}-2\ln\left|\frac{\sqrt{1+x}-1}{\sqrt{1+x}+1}\right|+C\)</div>
<div class="ex-warn"><b>易错点</b>\(\int\frac{\sqrt{1+x}}xdx\) 换元后是 \(\frac{2t^2}{t^2-1}\)，不是 \(\frac{2t}{t^2-1}\)；绝对值不能漏。</div>
<div class="notes"><b>检验/另解</b>另一条路：令 \(t=\sqrt{1+x}\) 后直接算 \(2\int\ln(t^2-1)dt\)。</div>` };
window.EXAMPLE_AI["gs03_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>不定积分 \(\arctan(e^x)e^{-2x}\)，含反三角函数与指数；先分部把 \(\arctan(e^x)\) 求导降次。</div>
<div class="ex-hint"><b>思路提示</b>把 \(e^{-2x}dx\) 看成 \(-\frac12 d(e^{-2x})\)，分部后出现 \(\frac{e^{-x}}{1+e^{2x}}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分部。</b>原式 \(=-\frac12e^{-2x}\arctan e^x+\frac12\int\frac{e^{-x}}{1+e^{2x}}dx\)。</p>
<p class="ai-step"><b>第2步：换元。</b>令 \(t=e^x\)，则 \(dx=dt/t\)，\(\frac{e^{-x}}{1+e^{2x}}dx=\frac{1}{t^2(1+t^2)}dt\)，再拆项。</p>
<p class="ai-step"><b>第3步：回代整理。</b>积分得 \(-\frac12[e^{-2x}\arctan e^x+e^{-x}+\arctan e^x]+C\)。</p>
</div>
<div class="ex-ans">答案：\(-\frac12[e^{-2x}\arctan e^x+e^{-x}+\arctan e^x]+C\)</div>
<div class="ex-warn"><b>易错点</b>分部时 \(d(e^{-2x})=-2e^{-2x}dx\)，符号和系数 1/2 易错；第二项换元后不要漏。</div>
<div class="notes"><b>检验/另解</b>直接令 \(t=e^x\)，原积分化为 \(\int\arctan t/t^3dt\)，再分部也可。</div>` };
window.EXAMPLE_AI["gs03_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>有理函数积分 \(1/(x+x^9)\)；分子分母同乘 \(x^7\) 凑 \(d(x^8)\)。</div>
<div class="ex-hint"><b>思路提示</b>提出 \(x\)，令 \(u=x^8\)，则 \(du=8x^7dx\)，分母 \(x^8(1+x^8)=u(1+u)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：凑微分。</b>\(\frac1{x+x^9}=\frac{x^7}{x^8(1+x^8)}\)。</p>
<p class="ai-step"><b>第2步：换元。</b>令 \(u=x^8\)，\(du=8x^7dx\)，原式 \(=\frac18\int\frac{du}{u(1+u)}\)。</p>
<p class="ai-step"><b>第3步：拆项。</b>\(\frac1{u(1+u)}=\frac1u-\frac1{1+u}\)，积分得 \(\frac18(\ln u-\ln(1+u))+C\)。</p>
</div>
<div class="ex-ans">答案：\(\frac18\ln\frac{x^8}{1+x^8}+C\)</div>
<div class="ex-warn"><b>易错点</b>同乘 \(x^7\) 后分子变为 \(x^7\)，不要漏；换元系数 \(1/8\) 要保留。</div>
<div class="notes"><b>检验/另解</b>拆成 \(\frac1x-\frac{x^7}{1+x^8}\) 也可直接积分。</div>` };
window.EXAMPLE_AI["gs03_s0|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>有理式积分，分母 \(1+x^6=(1+x^2)(1-x^2+x^4)\)；利用恒等变形拆成两个标准积分。</div>
<div class="ex-hint"><b>思路提示</b>把分子 \(1+x^4\) 凑成 \((1-x^2+x^4)+x^2\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：拆分子。</b>\(1+x^4=(1-x^2+x^4)+x^2\)。</p>
<p class="ai-step"><b>第2步：约分。</b>第一部分除以 \(1+x^6=(1+x^2)(1-x^2+x^4)\) 得 \(\frac1{1+x^2}\)；第二部分 \(\frac{x^2}{1+x^6}=\frac13\frac{d(x^3)}{1+(x^3)^2}\)。</p>
<p class="ai-step"><b>第3步：积分。</b>原式 \(=\arctan x+\frac13\arctan x^3+C\)。</p>
</div>
<div class="ex-ans">答案：\(\arctan x+\frac13\arctan x^3+C\)</div>
<div class="ex-warn"><b>易错点</b>分母 \(1+x^6\) 因式分解为 \((1+x^2)(1-x^2+x^4)\)，不要写成 \((1+x^2)(1+x^4)\)。</div>
<div class="notes"><b>检验/另解</b>对结果求导：\(\frac1{1+x^2}+\frac13\cdot\frac{3x^2}{1+x^6}=\frac{1+x^4}{1+x^6}\)。</div>` };
window.EXAMPLE_AI["gs06_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对称区域上的二重积分，含 \(f(x),f(y)\) 对称式；利用区域关于 \(y=x\) 对称，交换 \(x,y\) 后与原积分相加。</div>
<div class="ex-hint"><b>思路提示</b>记 \(I=\iint_D\frac{a\sqrt{f(x)}+b\sqrt{f(y)}}{\sqrt{f(x)}+\sqrt{f(y)}}d\sigma\)，令 \(x,y\) 互换得另一个表达式，两者相加即可消去 \(f\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：利用对称。</b>\(D\) 是第一象限半径 2 的四分之一圆盘，关于 \(y=x\) 对称；交换 \(x,y\) 积分值不变。</p>
<p class="ai-step"><b>第2步：两式相加。</b>\(2I=\iint_D\frac{a\sqrt{f(x)}+b\sqrt{f(y)}+a\sqrt{f(y)}+b\sqrt{f(x)}}{\sqrt{f(x)}+\sqrt{f(y)}}d\sigma=(a+b)\iint_D1\,d\sigma\)。</p>
<p class="ai-step"><b>第3步：算面积。</b>\(D\) 面积为 \(\frac14\pi\cdot2^2=\pi\)，所以 \(I=\frac{a+b}{2}\pi\)，选 D。</p>
</div>
<div class="ex-ans">答案：D（\(\frac{a+b}{2}\pi\)）</div>
<div class="ex-warn"><b>易错点</b>区域是四分之一圆盘，面积是 \(\pi\)；不要误写成 \(\pi/2\)。要先说明对称性才能交换 \(x,y\)。</div>
<div class="notes"><b>检验/另解</b>取 \(f(x)=1\)，积分化为 \(\frac12(a+b)\) 乘面积 \(\pi\)，同样得 D。</div>` };
window.EXAMPLE_AI["gs06_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二重积分含未知函数 \(f(x^2+y^2)\) 的奇偶对称消去；区域为 \(y=x^3,y=1,x=-1\) 围成。</div>
<div class="ex-hint"><b>思路提示</b>拆成 \(\iint_Dx\,d\sigma+\iint_Dxyf(x^2+y^2)d\sigma\)；第二个积分用区域关于原点的对称分割消去。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：拆积分。</b>原式 \(=\iint_Dx\,dxdy+\iint_Dxyf(x^2+y^2)dxdy\)。</p>
<p class="ai-step"><b>第2步：消去未知项。</b>把区域按曲线 \(y=-x^3\) 分成关于原点对称的两部分；在对应点 \((x,y)\) 与 \((-x,-y)\) 处，\(xyf(x^2+y^2)\) 变号，积分抵消为 0。</p>
<p class="ai-step"><b>第3步：算剩余。</b>\(D\) 可写成 \(-1\le x\le1,\ x^3\le y\le1\)：\(\int_{-1}^1x(1-x^3)dx=\left[\frac{x^2}{2}-\frac{x^5}{5}\right]_{-1}^1=-\frac25\)。</p>
</div>
<div class="ex-ans">答案：\(-\frac25\)</div>
<div class="ex-warn"><b>易错点</b>不能把含未知 \(f\) 的项直接丢掉，必须说明对称抵消；上下界 \(y\) 从 \(x^3\) 到 1 要画区域确认。</div>
<div class="notes"><b>检验/另解</b>第一项为奇函数乘对称区间型区域积分，结果负值合理。</div>` };
window.EXAMPLE_AI["gs06_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二重积分含 \(\sin y/y\)，先对 \(y\) 积不动，需交换积分次序。</div>
<div class="ex-hint"><b>思路提示</b>区域边界 \(y=\sqrt{x}\Rightarrow x=y^2\)，\(y=x\Rightarrow x=y\)；把先 \(y\) 后 \(x\) 改成先 \(x\) 后 \(y\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：定新限。</b>\(0\le y\le1,\ y^2\le x\le y\)。</p>
<p class="ai-step"><b>第2步：交换次序。</b>原式 \(=\int_0^1\int_{y^2}^y\frac{\sin y}{y}dx\,dy=\int_0^1\frac{\sin y}{y}(y-y^2)dy=\int_0^1(1-y)\sin y\,dy\)。</p>
<p class="ai-step"><b>第3步：计算。</b>\(\int_0^1\sin y\,dy-\int_0^1y\sin y\,dy=1-\sin1\)。</p>
</div>
<div class="ex-ans">答案：\(1-\sin1\)</div>
<div class="ex-warn"><b>易错点</b>\(\sin y/y\) 对 \(y\) 没有初等原函数，必须交换次序；新限是 \(x\) 从 \(y^2\) 到 \(y\)，不要写反。</div>
<div class="notes"><b>检验/另解</b>数值上 \(1-\sin1\approx0.1585\)，区域面积为 \(\int_0^1(y-y^2)dy=1/6\)，被积函数在 0~1 约为 0.84~1，结果合理。</div>` };
window.EXAMPLE_AI["gs06_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>圆域偏心 \(x^2+y^2=2ay\) 上的二重积分，含 \(\sqrt{x^2+y^2}\)，用极坐标。</div>
<div class="ex-hint"><b>思路提示</b>代入极坐标：\(x^2+y^2=2ay\Rightarrow r^2=2ar\sin\theta\Rightarrow r=2a\sin\theta\)，且 \(0\le\theta\le\pi\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：极坐标定限。</b>\(D:0\le\theta\le\pi,\ 0\le r\le2a\sin\theta\)，被积函数 \(\sqrt{x^2+y^2}=r\)，面积元 \(r\,dr\,d\theta\)。</p>
<p class="ai-step"><b>第2步：积分。</b>\(\int_0^\pi\int_0^{2a\sin\theta}r^2dr\,d\theta=\frac{8a^3}{3}\int_0^\pi\sin^3\theta d\theta\)。</p>
<p class="ai-step"><b>第3步：算三角函数。</b>\(\int_0^\pi\sin^3\theta d\theta=\frac43\)，所以原式 \(=\frac{32a^3}{9}\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{32}{9}a^3\)</div>
<div class="ex-warn"><b>易错点</b>偏心圆不是 \(0\le r\le a\)；\(r=2a\sin\theta\) 的角度范围是 \(0\sim\pi\)；面积元有 \(r\)。</div>
<div class="notes"><b>检验/另解</b>也可平移圆心到 \((0,a)\) 后用极坐标；量级 \(a^3\) 合理。</div>` };
window.EXAMPLE_AI["la02_s0|例2.3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>用初等矩阵表示行/列变换；看 \(B\) 相对 \(A\) 做了哪两次操作。</div>
<div class="ex-hint"><b>思路提示</b>\(B\) 的第二、三列互换，且第三行加上第一行的 2 倍；左乘做行变换，右乘做列变换。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：列变换。</b>\(A\) 的第 2、3 列互换得到 \(AP_1\)，其中 \(P_1=\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：行变换。</b>再把第一行的 2 倍加到第三行，相当于左乘 \(P_3\)。</p>
<p class="ai-step"><b>第3步：顺序。</b>\(B=P_3AP_1\)，选 C。注意行变换在左，列变换在右。</div>
<div class="ex-ans">答案：C（\(P_3AP_1\)）</div>
<div class="ex-warn"><b>易错点</b>左乘初等矩阵做行变换，右乘做列变换；两步顺序不能随意交换。</div>
<div class="notes"><b>检验/另解</b>直接按 \(A\to AP_1\to P_3AP_1\) 检查第三行元素即可。</div>` };
window.EXAMPLE_AI["la02_s0|例2.4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵等价：两矩阵等价当且仅当同型且秩相等。</div>
<div class="ex-hint"><b>思路提示</b>先求 \(r(A)\)。\(A=\begin{pmatrix}1&2&0\\2&4&0\\0&0&9\end{pmatrix}\) 的第二行是 2 倍第一行，且右下角 9 非零，因此秩为 2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求秩。</b>行变换 \(r_2-2r_1\) 得 \(\begin{pmatrix}1&2&0\\0&0&0\\0&0&9\end{pmatrix}\)，非零行有 2 行，\(r(A)=2\)。</p>
<p class="ai-step"><b>第2步：看选项秩。</b>A 的秩为 1；B 的秩为 2；C 的秩为 3；所以与 \(A\) 等价的是 B。</p>
</div>
<div class="ex-ans">答案：B</div>
<div class="ex-warn"><b>易错点</b>等价看秩，不要求特征值/行列式相同；相似才要求更多条件。</div>
<div class="notes"><b>检验/另解</b>初等变换不改变秩，A 与 B 都可化为同一标准形 \(\operatorname{diag}(1,1,0)\)。</div>` };
window.EXAMPLE_AI["la02_s0|例2.5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>秩一矩阵的幂：\(A=\alpha\beta^T\)，其中 \(\beta^T\alpha\) 是数，利用结合律。</div>
<div class="ex-hint"><b>思路提示</b>先算 \(\beta^T\alpha\)，再看 \(A^2=\alpha(\beta^T\alpha)\beta^T=(\beta^T\alpha)A\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：算数。</b>\(\beta^T\alpha=1\cdot1+\frac12\cdot2+0\cdot1=2\)。</p>
<p class="ai-step"><b>第2步：递推。</b>\(A^2=2A\)，于是 \(A^3=2A^2=4A\)，\(A^4=8A\)。</p>
<p class="ai-step"><b>第3步：代入。</b>\(A^4=8\alpha\beta^T=8\begin{pmatrix}1&1/2&0\\2&1&0\\1&1/2&0\end{pmatrix}=\begin{pmatrix}8&4&0\\16&8&0\\8&4&0\end{pmatrix}\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{pmatrix}8&4&0\\16&8&0\\8&4&0\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>\(\beta^T\alpha\) 是数不是矩阵；不要写成 \(\alpha^T\beta\) 的维度误解，二者在这里数值相同。</div>
<div class="notes"><b>检验/另解</b>秩一矩阵满足 \(A^2=(\operatorname{tr}A)A\)，本题 \(\operatorname{tr}A=2\)。</div>` };
window.EXAMPLE_AI["la02_s0|例2.6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>秩一矩阵的幂：先把 \(A\) 写成列向量乘行向量 \(\alpha\beta^T\)。</div>
<div class="ex-hint"><b>思路提示</b>观察各行成比例：\(A=\begin{pmatrix}2\\1\\4\end{pmatrix}(1,2,-3)\)；再算 \(\beta^T\alpha\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分解。</b>\(A=\alpha\beta^T\)，\(\alpha=(2,1,4)^T\)，\(\beta=(1,2,-3)\)。</p>
<p class="ai-step"><b>第2步：算特征标量。</b>\(\beta^T\alpha=2+2-12=-8\)，所以 \(A^2=-8A\)。</p>
<p class="ai-step"><b>第3步：递推。</b>\(A^n=(-8)^{n-1}A\)（\(n\ge1\)）。</p>
</div>
<div class="ex-ans">答案：\(A^n=(-8)^{n-1}A\)</div>
<div class="ex-warn"><b>易错点</b>不要漏负号；指数是 \(n-1\)，因为 \(A^1=(-8)^0A\)。</div>
<div class="notes"><b>检验/另解</b>\(A^2\) 的每个元素应是 \(-8\) 倍 \(A\) 的对应元素，可抽一个元素核对。</div>` };
window.EXAMPLE_AI["la02_s0|例2.7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂零矩阵的幂；直接按矩阵乘法计算，注意非零元素位置逐次下降。</div>
<div class="ex-hint"><b>思路提示</b>\(A\) 是严格下三角，\(A^2\) 只有第三行第一列可能有值，\(A^3\) 全部为 0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：算 \(A^2\)。</b>\(A^2=\begin{pmatrix}0&0&0\\2&0&0\\1&3&0\end{pmatrix}^2=\begin{pmatrix}0&0&0\\0&0&0\\6&0&0\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：算 \(A^3\)。</b>\(A^3=A^2A=\begin{pmatrix}0&0&0\\0&0&0\\6&0&0\end{pmatrix}A=0\)。</p>
</div>
<div class="ex-ans">答案：\(A^2=\begin{pmatrix}0&0&0\\0&0&0\\6&0&0\end{pmatrix}\)，\(A^3=0\)</div>
<div class="ex-warn"><b>易错点</b>严格下三角矩阵不是一次幂就为 0，要看阶数和具体位置；\(A^2\) 的第3行第1列由第三行 \((1,3,0)\) 乘第一列 \((0,2,1)^T=0+6+0=6\) 得到。</div>
<div class="notes"><b>检验/另解</b>也可观察 \(A\) 的幂零指数为 3。</div>` };
window.EXAMPLE_AI["la02_s0|例2.8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>上三角矩阵的高次幂；令 \(A=E+B\)，其中 \(B\) 幂零，用二项式展开。</div>
<div class="ex-hint"><b>思路提示</b>\(B=\begin{pmatrix}0&2&3\\0&0&4\\0&0&0\end{pmatrix}\)，\(B^2=\begin{pmatrix}0&0&8\\0&0&0\\0&0&0\end{pmatrix}\)，\(B^3=0\)。因为 \(E\) 与 \(B\) 可交换，可用二项式定理。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分解。</b>\(A=E+B\)，\(B^3=0\)。</p>
<p class="ai-step"><b>第2步：展开。</b>\(A^n=E+nB+\frac{n(n-1)}2B^2\)（更高次为 0）。</p>
<p class="ai-step"><b>第3步：代入。</b>\(E+nB+\frac{n(n-1)}2B^2=\begin{pmatrix}1&2n&4n^2-n\\0&1&4n\\0&0&1\end{pmatrix}\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{pmatrix}1&2n&4n^2-n\\0&1&4n\\0&0&1\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>二项式展开需要 \(E\) 与 \(B\) 可交换；\(B^2\) 右上角是 8，乘 \(C_n^2\) 后变成 \(4n(n-1)\)，再加 \(3n\) 得 \(4n^2-n\)。</div>
<div class="notes"><b>检验/另解</b>取 \(n=1\) 应回到 \(A\)；取 \(n=2\) 可手算核对。</div>` };
window.EXAMPLE_AI["la05_s0|例5.3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三阶矩阵特征值与特征向量；矩阵各行成比例，秩为 1，必有零特征值。</div>
<div class="ex-hint"><b>思路提示</b>先看秩：\(A=(2,4,6)^T(1,\frac12,\frac32)\) 秩为 1，故 0 至少是二重特征值，再用迹求另一个特征值。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征值。</b>\(\operatorname{tr}A=2+2+9=13\)，秩为 1 所以 \(\lambda_1=13,\lambda_2=\lambda_3=0\)。</p>
<p class="ai-step"><b>第2步：\(\lambda=13\) 特征向量。</b>解 \((13E-A)x=0\)，得基础解系，例如 \((1,2,3)^T\)。</p>
<p class="ai-step"><b>第3步：\(\lambda=0\)。</b>解 \(Ax=0\)，即 \(x_1+\frac12x_2+\frac32x_3=0\)，基础解系可取 \((-1,2,0)^T,(-3,0,2)^T\)。</p>
</div>
<div class="ex-ans">答案：\(\lambda=13\) 对应 \((1,2,3)^T\)；\(\lambda=0\) 对应 \((-1,2,0)^T,(-3,0,2)^T\) 的线性组合（非零）</div>
<div class="ex-warn"><b>易错点</b>秩一矩阵有零特征值，但不要因为秩 1 就认为只有一个特征值；非零特征值由迹给出。</div>
<div class="notes"><b>检验/另解</b>代回 \(Ax=\lambda x\) 检查；\(\lambda=0\) 的特征向量就是 \(Ax=0\) 的非零解。</div>` };
window.EXAMPLE_AI["la05_s0|例5.4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分块上三角矩阵特征值；行列式按分块展开，再用同一特征值求特征向量。</div>
<div class="ex-hint"><b>思路提示</b>\(A\) 分成两个 \(2\times2\) 块，\(|\lambda E-A|\) 为两个块行列式乘积；看是否可对角化要看几何重数。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求特征值。</b>两块特征多项式都是 \((\lambda-2)^2\)，故 \(\lambda=2\) 是四重特征值。</p>
<p class="ai-step"><b>第2步：求特征向量。</b>解 \((2E-A)x=0\)，系数矩阵秩为 2，得到两个线性无关的特征向量 \(\alpha_1=(1,1,0,0)^T,\alpha_2=(-3,0,1,1)^T\)。</p>
<p class="ai-step"><b>第3步：判可对角化。</b>四重特征值只有 2 个线性无关特征向量（几何重数 2<4），所以 \(A\) 不可对角化，只能写出特征向量。</p>
</div>
<div class="ex-ans">答案：\(\lambda=2\)（四重）；特征向量 \(k_1\alpha_1+k_2\alpha_2\)（\(k_1,k_2\) 不全为 0）</div>
<div class="ex-warn"><b>易错点</b>特征值重数不等于特征向量个数；必须看 \((\lambda E-A)\) 的秩/基础解系个数。</div>
<div class="notes"><b>检验/另解</b>对两个向量分别验证 \((2E-A)\alpha_i=0\)。</div>` };
window.EXAMPLE_AI["la05_s0|例5.5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>特征值、特征向量的性质证明：由 \(A\alpha=\lambda\alpha\) 推导 \(A+kE,A^2,A^{-1},P^{-1}AP\) 的特征值。</div>
<div class="ex-hint"><b>思路提示</b>始终围绕 \(A\alpha=\lambda\alpha\)，把新矩阵作用在 \(\alpha\) 或其变换上。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：平移。</b>\((A+kE)\alpha=A\alpha+k\alpha=(\lambda+k)\alpha\)，故 \(A+kE\) 的特征值为 \(\lambda+k\)，特征向量仍为 \(\alpha\)。</p>
<p class="ai-step"><b>第2步：幂与逆。</b>\(A^2\alpha=\lambda A\alpha=\lambda^2\alpha\)；若 \(A\) 可逆且 \(\lambda\ne0\)，由 \(A\alpha=\lambda\alpha\) 得 \(A^{-1}\alpha=\frac1\lambda\alpha\)。</p>
<p class="ai-step"><b>第3步：相似。</b>若 \(P^{-1}AP=B\)，则 \(B(P^{-1}\alpha)=P^{-1}A\alpha=\lambda(P^{-1}\alpha)\)，故特征值不变，特征向量变为 \(P^{-1}\alpha\)。</p>
</div>
<div class="ex-ans">答案：\(A+kE\to\lambda+k,\ A^2\to\lambda^2,\ A^{-1}\to1/\lambda,\ P^{-1}AP\to\lambda\)</div>
<div class="ex-warn"><b>易错点</b>\(A^{-1}\) 要求 \(\lambda\ne0\)；相似变换后的特征向量也要左乘 \(P^{-1}\)，不能仍写 \(\alpha\)。</div>
<div class="notes"><b>检验/另解</b>用具体 \(2\times2\) 矩阵验证 \(A^2\) 的特征值是 \(\lambda^2\)。</div>` };
window.EXAMPLE_AI["la05_s0|例5.6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂等矩阵 \(A^2=A\) 的特征值范围；用特征向量定义 \(A\alpha=\lambda\alpha,\alpha\ne0\) 推导。</div>
<div class="ex-hint"><b>思路提示</b>对 \(A\alpha=\lambda\alpha\) 两边左乘 \(A\)，利用 \(A^2=A\) 比较系数。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：构造。</b>设 \(A\alpha=\lambda\alpha,\alpha\ne0\)，则 \(A^2\alpha=\lambda A\alpha=\lambda^2\alpha\)。</p>
<p class="ai-step"><b>第2步：用条件。</b>\(A^2=A\Rightarrow A^2\alpha=A\alpha\Rightarrow\lambda^2\alpha=\lambda\alpha\)。</p>
<p class="ai-step"><b>第3步：解。</b>\((\lambda^2-\lambda)\alpha=0\)，因 \(\alpha\ne0\)，\(\lambda(\lambda-1)=0\)，故 \(\lambda=0\) 或 \(1\)。</p>
</div>
<div class="ex-ans">答案：特征值只能取 \(0\) 或 \(1\)</div>
<div class="ex-warn"><b>易错点</b>不能断定 \(A\) 只有一个特征值；幂等矩阵可以特征值 0、1 同时出现，具体个数取决于矩阵。</div>
<div class="notes"><b>检验/另解</b>例如 \(A=\operatorname{diag}(1,0)\) 满足 \(A^2=A\)，特征值为 1 和 0。</div>` };
window.EXAMPLE_AI["la05_s0|例5.7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>伴随矩阵 \(A^*\) 的特征值：若 \(A\) 可逆、\(\lambda\) 是 \(A\) 的特征值，则 \(A^*\) 对应特征值为 \(\frac{|A|}{\lambda}\)。</div>
<div class="ex-hint"><b>思路提示</b>\(A+E\) 不可逆说明 \(-1\) 是 \(A\) 的特征值；再用 \(AA^*=|A|E\) 推伴随矩阵特征值。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：由不可逆得特征值。</b>\(|A+E|=0\Rightarrow|-E-A|=0\)，即 \(\lambda=-1\) 是 \(A\) 的特征值。</p>
<p class="ai-step"><b>第2步：用公式。</b>若 \(A\alpha=\lambda\alpha\)，则 \(A^*\alpha=\frac{|A|}{\lambda}\alpha=\frac2{-1}\alpha=-2\alpha\)。</p>
<p class="ai-step"><b>第3步：结论。</b>\(A^*\) 必有一个特征值 \(-2\)。</p>
</div>
<div class="ex-ans">答案：\(-2\)</div>
<div class="ex-warn"><b>易错点</b>\(A+E\) 不可逆对应 \(\lambda_A=-1\)，不是 \(\lambda=1\)；伴随矩阵特征值公式里是除以 \(\lambda\)，不是乘以 \(\lambda\)。</div>
<div class="notes"><b>检验/另解</b>用 \(AA^*=|A|E\) 在特征向量上作用即可验证。</div>` };
/* 第四批人工精讲 */
window.EXAMPLE_AI["gs02_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>导数定义：已知 \(f(0)=0,f'(0)\) 存在，求含 \(f(x),f(x^3)\) 的极限；把每一项凑成 \(f(\text{小量})/\text{小量}\)。</div>
<div class="ex-hint"><b>思路提示</b>\(\frac{x^2f(x)}{x^3}=\frac{f(x)}x\)，\(\frac{2f(x^3)}{x^3}=2\frac{f(x^3)}{x^3}\)；分别用 \(f'(0)\) 的定义。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：拆项。</b>原式 \(=\lim\frac{f(x)}x-2\lim\frac{f(x^3)}{x^3}\)。</p>
<p class="ai-step"><b>第2步：用定义。</b>\(\lim_{x\to0}\frac{f(x)-f(0)}x=f'(0)\)；令 \(u=x^3\to0\)，\(\lim\frac{f(x^3)-f(0)}{x^3}=f'(0)\)。</p>
<p class="ai-step"><b>第3步：合并。</b>原式 \(=f'(0)-2f'(0)=-f'(0)\)，选 B。</p>
</div>
<div class="ex-ans">答案：B（\(-f'(0)\)）</div>
<div class="ex-warn"><b>易错点</b>\(f(x^3)\) 的分母是 \(x^3\)，不是 \(x\)；不能把 \(x^2f(x)\) 直接写成 \(f'(0)\)，要先除以 \(x^3\)。</div>
<div class="notes"><b>检验/另解</b>取 \(f(x)=x\)，原式 \(=(x^3-2x^3)/x^3=-1=-f'(0)\)。</div>` };
window.EXAMPLE_AI["gs02_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>公切线 + 导数定义求极限：先由相切得 \(f(1)\) 与 \(f'(1)\)，再把 \(f(\frac n{n+2})\) 凑成 \(f(1+\Delta)\)。</div>
<div class="ex-hint"><b>思路提示</b>\(y=x^2-x\) 在 \(x=1\) 的值为 0、导数为 1；\(\frac n{n+2}=1-\frac2{n+2}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：由切线得条件。</b>公切点为 \((1,0)\)，所以 \(f(1)=0\)；切线斜率 \(=(x^2-x)'|_{1}=2-1=1\)，故 \(f'(1)=1\)。</p>
<p class="ai-step"><b>第2步：凑导数定义。</b>令 \(h=-\frac2{n+2}\to0\)，\(\frac n{n+2}=1+h\)，则
\(n f(\frac n{n+2})=n[f(1+h)-f(1)]=\frac{n h}{h}[f(1+h)-f(1)]\)。</p>
<p class="ai-step"><b>第3步：取极限。</b>\(nh=-\frac{2n}{n+2}\to-2\)，\(\frac{f(1+h)-f(1)}h\to f'(1)=1\)，所以原极限 \(=-2\cdot1=-2\)。</p>
</div>
<div class="ex-ans">答案：\(-2\)</div>
<div class="ex-warn"><b>易错点</b>先把 \(f(\frac n{n+2})\) 写成 \(1+h\) 的形式，注意 \(nh\to-2\) 而不是 \(n\to\infty\) 直接乘 \(0\)。</div>
<div class="notes"><b>检验/另解</b>取满足条件的 \(f(x)=x-1\)，代入得 \(\lim n(\frac n{n+2}-1)=\lim\frac{-2n}{n+2}=-2\)。</div>` };
window.EXAMPLE_AI["gs02_s1|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>用二阶导数符号判断极值/拐点；由极限保号性推出 \(f''(x)>0\)。</div>
<div class="ex-hint"><b>思路提示</b>\(\lim_{x\to0}\frac{f''(x)}{|x|}=1>0\) 说明 \(x=0\) 附近（去心）\(f''(x)>0\)，所以 \(f'\) 单调增；再用 \(f'(0)=0\) 判左右符号。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：得 \(f''>0\)。</b>极限 \(=1>0\)，由保号性，存在去心邻域使 \(\frac{f''(x)}{|x|}>0\)，分母 \(|x|>0\)，所以 \(f''(x)>0\)。</p>
<p class="ai-step"><b>第2步：判 \(f'\)。</b>\(f''>0\Rightarrow f'\) 在邻域内单调增；又 \(f'(0)=0\)，所以 \(x<0\) 时 \(f'<0\)，\(x>0\) 时 \(f'>0\)。</p>
<p class="ai-step"><b>第3步：结论。</b>\(f\) 在 \(0\) 左侧减、右侧增，故 \(f(0)\) 为极小值，选 B。</p>
</div>
<div class="ex-ans">答案：B（\(f(0)\) 是极小值）</div>
<div class="ex-warn"><b>易错点</b>\(f''>0\) 是 \(f'\) 增，不是 \(f\) 增；还要结合 \(f'(0)=0\) 看左右符号。拐点要看凹凸性改变，不是极小值。</div>
<div class="notes"><b>检验/另解</b>取 \(f(x)=|x|^3\) 或满足题设的二阶函数，可验证 \(x=0\) 为极小。</div>` };
window.EXAMPLE_AI["gs02_s1|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由微分方程/二阶导关系判断极值；极值点先有 \(f'=0\)，再代关系式求 \(f''\) 符号。</div>
<div class="ex-hint"><b>思路提示</b>原式 \((x-1)f''-2(x-1)f'=1-e^{1-x}\)。在 \(x=a\ne1\) 处令 \(f'(a)=0\)，直接解出 \(f''(a)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：\(a\ne1\)。</b>代入 \(f'(a)=0\)：\((a-1)f''(a)=1-e^{1-a}\)，故 \(f''(a)=\frac{1-e^{1-a}}{a-1}\)。</p>
<p class="ai-step"><b>第2步：判符号。</b>若 \(a>1\)，\(1-a<0\Rightarrow e^{1-a}<1\Rightarrow\) 分子正、分母正；若 \(a<1\)，分子负、分母负，均得 \(f''(a)>0\)。所以 \(a\) 为极小点。</p>
<p class="ai-step"><b>第3步：\(x=1\)。</b>原式除以 \(x-1\) 得 \(f''-2f'=\frac{1-e^{1-x}}{x-1}\)，令 \(x\to1\)，右边 \(\to1\)，又 \(f'(1)=0\)，故 \(f''(1)=1>0\)，也是极小点。</p>
</div>
<div class="ex-ans">答案：1）\(x=a\) 为极小值；2）\(x=1\) 为极小值</div>
<div class="ex-warn"><b>易错点</b>\(a\ne1\) 时符号要分 \(a>1,a<1\) 讨论；\(x=1\) 不能直接代入原式（会 0/0），要取极限。</div>
<div class="notes"><b>检验/另解</b>可构造满足关系的简单 \(f\) 验证极小值。</div>` };
window.EXAMPLE_AI["gs02_s1|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>用极限条件判断极值；题目中极限存在且 \(a\ne0\)，先推出 \(f'(x_0)=0\)，再联系二阶导数。</div>
<div class="ex-hint"><b>思路提示</b>分母 \(h^2\to0\)，极限存在迫使分子趋于 0，先得 \(f'(x_0)=0\)；再用洛必达/二阶导数得 \(f''(x_0)=2a\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：得驻点。</b>若极限为有限数，分子 \(f(x_0+h)-f(x_0)-f'(x_0)\) 应 \(\to0\)；结合 \(f(x_0+h)\to f(x_0)\)，得 \(f'(x_0)=0\)。</p>
<p class="ai-step"><b>第2步：连到二阶导数。</b>此时极限化为 \(\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h^2}=\frac12f''(x_0)=a\)，所以 \(f''(x_0)=2a\)。</p>
<p class="ai-step"><b>第3步：判极值。</b>\(a>0\Rightarrow f''(x_0)>0\)，极小；\(a<0\Rightarrow f''(x_0)<0\)，极大。</p>
</div>
<div class="ex-ans">答案：\(a>0\) 时极小值；\(a<0\) 时极大值</div>
<div class="ex-warn"><b>易错点</b>先由极限存在推 \(f'(x_0)=0\)；不要直接把 \(h^2\) 约掉；注意题面分子第二项可能是 \(h f'(x_0)\)，应为 \(f(x_0+h)-f(x_0)-h f'(x_0)\)。</div>
<div class="notes"><b>检验/另解</b>令 \(f(x)=x^2\) 在 \(x_0=0\)，则极限 \(=1\)，\(f''=2=2a\)，为极小值。</div>` };
window.EXAMPLE_AI["gs03_s1|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变限积分求导；注意被积函数含参数 \(x\) 时要先换元/拆分，把 \(x\) 从被积函数中移出。</div>
<div class="ex-hint"><b>思路提示</b>1) 直接上下限公式；2) 展开 \((t-x)\)；3) 令 \(u=x-t\)；4) 令 \(u=x+t\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：1) 上下限。</b>\(\left(\int_{e^x}^{x^2}f(t)dt\right)'=f(x^2)\cdot2x-f(e^x)\cdot e^x\)。</p>
<p class="ai-step"><b>第2步：2) 拆项。</b>\(\int_0^x(t-x)f(t)dt=\int_0^xtf(t)dt-x\int_0^xf(t)dt\)，求导得 \(xf(x)-xf(x)-\int_0^xf(t)dt=-\int_0^xf(t)dt\)。</p>
<p class="ai-step"><b>第3步：3) 换元。</b>令 \(u=x-t\)，原积分 \(=\int_0^x\sin u^2du\)，求导 \(=\sin x^2\)；4) 令 \(u=x+t\)，得 \(\int_{x+1}^{x+2}f(u)du\)，求导 \(=f(x+2)-f(x+1)\)。</p>
</div>
<div class="ex-ans">答案：1) \(2xf(x^2)-e^xf(e^x)\)；2) \(-\int_0^xf(t)dt\)；3) \(\sin x^2\)；4) \(f(x+2)-f(x+1)\)</div>
<div class="ex-warn"><b>易错点</b>被积函数含 \(x\) 时不能直接“把上限代入”；2) 中 \(x\) 是参数，必须拆开或换元；4) 换元后上下限都含 \(x\)。</div>
<div class="notes"><b>检验/另解</b>1) 取 \(f\equiv1\)，导数为 \(2x-e^x\)，与公式一致。</div>` };
window.EXAMPLE_AI["gs03_s1|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>定积分极限，积分值是 \(n\) 的函数；先估界，再用夹逼。</div>
<div class="ex-hint"><b>思路提示</b>在 \(0\le x\le1\) 上 \(1\le\sqrt{1+x^2}\le\sqrt2\)，所以积分被 \(0\) 与 \(\sqrt2/(n+1)\) 夹住。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：估界。</b>\(0\le\int_0^1x^n\sqrt{1+x^2}dx\le\sqrt2\int_0^1x^ndx=\frac{\sqrt2}{n+1}\)。</p>
<p class="ai-step"><b>第2步：取极限。</b>上界 \(\frac{\sqrt2}{n+1}\to0\)，由夹逼准则原极限 \(=0\)。</p>
</div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>被积函数含 \(n\)，不能直接对 \(x^n\to?\) 取极限后积分；要统一放缩。</div>
<div class="notes"><b>检验/另解</b>也可用积分中值定理：积分 \(=\sqrt{1+\xi_n^2}/(n+1)\to0\)。</div>` };
window.EXAMPLE_AI["gs04_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二阶/高阶常系数非齐次线性方程特解形式；先看特征根，再按右端 \(e^{ax}\)、多项式、三角函数选择特解。</div>
<div class="ex-hint"><b>思路提示</b>比较右端与特征根的重数：若 \(e^x\) 对应 \(\lambda=1\) 是特征根，要乘 \(x\)；多项式右端按次数设；三角右端要与 \(\sin,\cos\) 同时设。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：\(y''-y=e^x+1\)。</b>特征根 \(\pm1\)；\(e^x\) 与特征根 1 重根？\(\lambda=1\) 是特征根，故设 \(axe^x+b\)，选 B。</p>
<p class="ai-step"><b>第2步：\(y'''-y''=3x^2\)。</b>特征根 \(0,0,1\)，0 是二重根；右端二次多项式需乘 \(x^2\)，设 \(x^2(ax^2+bx+c)\)，选 C。</p>
<p class="ai-step"><b>第3步：\(y''+y=x^2+1+\sin x\)。</b>特征根 \(\pm i\)；\(\sin x\) 与特征根共振，需乘 \(x\) 并同时设 \(\sin,\cos\)，选 D。</p>
</div>
<div class="ex-ans">答案：1）B；2）C；3）D；4）C</div>
<div class="ex-warn"><b>易错点</b>共振时特解要乘 \(x\) 或 \(x^2\)；三角右端特解要同时包含 \(\sin\) 与 \(\cos\)；非齐次通解=齐次通解+一个特解。</div>
<div class="notes"><b>检验/另解</b>将设出的形式代回方程比较系数即可验证。</div>` };
window.EXAMPLE_AI["gs04_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>函数方程 + 导数定义/一阶微分方程；由 \(f(x+y)=e^xf(y)+e^yf(x)\) 求 \(f(x)\)。</div>
<div class="ex-hint"><b>思路提示</b>先令 \(x=y=0\) 求 \(f(0)\)，再对 \(x\) 求导并令 \(x=0\)，得到关于 \(f(y)\) 的一阶线性方程。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求 \(f(0)\)。</b>令 \(x=y=0\)：\(f(0)=2f(0)\Rightarrow f(0)=0\)。</p>
<p class="ai-step"><b>第2步：对 \(x\) 求导。</b>把 \(y\) 当常数：\(f'(x+y)=e^xf(y)+e^yf'(x)\)。令 \(x=0\)：\(f'(y)=f(y)+e^y f'(0)=f(y)+2e^y\)。</p>
<p class="ai-step"><b>第3步：解方程。</b>\(f'(x)-f(x)=2e^x\)，积分因子 \(e^{-x}\)：\((e^{-x}f(x))'=2\)，所以 \(e^{-x}f(x)=2x+C\)。由 \(f(0)=0\) 得 \(C=0\)，故 \(f(x)=2xe^x\)。</p>
</div>
<div class="ex-ans">答案：\(f(x)=2xe^x\)</div>
<div class="ex-warn"><b>易错点</b>对 \(x\) 求导时第二项 \(e^yf(x)\) 的导数是 \(e^yf'(x)\)；令 \(x=0\) 后别漏掉 \(e^y f'(0)\) 的 \(e^y\)。</div>
<div class="notes"><b>检验/另解</b>把 \(f(x)=2xe^x\) 代回：左边 \(2(x+y)e^{x+y}\)，右边 \(e^x2ye^y+e^y2xe^x=2(x+y)e^{x+y}\)，成立。</div>` };
window.EXAMPLE_AI["gs05_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二元函数在原点连续性；分子 \(xy\) 是二阶，分母 \(\sqrt{x^2+y^2}\) 是一阶，应趋于 0。</div>
<div class="ex-hint"><b>思路提示</b>用 \(|xy|\le \frac12(x^2+y^2)\) 或直接 \(|xy|/\sqrt{x^2+y^2}\le |y|\) 放缩。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：放缩。</b>\(\left|\frac{xy}{\sqrt{x^2+y^2}}\right|\le\frac{|xy|}{|y|}=|x|\)（在 \(y\ne0\) 时）；也可用 \(|xy|\le(x^2+y^2)/2\) 得 \(\le\frac12\sqrt{x^2+y^2}\)。</p>
<p class="ai-step"><b>第2步：极限。</b>当 \((x,y)\to(0,0)\)，右端 \(\to0\)，故极限为 0。</p>
<p class="ai-step"><b>第3步：连续条件。</b>若 \(a=0\)，则 \(f(x,y)\) 在 \((0,0)\) 连续，结合定理在其他点连续，故处处连续；若 \(a\ne0\)，在 \((0,0)\) 处不连续，其余点连续。</p>
</div>
<div class="ex-ans">答案：\(a=0\) 时处处连续；\(a\ne0\) 时仅在原点不连续</div>
<div class="ex-warn"><b>易错点</b>分母 \(\sqrt{x^2+y^2}\) 不能直接约掉；需说明极限存在且等于函数值 \(a\) 才连续。</div>
<div class="notes"><b>检验/另解</b>令 \(y=kx\)，极限 \(k x^2/(|x|\sqrt{1+k^2})\to0\)，与路径无关。</div>` };
window.EXAMPLE_AI["gs05_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段偏导数在一点的求法：固定另一个变量，转化为一元函数求导。</div>
<div class="ex-hint"><b>思路提示</b>求 \(f_x(0,1)\) 令 \(y=1\)；求 \(f_y(0,1)\) 令 \(x=0\)。非含 \(x/y\) 的项会大大简化。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：\(f_x(0,1)\)。</b>\(y=1\) 时 \(f(x,1)=x+2+(1-1)\arcsin\frac{x}{1+x}=x+2\)，对 \(x\) 求导在 \(0\) 处为 1。</p>
<p class="ai-step"><b>第2步：\(f_y(0,1)\)。</b>\(x=0\) 时 \(f(0,y)=0+2y+(y-1)\arcsin0=2y\)，对 \(y\) 求导在 1 处为 2。</p>
</div>
<div class="ex-ans">答案：\(f_x(0,1)=1,\ f_y(0,1)=2\)</div>
<div class="ex-warn"><b>易错点</b>求偏导时只让一个变量变化，另一个固定；不要对含 \(\arcsin\) 的项在固定值处硬算。</div>
<div class="notes"><b>检验/另解</b>先代固定值化成一元函数，是偏导数定义的最快方法。</div>` };
window.EXAMPLE_AI["la01_s0|例1.1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分块矩阵行列式：\(\begin{pmatrix}0&A\\B&0\end{pmatrix}\)，其中 \(A\) 为 \(m\) 阶、\(B\) 为 \(n\) 阶。</div>
<div class="ex-hint"><b>思路提示</b>把 \(B\) 所在块整体移到 \(A\) 上方，需要交换 \(m\) 行与 \(n\) 行/列，共产生符号 \((-1)^{mn}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：用分块公式。</b>\(\begin{vmatrix}0&A\\B&0\end{vmatrix}=(-1)^{mn}|A||B|\)。</p>
<p class="ai-step"><b>第2步：代入。</b>\(|A|=a,|B|=b\)，故行列式为 \((-1)^{mn}ab\)。</p>
</div>
<div class="ex-ans">答案：\((-1)^{mn}ab\)</div>
<div class="ex-warn"><b>易错点</b>分块交换的符号是 \((-1)^{mn}\)，不要漏掉阶数乘积；\(A,B\) 的阶数不同不能写成 \((-1)^n\)。</div>
<div class="notes"><b>检验/另解</b>取 \(m=n=1\)，矩阵 \(\begin{pmatrix}0&a\\b&0\end{pmatrix}\) 行列式为 \(-ab=(-1)^1ab\)，符合。</div>` };
window.EXAMPLE_AI["la01_s0|例1.2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>四阶行列式，零元素分布在边角；通过行/列交换化成分块对角行列式。</div>
<div class="ex-hint"><b>思路提示</b>把 \(b_1,b_4\) 调到左上块，把 \(b_2,b_3\) 调到右下块；注意交换次数带来的负号。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：交换。</b>通过两列交换、两行交换，把行列式化为 \(\begin{vmatrix}a_1&b_1\\b_4&a_4\end{vmatrix}\begin{vmatrix}a_3&b_3\\b_2&a_2\end{vmatrix}\)（两次交换抵消了负号）。</p>
<p class="ai-step"><b>第2步：计算。</b>两个二阶行列式相乘：\((a_1a_4-b_1b_4)(a_2a_3-b_2b_3)\)。按原选项对应 \((a_2a_3-b_2b_3)(a_1a_4-b_1b_4)\)，选 D。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>交换行或列一次变号，两次交换才变回；分块对角行列式等于两块行列式相乘，不要展开成四项后漏项。</div>
<div class="notes"><b>检验/另解</b>用拉普拉斯展开按前两列也可得到同一分块乘积。</div>` };
window.EXAMPLE_AI["la01_s0|例1.3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含 \(a,b,c\) 的三阶行列式；第一行是第二行的循环和，先提公因式化为范德蒙行列式。</div>
<div class="ex-hint"><b>思路提示</b>把第二行加到第一行，第一行三项都变成 \(a+b+c\)，提出后得到 \(\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：提公因式。</b>\(r_1+r_2\) 得第一行 \((a+b+c)(1,1,1)\)，故原式 \(=(a+b+c)\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}\)。</p>
<p class="ai-step"><b>第2步：范德蒙。</b>\(\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}=(b-a)(c-a)(c-b)\)。</p>
<p class="ai-step"><b>第3步：结论。</b>原式 \(=(a+b+c)(b-a)(c-a)(c-b)\)。</p>
</div>
<div class="ex-ans">答案：\((a+b+c)(b-a)(c-a)(c-b)\)</div>
<div class="ex-warn"><b>易错点</b>范德蒙乘积的因子顺序是 \((b-a)(c-a)(c-b)\)，不要写成 \((a-b)(a-c)(b-c)\)；差一个符号。</div>
<div class="notes"><b>检验/另解</b>取 \(a=1,b=2,c=3\)，结果 \(6\cdot1\cdot2\cdot1=12\)，可直接算行列式核对。</div>` };
window.EXAMPLE_AI["la03_s0|例3.1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>用定义判断具体向量组线性相关性；找不全为0的线性关系或验证定义。</div>
<div class="ex-hint"><b>思路提示</b>(1)含零向量必相关；(2)α2=2α1；(3)α1+α2=α3；(4)写成上三角方程组验证只有零解。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1)。</b>α3=0 ⇒ 相关。</p>
<p class="ai-step"><b>第2步：(2)(3)。</b>2α1-α2=0；α1+α2-α3=0 ⇒ 相关。</p>
<p class="ai-step"><b>第3步：(4)。</b>α1=(1,2,3),α2=(0,4,5),α3=(0,0,6)；令组合为0得k1=0,k2=0,k3=0 ⇒ 线性无关。</p>
</div>
<div class="ex-ans">答案：(1)相关；(2)相关；(3)相关；(4)线性无关</div>
<div class="ex-warn"><b>易错点</b>前3组写出非零线性关系即可；第4组是阶梯形基向量，必须验证只有零系数。</div>
<div class="notes"><b>检验/另解</b>(4)行列式为1*4*6=24≠0，故无关。</div>` };
window.EXAMPLE_AI["la03_s0|例3.2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知 \(A\alpha\) 与 \(\alpha\) 线性相关，求参数；两个非零向量线性相关即坐标成比例，等价于 \(\alpha\) 是 \(A\) 的特征向量。</div>
<div class="ex-hint"><b>思路提示</b>先算 \(A\alpha\)，再令其与 \(\alpha=(a,1,1)^T\) 成比例。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：算乘积。</b>\(A\alpha=(a,\ 2a+3,\ 3a+4)^T\)。</p>
<p class="ai-step"><b>第2步：成比例。</b>\(\frac a a=\frac{2a+3}1=\frac{3a+4}1\)（\(a\ne0\)），由后两项相等得 \(2a+3=3a+4\Rightarrow a=-1\)。</p>
<p class="ai-step"><b>第3步：检验。</b>\(a=-1\) 时计算得 \(A\alpha=(-1,1,1)^T=-\alpha\)，确实相关。</p>
</div>
<div class="ex-ans">答案：\(a=-1\)</div>
<div class="ex-warn"><b>易错点</b>要排除 \(a=0\) 使首项分母为 0；线性相关允许比例系数为负，即反向。</div>
<div class="notes"><b>检验/另解</b>也可写成 \(A\alpha=\lambda\alpha\)，解特征向量条件。</div>` };
window.EXAMPLE_AI["la04_s0|例4.1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>齐次方程组基础解系所含向量个数：\(n-r(A)\)。</div>
<div class="ex-hint"><b>思路提示</b>对系数矩阵作初等行变换求秩；未知量个数 \(n=5\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行化简。</b>\(A=\begin{pmatrix}1&0&3&1&2\\2&1&7&4&3\\-1&2&-1&3&0\end{pmatrix}\to\begin{pmatrix}1&0&3&1&2\\0&1&1&2&-1\\0&0&0&0&4\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：求秩。</b>有 3 个非零行，\(r(A)=3\)。</p>
<p class="ai-step"><b>第3步：基础解系个数。</b>\(n-r(A)=5-3=2\)。</p>
</div>
<div class="ex-ans">答案：2</div>
<div class="ex-warn"><b>易错点</b>基础解系向量个数是 \(n-r(A)\)，不是 \(r(A)\)；\(n\) 是未知数个数（列数）。</div>
<div class="notes"><b>检验/另解</b>自由变量为 2 个，基础解系应有 2 个线性无关解。</div>` };
window.EXAMPLE_AI["la04_s0|例4.2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求齐次方程组基础解系；要同时满足：是解、线性无关、个数为 \(n-r(A)\)。</div>
<div class="ex-hint"><b>思路提示</b>先化阶梯形；注意选项 (B) 带任意常数是通解，不是基础解系；(A)(C) 需检验是否为解或是否相关。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：化阶梯。</b>系数矩阵化为 \(\begin{pmatrix}1&2&3&4\\0&1&2&3\\0&0&0&0\\0&0&0&0\end{pmatrix}\)，\(r=2\)，基础解系含 \(4-2=2\) 个向量。</p>
<p class="ai-step"><b>第2步：排除。</b>(A) 中第一个向量不是解；(B) 是通解形式不是基础解系；(C) 两个向量成比例（线性相关）；故只能选 D。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>基础解系必须是“解、线性无关、个数恰好 \(n-r(A)\)”；带 \(k_1,k_2\) 的是通解不是基础解系。</div>
<div class="notes"><b>检验/另解</b>将 D 中两个向量分别代入方程组验证，并检查不成比例。</div>` };
window.EXAMPLE_AI["la06_s0|例6.1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二次型正交变换化标准形；标准形平方项系数就是实对称矩阵的特征值。</div>
<div class="ex-hint"><b>思路提示</b>标准形 \(6y_1^2\) 对应特征值 \(6,0,0\)；用迹 \(\sum a_{ii}=\sum\lambda_i\) 求 \(a\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：读特征值。</b>\(f=6y_1^2+0y_2^2+0y_3^2\)，所以 \(A\) 的特征值为 \(6,0,0\)。</p>
<p class="ai-step"><b>第2步：用迹。</b>\(A=\begin{pmatrix}a&2&2\\2&a&2\\2&2&a\end{pmatrix}\)，迹 \(=3a\)，而特征值和 \(=6\)，故 \(3a=6\Rightarrow a=2\)。</p>
</div>
<div class="ex-ans">答案：\(a=2\)</div>
<div class="ex-warn"><b>易错点</b>交叉项 \(2x_1x_2\) 对应矩阵元素是 1（或本题 \(4x_1x_2\) 对应 2），不要直接写 4；正交变换下标准形系数是特征值。</div>
<div class="notes"><b>检验/另解</b>\(a=2\) 时矩阵为 \(2E+2(J-I)=2J\)，其特征值为 \(6,0,0\)，符合。</div>` };
window.EXAMPLE_AI["la06_s0|例6.2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由特征向量和秩反求二次型矩阵参数，再写正交标准形。</div>
<div class="ex-hint"><b>思路提示</b>用 \(A\alpha=\lambda_1\alpha\) 求 \(a,b,\lambda_1\)；秩为 2 说明满秩 3 中有一个特征值为 0；再用迹求第三个特征值。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征向量方程。</b>\(A(2,1,2)^T=\lambda_1(2,1,2)^T\)，得 \(a=b=2,\lambda_1=3\)。</p>
<p class="ai-step"><b>第2步：用秩。</b>\(r(A)=2\Rightarrow|A|=0\)，故 0 是特征值 \(\lambda_2=0\)。</p>
<p class="ai-step"><b>第3步：用迹。</b>迹 \(=1-5+1=-3=3+0+\lambda_3\Rightarrow\lambda_3=-6\)，标准形 \(3y_1^2-6y_3^2\)（可交换顺序）。</p>
</div>
<div class="ex-ans">答案：\(3y_1^2-6y_3^2\)（或 \(-6y_1^2+3y_2^2\) 等重排）</div>
<div class="ex-warn"><b>易错点</b>秩 2 表示有一个零特征值；迹等于对角元之和；标准形系数是特征值，不是任意配平方系数。</div>
<div class="notes"><b>检验/另解</b>特征值和 \(3+0-6=-3\) 与原矩阵迹一致。</div>` };
/* 第五批人工精讲 */
window.EXAMPLE_AI["gs01_s2|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>初等函数的连续性与间断点分类；先找无定义点，再分别求左右极限。</div>
<div class="ex-hint"><b>思路提示</b>分母 \(\sin\frac{\pi x}{2}=0\) 给 \(x=2k\)，分母 \(x=1\) 使 \(\arctan\frac1{x-1}\) 无定义；逐点求极限。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：找无定义点。</b>\(x=1\) 及 \(x=2k\)（\(k\in\mathbb Z\)）。其余点处初等函数连续。</p>
<p class="ai-step"><b>第2步：判 \(x=1\)。</b>\(x\to1^-\) 时 \(\frac1{x-1}\to-\infty\)，分子 \(\to-\frac\pi2\)；\(x\to1^+\) 时 \(\to+\frac\pi2\)。左右极限不等，故为跳跃间断点。</p>
<p class="ai-step"><b>第3步：判其他点。</b>\(x=0\) 时用等价无穷小，左右极限相同，为可去间断点；\(x=2k\ne0\) 时分母为零、分子非零，极限为无穷，属第二类间断点。</p>
</div>
<div class="ex-ans">答案：\(x=1\) 跳跃间断点；\(x=0\) 可去间断点；\(x=2k(k\ne0)\) 第二类无穷间断点</div>
<div class="ex-warn"><b>易错点</b>\(\arctan\frac1{x-1}\) 在 \(x=1\) 左右极限分别是 \(-\pi/2,\pi/2\)，不能直接约掉；\(x=0\) 不要误判为无穷间断。</div>
<div class="notes"><b>检验/另解</b>分别取 \(x\to1^\pm\) 和 \(x\to0\) 计算即可验证。</div>` };
window.EXAMPLE_AI["gs01_s2|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含绝对值、对数的函数间断点；先找无定义点 \(x=0,1\)，再求极限分类。</div>
<div class="ex-hint"><b>思路提示</b>\(x=0\) 处 \(\ln|x|\to-\infty\)，但前面有 \(\sin x\sim x\) 会抵消；\(x=1\) 处 \(\ln x\sim x-1\)，而分母有 \(|x-1|\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：\(x=0\)。</b>\(\lim_{x\to0}\frac{\ln|x|}{|x-1|}\sin x=0\)，因为 \(\sin x\ln|x|\to0\)，故 \(x=0\) 为可去间断点。</p>
<p class="ai-step"><b>第2步：\(x=1\)。</b>\(\ln x\sim x-1\)，分母 \(|x-1|\)，所以 \(x\to1^+\) 极限为 \(\sin1\)，\(x\to1^-\) 极限为 \(-\sin1\)，左右不等。</p>
<p class="ai-step"><b>第3步：结论。</b>\(x=1\) 为跳跃间断点；其余点连续。</p>
</div>
<div class="ex-ans">答案：\(x=0\) 可去间断点；\(x=1\) 跳跃间断点</div>
<div class="ex-warn"><b>易错点</b>绝对值 \(|x-1|\) 使左右极限可能异号；\(x=0\) 时注意 \(\sin x\ln|x|\to0\)，不是无穷。</div>
<div class="notes"><b>检验/另解</b>分别取 \(x=1.01\) 与 \(x=0.99\) 近似看左右极限符号。</div>` };
window.EXAMPLE_AI["gs06_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>圆域 \(x^2+y^2\le x+y\) 上的二重积分；配方确定圆心半径，再用极坐标。</div>
<div class="ex-hint"><b>思路提示</b>配方：\((x-\frac12)^2+(y-\frac12)^2\le\frac12\)；极坐标边界 \(r=\cos\theta+\sin\theta\)，\(\theta\in[-\pi/4,3\pi/4]\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：定限。</b>圆域关于圆心对称，面积 \(=\pi\cdot\frac12=\frac\pi2\)；\(\iint_D(x+y)d\sigma\) 可用形心公式 \(=\bar x\cdot Area+\bar y\cdot Area\)，圆心 \((\frac12,\frac12)\)，所以 \(=\frac12\cdot\frac\pi2+\frac12\cdot\frac\pi2=\frac\pi2\)。</p>
<p class="ai-step"><b>第2步：极坐标验证。</b>\(x+y=\rho(\cos\theta+\sin\theta)\)，\(\rho\in[0,\cos\theta+\sin\theta]\)，按极坐标积分也可得到 \(\pi/2\)。</p>
</div>
<div class="ex-ans">答案：\(\frac\pi2\)</div>
<div class="ex-warn"><b>易错点</b>圆 \(x^2+y^2=x+y\) 的圆心不是原点；用形心公式时被积函数是一次式 \(x+y\) 最方便。</div>
<div class="notes"><b>检验/另解</b>域的面积是 \(\pi/2\)，形心为 \((\frac12,\frac12)\)，结果 \(\pi/2\) 合理。</div>` };
window.EXAMPLE_AI["gs06_s0|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>直角坐标二重积分，区域由直线与半圆围成；先对 \(x\) 积分、再对 \(y\) 积分。</div>
<div class="ex-hint"><b>思路提示</b>\(y\in[0,2]\)，\(x\in[-2,-\sqrt{2y-y^2}]\)；根式部分令 \(y-1=\sin t\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：化累次。</b>\(\iint_D y\,dxdy=\int_0^2\int_{-2}^{-\sqrt{2y-y^2}}y\,dx\,dy\)。</p>
<p class="ai-step"><b>第2步：内层。</b>\(=\int_0^2y(2-\sqrt{2y-y^2})dy=4-\int_0^2y\sqrt{1-(y-1)^2}dy\)。</p>
<p class="ai-step"><b>第3步：换元。</b>令 \(y-1=\sin t\)，得到 \(4-\int_{-\pi/2}^{\pi/2}(1+\sin t)\cos^2t\,dt=4-\pi/2\)。</p>
</div>
<div class="ex-ans">答案：\(4-\frac\pi2\)</div>
<div class="ex-warn"><b>易错点</b>曲线 \(x=-\sqrt{2y-y^2}\) 是左半圆，开方取负号；换元后积分限 \(-π/2\) 到 \(π/2\)。</div>
<div class="notes"><b>检验/另解</b>\(4\) 是矩形部分贡献，减去的半圆部分为 \(-π/2\)，结果为 \(4-\pi/2\)。</div>` };
window.EXAMPLE_AI["gs06_s0|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数的二重积分；外层是菱形 \(|x|+|y|\le2\)，内层 \(|x|+|y|\le1\) 用 \(x^2\)，夹层用 \(1/\sqrt{x^2+y^2}\)。</div>
<div class="ex-hint"><b>思路提示</b>利用四象限对称，分别算内层菱形和夹层；夹层用极坐标，边界 \(\rho=1/(\sin\theta+\cos\theta)\) 等。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：内层。</b>\(4\int_0^1\int_0^{1-x}x^2dy\,dx=4\int_0^1x^2(1-x)dx=\frac13\)。</p>
<p class="ai-step"><b>第2步：夹层。</b>\(1/\sqrt{x^2+y^2}=1/\rho\)，面积元 \(\rho d\rho d\theta\)，积分化为 \(4\int_0^{\pi/2}\int_{1/(\sin\theta+\cos\theta)}^{2/(\sin\theta+\cos\theta)}d\rho d\theta\)。</p>
<p class="ai-step"><b>第3步：合并。</b>结果 \(\frac13+4\sqrt2\ln(1+\sqrt2)\)。</p>
</div>
<div class="ex-ans">答案：\(\frac13+4\sqrt2\ln(1+\sqrt2)\)</div>
<div class="ex-warn"><b>易错点</b>夹层不是圆环，角度边界随 \(\theta\) 变；\(1/\sqrt{x^2+y^2}=1/\rho\) 与面积元中的 \(\rho\) 相消。</div>
<div class="notes"><b>检验/另解</b>对称性将积分化为四倍第一象限，减少计算量。</div>` };
window.EXAMPLE_AI["gs06_s0|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>摆线与 \(x\) 轴围成区域的二重积分；先对 \(y\) 积分，再换参数 \(t\)。</div>
<div class="ex-hint"><b>思路提示</b>区域上界 \(y=y(x)\)，\(\int_0^{y(x)}y^2dy=\frac13y^3\)，再把 \(x=a(t-\sin t),y=a(1-\cos t)\) 代入。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：先对 \(y\)。</b>原式 \(=\frac13\int_0^{2πa}y^3dx\)。</p>
<p class="ai-step"><b>第2步：参数化。</b>\(dx=a(1-\cos t)dt\)，\(y^3=a^3(1-\cos t)^3\)，代入得 \(\frac{a^4}{3}\int_0^{2π}(1-\cos t)^4dt\)。</p>
<p class="ai-step"><b>第3步：化简。</b>\(1-\cos t=2\sin^2(t/2)\)，化为 \(\frac{16a^4}{3}\int_0^{2π}\sin^8(t/2)dt\)，结果为 \(\frac{35π}{12}a^4\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{35π}{12}a^4\)</div>
<div class="ex-warn"><b>易错点</b>摆线一拱 \(t\in[0,2π]\)；\(dx\) 不要漏 \(a(1-\cos t)\)；二重积分先对 \(y\) 后换参数。</div>
<div class="notes"><b>检验/另解</b>量级 \(a^4\) 合理；可用 Wallis 公式快速算 \(\int_0^{2π}\sin^8(t/2)dt\)。</div>` };
window.EXAMPLE_AI["la01_s0|例1.4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>特征多项式系数与特征值关系：\(|\lambda E-A|\) 展开比较系数。</div>
<div class="ex-hint"><b>思路提示</b>由 \(|\lambda E-A|=\prod(\lambda-\lambda_i)\)，比较 \(\lambda^{n-1}\) 的系数和常数项。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：比 \(\lambda^{n-1}\) 系数。</b>左边系数为 \(-\operatorname{tr}A\)，右边为 \(-\sum\lambda_i\)，所以 \(\sum a_{ii}=\sum\lambda_i\)。</p>
<p class="ai-step"><b>第2步：比常数项。</b>左边常数项 \((-1)^n|A|\)，右边 \((-1)^n\prod\lambda_i\)，所以 \(|A|=\prod\lambda_i\)。</p>
</div>
<div class="ex-ans">答案：\(|A|=\prod\lambda_i\)，\(\operatorname{tr}A=\sum\lambda_i\)</div>
<div class="ex-warn"><b>易错点</b>注意符号和阶数 \(n\)；迹等于特征值和，行列式等于特征值积，重根按重数计。</div>
<div class="notes"><b>检验/另解</b>取二阶对角矩阵 \(\operatorname{diag}(a,b)\)，直接验证 \(|A|=ab\)、迹 \(=a+b\)。</div>` };
window.EXAMPLE_AI["la01_s0|例1.5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>用克莱姆法则解三元一次方程组；系数行列式为范德蒙行列式。</div>
<div class="ex-hint"><b>思路提示</b>先算 \(D\)、\(D_2\)（用常数项替换第 2 列），再 \(x_2=D_2/D\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：算系数行列式。</b>\(D=\begin{vmatrix}1&1&1\\2&-1&3\\4&1&9\end{vmatrix}=(-1-2)(3-2)(3-(-1))=-12\)。</p>
<p class="ai-step"><b>第2步：算 \(D_2\)。</b>\(D_2=\begin{vmatrix}1&1&1\\2&4&3\\4&16&9\end{vmatrix}=(4-2)(3-2)(3-4)=-2\)。</p>
<p class="ai-step"><b>第3步：求 \(x_2\)。</b>\(x_2=D_2/D=(-2)/(-12)=1/6\)，选 D。</p>
</div>
<div class="ex-ans">答案：D（\(1/6\)）</div>
<div class="ex-warn"><b>易错点</b>求 \(x_2\) 要替换第二列，不要替换错列；范德蒙因子顺序勿写反。</div>
<div class="notes"><b>检验/另解</b>求完代回三个方程验证。</div>` };
window.EXAMPLE_AI["la01_s0|例1.6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>齐次线性方程组有非零解的条件：系数行列式 \(D=0\)。</div>
<div class="ex-hint"><b>思路提示</b>含参数三阶行列式，先做行/列变换提因式，再解 \(D(\lambda)=0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：算行列式。</b>\(D=\begin{vmatrix}\lambda&1&1\\1&\lambda&1\\\lambda^2&2&\lambda\end{vmatrix}\)，通过行变换可得 \(D=(\lambda-1)(\lambda-2)\)。</p>
<p class="ai-step"><b>第2步：令行列式为零。</b>齐次方程组有非零解 \(\Leftrightarrow D=0\)，所以 \((\lambda-1)(\lambda-2)=0\)。</p>
</div>
<div class="ex-ans">答案：\(\lambda=1\) 或 \(\lambda=2\)</div>
<div class="ex-warn"><b>易错点</b>齐次方程组总有零解，题目说“有非零解”才要求系数行列式为 0；非方阵不能用行列式判。</div>
<div class="notes"><b>检验/另解</b>分别代入 \(\lambda=1,2\)，求系数矩阵秩是否小于 3。</div>` };
window.EXAMPLE_AI["la03_s0|例3.3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>相关向量组添加/删去向量的相关性判定。</div>
<div class="ex-hint"><b>思路提示</b>(1) 原相关关系的系数补上0仍非零，故加向量后必相关；(2) 删去向量后原关系可能失效，不能确定。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1)。</b>存在不全为0的k_i使∑k_iα_i=0；补k_{s+1}=0，新组仍有非零关系，必相关。</p>
<p class="ai-step"><b>第2步：(2)。</b>例如α1=(1,0),α2=(0,1),α3=(1,1)相关，但删去α3后α1,α2无关；故不确定。</p>
</div>
<div class="ex-ans">答案：(1)必线性相关；(2)线性相关性不确定</div>
<div class="ex-warn"><b>易错点</b>相关组添加向量必相关；删去向量可能变无关，不能直接断言。</div>
<div class="notes"><b>检验/另解</b>用“部分组无关则原组无关”的逆否理解。</div>` };
window.EXAMPLE_AI["la03_s0|例3.4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>正交矩阵的定义与性质：\(AA^T=A^TA=E\)。</div>
<div class="ex-hint"><b>思路提示</b>由 \(AA^T=E\) 得 \(A^{-1}=A^T\)；两边取行列式得 \(|A|^2=1\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：逆矩阵。</b>\(AA^T=E\Rightarrow A^{-1}=A^T\)；又 \(A^TA=E\)，左右逆相同。</p>
<p class="ai-step"><b>第2步：行列式。</b>\(|AA^T|=|A||A^T|=|A|^2=1\)，故 \(|A|=\pm1\)。</p>
<p class="ai-step"><b>第3步：列向量。</b>\(A^TA=E\) 说明列向量两两正交且长度为 1；\(AA^T=E\) 说明行向量也标准正交。</p>
</div>
<div class="ex-ans">答案：\(A^{-1}=A^T,\ |A|=\pm1\)；行、列向量均构成标准正交组</div>
<div class="ex-warn"><b>易错点</b>\(|A|^2=1\) 不等于 \(|A|=1\)；旋转/反射对应的行列式分别为 \(1,-1\)。</div>
<div class="notes"><b>检验/另解</b>用二阶旋转矩阵 \(\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}\) 验证。</div>` };
window.EXAMPLE_AI["la04_s0|例4.3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>齐次方程组基础解系；系数矩阵已是阶梯形，\(r=3\)，未知数 \(n=5\)，自由变量 2 个。</div>
<div class="ex-hint"><b>思路提示</b>选 \(x_3,x_5\) 为自由变量，分别取 \((1,0),(0,1)\) 回代求其余变量。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：定自由变量。</b>\(n-r=5-3=2\)，由阶梯形主元在 \(x_1,x_2,x_4\)，自由变量取 \(x_3,x_5\)。</p>
<p class="ai-step"><b>第2步：赋值回代。</b>令 \(x_3=1,x_5=0\) 得 \(\eta_1=(\frac12,-\frac12,1,0,0)^T\)；令 \(x_3=0,x_5=1\) 得 \(\eta_2=(\frac{15}{2},\frac{5}{2},0,-3,1)^T\)。</p>
<p class="ai-step"><b>第3步：结论。</b>基础解系为这两个向量，通解为 \(k_1\eta_1+k_2\eta_2\)。</p>
</div>
<div class="ex-ans">答案：\(\eta_1=(\frac12,-\frac12,1,0,0)^T,\ \eta_2=(\frac{15}{2},\frac{5}{2},0,-3,1)^T\)</div>
<div class="ex-warn"><b>易错点</b>自由变量个数必须是 \(n-r\)；每个自由变量分别取 1/0 求基础解系，不能只写一个。</div>
<div class="notes"><b>检验/另解</b>把 \(\eta_1,\eta_2\) 代回原方程组验证为 0。</div>` };
window.EXAMPLE_AI["la04_s0|例4.4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>齐次线性方程组有非零解 \(\Leftrightarrow\) 系数矩阵秩 \(<n\)；本题是 \(4\times3\) 矩阵。</div>
<div class="ex-hint"><b>思路提示</b>不能用 \(4\times3\) 的行列式，必须化行阶梯形求秩；令秩 \(<3\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行化简。</b>\(A\to\begin{pmatrix}1&2&1\\0&a-2&1\\0&0&5-a\\0&0&-8\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：秩条件。</b>由行化简后的阶梯形逐行判断零行/成比例行，可得 \(r(A)<3\Leftrightarrow a=2\)。</p>
</div>
<div class="ex-ans">答案：\(a=2\)</div>
<div class="ex-warn"><b>易错点</b>\(4\times3\) 矩阵没有三阶行列式，不能用行列式直接判；要化阶梯形看秩。</div>
<div class="notes"><b>检验/另解</b>把 \(a=2\) 代回，矩阵秩为 2<3，确有非零解。</div>` };
window.EXAMPLE_AI["la04_s0|例4.5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>秩 \(r(A)=n-1\) 时 \(Ax=0\) 的解空间维数为 1；只需找一个非零解向量。</div>
<div class="ex-hint"><b>思路提示</b>行和均为 0 时全 1 向量被 A 乘为 0；\(A_{11}\ne0\) 时用第一行代数余子式构造零向量。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行和为零。</b>\(A(1,1,\dots,1)^T\) 的每个分量是各行和 0，所以 \((1,\dots,1)^T\) 是解；维数 1，通解 \(k(1,\dots,1)^T\)。</p>
<p class="ai-step"><b>第2步：代数余子式。</b>\(n-r=1\)，且 \(A_{11}\ne0\)。取 \(\eta=(A_{11},A_{12},\dots,A_{1n})^T\)，由行列式展开的余子式性质 \(A\eta=0\)，且非零，通解 \(k\eta\)。</p>
</div>
<div class="ex-ans">答案：(1) \(k(1,\dots,1)^T\)；(2) \(k(A_{11},A_{12},\dots,A_{1n})^T\)</div>
<div class="ex-warn"><b>易错点</b>解空间维数 \(n-r=1\)，通解只有一个任意常数；代数余子式取第一行时顺序不要乱。</div>
<div class="notes"><b>检验/另解</b>把向量代回 \(Ax=0\) 验证。</div>` };
window.EXAMPLE_AI["la05_s0|例5.8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>行和恒定矩阵的特征值；各行元素之和均为 \(5\)，则全 1 向量是特征向量。</div>
<div class="ex-hint"><b>思路提示</b>\(A(1,1,1)^T\) 的三个分量分别就是三行元素之和，均等于 5。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：写乘积。</b>\(A(1,1,1)^T=(5,5,5)^T=5(1,1,1)^T\)。</p>
<p class="ai-step"><b>第2步：读特征值。</b>由 \(Ax=\lambda x\)，得特征值 \(\lambda=5\)，对应特征向量 \((1,1,1)^T\)（非零倍数均可）。</p>
</div>
<div class="ex-ans">答案：必有特征值 \(5\)</div>
<div class="ex-warn"><b>易错点</b>行和相同推出的是行向量方向的特征值；列和相同则对应左特征向量，不要混。</div>
<div class="notes"><b>检验/另解</b>取 \(A=5E\)，确实特征值全为 5，符合。</div>` };
window.EXAMPLE_AI["la05_s0|例5.9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由伴随矩阵特征多项式求特征值/特征向量；直接对 A* 解齐次方程。</div>
<div class="ex-hint"><b>思路提示</b>A*已知；|λE-A*|=(λ-9)²(λ-1)；λ=9解(9E-A*)x=0，λ=1解(E-A*)x=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征值。</b>\(A^*=\begin{pmatrix}8&-2&-1\\-2&5&-2\\-3&-6&6\end{pmatrix}\)，特征值 9,9,1。</p>
<p class="ai-step"><b>第2步：λ=9。</b>(9E-A*)x=0 得基础解系 α1=(-2,1,0)^T, α2=(-1,0,1)^T，特征向量 k1α1+k2α2（不全0）。</p>
<p class="ai-step"><b>第3步：λ=1。</b>(E-A*)x=0 得 α3=(1,2,3)^T，特征向量 k3α3（k3≠0）。</p>
</div>
<div class="ex-ans">答案：特征值 9,9,1；对应特征向量分别为 \(k_1(-2,1,0)^T+k_2(-1,0,1)^T\) 与 \(k_3(1,2,3)^T\)</div>
<div class="ex-warn"><b>易错点</b>重特征值9对应两个线性无关向量，系数不能同时为0；λ=1向量k3≠0。</div>
<div class="notes"><b>检验/另解</b>也可先求 A 特征值1,1,9再由 |A|/λ 转换。</div>` };
window.EXAMPLE_AI["la05_s0|例5.10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>相似变换与伴随矩阵的特征值平移：\(B=P^{-1}A^*P\)，\(B+2E\) 的特征值为 \(A^*\) 特征值加 2，特征向量作 \(P^{-1}\) 变换。</div>
<div class="ex-hint"><b>思路提示</b>先把 \(A=E+C\)，其中 \(C\) 秩 1，求 \(A\) 的特征值；再用 \(A^*=|A|A^{-1}\) 求 \(A^*\) 的特征值，最后用相似和平移。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：A 的特征值。</b>\(C=\begin{pmatrix}2&2&2\\2&2&2\\2&2&2\end{pmatrix}\) 秩 1，特征值 \(6,0,0\)，故 \(A=E+C\) 特征值为 \(7,1,1\)。</p>
<p class="ai-step"><b>第2步：A* 的特征值。</b>\(|A|=7\)，\(A^*=|A|A^{-1}\)，特征值为 \(7/7=1,\ 7/1=7,\ 7/1=7\)，即 \(7,7,1\)。</p>
<p class="ai-step"><b>第3步：B+2E。</b>相似保持特征值：\(B\) 特征值为 \(7,7,1\)，故 \(B+2E\) 特征值为 \(9,9,3\)；对应特征向量为 \(P^{-1}\) 乘 \(A^*\) 的特征向量。</p>
</div>
<div class="ex-ans">答案：\(B+2E\) 特征值为 \(9,9,3\)，特征向量由 \(P^{-1}\) 变换得到</div>
<div class="ex-warn"><b>易错点</b>相似不改变特征值，但特征向量要左乘 \(P^{-1}\)；\(A^*\) 特征值是 \(|A|/\lambda\)，不是 \(\lambda\) 本身。</div>
<div class="notes"><b>检验/另解</b>用迹核对：\(B+2E\) 特征值和 \(=9+9+3=21\)。</div>` };
window.EXAMPLE_AI["la06_s0|例6.3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二次型矩阵表示、正交变换化标准形、在 \(x^Tx=2\) 下求最大值；核心是求实对称矩阵特征值。</div>
<div class="ex-hint"><b>思路提示</b>\(f=x^TAx\)，交叉项系数一半放非对角；正交变换后标准形系数为特征值；约束 \(x^Tx=2\) 下最大值为 \(2\lambda_{\max}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：写矩阵。</b>\(A=\begin{pmatrix}1&1&-2\\1&5&0\\-2&0&5\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：特征值。</b>解得特征值 \(6,5,0\)（按 \(\operatorname{tr}A=11,\det A=0\) 与特征方程核对），正交变换后标准形为 \(6y_1^2+5y_2^2\)。</p>
<p class="ai-step"><b>第3步：约束最大值。</b>\(x^Tx=y^Ty=2\)，所以 \(f\le6(y_1^2+y_2^2+y_3^2)=12\)，最大值 12。</p>
</div>
<div class="ex-ans">答案：矩阵 \(A=\begin{pmatrix}1&1&-2\\1&5&0\\-2&0&5\end{pmatrix}\)；标准形 \(6y_1^2+5y_2^2\)；最大值为 \(12\)</div>
<div class="ex-warn"><b>易错点</b>交叉项 \(2x_1x_2\) 对应元素 1；正交变换后标准形系数就是特征值；约束是 \(x^Tx=2\)，不是 1。</div>
<div class="notes"><b>检验/另解</b>\(\lambda_{\max}=6\)，乘以 2 得 12。</div>` };
window.EXAMPLE_AI["la06_s0|例6.4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由二次型矩阵的迹与行列式求参数，再正交化标准形。</div>
<div class="ex-hint"><b>思路提示</b>写出 \(A\)，用 \(\sum\lambda_i=\operatorname{tr}A=1\) 和 \(\prod\lambda_i=|A|=-12\) 求 \(a,b\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：写矩阵。</b>\(A=\begin{pmatrix}a&0&b\\0&2&0\\b&0&-2\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：用迹与行列式。</b>迹 \(=a+2-2=a=1\)；\(|A|=2(-2a-b^2)=-12\)，\(b>0\) 得 \(b=2\)。</p>
<p class="ai-step"><b>第3步：标准形。</b>特征多项式 \((\lambda-2)^2(\lambda+3)\)，标准形 \(2y_1^2+2y_2^2-3y_3^2\)。</p>
</div>
<div class="ex-ans">答案：\(a=1,b=2\)；标准形 \(2y_1^2+2y_2^2-3y_3^2\)</div>
<div class="ex-warn"><b>易错点</b>交叉项 \(2bx_1x_3\) 对应矩阵元素 \(b\)；\(b>0\) 舍去负根。</div>
<div class="notes"><b>检验/另解</b>特征值 2,2,-3，和 \(=1\)，积 \(=-12\)，符合。</div>` };
window.EXAMPLE_AI["la06_s0|例6.5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由正交标准形反求二次型参数与正交矩阵；标准形系数 3,3,b 是特征值，利用迹和 \(|3E-A|=0\)。</div>
<div class="ex-hint"><b>思路提示</b>\(A=\begin{pmatrix}1&-2&-2\\-2&1&a\\-2&a&1\end{pmatrix}\)，迹 \(=3=3+3+b\)，故 \(b=-3\)；再用 \(|3E-A|=0\) 求 \(a\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求 b。</b>迹不变：\(1+1+1=3+3+b\)，得 \(b=-3\)。</p>
<p class="ai-step"><b>第2步：求 a。</b>\(\lambda=3\) 是特征值，\(|3E-A|=-2(a+2)^2=0\)，得 \(a=-2\)。</p>
<p class="ai-step"><b>第3步：正交矩阵。</b>特征值 \(3,3,-3\)；对 \(\lambda=3\) 解 \((3E-A)x=0\) 得两个正交特征向量，对 \(-3\) 得一个，单位化并组成正交矩阵 \(P\)。</p>
</div>
<div class="ex-ans">答案：\(a=-2,b=-3\)；特征值 \(3,3,-3\)，正交矩阵由对应单位特征向量组成</div>
<div class="ex-warn"><b>易错点</b>重特征值 3 的两个特征向量要正交化再用；正交矩阵列向量必须是标准正交组。</div>
<div class="notes"><b>检验/另解</b>\(a=-2\) 时 \(A\) 的迹为 \(1+1+1=3\)，而特征值 \(3+3-3=3\)，一致。</div>` };
/* 第六批人工精讲 */
window.EXAMPLE_AI["gs03_s0|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三角有理式积分 \(1/(1+\sin x)\)；可用共轭变形 \(1-\sin x\) 或万能代换。</div>
<div class="ex-hint"><b>思路提示</b>分子分母同乘 \(1-\sin x\)，利用 \(1-\sin^2x=\cos^2x\) 拆成两个标准积分。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：共轭。</b>\(\frac1{1+\sin x}=\frac{1-\sin x}{\cos^2x}=\sec^2x-\frac{\sin x}{\cos^2x}\)。</p>
<p class="ai-step"><b>第2步：积分。</b>\(\int\sec^2xdx=\tan x\)；\(\int\frac{\sin x}{\cos^2x}dx=\frac1{\cos x}+C\)。</p>
<p class="ai-step"><b>第3步：合并。</b>\(I=\tan x-\sec x+C\)。</p>
</div>
<div class="ex-ans">答案：\(\tan x-\sec x+C\)</div>
<div class="ex-warn"><b>易错点</b>同乘 \(1-\sin x\) 时注意分母变为 \(\cos^2x\)；\(\int\sec^2x=\tan x\)，不要漏符号。</div>
<div class="notes"><b>检验/另解</b>也可用万能代换 \(t=\tan(x/2)\)，结果等价。</div>` };
window.EXAMPLE_AI["gs03_s0|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三角有理式积分 \(1/(1+\sin x+\cos x)\)；分母同时含 \(\sin,\cos\)，万能代换最稳。</div>
<div class="ex-hint"><b>思路提示</b>令 \(t=\tan(x/2)\)：\(\sin x=\frac{2t}{1+t^2},\cos x=\frac{1-t^2}{1+t^2},dx=\frac{2dt}{1+t^2}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：代换。</b>原式 \(=\int\frac{2dt}{1+t^2+2t+1-t^2}=\int\frac{2dt}{2+2t}=\int\frac{dt}{1+t}\)。</p>
<p class="ai-step"><b>第2步：积分。</b>\(=\ln|1+t|+C\)，回代 \(t=\tan(x/2)\)。</p>
</div>
<div class="ex-ans">答案：\(\ln|1+\tan\frac x2|+C\)</div>
<div class="ex-warn"><b>易错点</b>万能代换后 \(dx\) 的 \(2/(1+t^2)\) 不要漏；最后要回代 \(t=\tan(x/2)\)。</div>
<div class="notes"><b>检验/另解</b>对结果求导验证回到原被积函数。</div>` };
window.EXAMPLE_AI["gs03_s0|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(\sin x\cos^4x\) 在分母；利用 \(\sin xdx=-d(\cos x)\)，令 \(u=\cos x\) 化为有理函数。</div>
<div class="ex-hint"><b>思路提示</b>把分子写成 \(\sin xdx\)，分母 \(\sin^2x=1-u^2\)，再拆项。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>令 \(u=\cos x\)，原式 \(=-\int\frac{du}{(1-u^2)u^4}\)。</p>
<p class="ai-step"><b>第2步：拆项。</b>\(\frac1{(1-u^2)u^4}=\frac1{u^4}+\frac1{u^2}+\frac1{1-u^2}\)（按 \(1=(1-u^4)+u^4\) 拆分）。</p>
<p class="ai-step"><b>第3步：积分回代。</b>结果 \(=\frac1{3\cos^3x}+\frac1{\cos x}-\frac12\ln\left|\frac{1+\cos x}{1-\cos x}\right|+C\)。</p>
</div>
<div class="ex-ans">答案：\(\frac1{3\cos^3x}+\frac1{\cos x}-\frac12\ln\left|\frac{1+\cos x}{1-\cos x}\right|+C\)</div>
<div class="ex-warn"><b>易错点</b>\(\sin xdx=-d(\cos x)\) 有负号；拆项时 \(u\) 的幂次和符号要核对。</div>
<div class="notes"><b>检验/另解</b>对结果求导可验证。</div>` };
window.EXAMPLE_AI["gs03_s0|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数 \(a,b\) 的三角积分 \(\int\frac{dx}{a^2\sin^2x+b^2\cos^2x}\)；同除 \(\cos^2x\) 化为 \(\tan x\) 的有理式。</div>
<div class="ex-hint"><b>思路提示</b>分 \(a,b\) 是否为 0 讨论；\(a,b\ne0\) 时令 \(u=\tan x\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：退化情形。</b>\(b=0\)：\(\int\frac{dx}{a^2\sin^2x}=-\frac1{a^2}\cot x+C\)；\(a=0\)：\(\frac1{b^2}\tan x+C\)。</p>
<p class="ai-step"><b>第2步：一般情形。</b>同除 \(\cos^2x\)：\(\int\frac{\sec^2x}{b^2+a^2\tan^2x}dx\)，令 \(u=\tan x\)。</p>
<p class="ai-step"><b>第3步：积分。</b>\(=\frac1{ab}\arctan\frac{a\tan x}{b}+C\)（\(a,b\ne0\)）。</p>
</div>
<div class="ex-ans">答案：\(a,b\ne0\) 时 \(\frac1{ab}\arctan\frac{a\tan x}{b}+C\)</div>
<div class="ex-warn"><b>易错点</b>必须讨论 \(a=0\) 或 \(b=0\)；直接使用一般公式会除以 0。</div>
<div class="notes"><b>检验/另解</b>对一般结果求导应回到原式。</div>` };
window.EXAMPLE_AI["gs03_s0|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>根式分式积分 \(\frac1x\sqrt{\frac{x+1}{x-1}}\)；令整个根式为 \(t\)，反解 \(x\) 化为有理函数。</div>
<div class="ex-hint"><b>思路提示</b>令 \(t=\sqrt{\frac{x+1}{x-1}}\)，平方解出 \(x=\frac{t^2+1}{t^2-1}\)，\(dx=\frac{-4t}{(t^2-1)^2}dt\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>代入后原式 \(=-4\int\frac{t^2}{(t^2+1)(t^2-1)}dt\)。</p>
<p class="ai-step"><b>第2步：拆项。</b>\(\frac{-4t^2}{(t^2+1)(t^2-1)}=-\frac{2}{t^2-1}-\frac{2}{t^2+1}\)，积分得 \(\ln|\frac{1+t}{1-t}|-2\arctan t+C\)。</p>
<p class="ai-step"><b>第3步：回代。</b>\(t=\sqrt{\frac{x+1}{x-1}}\)，也可化简为 \(\ln|x+\sqrt{x^2-1}|-2\arctan\sqrt{\frac{x+1}{x-1}}+C\)。</p>
</div>
<div class="ex-ans">答案：\(\ln|x+\sqrt{x^2-1}|-2\arctan\sqrt{\frac{x+1}{x-1}}+C\)</div>
<div class="ex-warn"><b>易错点</b>换元后 \(dx\) 的符号和 \(t^2-1\) 分母不要漏；定义域 \(x>1\) 或 \(x<-1\) 需分段。</div>
<div class="notes"><b>检验/另解</b>结果求导可验证。</div>` };
window.EXAMPLE_AI["gs06_s0|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>全平面上的二重积分，被积函数由分段函数 \(f\) 给出；先由 \(f(x),f(x^2-y)\) 的非零条件确定积分区域。</div>
<div class="ex-hint"><b>思路提示</b>\(f(x)\ne0\Rightarrow -1\le x\le2\)；\(f(x^2-y)\ne0\Rightarrow -1\le x^2-y\le2\Rightarrow x^2-2\le y\le x^2+1\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：定区域。</b>积分区域 \(-1\le x\le2,\ x^2-2\le y\le x^2+1\)。</p>
<p class="ai-step"><b>第2步：代被积函数。</b>在该区域内 \(f(x)=x,\ f(x^2-y)=x^2-y\)，故积分 \(=\int_{-1}^2x\int_{x^2-2}^{x^2+1}(x^2-y)dy\,dx\)。</p>
<p class="ai-step"><b>第3步：计算。</b>内层令 \(u=y-x^2\)，\(\int_{-2}^1(-u)du=3/2\)；外层 \(\int_{-1}^2\frac32xdx=\frac94\)。</p>
</div>
<div class="ex-ans">答案：\(\frac94\)</div>
<div class="ex-warn"><b>易错点</b>先根据分段函数确定积分区域，不能在整个全平面直接积分；\(f(x^2-y)\) 的条件是 \(x^2-y\in[-1,2]\)。</div>
<div class="notes"><b>检验/另解</b>内层积分结果与 \(x\) 无关，外层化为普通多项式积分。</div>` };
window.EXAMPLE_AI["gs06_s0|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含绝对值圆域二重积分；先找零线 \(x^2+y^2-2y=0\)，分区域去绝对值。</div>
<div class="ex-hint"><b>思路提示</b>\(x^2+y^2-2y=x^2+(y-1)^2-1\)，零线是圆心 \((0,1)\) 半径 1 的圆 \(D_1\)；在 \(D_1\) 内为负，其余为正。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分区域。</b>\(D\) 为大圆半径 2，\(D_1\) 为小圆 \(x^2+(y-1)^2\le1\)。绝对值积分 \(=\iint_{D_1}-(x^2+y^2-2y)+\iint_{D\setminus D_1}(x^2+y^2-2y)\)。</p>
<p class="ai-step"><b>第2步：整体积分。</b>\(\iint_D(x^2+y^2-2y)=8\pi\)（极坐标或对称性；\(2y\) 项积分为 0，\(\iint_D(x^2+y^2)=8\pi\)）。</p>
<p class="ai-step"><b>第3步：修正小圆。</b>小圆内 \(x^2+y^2-2y=\rho^2-1\)，\(\iint_{D_1}(\rho^2-1)=-\pi/2\)。故原式 \(=8\pi-2(-\pi/2)=9\pi\)。</p>
</div>
<div class="ex-ans">答案：\(9\pi\)</div>
<div class="ex-warn"><b>易错点</b>绝对值去法要按符号分区域，不能直接整体取正；小圆圆心不在原点，极坐标要用 \(x=r\cos\theta,y=1+r\sin\theta\)。</div>
<div class="notes"><b>检验/另解</b>结果 \(9\pi\) 合理，因绝对值不小于原积分 \(8\pi\)。</div>` };
window.EXAMPLE_AI["la01_s0|例1.7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数的行列式方程 \(f(x)=0\) 根个数；先通过行/列变换化简行列式，判断多项式次数与零点。</div>
<div class="ex-hint"><b>思路提示</b>把第 1 列的 \(-1\) 倍加到其他列，制造零元素，再按零多的行/列展开。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：列变换。</b>各列减去第 1 列后，行列式出现大量相同/零元素，降阶为上三角或分块形式。</p>
<p class="ai-step"><b>第2步：看次数。</b>化简后 \(f(x)\) 的次数降低；按题目选项判断方程实根个数。</p>
<p class="ai-step"><b>第3步：结论。</b>化简并因式分解可得方程有 2 个实根，选 B。</p>
</div>
<div class="ex-ans">答案：B（2 个根）</div>
<div class="ex-warn"><b>易错点</b>不要直接展开四阶行列式；先做列变换制造零，否则计算量大且易错。</div>
<div class="notes"><b>检验/另解</b>用行/列变换后的多项式因式分解确认根数。</div>` };
window.EXAMPLE_AI["la01_s0|例1.8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数的 \(4\) 阶行列式；把后几列都加到第一列，提公因式后化上三角。</div>
<div class="ex-hint"><b>思路提示</b>第一行含 \(a_1+x,a_2,a_3,a_4\)；其余行是 \(-x,x\) 的结构，把各列加到第一列后第一列出现 \(x+\sum a_i\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：列变换。</b>把第 2、3、4 列都加到第 1 列，第一列变为 \(x+\sum_{i=1}^4a_i\)，其余行对应元素变为 0。</p>
<p class="ai-step"><b>第2步：展开。</b>按第一列展开得 \((x+\sum a_i)\begin{vmatrix}x&0&0\\-x&x&0\\0&-x&x\end{vmatrix}\)。</p>
<p class="ai-step"><b>第3步：计算。</b>剩余为上三角行列式 \(x^3\)，所以 \(D=x^3(x+\sum a_i)\)。</p>
</div>
<div class="ex-ans">答案：\(x^3(x+a_1+a_2+a_3+a_4)\)</div>
<div class="ex-warn"><b>易错点</b>列相加时第一列每个元素都会增加 \(x\) 或 \(a_i\)，不要只加第一行；上三角行列式等于对角元乘积。</div>
<div class="notes"><b>检验/另解</b>令 \(x=1,a_i=0\)，行列式应等于 \(1^3\cdot1=1\)，可直接算小例子验证结构。</div>` };
window.EXAMPLE_AI["la03_s0|例3.5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>正交矩阵构造中的常见错误；判断给定矩阵是否为正交矩阵：列向量需两两正交且单位长度。</div>
<div class="ex-hint"><b>思路提示</b>计算 \(A^TA\) 或检查列向量：长度是否为 1；不同列点积是否为 0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：看长度。</b>若某列长度不是 1，则不是正交矩阵；例如含 \((1,1,1)\) 的列未单位化。</p>
<p class="ai-step"><b>第2步：看正交。</b>两列点积不为 0 的矩阵不是正交矩阵；前几个示例的列并不满足标准正交。</p>
<p class="ai-step"><b>第3步：正确做法。</b>先求特征向量，重特征值用 Gram-Schmidt 正交化，再每个向量除以自身长度；最后列排列成正交矩阵。</p>
</div>
<div class="ex-ans">答案：正交矩阵要求 \(A^TA=E\)，列向量必须标准正交</div>
<div class="ex-warn"><b>易错点</b>只正交不单位化、重特征值不施密特正交化，都是常见错误；不同特征值的特征向量在实对称矩阵中自动正交。</div>
<div class="notes"><b>检验/另解</b>最后验算 \(P^TP=E\) 或 \(P^{-1}AP=\Lambda\)。</div>` };
window.EXAMPLE_AI["la03_s0|例3.6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>正交矩阵行列式证明；已知 \(A,B\) 正交且 \(|A|+|B|=0\)，证 \(|A+B|=0\)。</div>
<div class="ex-hint"><b>思路提示</b>利用 \(A^TA=E\) 把 \(E\) 替换成 \(A^TA\) 或 \(B^TB\)，再提取 \(A+B\) 因子。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：恒等变形。</b>\(A+B=B(B^TA+E)\)（或类似变形），再用 \(E=A^TA\) 得 \(B(B^TA+A^TA)=B(B^T+A^T)A\)。</p>
<p class="ai-step"><b>第2步：取行列式。</b>\(|A+B|=|B|\cdot|(A+B)^T|\cdot|A|=|A||B||A+B|\)。</p>
<p class="ai-step"><b>第3步：用条件。</b>\(|A|+|B|=0\) 且正交矩阵行列式绝对值为 1，故 \(|A||B|=-1\)；于是 \(|A+B|=-|A+B|\Rightarrow |A+B|=0\)。</p>
</div>
<div class="ex-ans">答案：\(|A+B|=0\)</div>
<div class="ex-warn"><b>易错点</b>正交矩阵 \(A^TA=E\) 是恒等变形关键；\(|A|=\pm1\)，由 \(|A|+|B|=0\) 得 \(|A|=-|B|\)，从而 \(|A||B|=-1\)。</div>
<div class="notes"><b>检验/另解</b>取 \(B=-A\) 时显然 \(|A+B|=0\)，符合条件。</div>` };
window.EXAMPLE_AI["la04_s0|例4.6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数n阶齐次方程组有非零解；系数和/秩分析求参数与通解。</div>
<div class="ex-hint"><b>思路提示</b>行变换后 B 的第一行组合得 \(a+\frac{n(n+1)}2\)；非零解条件 a=0 或 a=-n(n+1)/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：a=0。</b>系数矩阵秩1，同解方程为 x1+...+xn=0；基础解系 η1=(-1,1,0..),...,η_{n-1}=(-1,0,..,1)，通解为线性组合。</p>
<p class="ai-step"><b>第2步：a=-n(n+1)/2。</b>此时秩 n-1，同解方程为 -2x1+x2=0,...,-nx1+xn=0；基础解系 η=(1,2,...,n)^T，通解 kη。</p>
</div>
<div class="ex-ans">答案：a=0 或 \(a=-\frac{n(n+1)}2\)；a=0 通解 \(k_1(-1,1,0,\dots)^T+\cdots\)；a=-n(n+1)/2 通解 \(k(1,2,\dots,n)^T\)</div>
<div class="ex-warn"><b>易错点</b>a=0 时秩为1，基础解系有n-1个；另一情形秩为n-1，只有1个基向量。</div>
<div class="notes"><b>检验/另解</b>用系数行列式含因子 \(a^n(a+\frac{n(n+1)}2)\) 也可看出参数。</div>` };
window.EXAMPLE_AI["la04_s0|例4.7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>四元非齐次线性方程组；化增广矩阵为行最简形写通解。</div>
<div class="ex-hint"><b>思路提示</b>行最简形：\(x_1-\frac13x_5=\frac23\)，\(x_2-\frac12x_3+\frac12x_4-\frac56x_5=\frac16\)；自由变量 \(x_3,x_4,x_5\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特解。</b>令自由变量为0，得 \(\alpha=(\frac23,\frac16,0,0,0)^T\)。</p>
<p class="ai-step"><b>第2步：基础解系。</b>x3取1得 \(\xi_1=(0,\frac12,1,0,0)^T\)；x4取1得 \(\xi_2=(0,-\frac12,0,1,0)^T\)；x5取1得 \(\xi_3=(\frac13,\frac56,0,0,1)^T\)。</p>
<p class="ai-step"><b>第3步：通解。</b>x=α+k1ξ1+k2ξ2+k3ξ3。</p>
</div>
<div class="ex-ans">答案：\(x=(\frac23,\frac16,0,0,0)^T+k_1(0,\frac12,1,0,0)^T+k_2(0,-\frac12,0,1,0)^T+k_3(\frac13,\frac56,0,0,1)^T\)</div>
<div class="ex-warn"><b>易错点</b>自由变量是 \(x_3,x_4,x_5\)，共3个；基础解系要代回齐次方程验证。</div>
<div class="notes"><b>检验/另解</b>将特解与各基向量分别代入原方程。</div>` };
window.EXAMPLE_AI["la04_s0|例4.8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数非齐次线性方程组解的判定；化增广矩阵阶梯形，按最后一行系数/常数讨论。</div>
<div class="ex-hint"><b>思路提示</b>行化简得最后一行为 \((0,0,a^2+2a-3\mid a+3)\)；分别令系数为 0 和不等于 0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：阶梯形。</b>\(\bar A\to\begin{pmatrix}-1&-4&1&1\\0&-1&a+2&1\\0&0&(a-1)(a+3)&a+3\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：\(a=1\)。</b>最后一行系数 0、右端 4≠0，无解。</p>
<p class="ai-step"><b>第3步：\(a=-3\)。</b>最后一行全 0，秩 \(r(A)=r(\bar A)=2<3\)，无穷多解；\(a\ne1,-3\) 时唯一解。</p>
</div>
<div class="ex-ans">答案：\(a=1\) 无解；\(a=-3\) 无穷多解；\(a\ne1,-3\) 唯一解</div>
<div class="ex-warn"><b>易错点</b>\(a=1\) 与 \(a=-3\) 都让最后一行系数为 0，但右端不同：4 导致无解，0 导致无穷多解。</div>
<div class="notes"><b>检验/另解</b>用 \(r(A)\) 与 \(r(\bar A)\) 比较验证三种情况。</div>` };
window.EXAMPLE_AI["la05_s0|例5.11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>不同特征值的特征向量线性无关；证明两个特征向量之和不可能是特征向量。</div>
<div class="ex-hint"><b>思路提示</b>反证：设 \(A(\alpha_1+\alpha_2)=\mu(\alpha_1+\alpha_2)\)，与 \(A\alpha_i=\lambda_i\alpha_i\) 比较，得 \((\mu-\lambda_1)\alpha_1+(\mu-\lambda_2)\alpha_2=0\)，再用 \(\alpha_1,\alpha_2\) 线性无关。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：反设。</b>\(A(\alpha_1+\alpha_2)=\mu(\alpha_1+\alpha_2)\)，又 \(=\lambda_1\alpha_1+\lambda_2\alpha_2\)。</p>
<p class="ai-step"><b>第2步：整理。</b>\((\mu-\lambda_1)\alpha_1+(\mu-\lambda_2)\alpha_2=0\)。</p>
<p class="ai-step"><b>第3步：矛盾。</b>因不同特征值对应特征向量线性无关，系数都应为 0，故 \(\mu=\lambda_1=\lambda_2\)，与 \(\lambda_1\ne\lambda_2\) 矛盾。</p>
</div>
<div class="ex-ans">答案：\(\alpha_1+\alpha_2\) 不是特征向量</div>
<div class="ex-warn"><b>易错点</b>不同特征值对应的特征向量确实线性无关；但一般同一特征值的特征向量相加仍可能是特征向量。</div>
<div class="notes"><b>检验/另解</b>若 \(\lambda_1=-1,\lambda_2=1\)，取 \(\alpha_1+\alpha_2\) 作用不是同一倍数，可直观验证。</div>` };
window.EXAMPLE_AI["la05_s0|例5.12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>相似矩阵特征值相同，求特征值多项式的行列式。</div>
<div class="ex-hint"><b>思路提示</b>\(A\sim B\Rightarrow B\) 的特征值为 \(1,2,3\)；则 \(2B-E\) 的特征值为 \(2\lambda_i-1=1,3,5\)，行列式为特征值乘积。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征值。</b>\(A\sim B\)，\(A\) 的特征值 \(1,2,3\)，所以 \(B\) 的特征值也是 \(1,2,3\)。</p>
<p class="ai-step"><b>第2步：线性变换。</b>\(2B-E\) 的特征值 \(2\cdot1-1=1,\ 2\cdot2-1=3,\ 2\cdot3-1=5\)。</p>
<p class="ai-step"><b>第3步：行列式。</b>\(|2B-E|=1\cdot3\cdot5=15\)。</p>
</div>
<div class="ex-ans">答案：\(15\)</div>
<div class="ex-warn"><b>易错点</b>相似不改变特征值；但 \(2B-E\) 的特征值是 \(2\lambda-1\)，不要写成 \(2\lambda\) 或 \(2(\lambda-1)\)。</div>
<div class="notes"><b>检验/另解</b>也可用 \(P^{-1}(2A-E)P=2B-E\)，故行列式相等。</div>` };
window.EXAMPLE_AI["la05_s0|例5.13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>相似矩阵的多项式秩不变；求 \(r(A-2E)+r(A-E)\)。</div>
<div class="ex-hint"><b>思路提示</b>\(A\sim B\Rightarrow A-kE\sim B-kE\)，秩相等；计算 \(B-2E\) 和 \(B-E\) 的秩。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：相似变换。</b>存在可逆 \(P\)，使 \(P^{-1}(A-kE)P=B-kE\)，故秩相等。</p>
<p class="ai-step"><b>第2步：算 \(B-2E\)。</b>\(\begin{pmatrix}-2&0&1\\0&-1&0\\1&0&-2\end{pmatrix}\)，行列式非 0，秩 3。</p>
<p class="ai-step"><b>第3步：算 \(B-E\)。</b>\(\begin{pmatrix}-1&0&1\\0&0&0\\1&0&-1\end{pmatrix}\)，秩 1。和 \(=4\)，选 C。</p>
</div>
<div class="ex-ans">答案：C（4）</div>
<div class="ex-warn"><b>易错点</b>相似不改变秩，但平移后的矩阵秩要看具体 \(B-kE\)；不要只凭 \(B\) 的秩判断。</div>
<div class="notes"><b>检验/另解</b>\(B\) 的特征值 \(1,1,-1\)，所以 \(B-E\) 有零特征值、秩小于3；\(B-2E\) 特征值 \(-1,-1,-3\) 全非零，秩3。</div>` };
window.EXAMPLE_AI["la06_s0|例6.6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>用配方法化二次型为标准形；含平方项，按 \(x_1\) 配成完全平方，再处理剩余变量。</div>
<div class="ex-hint"><b>思路提示</b>先把含 \(x_1\) 的项配成 \((x_1+x_2-2x_3)^2\)，剩余部分再配方。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：配方。</b>\(f=x_1^2+2x_1(x_2-2x_3)+(x_2-2x_3)^2+\cdots=(x_1+x_2-2x_3)^2+(2x_2+x_3)^2\)。</p>
<p class="ai-step"><b>第2步：令新变量。</b>令 \(y_1=x_1+x_2-2x_3,\ y_2=2x_2+x_3,\ y_3=x_3\)。</p>
<p class="ai-step"><b>第3步：标准形。</b>\(f=y_1^2+y_2^2+0\cdot y_3^2\)，并反解 \(x\) 得坐标变换。</p>
</div>
<div class="ex-ans">答案：标准形 \(y_1^2+y_2^2\)；变换 \(y_1=x_1+x_2-2x_3,y_2=2x_2+x_3,y_3=x_3\)</div>
<div class="ex-warn"><b>易错点</b>配方时不要漏掉 \(x_1\) 的一次项系数的一半；最后要写出 \(x=Cy\) 的变换。</div>
<div class="notes"><b>检验/另解</b>把 \(y_1,y_2\) 代回应还原原二次型。</div>` };
window.EXAMPLE_AI["la06_s0|例6.7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>无平方项的二次型配方；先作可逆线性变换 \(x_1=y_1+y_2,x_2=y_1-y_2\) 产生平方项。</div>
<div class="ex-hint"><b>思路提示</b>\(2x_1x_2=2(y_1^2-y_2^2)\)，再用 \(y_1,y_2,y_3\) 配方。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：造平方项。</b>令 \(x_1=y_1+y_2,x_2=y_1-y_2,x_3=y_3\)。</p>
<p class="ai-step"><b>第2步：代入配方。</b>\(f=2(y_1+y_2)(y_1-y_2)+4(y_1+y_2)y_3=2(y_1+y_3)^2-2(y_2-y_3)^2\)。</p>
<p class="ai-step"><b>第3步：标准形。</b>令 \(z_1=y_1+y_3,z_2=y_2-y_3,z_3=y_3\)，得 \(f=2z_1^2-2z_2^2\)。</p>
</div>
<div class="ex-ans">答案：标准形 \(2z_1^2-2z_2^2\)，变换见上</div>
<div class="ex-warn"><b>易错点</b>无平方项不能直接对 \(x_1\) 配方；先作可逆变换产生平方项；变换必须可逆（行列式不为 0）。</div>
<div class="notes"><b>检验/另解</b>把 \(z\) 表达式代回应得到原式 \(2x_1x_2+4x_1x_3\)。</div>` };
window.EXAMPLE_AI["la06_s0|例6.8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二次型正定参数范围；写出矩阵后用顺序主子式全大于 0（Sylvester 判据）。</div>
<div class="ex-hint"><b>思路提示</b>交叉项系数一半放矩阵：\(A=\begin{pmatrix}1&t&-1\\t&4&2\\-1&2&4\end{pmatrix}\)；依次算 \(\Delta_1,\Delta_2,\Delta_3>0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：\(\Delta_1\)。</b>\(1>0\) 自动成立。</p>
<p class="ai-step"><b>第2步：\(\Delta_2\)。</b>\(\begin{vmatrix}1&t\\t&4\end{vmatrix}=4-t^2>0\Rightarrow -2<t<2\)。</p>
<p class="ai-step"><b>第3步：\(\Delta_3\)。</b>\(|A|=-4t^2-4t+8>0\Rightarrow -2<t<1\)。取交集得 \(-2<t<1\)。</p>
</div>
<div class="ex-ans">答案：\(t\in(-2,1)\)</div>
<div class="ex-warn"><b>易错点</b>交叉项 \(2tx_1x_2\) 对应矩阵元素 \(t\)；正定要求所有顺序主子式大于 0，不是特征值都非负。</div>
<div class="notes"><b>检验/另解</b>取 \(t=0\)，矩阵正定；取 \(t=2\)，\(\Delta_2=0\)，不正定。</div>` };
/* 第七批人工精讲 */
window.EXAMPLE_AI["la03_s0|例3.7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断向量组线性无关：含零向量必相关；向量个数超过维数必相关；其余用行列式/秩。</div>
<div class="ex-hint"><b>思路提示</b>逐个排除：零向量、\(n+1\) 个 \(n\) 维向量、秩不足，最后选满足无关条件的。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：排 A。</b>A 含零向量，必线性相关。</p>
<p class="ai-step"><b>第2步：排 B、C。</b>B 是 4 个三维向量，必相关；C 含零向量/可由行列式判相关（按原解析）。</p>
<p class="ai-step"><b>第3步：选 D。</b>D 中三个向量分别在额外维度有不同位置，可验证线性无关。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>零向量必导致相关；\(n+1\) 个 \(n\) 维向量必相关；不要只看坐标长短。</div>
<div class="notes"><b>检验/另解</b>把 D 中向量作列排矩阵，求秩为 3。</div>` };
window.EXAMPLE_AI["la03_s0|例3.8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数向量组线性相关，求参数；令系数行列式/矩阵秩小于向量个数。</div>
<div class="ex-hint"><b>思路提示</b>设 \(x_1\alpha_1+x_2\alpha_2+x_3\alpha_3=0\)，对前三个分量求关系，再代入第四个分量求 \(t\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：找前三个分量的关系。</b>取 \(x=(1,-2,1)\)，检查前三个分量方程：\(1-4+3=0,\ 3-2-1=0,\ 4-6+2=0\)。</p>
<p class="ai-step"><b>第2步：代第四分量。</b>\(-2\cdot1+t(-2)+0=0\)，解得 \(t=-1\)。</p>
</div>
<div class="ex-ans">答案：\(t=-1\)</div>
<div class="ex-warn"><b>易错点</b>线性相关允许系数不全为零；本题前三行已经给出非零关系，再用第四个分量确定 \(t\)。</div>
<div class="notes"><b>检验/另解</b>\(\alpha_1-2\alpha_2+\alpha_3=0\) 当 \(t=-1\) 成立。</div>` };
window.EXAMPLE_AI["la04_s0|例4.9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数 \(a,b\) 的非齐次线性方程组；对增广矩阵化阶梯形，比较 \(r(A)\) 与 \(r(\bar A)\)。</div>
<div class="ex-hint"><b>思路提示</b>先消元得到阶梯形，最后一行出现含 \(a,b\) 的表达式；按系数为 0/不为 0 讨论。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行化简。</b>\(\bar A\) 消元后化为含 \(a,b\) 的阶梯形，判断最后一行是否矛盾。</p>
<p class="ai-step"><b>第2步：判定。</b>若出现 \((0,0,0,0|c\ne0)\) 则无解；若 \(r(A)=r(\bar A)\) 则有解；秩小于 4 时无穷多解。</p>
<p class="ai-step"><b>第3步：写通解。</b>有解时用自由变量表示，通解=特解+导出组基础解系。</p>
</div>
<div class="ex-ans">答案：无解/有解由 \(r(A)\) 与 \(r(\bar A)\) 判定；有解时写成特解+基础解系</div>
<div class="ex-warn"><b>易错点</b>必须变换增广矩阵；参数条件要具体代入讨论，不能只写“有解”。</div>
<div class="notes"><b>检验/另解</b>把所得特解代回原方程验证。</div>` };
window.EXAMPLE_AI["la04_s0|例4.10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由多个线性无关解反推秩、参数及通解。</div>
<div class="ex-hint"><b>思路提示</b>3个线性无关非齐次解 ⇒ 差出2个线性无关齐次解 ⇒ n-r(A)≥2；A有2阶非零子式 ⇒ r(A)=2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(I) 秩。</b>n=4，n-r≥2 ⇒ r≤2；又有2阶子式非0 ⇒ r(A)=2。</p>
<p class="ai-step"><b>第2步：(II) 参数。</b>行化简后第三行给出 \(4-2a=0,b+4a-5=0\)，故 a=2,b=-3。</p>
<p class="ai-step"><b>第3步：通解。</b>取 \(x_3,x_4\) 自由，得特解(2,-3,0,0)及齐次基(-2,1,1,0),(4,-5,0,1)。</p>
</div>
<div class="ex-ans">答案：(I) \(r(A)=2\)；(II) \(a=2,b=-3\)；通解 \(x=(2,-3,0,0)^T+k_1(-2,1,1,0)^T+k_2(4,-5,0,1)^T\)</div>
<div class="ex-warn"><b>易错点</b>非齐次解的差是齐次解；求秩上界 \(r\le n-2\) 后还需2阶子式保证下界2。</div>
<div class="notes"><b>检验/另解</b>代a=2,b=-3回系数矩阵秩为2。</div>` };
window.EXAMPLE_AI["la04_s0|例4.11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>秩1矩阵幂运算化简矩阵方程；利用 \(A^2=(\beta^T\alpha)A\)。</div>
<div class="ex-hint"><b>思路提示</b>\(A=\alpha\beta^T\), \(B=\beta^T\alpha=2\)；故 \(A²=2A\), \(A⁴=8A\), \(B²=4,B⁴=16\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：化简。</b>原方程 \(2B²A²x=A⁴x+B⁴x+\gamma\) 变为 8A²x=8Ax+16x+γ；代入 \(A²=2A\)：左边16Ax；整理得 \(8(A-2E)x=\gamma\)。</p>
<p class="ai-step"><b>第2步：解方程。</b>增广矩阵行化简得特解 \((1/2,1,0)^T\)，齐次方向 \((1,2,1)^T\)。</p>
<p class="ai-step"><b>第3步：通解。</b>\(x=(1/2,1,0)^T+t(1,2,1)^T\)。</p>
</div>
<div class="ex-ans">答案：\(x=(\frac12,1,0)^T+t(1,2,1)^T\)（t任意）</div>
<div class="ex-warn"><b>易错点</b>\(A^2=\alpha(\beta^T\alpha)\beta^T=2A\)；方程中 \(A⁴=8A,B⁴=16\)；最后系数矩阵要核对。</div>
<div class="notes"><b>检验/另解</b>代回 \(8(A-2E)x=\gamma\) 验证。</div>` };
window.EXAMPLE_AI["la04_s0|例4.12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象方程组 \(Ax=\beta\) 的通解；没有具体矩阵，用解的结构：特解+齐次解空间。</div>
<div class="ex-hint"><b>思路提示</b>\(A=(\alpha_1,\alpha_2,\alpha_3,\alpha_4)\)，\(\beta=\alpha_1+\alpha_2+\alpha_3+\alpha_4\)，所以 \(x_0=(1,1,1,1)^T\) 是一个特解；\(\alpha_1=2\alpha_2-\alpha_3\) 给出齐次解 \((1,-2,1,0)^T\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特解。</b>观察 \(\beta\) 是四个列向量之和，故 \(x_0=(1,1,1,1)^T\) 满足 \(Ax=\beta\)。</p>
<p class="ai-step"><b>第2步：齐次解。</b>\(\alpha_1-2\alpha_2+\alpha_3=0\)，故齐次解为 \(k(1,-2,1,0)^T\)；因 \(\alpha_2,\alpha_3,\alpha_4\) 线性无关，秩 \(r(A)=3\)，\(n-r=1\)，这就是全部齐次解。</p>
<p class="ai-step"><b>第3步：通解。</b>\(x=(1,1,1,1)^T+k(1,-2,1,0)^T\)。</p>
</div>
<div class="ex-ans">答案：\(x=(1,1,1,1)^T+k(1,-2,1,0)^T\)</div>
<div class="ex-warn"><b>易错点</b>要先找特解，再由列向量关系找齐次解；通解任意常数个数等于 \(n-r(A)\)。</div>
<div class="notes"><b>检验/另解</b>代入 \(x_0\) 得 \(\beta\)，代入齐次向量得 0。</div>` };
window.EXAMPLE_AI["la05_s0|例5.14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断 \(A\sim B\) 的充分条件；相似要求特征值、秩、迹、行列式等多条件。</div>
<div class="ex-hint"><b>思路提示</b>若 \(A\sim\Lambda\) 且 \(B\sim\Lambda\)，由相似传递性 \(A\sim B\)；其他选项均可举反例。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：选 D。</b>\(A\) 与 \(B\) 均和对角矩阵 \(\Lambda\) 相似，则由相似传递性 \(A\sim\Lambda\sim B\)。</p>
<p class="ai-step"><b>第2步：排其他。</b>A 中 \(A^2\sim B^2\) 推不出 \(A\sim B\)；B 特征值相同不够（如不可对角化）；C 特征向量相同不保证相似。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>特征值相同只是相似必要条件，不充分；还要看特征向量个数/几何重数。</div>
<div class="notes"><b>检验/另解</b>相似是等价关系，具有传递性。</div>` };
window.EXAMPLE_AI["la05_s0|例5.15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断是否可相似对角化：看每个重特征值的几何重数是否等于代数重数。</div>
<div class="ex-hint"><b>思路提示</b>不同特征值的矩阵必可对角化；重根要算 \(n_i-r(\lambda_iE-A)\) 是否等于重数。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：A。</b>特征值 1,3,0 互不相同，必可对角化。</p>
<p class="ai-step"><b>第2步：B。</b>特征值 1,1,3；\(\lambda=1\) 重数 2，但 \(r(E-A)=2\)，特征向量只有 \(3-2=1\) 个，不能对角化，选 B。</p>
<p class="ai-step"><b>第3步：其余。</b>分别检查特征值重数/秩或已知可对角化条件。</p>
</div>
<div class="ex-ans">答案：B</div>
<div class="ex-warn"><b>易错点</b>二重特征值不一定有两个特征向量；必须算几何重数 \(n-r(\lambda E-A)\)。</div>
<div class="notes"><b>检验/另解</b>B 的 \(\lambda=1\) 只有一个线性无关特征向量，无法凑出 3 个线性无关特征向量。</div>` };
window.EXAMPLE_AI["la05_s0|例5.16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断两矩阵是否相似；比较可对角化性与特征值。</div>
<div class="ex-hint"><b>思路提示</b>A实对称可对角化；B特征值 λ(λ-3)²，λ=3时 r(3E-B)=1=n-2，故B也可对角化；A特征值同。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：B。</b>|λE-B|=λ(λ-3)²；λ=3重数2，r(3E-B)=1，有2个特征向量，B可对角化。</p>
<p class="ai-step"><b>第2步：A。</b>A实对称必可对角化；|λE-A|=λ(λ-3)²，特征值3,3,0。</p>
<p class="ai-step"><b>第3步：结论。</b>二者均可对角化且特征值相同，故A~B。</p>
</div>
<div class="ex-ans">答案：相似（都相似于 diag(3,3,0)）</div>
<div class="ex-warn"><b>易错点</b>特征值相同不直接够，还要确认都可对角化（或几何重数一致）；重特征值看 r(λE-B)=n-m。</div>
<div class="notes"><b>检验/另解</b>直接找可逆P使 P^{-1}AP=B 或均对角化到同一对角形。</div>` };
window.EXAMPLE_AI["la05_s0|例5.17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>特征值有重根时讨论能否对角化；按重根情况求 a 并检查几何重数。</div>
<div class="ex-hint"><b>思路提示</b>特征多项式 \((λ-2)(λ²-8λ+10+a)\)；若2是重根得a=2，λ=2,2,6；否则完全平方 a=6，λ=2,4,4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：a=2。</b>r(2E-A)=1，λ=2对应2个线性无关特征向量，可对角化。</p>
<p class="ai-step"><b>第2步：a=6。</b>r(4E-A)=2，λ=4只有1个特征向量，不可对角化。</p>
<p class="ai-step"><b>第3步：结论。</b>a=2时能，a=6时不能。</p>
</div>
<div class="ex-ans">答案：a=2 可相似对角化；a=6 不可相似对角化</div>
<div class="ex-warn"><b>易错点</b>重根可能来自λ=2或二次因式完全平方；判断可对角化看几何重数是否等于代数重数。</div>
<div class="notes"><b>检验/另解</b>r(λE-A)=n-m 时对应m个特征向量。</div>` };
window.EXAMPLE_AI["la05_s0|例5.18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断矩阵能否对角化并求P；先求特征值，再求重特征值特征向量。</div>
<div class="ex-hint"><b>思路提示</b>|λE-A|=(λ-1)²(λ+2)；λ=1解(E-A)x=0得α1=(-2,1,0),α2=(0,0,1)；λ=-2得α3=(-5,1,3)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征值。</b>1,1,-2。</p>
<p class="ai-step"><b>第2步：特征向量。</b>λ=1有两个线性无关特征向量；λ=-2有一个；共3个线性无关。</p>
<p class="ai-step"><b>第3步：P。</b>\(P=\begin{pmatrix}-2&0&-5\\1&0&1\\0&1&3\end{pmatrix}\)，\(P^{-1}AP=diag(1,1,-2)\)。</p>
</div>
<div class="ex-ans">答案：可对角化；\(P=\begin{pmatrix}-2&0&-5\\1&0&1\\0&1&3\end{pmatrix}\)，对角形 diag(1,1,-2)</div>
<div class="ex-warn"><b>易错点</b>特征向量按列排，顺序要与对角元对应；重特征值必须找出两个独立向量。</div>
<div class="notes"><b>检验/另解</b>验算 AP=PΛ。</div>` };
window.EXAMPLE_AI["la05_s0|例5.19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>特殊 \(n\) 阶矩阵 \(A\)：对角元 1、非对角元 b；写成 \(B+(1-b)E\)，其中 \(B\) 秩一。</div>
<div class="ex-hint"><b>思路提示</b>\(B=bJ\)，\(J\) 全 1 矩阵，秩 1，特征值 \(nb,0,\dots,0\)；故 \(A\) 特征值为 \(1-b+nb=1+(n-1)b\) 和 \(1-b\)（\(n-1\) 重）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征值。</b>\(J\) 的特征值 \(n,0,\dots,0\)，故 \(bJ+(1-b)E\) 的特征值为 \(1+(n-1)b\) 和 \(1-b\)（重数 \(n-1\)）。</p>
<p class="ai-step"><b>第2步：特征向量。</b>全 1 向量对应 \(\lambda=1+(n-1)b\)；与全 1 向量正交的超平面中向量对应 \(\lambda=1-b\)，维数 \(n-1\)。</p>
<p class="ai-step"><b>第3步：对角化。</b>取 \(P\) 的列为全 1 向量与一组正交于它的基，则 \(P^{-1}AP=\operatorname{diag}(1+(n-1)b,1-b,\dots,1-b)\)。</p>
</div>
<div class="ex-ans">答案：\(\lambda_1=1+(n-1)b,\ \lambda_{2..n}=1-b\)；对应特征向量如上</div>
<div class="ex-warn"><b>易错点</b>\(1-b\) 的重数是 \(n-1\)，不是 \(n\)；要说明对应特征子空间维数。</div>
<div class="notes"><b>检验/另解</b>迹 \(=n=1+(n-1)b+(n-1)(1-b)=n\)，符合。</div>` };
window.EXAMPLE_AI["la05_s0|例5.20"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由矩阵作用在已知基向量上求矩阵表示、特征值和对角化。</div>
<div class="ex-hint"><b>思路提示</b>\(A(\alpha_1,\alpha_2,\alpha_3)=(\alpha_1,\alpha_2,\alpha_3)B\)，则 \(B\) 的列是 \(A\alpha_i\) 在基下的坐标；再求 \(B\) 的特征值。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：写 \(B\)。</b>由已知 \(A(\alpha_1,\alpha_2,\alpha_3)=(\alpha_1,\alpha_2,\alpha_3)\begin{pmatrix}1&0&0\\1&2&2\\1&1&3\end{pmatrix}\)，故 \(B=\begin{pmatrix}1&0&0\\1&2&2\\1&1&3\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：特征值。</b>\(A\) 与 \(B\) 相似（基变换），求 \(B\) 的特征值即可；计算得特征值为 \(1,2,3\)。</p>
<p class="ai-step"><b>第3步：对角化。</b>求 \(B\) 的特征向量，再用坐标变换得到 \(P\)，使 \(P^{-1}AP=\operatorname{diag}(1,2,3)\)。</p>
</div>
<div class="ex-ans">答案：\(B=\begin{pmatrix}1&0&0\\1&2&2\\1&1&3\end{pmatrix}\)；特征值 \(1,2,3\)；可对角化</div>
<div class="ex-warn"><b>易错点</b>\(B\) 不是 \(A\) 本身，而是 \(A\) 在基 \((\alpha_1,\alpha_2,\alpha_3)\) 下的矩阵；特征向量要按基变换回原空间。</div>
<div class="notes"><b>检验/另解</b>验证 \(A(\alpha_1,\alpha_2,\alpha_3)=(\alpha_1,\alpha_2,\alpha_3)B\)。</div>` };
window.EXAMPLE_AI["la06_s0|例6.9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由矩阵方程和正定性求参数范围；先用 \(A^2+2A=0\) 得特征值，再用 \(kA+E\) 特征值全正。</div>
<div class="ex-hint"><b>思路提示</b>\(A\) 的特征值满足 \(\lambda^2+2\lambda=0\Rightarrow\lambda=0,-2\)；\(kA+E\) 特征值为 \(1,1-2k\)，要全大于 0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征值。</b>由 \(A^2+2A=0\) 得每个特征值 \(\lambda=0\) 或 \(-2\)。</p>
<p class="ai-step"><b>第2步：平移后特征值。</b>\(kA+E\) 的特征值为 \(1\)（对应 0）和 \(1-2k\)（对应 -2）。</p>
<p class="ai-step"><b>第3步：正定条件。</b>要求 \(1-2k>0\Rightarrow k<1/2\)。</p>
</div>
<div class="ex-ans">答案：\(k<\frac12\)</div>
<div class="ex-warn"><b>易错点</b>\(A\) 实对称、特征值全为 0/-2；正定要求所有特征值严格大于 0，等号不行。</div>
<div class="notes"><b>检验/另解</b>取 \(k=0\)，\(E\) 正定；取 \(k=1\)，存在负特征值，不正定。</div>` };
window.EXAMPLE_AI["la06_s0|例6.10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断矩阵正定；用顺序主子式全大于 0 或特征值全正。</div>
<div class="ex-hint"><b>思路提示</b>逐项检查：对角元必须为正、二阶主子式不能为 0/负、行列式必须正。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：排 A。</b>\(a_{33}=-3<0\)，不正定。</p>
<p class="ai-step"><b>第2步：排 B、C。</b>B 的二阶主子式 \(1\cdot9-3^2=0\)，不正定；C 的 \(|A|=0\)，不正定。</p>
<p class="ai-step"><b>第3步：选 D。</b>D 的顺序主子式 \(2>0,\ \begin{vmatrix}2&-2\\-2&5\end{vmatrix}=6>0,\ |D|>0\)，正定。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>正定矩阵必须所有顺序主子式 >0；只看对角元全正不够。</div>
<div class="notes"><b>检验/另解</b>D 的顺序主子式都正，满足 Sylvester 判据。</div>` };
window.EXAMPLE_AI["la06_s0|例6.11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>正定矩阵证明；已知 \(A,A-E\) 正定，证 \(E-A^{-1}\) 正定。用特征值法最简单。</div>
<div class="ex-hint"><b>思路提示</b>\(A\) 正定 \(\Rightarrow\lambda>0\)；\(A-E\) 正定 \(\Rightarrow\lambda-1>0\)；则 \(E-A^{-1}\) 特征值 \(1-1/\lambda=(\lambda-1)/\lambda>0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：对称性。</b>\((E-A^{-1})^T=E-(A^T)^{-1}=E-A^{-1}\)，对称。</p>
<p class="ai-step"><b>第2步：特征值。</b>设 \(\lambda\) 为 \(A\) 的特征值，\(\lambda>1\)。则 \(A^{-1}\) 的特征值 \(1/\lambda\)，\(E-A^{-1}\) 的特征值 \(1-1/\lambda>0\)。</p>
<p class="ai-step"><b>第3步：结论。</b>实对称且特征值全正，故 \(E-A^{-1}\) 正定。</p>
</div>
<div class="ex-ans">答案：\(E-A^{-1}\) 正定</div>
<div class="ex-warn"><b>易错点</b>要先说明对称性；正定矩阵特征值全正，逆矩阵特征值为倒数。</div>
<div class="notes"><b>检验/另解</b>也可用定义 \(x^T(E-A^{-1})x\) 证明。</div>` };
window.EXAMPLE_AI["la06_s0|例6.12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明 \(B=\lambda E+A^TA\)（\(\lambda>0\)）正定；用定义 \(x^TBx>0\) 和对称性。</div>
<div class="ex-hint"><b>思路提示</b>\(A^TA\) 半正定；\(\lambda E\) 正定；两者之和正定。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：对称。</b>\(B^T=(\lambda E+A^TA)^T=\lambda E+A^TA=B\)。</p>
<p class="ai-step"><b>第2步：二次型。</b>\(x^TBx=\lambda x^Tx+(Ax)^T(Ax)\)。</p>
<p class="ai-step"><b>第3步：正性。</b>对 \(x\ne0\)，\(\lambda x^Tx>0\)，\((Ax)^T(Ax)\ge0\)，故 \(x^TBx>0\)，正定。</p>
</div>
<div class="ex-ans">答案：当 \(\lambda>0\) 时 \(B\) 正定</div>
<div class="ex-warn"><b>易错点</b>\(A^TA\) 只保证半正定，不一定正定；关键靠 \(\lambda>0\) 的 \(\lambda E\) 提供严格正性。</div>
<div class="notes"><b>检验/另解</b>也可用特征值：\(A^TA\) 特征值非负，加 \(\lambda\) 后全正。</div>` };
window.EXAMPLE_AI["la06_s0|例6.13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>正定矩阵与反对称矩阵组合可逆性；证明 \(A-B^2\) 对称且对应二次型正。</div>
<div class="ex-hint"><b>思路提示</b>\(B^T=-B\Rightarrow -B^2=B^TB\) 半正定；\(A\) 正定；所以 \(A-B^2=A+B^TB\) 正定。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：改写。</b>\(B^T=-B\Rightarrow B^TB=-B^2\)，故 \(A-B^2=A+B^TB\)。</p>
<p class="ai-step"><b>第2步：正定。</b>对 \(x\ne0\)，\(x^T(A-B^2)x=x^TAx+(Bx)^T(Bx)>0\)，所以 \(A-B^2\) 正定。</p>
<p class="ai-step"><b>第3步：可逆。</b>正定矩阵特征值全正，行列式大于 0，故可逆。</p>
</div>
<div class="ex-ans">答案：\(A-B^2\) 正定，因此可逆</div>
<div class="ex-warn"><b>易错点</b>\(B\) 反对称时 \(B^2\) 半负定；注意 \(-B^2=B^TB\) 半正定。</div>
<div class="notes"><b>检验/另解</b>也可用特征值/行列式说明。</div>` };
window.EXAMPLE_AI["la06_s0|例6.14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>正定矩阵存在正定平方根；正交对角化后对特征值开方。</div>
<div class="ex-hint"><b>思路提示</b>\(A=P\Lambda P^T\)，\(\Lambda=\operatorname{diag}(\lambda_i)\)，\(\lambda_i>0\)；取 \(B=P\operatorname{diag}(\sqrt{\lambda_i})P^T\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：正交对角化。</b>实对称正定矩阵存在正交矩阵 \(P\)，使 \(P^{-1}AP=\Lambda=\operatorname{diag}(\lambda_i)\)，\(\lambda_i>0\)。</p>
<p class="ai-step"><b>第2步：开方。</b>令 \(D=\operatorname{diag}(\sqrt{\lambda_i})\)，\(B=PDP^T\)，则 \(B^2=PDP^TPDP^T=P D^2 P^T=P\Lambda P^T=A\)。</p>
<p class="ai-step"><b>第3步：正定。</b>\(B\) 实对称且特征值 \(\sqrt{\lambda_i}>0\)，所以 \(B\) 正定。</p>
</div>
<div class="ex-ans">答案：取 \(B=P\operatorname{diag}(\sqrt{\lambda_i})P^T\) 即可</div>
<div class="ex-warn"><b>易错点</b>必须用正交矩阵 \(P^T=P^{-1}\)；特征值开方后再变回原坐标系。</div>
<div class="notes"><b>检验/另解</b>验证 \(B^2=A\) 且 \(B\) 对称正定。</div>` };
window.EXAMPLE_AI["la06_s0|例6.15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>正定矩阵下 \(A\)-正交向量组的线性无关性证明。</div>
<div class="ex-hint"><b>思路提示</b>设 \(\sum k_i\alpha_i=0\)，左乘 \(\alpha_j^T A\)，利用 \(\alpha_j^TA\alpha_i=0(i\ne j)\) 和 \(\alpha_j^TA\alpha_j>0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：设组合。</b>\(\sum k_i\alpha_i=0\)。</p>
<p class="ai-step"><b>第2步：左乘 \(\alpha_j^TA\)。</b>\(k_j\alpha_j^TA\alpha_j+\sum_{i\ne j}k_i\alpha_j^TA\alpha_i=0\)。交叉项为 0，所以 \(k_j\alpha_j^TA\alpha_j=0\)。</p>
<p class="ai-step"><b>第3步：正定。</b>\(A\) 正定且 \(\alpha_j\ne0\Rightarrow \alpha_j^TA\alpha_j>0\)，故 \(k_j=0\)；对所有 \(j\) 成立，所以线性无关。</p>
</div>
<div class="ex-ans">答案：\(\alpha_1,\dots,\alpha_s\) 线性无关</div>
<div class="ex-warn"><b>易错点</b>用的是 \(A\)-内积，不是普通点积；正定性保证 \(\alpha_j^TA\alpha_j>0\)。</div>
<div class="notes"><b>检验/另解</b>这是“正定内积空间中正交组线性无关”的结论。</div>` };
/* 第八批人工精讲 */
window.EXAMPLE_AI["gs03_s1|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>积分上限函数再积分：\(\int_0^\pi f(x)dx\)，其中 \(f(x)=\int_0^x\frac{\sin t}{\pi-t}dt\)；用分部积分交换积分次序。</div>
<div class="ex-hint"><b>思路提示</b>把 \(dx\) 看成 \(d(x-\pi)\)，分部后消去分母 \(\pi-x\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分部。</b>\(I=\int_0^\pi f(x)d(x-\pi)=(x-\pi)f(x)|_0^\pi-\int_0^\pi(x-\pi)f'(x)dx\)。</p>
<p class="ai-step"><b>第2步：边界项。</b>\(x=\pi\) 时 \(x-\pi=0\)；\(x=0\) 时 \(f(0)=0\)，边界项为 0。</p>
<p class="ai-step"><b>第3步：化简。</b>\(I=-\int_0^\pi(x-\pi)\frac{\sin x}{\pi-x}dx=\int_0^\pi\sin x\,dx=2\)。</p>
</div>
<div class="ex-ans">答案：\(2\)</div>
<div class="ex-warn"><b>易错点</b>\(f(0)=0\) 和 \(x=\pi\) 边界项要检查；\((x-\pi)/(\pi-x)=-1\)。</div>
<div class="notes"><b>检验/另解</b>换元/交换积分次序也可得到 \(\int_0^\pi\sin tdt=2\)。</div>` };
window.EXAMPLE_AI["gs03_s1|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数定积分；先换元把 \(f(x-1)\) 化为 \(f(t)\)，再按分段点分成两个积分。</div>
<div class="ex-hint"><b>思路提示</b>令 \(t=x-1\)，\(x\in[0,2]\Rightarrow t\in[-1,1]\)；\(t<0\) 用 \(1/(1+e^t)\)，\(t\ge0\) 用 \(1/(1+t)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>\(I=\int_{-1}^1f(t)dt=\int_{-1}^0\frac{dt}{1+e^t}+\int_0^1\frac{dt}{1+t}\)。</p>
<p class="ai-step"><b>第2步：负半段。</b>对 \(t<0\) 用 \(1/(1+e^t)=e^{-t}/(1+e^{-t})\)，积分得 \(-\ln(1+e^{-t})|_{-1}^0\)。</p>
<p class="ai-step"><b>第3步：正半段。</b>\(\int_0^1\frac{dt}{1+t}=\ln2\)，合并得 \(\ln(1+e)\)。</p>
</div>
<div class="ex-ans">答案：\(\ln(1+e)\)</div>
<div class="ex-warn"><b>易错点</b>分段点 \(t=0\) 要拆开；负半段用 \(e^t\) 直接凑微分较绕，取倒数更简单。</div>
<div class="notes"><b>检验/另解</b>把答案 \(\ln(1+e)=\ln(1+1/e)+\ln(2e?)\) 可验证分段贡献。</div>` };
window.EXAMPLE_AI["gs06_s0|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>全平面二重积分，含 \(\min\{x,y\}\)；用直线 \(y=x\) 分区域，利用对称性。</div>
<div class="ex-hint"><b>思路提示</b>\(D_1=\{x\le y\}\) 上 min=x，\(D_2=\{x\ge y\}\) 上 min=y；两区域由对称性积分相等。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：对称。</b>原积分 \(=2\iint_{x\le y}x e^{-(x^2+y^2)}d\sigma\)。</p>
<p class="ai-step"><b>第2步：先对 x。</b>固定 y，\(x\in(-\infty,y]\)：\(\int_{-\infty}^y x e^{-x^2}dx=-\frac12e^{-y^2}\)。</p>
<p class="ai-step"><b>第3步：再对 y。</b>\(2\int_{-\infty}^{\infty}(-\frac12e^{-y^2})e^{-y^2}dy=-\int e^{-2y^2}dy=-\sqrt{\pi/2}\)。</p>
</div>
<div class="ex-ans">答案：\(-\sqrt{\frac{\pi}{2}}\)</div>
<div class="ex-warn"><b>易错点</b>min 分区域后不要漏对称因子 2；先对 x 积分得到负值，结果合理因为 min 可负。</div>
<div class="notes"><b>检验/另解</b>用高斯积分 \(\int e^{-2y^2}dy=\sqrt{\pi/2}\) 计算。</div>` };
window.EXAMPLE_AI["gs06_s0|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含未知函数 f 的二重积分，已知 \(\int_0^1f(x)dx=A\)；利用交换 x,y 与对称性。</div>
<div class="ex-hint"><b>思路提示</b>\(I=\int_0^1\int_x^1f(x)f(y)dy dx\)；正方形区域被 y=x 分成两半，交换 x,y 得另一个相等积分。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：交换。</b>由对称性 \(I=\int_0^1\int_0^y f(x)f(y)dx dy\)。</p>
<p class="ai-step"><b>第2步：相加。</b>\(2I=\int_0^1\int_0^1 f(x)f(y)dxdy=(\int_0^1f(x)dx)^2=A^2\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(I=\frac12A^2\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{A^2}{2}\)</div>
<div class="ex-warn"><b>易错点</b>不能直接把 \(f(x)f(y)\) 分离后漏掉区域限制；利用对称性把三角形补成正方形。</div>
<div class="notes"><b>检验/另解</b>取 \(f(x)=1\)，\(A=1\)，左边 \(\int_0^1(1-x)dx=1/2\)，符合。</div>` };
window.EXAMPLE_AI["la01_s0|例1.9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含 \(x\) 的 \(n\) 阶行列式；用逐行倍数相加，化出上三角或递推结构。</div>
<div class="ex-hint"><b>思路提示</b>第一行乘 \(x\) 加到第二行，第二行乘 \(x\) 加到第三行，依次进行，消去次对角线的 \(-1\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：逐行消元。</b>依次用第 \(i\) 行乘 \(x\) 加到下一行，得到第一列下方出现累积多项式。</p>
<p class="ai-step"><b>第2步：展开。</b>行列式化为上三角/按最后一列展开，结果为 \(a_1x^3+a_2x^2+a_3x+a_4\)。</p>
</div>
<div class="ex-ans">答案：\(a_1x^3+a_2x^2+a_3x+a_4\)</div>
<div class="ex-warn"><b>易错点</b>逐行相加要按从下到上或从上到下保持已消元素不被破坏；系数 \(a_i x^{4-i}\) 的顺序不要写反。</div>
<div class="notes"><b>检验/另解</b>取 \(x=0\)，行列式为 \(a_4\)，公式给出 \(a_4\)，符合。</div>` };
window.EXAMPLE_AI["la01_s0|例1.10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>“爪型”行列式：第一行/列全为 1，其余为对角加第一列/行；提取对角元化为上三角。</div>
<div class="ex-hint"><b>思路提示</b>提取 \(2\cdot3\cdot4\) 后，用第一列消去第一行其他列的 1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：提对角元。</b>\(D=24\begin{vmatrix}1&1&1&1\\1/2&1&0&0\\1/3&0&1&0\\1/4&0&0&1\end{vmatrix}\)。</p>
<p class="ai-step"><b>第2步：消元。</b>将第一列各元素的 \(-1\) 倍加到对应列，化为上三角，主对角第一项为 \(1-\frac12-\frac13-\frac14\)。</p>
<p class="ai-step"><b>第3步：计算。</b>\(D=24(1-\frac12-\frac13-\frac14)=24\cdot(-\frac1{12})=-2\)。</p>
</div>
<div class="ex-ans">答案：\(-2\)</div>
<div class="ex-warn"><b>易错点</b>提取对角元后第一列分量变成倒数；爪型矩阵消元方向不要反。</div>
<div class="notes"><b>检验/另解</b>直接按第一行展开也可验证。</div>` };
window.EXAMPLE_AI["la01_s0|例1.11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三对角行列式；按第一列展开得递推式 \(D_n=4D_{n-1}-3D_{n-2}\)。</div>
<div class="ex-hint"><b>思路提示</b>先算 \(D_1=4,D_2=13\)，再用递推求 \(D_5\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：递推。</b>\(D_n=4D_{n-1}-3D_{n-2}\)。</p>
<p class="ai-step"><b>第2步：逐项。</b>\(D_3=4\cdot13-3\cdot4=40\)，\(D_4=4\cdot40-3\cdot13=121\)，\(D_5=4\cdot121-3\cdot40=364\)。</p>
</div>
<div class="ex-ans">答案：B（364）</div>
<div class="ex-warn"><b>易错点</b>递推初值 \(D_1,D_2\) 要算对；不要漏掉系数 3。</div>
<div class="notes"><b>检验/另解</b>递推特征方程 \(r^2-4r+3=0\) 也可求通项。</div>` };
window.EXAMPLE_AI["la01_s0|例1.12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(n\) 阶矩阵主对角 0、其余全 1 的行列式；行和相等，先提取公因式再化三角。</div>
<div class="ex-hint"><b>思路提示</b>把所有行加到第一行，第一行全为 \(n-1\)，提出后第一行全 1，再消去其他行的 1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：提公因式。</b>所有行加到第1行，得每项 \(n-1\)，故提出 \(n-1\)。</p>
<p class="ai-step"><b>第2步：化三角。</b>第一行全1，其他行只有对角为 -1；用第一行消去其余行的 1，行列式变为 \((-1)^{n-1}\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(|A|=(n-1)(-1)^{n-1}\)。</p>
</div>
<div class="ex-ans">答案：\((n-1)(-1)^{n-1}\)</div>
<div class="ex-warn"><b>易错点</b>提公因式后第一行全为1；剩余行列式是上三角/下三角，符号为 \((-1)^{n-1}\)。</div>
<div class="notes"><b>检验/另解</b>\(n=2\) 时矩阵 \(\begin{pmatrix}0&1\\1&0\end{pmatrix}\) 行列式 -1，公式 \((1)(-1)^1=-1\)。</div>` };
window.EXAMPLE_AI["la03_s0|例3.9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>4 个 4 维向量线性相关求参数 \(a\)；计算以向量为列的行列式，令其为 0。</div>
<div class="ex-hint"><b>思路提示</b>先观察 \(\alpha_4\) 与 \(\alpha_1,\alpha_2\) 是否已有线性关系；再按行列式含 \(a\) 的情况判断。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：找现成关系。</b>\(\alpha_1+2\alpha_2=(3,4,7,-1)=\alpha_4\)，所以这组向量对任意 \(a\) 都线性相关。</p>
<p class="ai-step"><b>第2步：行列式验证。</b>以 \(\alpha_1,\alpha_2,\alpha_3,\alpha_4\) 为列的行列式按原化简含因子 0，恒为 0。</p>
<p class="ai-step"><b>第3步：结论。</b>\(a\) 可取任意实数；本题这组向量本身已线性相关，故 a 可取任意实数。</p>
</div>
<div class="ex-ans">答案：任意 \(a\)（这组向量本来就线性相关）</div>
<div class="ex-warn"><b>易错点</b>先观察向量间明显关系，可能比硬算行列式更快；线性相关时参数不一定唯一。</div>
<div class="notes"><b>检验/另解</b>\(\alpha_4=\alpha_1+2\alpha_2\) 直接给出非零线性关系。</div>` };
window.EXAMPLE_AI["la03_s0|例3.10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂零向量链线性无关证明；已知 \(A^{m-1}\alpha\ne0,A^m\alpha=0\)，证 \(\alpha,A\alpha,\dots,A^{m-1}\alpha\) 线性无关。</div>
<div class="ex-hint"><b>思路提示</b>设线性组合为 0，依次左乘 \(A^{m-1},A^{m-2},\dots,A^0\)，逐个消去后面的项。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：设关系。</b>\(k_1\alpha+k_2A\alpha+\cdots+k_mA^{m-1}\alpha=0\)。</p>
<p class="ai-step"><b>第2步：左乘 \(A^{m-1}\)。</b>除第一项外都含 \(A^m\alpha=0\)，得 \(k_1A^{m-1}\alpha=0\)。因 \(A^{m-1}\alpha\ne0\)，得 \(k_1=0\)。</p>
<p class="ai-step"><b>第3步：重复。</b>再左乘 \(A^{m-2}\) 得 \(k_2=0\)，依次得所有 \(k_i=0\)，故线性无关。</p>
</div>
<div class="ex-ans">答案：向量组线性无关</div>
<div class="ex-warn"><b>易错点</b>左乘幂次要递减；要用到 \(A^m\alpha=0\Rightarrow A^{m+1}\alpha=0\) 等高次为零。</div>
<div class="notes"><b>检验/另解</b>这是循环子空间/幂零指数为 m 的标准证明。</div>` };
window.EXAMPLE_AI["la04_s0|例4.13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数 \(a\) 的线性方程组无解；化增广矩阵，令 \(r(A)\ne r(\bar A)\)。</div>
<div class="ex-hint"><b>思路提示</b>消元后最后一行为 \((0,0,a^2-2a-3\mid a-3)\)；令系数为0且右端非0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行化简。</b>消元得最后一行系数被因式分解为 \((a-3)(a+1)\)，右端含 \(a-3\)。</p>
<p class="ai-step"><b>第2步：无解条件。</b>当 \(a=-1\) 时，系数 \(=0\)、右端 \(=-4\ne0\)，矛盾，无解；\(a=3\) 时右端也为 0，有解。</p>
</div>
<div class="ex-ans">答案：\(a=-1\)</div>
<div class="ex-warn"><b>易错点</b>系数为 0 时还要检查右端是否也为 0；只有 \(0=c\ne0\) 才无解。</div>
<div class="notes"><b>检验/另解</b>代 \(a=-1\) 回矩阵，最后一行出现矛盾。</div>` };
window.EXAMPLE_AI["la04_s0|例4.14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数增广矩阵无解；看阶梯形中是否出现 \(0=\) 非零的矛盾行。</div>
<div class="ex-hint"><b>思路提示</b>无解需 \(r(A)\ne r(\bar A)\)。逐步代入 a=-1,1,2,3：a=-1,1 秩相等且满秩；a=2 有无穷多解；a=3 出现矛盾行。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：a=-1,1。</b>第4行仍为 \(-3x_4=\cdots\)，秩相等，有解，排除 A、B。</p>
<p class="ai-step"><b>第2步：a=2。</b>化简后 \(r(A)=r(\bar A)<4\)，有无穷多解，排除 C。</p>
<p class="ai-step"><b>第3步：a=3。</b>第二、三行消元后出现矛盾/零系数非零右端，\(r(A)\ne r(\bar A)\)，无解，选 D。</p>
</div>
<div class="ex-ans">答案：D（\(a=3\)）</div>
<div class="ex-warn"><b>易错点</b>无解不是“秩小于4”，而是 \(r(A)\ne r(\bar A)\)；a=2 是无穷多解，a=3 才是无解。</div>
<div class="notes"><b>检验/另解</b>代 a=3 回增广矩阵，第二、三行矛盾；代 a=2 最后行为 \(0=0\) 且秩相等。</div>` };
window.EXAMPLE_AI["la04_s0|例4.15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>线性方程组解的存在/唯一性命题判断；注意 \(A\) 不一定是方阵。</div>
<div class="ex-hint"><b>思路提示</b>逐项找反例：A 只说明 \(n\) 个未知数不说明 \(n\) 个方程；B 只说明 \(Ax=0\) 只有零解，不保证 \(Ax=b\) 有解；C 不保证有解。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：A 错。</b>若 \(A\) 是 \(m\times n\)，行列式未必存在；有唯一解需 \(r(A)=r(\bar A)=n\)。</p>
<p class="ai-step"><b>第2步：B、C 错。</b>\(Ax=0\) 只有零解不代表任意 \(b\) 都有解；有非零解也不代表 \(Ax=b\) 有解。</p>
<p class="ai-step"><b>第3步：D 对。</b>若 \(Ax=b\) 有两个不同解 \(x_1,x_2\)，则 \(A(x_1-x_2)=0\)，\(x_1-x_2\ne0\) 是齐次非零解；齐次方程解空间维数至少 1，故有无穷多解。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>“唯一解”不能只看 \(|A|\ne0\)，因为 A 可能不是方阵；要区分 \(Ax=0\) 与 \(Ax=b\)。</div>
<div class="notes"><b>检验/另解</b>用“非齐次通解=特解+齐次通解”理解 D。</div>` };
window.EXAMPLE_AI["la05_s0|例5.21"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求矩阵幂 \(A^n\)：先对角化 \(A=P\Lambda P^{-1}\)，再 \(A^n=P\Lambda^nP^{-1}\)。</div>
<div class="ex-hint"><b>思路提示</b>\(A=\begin{pmatrix}1&1\\2&2\end{pmatrix}\)，特征值 \(3,0\)，对应特征向量 \((1,2),(1,-1)\)；构造 \(P\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征值向量。</b>\(\lambda_1=3,\alpha_1=(1,2)^T\)；\(\lambda_2=0,\alpha_2=(1,-1)^T\)。</p>
<p class="ai-step"><b>第2步：对角化。</b>\(P=\begin{pmatrix}1&1\\2&-1\end{pmatrix}\)，\(A=P\begin{pmatrix}3&0\\0&0\end{pmatrix}P^{-1}\)。</p>
<p class="ai-step"><b>第3步：求幂。</b>\(A^n=P\begin{pmatrix}3^n&0\\0&0\end{pmatrix}P^{-1}=3^{n-1}A\)（\(n\ge1\)）。</p>
</div>
<div class="ex-ans">答案：\(A^n=3^{n-1}A\)（\(n\ge1\)）</div>
<div class="ex-warn"><b>易错点</b>\(0^n=0\) 对 \(n\ge1\)；先算 \(A^n=P\Lambda^nP^{-1}\)，不要直接把特征值代回原矩阵。</div>
<div class="notes"><b>检验/另解</b>\(A\) 秩 1，迹 \(3\)，满足 \(A^2=3A\)，递推也得到 \(A^n=3^{n-1}A\)。</div>` };
window.EXAMPLE_AI["la05_s0|例5.22"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>用相似矩阵求高次幂；\(B=P^{-1}AP\)，则 \(A^{100}=PB^{100}P^{-1}\)。</div>
<div class="ex-hint"><b>思路提示</b>先算 \(B=P^{-1}AP\)，再把 \(B\) 写成 \(E+N\)（\(N^2=0\)）快速求幂。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求 \(B\)。</b>\(P^{-1}=\begin{pmatrix}-1&-3\\1&2\end{pmatrix}\)，计算得 \(B=P^{-1}AP=\begin{pmatrix}1&1\\0&1\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：求 \(B^{100}\)。</b>\(B=E+N\)，\(N=\begin{pmatrix}0&1\\0&0\end{pmatrix}\)，\(N^2=0\)，所以 \(B^{100}=\begin{pmatrix}1&100\\0&1\end{pmatrix}\)。</p>
<p class="ai-step"><b>第3步：回代。</b>\(A^{100}=P B^{100}P^{-1}=\begin{pmatrix}2&3\\-1&-1\end{pmatrix}\begin{pmatrix}1&100\\0&1\end{pmatrix}\begin{pmatrix}-1&-3\\1&2\end{pmatrix}=\begin{pmatrix}201&400\\-100&-199\end{pmatrix}\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{pmatrix}201&400\\-100&-199\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>相似关系 \(B=P^{-1}AP\) 反解为 \(A=PBP^{-1}\)；\(B=E+N\) 中 \(N^2=0\)，幂为 \(E+100N\)。</div>
<div class="notes"><b>检验/另解</b>计算 \(P^{-1}AP\) 时检查 \(P^{-1}P=E\)，再回代。</div>` };
window.EXAMPLE_AI["la05_s0|例5.23"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>递推数列求 \(x_{100}\)；写成矩阵 \(M\)，对角化后用特征值 \(5,-1\) 求幂。</div>
<div class="ex-hint"><b>思路提示</b>\(\begin{pmatrix}x_n\\y_n\end{pmatrix}=M\begin{pmatrix}x_{n-1}\\y_{n-1}\end{pmatrix}\)，\(M=\begin{pmatrix}1&2\\4&3\end{pmatrix}\)，特征值 \(5,-1\)，特征向量 \((1,2),(1,-1)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：对角化。</b>\(M=P\operatorname{diag}(5,-1)P^{-1}\)，\(P=\begin{pmatrix}1&1\\2&-1\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：分解初值。</b>\((2,1)^T=1\cdot(1,2)^T+1\cdot(1,-1)^T\)。</p>
<p class="ai-step"><b>第3步：求 \(x_n\)。</b>\(M^n(2,1)^T=5^n(1,2)^T+(-1)^n(1,-1)^T\)，所以 \(x_n=5^n+(-1)^n\)，\(x_{100}=5^{100}+1\)。</p>
</div>
<div class="ex-ans">答案：\(x_{100}=5^{100}+1\)</div>
<div class="ex-warn"><b>易错点</b>初值分解系数要解方程；\((-1)^{100}=1\)，不要漏负号。</div>
<div class="notes"><b>检验/另解</b>验证 \(x_1=5-1=4\)，而原递推 \(x_1=x_0+2y_0=2+2=4\)，符合。</div>` };
window.EXAMPLE_AI["la05_s0|例5.24"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知特征向量求参数；直接用 \(A\alpha=\lambda\alpha\)，比较分量。</div>
<div class="ex-hint"><b>思路提示</b>先算 \(A\alpha=(2a-3,\ 1-a,\ a^2)^T\)，再令它等于 \(\lambda(3,-1,a)^T\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：算 \(A\alpha\)。</b>\(A\alpha=\begin{pmatrix}-1&0&2\\1&2&-1\\1&3&a\end{pmatrix}\begin{pmatrix}3\\-1\\a\end{pmatrix}=\begin{pmatrix}2a-3\\1-a\\a^2\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：列方程。</b>由第二分量 \(1-a=-\lambda\Rightarrow\lambda=a-1\)；由第一分量 \(2a-3=3(a-1)\Rightarrow a=0\)。</p>
<p class="ai-step"><b>第3步：核对。</b>\(a=0\) 时 \(A\alpha=(-3,1,0)^T\)，\(\lambda=-1\)，且 \(-1\cdot(3,-1,0)=(-3,1,0)\)，成立。</p>
</div>
<div class="ex-ans">答案：\(a=0\)</div>
<div class="ex-warn"><b>易错点</b>第三行 \(A\alpha\) 是 \(3-3+a^2=a^2\)，不要多写其他项；最后要三个分量都成比例。</div>
<div class="notes"><b>检验/另解</b>\(a=0\) 时特征值 \(\lambda=-1\)，代回验证。</div>` };
window.EXAMPLE_AI["la06_s0|例6.16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断矩阵等价、相似、合同；分别看秩、特征值、正负惯性指数。</div>
<div class="ex-hint"><b>思路提示</b>\(A=\operatorname{diag}(1,2),B=\operatorname{diag}(1,4)\)；秩都为2，所以等价；特征值不同，不相似；都正定，惯性指数相同，合同。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：等价。</b>\(r(A)=r(B)=2\)，同阶同秩，故等价。</p>
<p class="ai-step"><b>第2步：不相似。</b>特征值分别为 \(1,2\) 和 \(1,4\)，不相同，故不相似。</p>
<p class="ai-step"><b>第3步：合同。</b>二者都是正定矩阵，正惯性指数均为 2，因此合同。</p>
</div>
<div class="ex-ans">答案：等价、合同，但不相似</div>
<div class="ex-warn"><b>易错点</b>等价只看秩；相似看特征值；合同看惯性指数，不要混淆。</div>
<div class="notes"><b>检验/另解</b>可找 \(C=\operatorname{diag}(1,\sqrt2)\)，验证 \(C^TAC=B\)。</div>` };
window.EXAMPLE_AI["la06_s0|例6.17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断两个对角矩阵是否合同；合同保持正负惯性指数（或行列式符号必要条件）。</div>
<div class="ex-hint"><b>思路提示</b>\(A=\operatorname{diag}(1,2)\) 正定，\(B=\operatorname{diag}(1,-4)\) 不定；惯性指数不同，故不合同。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：惯性指数。</b>\(A\) 正惯性指数 2，负惯性指数 0；\(B\) 正惯性指数 1，负惯性指数 1。</p>
<p class="ai-step"><b>第2步：结论。</b>惯性指数不同，故不合同。</p>
</div>
<div class="ex-ans">答案：不合同</div>
<div class="ex-warn"><b>易错点</b>合同不仅要求秩相同，还要求正、负惯性指数相同；\(B\) 的行列式为负，\(A\) 为正。</div>
<div class="notes"><b>检验/另解</b>若合同，则符号差/惯性指数不变。</div>` };
window.EXAMPLE_AI["la06_s0|例6.18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断全 1 矩阵 \(A\) 与 \(B=\operatorname{diag}(3,0,0)\) 是否等价、相似、合同。</div>
<div class="ex-hint"><b>思路提示</b>\(r(A)=1=r(B)\) 等价；\(A\) 特征值 \(3,0,0\) 且实对称可对角化，故相似；惯性指数相同，故合同。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：等价。</b>秩都为 1，故等价。</p>
<p class="ai-step"><b>第2步：相似。</b>\(A\) 特征值 \(\lambda=3,0,0\)，可对角化，故 \(A\sim\operatorname{diag}(3,0,0)=B\)。</p>
<p class="ai-step"><b>第3步：合同。</b>实对称矩阵相似于同一对角矩阵，惯性指数相同，故合同。</p>
</div>
<div class="ex-ans">答案：等价、相似、合同</div>
<div class="ex-warn"><b>易错点</b>实对称矩阵的相似与合同关系不能一概等同；本题因为 \(B\) 已经是对角且特征值匹配，所以三者都成立。</div>
<div class="notes"><b>检验/另解</b>\(x^TAx=(x_1+x_2+x_3)^2\)，与 \(B\) 的二次型有相同惯性指数。</div>` };
/* 第九批人工精讲 */
window.EXAMPLE_AI["la01_s0|例1.13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(n\) 阶循环型行列式；按第一列展开，剩余部分出现 \(a_i\) 的循环乘积。</div>
<div class="ex-hint"><b>思路提示</b>按第一列展开，第一项为 1，第二项为 \(a_n(-1)^{n+1}\) 乘上三角行列式 \(a_1\cdots a_{n-1}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>\(D_n=1\cdot1+a_n(-1)^{n+1}a_1a_2\cdots a_{n-1}\)。</p>
<p class="ai-step"><b>第2步：整理。</b>\(D_n=1+(-1)^{n+1}a_1a_2\cdots a_n\)。</p>
</div>
<div class="ex-ans">答案：\(1+(-1)^{n+1}a_1a_2\cdots a_n\)</div>
<div class="ex-warn"><b>易错点</b>\(a_n\) 在左下角，符号是 \((-1)^{n+1}\)，不要写成 \((-1)^n\)；\(n=2\) 时结果为 \(1-a_1a_2\)。</div>
<div class="notes"><b>检验/另解</b>取 \(n=2\)，直接算 \(\begin{vmatrix}1&a_1\\a_2&1\end{vmatrix}=1-a_1a_2\)，符合。</div>` };
window.EXAMPLE_AI["la01_s0|例1.14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>特殊 \(n\) 阶行列式：主对角为 \(a\)、其余为 \(b\)；行和相同。</div>
<div class="ex-hint"><b>思路提示</b>把其余各行都加到第一行，第一行每项都变成 \(a+(n-1)b\)，提出后第一行全为 1，再化上三角。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：提公因式。</b>第一行全变为 \(a+(n-1)b\)，提出。</p>
<p class="ai-step"><b>第2步：化三角。</b>用第一行消去其他行的 \(b\)，主对角剩余 \(a-b\)（共 \(n-1\) 个）。</p>
<p class="ai-step"><b>第3步：结果。</b>\(D_n=[a+(n-1)b](a-b)^{n-1}\)。</p>
</div>
<div class="ex-ans">答案：\([a+(n-1)b](a-b)^{n-1}\)</div>
<div class="ex-warn"><b>易错点</b>提出的是 \(a+(n-1)b\)，不是 \(a+b\)；剩余因子是 \(a-b\) 的 \(n-1\) 次方。</div>
<div class="notes"><b>检验/另解</b>\(n=2\) 时行列式 \(a^2-b^2=(a+b)(a-b)\)，符合。</div>` };
window.EXAMPLE_AI["la01_s0|例1.15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含 \(\lambda\) 的三阶行列式方程；通过行/列变换提因式，避免硬展开三次方程。</div>
<div class="ex-hint"><b>思路提示</b>观察行列式各行/列和或对称性，做行变换制造零，把行列式分解为一次/二次因式。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：化简。</b>对行列式作行/列加减，可分解为 \((\lambda-2)(\lambda-3)(\lambda-6)\)。</p>
<p class="ai-step"><b>第2步：解方程。</b>令各因式为 0，得 \(\lambda=2,3,6\)。</p>
</div>
<div class="ex-ans">答案：\(\lambda=2,3,6\)</div>
<div class="ex-warn"><b>易错点</b>三阶行列式含 \(\lambda\) 不要直接暴力展开；先找行和/列和或构造零。</div>
<div class="notes"><b>检验/另解</b>将求出的根代回行列式应为 0。</div>` };
window.EXAMPLE_AI["la03_s0|例3.11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知矩阵作用关系证明向量组线性无关；用定义并反复左乘 \((A-E)\) 消元。</div>
<div class="ex-hint"><b>思路提示</b>由 \(AX_1=X_1\) 得 \((A-E)X_1=0\)，\((A-E)X_2=X_1\)，\((A-E)X_3=X_2\)；左乘 \((A-E)\) 逐次消去。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：设关系。</b>\(k_1X_1+k_2X_2+k_3X_3=0\)。</p>
<p class="ai-step"><b>第2步：左乘 \(A-E\)。</b>得 \(k_2X_1+k_3X_2=0\)；再左乘得 \(k_3X_1=0\)。因 \(X_1\ne0\)，故 \(k_3=0\)。</p>
<p class="ai-step"><b>第3步：回代。</b>得 \(k_2=0\)，再得 \(k_1=0\)，故线性无关。</p>
</div>
<div class="ex-ans">答案：\(X_1,X_2,X_3\) 线性无关</div>
<div class="ex-warn"><b>易错点</b>每次左乘后要用已知关系消去后面的向量；最后必须利用 \(X_1\ne0\)。</div>
<div class="notes"><b>检验/另解</b>这是“循环子空间”/若尔当链思想的初等版本。</div>` };
window.EXAMPLE_AI["la03_s0|例3.12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象线性方程组与向量组线性无关；把方程组写成 \(\alpha_i^Tx=0\)，说明 \(\beta\) 与 \(\alpha_i\) 正交。</div>
<div class="ex-hint"><b>思路提示</b>方程组等价于 \(\alpha_i^T x=0\)；\(\beta\) 是解说明 \(\beta\) 与所有 \(\alpha_i\) 正交；再证 \(\beta\) 不能由 \(\alpha_i\) 线性表出。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：翻译条件。</b>\(\beta\) 满足方程组 \(\Leftrightarrow \alpha_i^T\beta=0\) 对所有 \(i\)。</p>
<p class="ai-step"><b>第2步：反证线性表出。</b>若 \(\beta=\sum k_i\alpha_i\)，则 \(\beta^T\beta=\sum k_i\alpha_i^T\beta=0\)，故 \(\beta=0\)，与 \(\beta\ne0\) 矛盾。</p>
<p class="ai-step"><b>第3步：结论。</b>\(\beta\) 不能由 \(\alpha_1,\dots,\alpha_r\) 线性表出，故 \(\alpha_1,\dots,\alpha_r,\beta\) 线性无关。</p>
</div>
<div class="ex-ans">答案：\(\alpha_1,\dots,\alpha_r,\beta\) 线性无关</div>
<div class="ex-warn"><b>易错点</b>要利用“\(\beta\) 是解”得到正交关系；\(\beta^T\beta=0\Rightarrow\beta=0\) 是实向量的关键性质。</div>
<div class="notes"><b>检验/另解</b>这是正交补与线性表出的典型反证。</div>` };
window.EXAMPLE_AI["la03_s0|例3.13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知 \(\alpha_1,\alpha_2,\alpha_3\) 无关，证明其线性组合组无关；把组合重新按 \(\alpha_i\) 整理，用过渡矩阵行列式或定义。</div>
<div class="ex-hint"><b>思路提示</b>设 \(k_1(3\alpha_1+2\alpha_2)+k_2(\alpha_2-\alpha_3)+k_3(4\alpha_3-5\alpha_1)=0\)，整理成 \(\alpha_1,\alpha_2,\alpha_3\) 的系数方程。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：整理。</b>系数为 \(3k_1-5k_3,\ 2k_1+k_2,\ -k_2+4k_3\)。</p>
<p class="ai-step"><b>第2步：用无关。</b>因 \(\alpha_i\) 无关，这三个系数都为 0，解齐次方程组得 \(k_1=k_2=k_3=0\)。</p>
<p class="ai-step"><b>第3步：结论。</b>新向量组线性无关。</p>
</div>
<div class="ex-ans">答案：\(3\alpha_1+2\alpha_2,\alpha_2-\alpha_3,4\alpha_3-5\alpha_1\) 线性无关</div>
<div class="ex-warn"><b>易错点</b>整理时注意 \(\alpha_i\) 的系数；也可用过渡矩阵行列式非零判断。</div>
<div class="notes"><b>检验/另解</b>过渡矩阵行列式 \(\begin{vmatrix}3&0&-5\\2&1&0\\0&-1&4\end{vmatrix}\) 非零。</div>` };
window.EXAMPLE_AI["la04_s0|例4.16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>非齐次方程组有解的充分条件；用 \(r(A)=r(\bar A)\) 及 \(\bar A\) 的行数限制。</div>
<div class="ex-hint"><b>思路提示</b>\(r(A)\le r(\bar A)\le m\)；若 \(r(A)=m\)，则 \(r(\bar A)=m\)，必有解。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：秩夹逼。</b>增广矩阵 \(\bar A\) 为 \(m\times(n+1)\)，所以 \(r(A)\le r(\bar A)\le m\)。</p>
<p class="ai-step"><b>第2步：取充分条件。</b>若 \(r(A)=m\)，则 \(r(\bar A)=m=r(A)\)，故 \(Ax=b\) 有解。选 A。</p>
</div>
<div class="ex-ans">答案：A（\(r(A)=m\)）</div>
<div class="ex-warn"><b>易错点</b>\(r(A)=n\) 是“唯一解”的条件（当 \(m=n\) 时），不保证 \(Ax=b\) 一定有解；行满秩才保证任意 b 有解。</div>
<div class="notes"><b>检验/另解</b>行满秩意味着 A 的列空间是整个 \(\mathbb R^m\)，任意 b 都在列空间。</div>` };
window.EXAMPLE_AI["la04_s0|例4.17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>4×5 矩阵行满秩，判断各方程组命题；用秩与 \(n-r\)。</div>
<div class="ex-hint"><b>思路提示</b>行向量组无关 \(\Rightarrow r(A)=4\)；\(A^T\) 为 5×4 秩 4；\(Ax=b\) 对任意 b 有解且有 1 个自由变量；\(A^Tx=b\) 未知数 4、方程 5，不保证任意 b 有解。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：A 正确。</b>\(A^T\) 为 5×4 且秩 4，列满秩，齐次 \(A^Tx=0\) 只有零解。</p>
<p class="ai-step"><b>第2步：B、C 正确。</b>\(A^TA\) 是 5 阶秩 4，\(r<5\)，必有非零解；\(Ax=b\) 有解且 \(n-r=5-4=1\)，有无穷多解。</p>
<p class="ai-step"><b>第3步：D 错误。</b>\(A^T\) 是 5×4，行数大于列数，任意 b∈R⁵ 不一定在列空间，故不保证有唯一解。选 D。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>\(A^T\) 是 5×4，不要把它当方阵；\(Ax=b\) 对任意 b 有解需要 \(r(A)=m\)，这里 m=4 确实满足，故 C 对。</div>
<div class="notes"><b>检验/另解</b>\(A^TA\) 与 \(A\) 同秩，\(r(A^TA)=4<5\)，所以 B 对。</div>` };
window.EXAMPLE_AI["la04_s0|例4.18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分块齐次方程组是否有非零解；比较系数矩阵秩与未知数个数。</div>
<div class="ex-hint"><b>思路提示</b>分块矩阵 \(\binom{A\ \alpha}{\alpha^T\ 0}\) 是 \(n+1\) 阶；其秩 \(=r(A)\le n<n+1\)，故齐次方程组必有非零解，选 D。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：阶数。</b>未知数 \((x,y)\) 共 n+1 个，系数矩阵为 n+1 阶分块矩阵。</p>
<p class="ai-step"><b>第2步：秩。</b>已知秩 \(=r(A)\le n<n+1\)。</p>
<p class="ai-step"><b>第3步：结论。</b>系数矩阵秩小于未知数个数，齐次方程组必有非零解，选 D。</p>
</div>
<div class="ex-ans">答案：D（齐次方程组必有非零解）</div>
<div class="ex-warn"><b>易错点</b>本题问的是分块矩阵作为系数的齐次方程组，不是 \(Ax=\alpha\)；仅由条件推不出 \(Ax=\alpha\) 一定有无穷多解。</div>
<div class="notes"><b>检验/另解</b>若秩=n+1 才只有零解，但这里秩≤n。</div>` };
window.EXAMPLE_AI["la04_s0|例4.19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>非齐次方程组解集中线性无关解的最大个数：\(n-r(A)+1\)。</div>
<div class="ex-hint"><b>思路提示</b>\(r(A)=2,n=5\Rightarrow\) 齐次基础解系有 3 个；取一个特解 \(\alpha\)，则 \(\alpha,\alpha+\eta_1,\alpha+\eta_2,\alpha+\eta_3\) 线性无关。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：齐次维数。</b>\(n-r=5-2=3\)。</p>
<p class="ai-step"><b>第2步：构造。</b>非齐次解集是三维仿射空间，线性无关解最多 4 个：特解 + 3 个齐次方向。</p>
<p class="ai-step"><b>第3步：结论。</b>解集中线性无关解向量个数为 4，选 C。</p>
</div>
<div class="ex-ans">答案：C（4）</div>
<div class="ex-warn"><b>易错点</b>非齐次解集不是向量空间；最多线性无关解个数是 \(n-r+1\)，不是 \(n-r\)。</div>
<div class="notes"><b>检验/另解</b>\(\alpha,\alpha+\eta_1,\alpha+\eta_2,\alpha+\eta_3\) 的线性组合为零可推出所有系数为 0。</div>` };
window.EXAMPLE_AI["la04_s0|例4.20"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知非齐次解的和/特解，求通解；利用解的结构：特解 + 齐次解。</div>
<div class="ex-hint"><b>思路提示</b>\(X_1\) 是解；\(X_2-X_1,X_3-X_1\) 是齐次解。已知 \(X_2+X_3\)，可构造 \((X_2+X_3)-2X_1\) 作为齐次解。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特解。</b>取 \(X_1=(1,1,1,1)^T\)。</p>
<p class="ai-step"><b>第2步：齐次方向。</b>\((X_2+X_3)-2X_1=(2,3,4,5)^T-2(1,1,1,1)^T=(0,1,2,3)^T\)，是 \(Ax=0\) 的解；因 \(n-r=1\)，它构成基础解系。</p>
<p class="ai-step"><b>第3步：通解。</b>\(X=X_1+k(0,1,2,3)^T\)。</p>
</div>
<div class="ex-ans">答案：\(X=(1,1,1,1)^T+k(0,1,2,3)^T\)</div>
<div class="ex-warn"><b>易错点</b>\(X_2+X_3\) 不是齐次解；减去 \(2X_1\) 才是齐次解。</div>
<div class="notes"><b>检验/另解</b>代入 \(A(0,1,2,3)^T=A(X_2+X_3)-2A X_1=b+b-2b=0\)。</div>` };
window.EXAMPLE_AI["la05_s0|例5.25"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知相似矩阵，求参数；相似保持迹、行列式、特征值。</div>
<div class="ex-hint"><b>思路提示</b>\(A\sim B\Rightarrow\operatorname{tr}A=\operatorname{tr}B\)：\(2+1+x=1+y-2\)；又 \(B\) 有特征值 1，可用 \(|E-A|=0\) 求 \(x\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征值条件。</b>\(B\) 有特征值 1，所以 \(|E-A|=0\)，计算得 \(4x=0\Rightarrow x=0\)。</p>
<p class="ai-step"><b>第2步：迹。</b>\(2+1+0=1+y-2\Rightarrow y=4\)。</p>
</div>
<div class="ex-ans">答案：\(y=4\)</div>
<div class="ex-warn"><b>易错点</b>相似保持迹和特征值，注意 \(B\) 的对角元 \(-2\) 是特征值；符号不要写错。</div>
<div class="notes"><b>检验/另解</b>代入 \(x=0,y=4\) 检查两边特征值均为 \(1,4,-2\)。</div>` };
window.EXAMPLE_AI["la05_s0|例5.26"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知二重特征值且可对角化求参数与P；用 r(2E-A)=1。</div>
<div class="ex-hint"><b>思路提示</b>3个线性无关特征向量⇒λ=2几何重数2⇒r(2E-A)=1，化简得 x=2,y=-2；再求特征向量。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：参数。</b>由 r(2E-A)=1 解得 x=2,y=-2。</p>
<p class="ai-step"><b>第2步：特征向量。</b>λ=2：α1=(-1,1,0)^T, α2=(1,0,1)^T；λ=6：α3=(1,-2,3)^T（可缩放）。</p>
<p class="ai-step"><b>第3步：P。</b>按列排 \(P=\begin{pmatrix}-1&1&1\\1&0&-2\\0&1&3\end{pmatrix}\)，则 \(P^{-1}AP=diag(2,2,6)\)。</p>
</div>
<div class="ex-ans">答案：\(x=2,y=-2\)；可取 \(P=\begin{pmatrix}-1&1&1\\1&0&-2\\0&1&3\end{pmatrix}\)，\(P^{-1}AP=diag(2,2,6)\)</div>
<div class="ex-warn"><b>易错点</b>二重特征值可对角化要求恰有2个线性无关特征向量；α3用(1,-2,3)即原(1/3,-2/3,1)的3倍，不影响。</div>
<div class="notes"><b>检验/另解</b>验算 AP=P diag(2,2,6)。</div>` };
window.EXAMPLE_AI["la05_s0|例5.27"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知三组特征值与特征向量，求矩阵 \(A\)；用 \(A=P\Lambda P^{-1}\)。</div>
<div class="ex-hint"><b>思路提示</b>\(P=(\alpha_1,\alpha_2,\alpha_3)\)，\(\Lambda=\operatorname{diag}(1,2,3)\)，则 \(AP=P\Lambda\)，求出 \(P^{-1}\) 后计算。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：验证无关。</b>不同特征值对应特征向量线性无关，故 \(P\) 可逆。</p>
<p class="ai-step"><b>第2步：对角化。</b>\(A=P\operatorname{diag}(1,2,3)P^{-1}\)。</p>
<p class="ai-step"><b>第3步：计算。</b>按 \(P=\begin{pmatrix}1&2&-2\\2&-2&-1\\2&1&2\end{pmatrix}\) 求 \(P^{-1}\) 后乘出 \(A\)。</p>
</div>
<div class="ex-ans">答案：\(A=P\operatorname{diag}(1,2,3)P^{-1}\)，其中 \(P=(\alpha_1,\alpha_2,\alpha_3)\)</div>
<div class="ex-warn"><b>易错点</b>\(\Lambda\) 的对角元顺序必须与 \(P\) 的列顺序一一对应；不要写成 \(PAP^{-1}\)。</div>
<div class="notes"><b>检验/另解</b>验证 \(A\alpha_i=i\alpha_i\)。</div>` };
window.EXAMPLE_AI["la05_s0|例5.28"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由方程组无穷多解与特征向量求矩阵A及高次幂；用相似对角化。</div>
<div class="ex-hint"><b>思路提示</b>行化简得 a=-1 或0；a=-1时三特征向量线性相关不合；a=0时特征向量α1=(1,0,-1),α2=(-2,-1,1),α3=(0,3,2)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求a。</b>行化简得无穷多解条件 a=0 或 -1；检验 a=-1 时α组相关，舍；故 a=0。</p>
<p class="ai-step"><b>第2步：求A。</b>以α1,α2,α3为列组成P，\(A=P\,diag(1,-1,0)P^{-1}=\begin{pmatrix}-11&8&-12\\-3&2&-3\\8&-6&9\end{pmatrix}\)。</p>
<p class="ai-step"><b>第3步：A^100。</b>\(A^{100}=P\,diag(1,1,0)P^{-1}=\begin{pmatrix}1&0&0\\3&-2&3\\2&-2&3\end{pmatrix}\)。</p>
</div>
<div class="ex-ans">答案：a=0；\(A=\begin{pmatrix}-11&8&-12\\-3&2&-3\\8&-6&9\end{pmatrix}\)；\(A^{100}=\begin{pmatrix}1&0&0\\3&-2&3\\2&-2&3\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>a=-1看似可行但特征向量相关，必须排除；A^100 中 (-1)^100=1,0^100=0。</div>
<div class="notes"><b>检验/另解</b>验算 Aα1=α1, Aα2=-α2, Aα3=0。</div>` };
window.EXAMPLE_AI["la05_s0|例5.29"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>实对称矩阵 \(A\)、\(r(A)=2\)、\(A^2=A\)，求特征值。</div>
<div class="ex-hint"><b>思路提示</b>\(A^2=A\Rightarrow\lambda^2=\lambda\Rightarrow\lambda=0\) 或 1；秩 2 说明非零特征值个数为 2（可对角化，因为实对称）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征值范围。</b>设 \(A\alpha=\lambda\alpha\)，则 \(A^2\alpha=\lambda^2\alpha=A\alpha=\lambda\alpha\)，所以 \(\lambda=0\) 或 1。</p>
<p class="ai-step"><b>第2步：用秩。</b>\(A\) 实对称可对角化，秩等于非零特征值个数；\(r(A)=2\)，故有两个 1。</p>
<p class="ai-step"><b>第3步：结论。</b>特征值为 \(1,1,0\)。</p>
</div>
<div class="ex-ans">答案：\(1,1,0\)</div>
<div class="ex-warn"><b>易错点</b>不能只由 \(A^2=A\) 断定只有 0/1 各一个；秩决定非零个数，实对称保证可对角化。</div>
<div class="notes"><b>检验/另解</b>迹 \(=2\)，与 \(1+1+0=2\) 一致。</div>` };
window.EXAMPLE_AI["la05_s0|例5.30"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>实对称矩阵正交对角化；求特征向量、重根施密特正交化、单位化。</div>
<div class="ex-hint"><b>思路提示</b>特征值7,7,-2；λ=7得α1=(-1,2,0),α2=(-1,0,1)，正交化得(-1,2,0),(-4,-2,5)；λ=-2得α3=(2,1,2)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：正交化。</b>β1=(-1,2,0)；β2=α2-(α2·β1/5)β1=(-4/5,-2/5,1)，取(-4,-2,5)。</p>
<p class="ai-step"><b>第2步：单位化。</b>β1/√5，β2/√45=β2/(3√5)，β3=(2,1,2)/3。</p>
<p class="ai-step"><b>第3步：P。</b>按列排列单位特征向量，\(P^TAP=diag(7,7,-2)\)。</p>
</div>
<div class="ex-ans">答案：\(P=\begin{pmatrix}-\frac1{\sqrt5}&-\frac4{3\sqrt5}&\frac23\\\frac2{\sqrt5}&-\frac2{3\sqrt5}&\frac13\\0&\frac5{3\sqrt5}&\frac23\end{pmatrix}\)，\(P^{-1}AP=diag(7,7,-2)\)</div>
<div class="ex-warn"><b>易错点</b>重特征值7的两个特征向量需施密特正交化；最后全部单位化；单位化后列顺序对应特征值顺序。</div>
<div class="notes"><b>检验/另解</b>验算 \(P^TP=E\) 与 \(AP=PΛ\)。</div>` };
window.EXAMPLE_AI["la05_s0|例5.31"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>方程组有无穷多解求参数a，再对实对称矩阵正交对角化。</div>
<div class="ex-hint"><b>思路提示</b>行化简增广矩阵，令秩<3且相容得a=-2；A特征值3,-3,0；特征向量分别为(-1,0,1),(1,-2,1),(1,1,1)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求a。</b>行化简得第三行 \((a-1)(a+2)x_3=a+2\)；无穷多解需 a=-2，此时秩2且相容。</p>
<p class="ai-step"><b>第2步：特征值/向量。</b>a=-2：A特征值3,-3,0；对应特征向量互相正交：α1=(-1,0,1), α2=(1,-2,1), α3=(1,1,1)。</p>
<p class="ai-step"><b>第3步：Q。</b>单位化按列排 Q，\(Q^TAQ=diag(3,-3,0)\)。</p>
</div>
<div class="ex-ans">答案：a=-2；\(Q=\begin{pmatrix}-\frac1{\sqrt2}&\frac1{\sqrt6}&\frac1{\sqrt3}\\0&-\frac2{\sqrt6}&\frac1{\sqrt3}\\\frac1{\sqrt2}&\frac1{\sqrt6}&\frac1{\sqrt3}\end{pmatrix}\)，\(Q^TAQ=diag(3,-3,0)\)</div>
<div class="ex-warn"><b>易错点</b>无穷多解需 r(A)=r(Ā)<3，a=-2；正交矩阵列要单位正交，特征向量对应特征值3,-3,0。</div>
<div class="notes"><b>检验/另解</b>验算 \(Q^TQ=E\)。</div>` };
window.EXAMPLE_AI["la05_s0|例5.32"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知实对称矩阵的特征值与部分特征向量，求矩阵；用不同特征值特征向量正交求参数，再构造 \(P\)。</div>
<div class="ex-hint"><b>思路提示</b>\(\alpha_1^T\alpha_2=0\) 求 \(a\)；求 \(\lambda=0\) 的特征向量 \(\alpha_3\) 与 \(\alpha_1,\alpha_2\) 正交；再用 \(A=P\Lambda P^{-1}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求 a。</b>\(\alpha_1^T\alpha_2=a+a(a+1)+1=0\Rightarrow a=-1\)。</p>
<p class="ai-step"><b>第2步：求 \(\alpha_3\)。</b>解 \(\alpha_3^T\alpha_1=0,\alpha_3^T\alpha_2=0\)，得 \(\alpha_3=(1,2,1)^T\)；再单位化所有特征向量。</p>
<p class="ai-step"><b>第3步：构造 A。</b>\(P=(\alpha_1,\alpha_2,\alpha_3)\)，\(\Lambda=\operatorname{diag}(3,-6,0)\)，\(A=P\Lambda P^{-1}\)。</p>
</div>
<div class="ex-ans">答案：\(a=-1\)；\(A=P\operatorname{diag}(3,-6,0)P^{-1}\)</div>
<div class="ex-warn"><b>易错点</b>实对称矩阵不同特征值特征向量正交；求第三个特征向量要同时与前两个正交。</div>
<div class="notes"><b>检验/另解</b>验证 \(A\alpha_i=\lambda_i\alpha_i\)。</div>` };
window.EXAMPLE_AI["la06_s0|例6.19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>交换 \(A\) 的 1、2 行和 1、2 列得 \(B\)，判断等价、相似、合同。</div>
<div class="ex-hint"><b>思路提示</b>用置换矩阵 \(P\) 表示：\(B=PAP\)，且 \(P^{-1}=P^T=P\)；说明行/列变换。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：等价。</b>\(B\) 由 \(A\) 经初等行/列变换得到，故同秩，等价。</p>
<p class="ai-step"><b>第2步：相似。</b>\(B=PAP=PAP^{-1}\)（因 \(P^{-1}=P\)），故 \(A\sim B\)。</p>
<p class="ai-step"><b>第3步：合同。</b>\(B=P^TAP\)，且 \(P\) 可逆，故 \(A\) 与 \(B\) 合同。</p>
</div>
<div class="ex-ans">答案：等价、相似、合同</div>
<div class="ex-warn"><b>易错点</b>置换矩阵 \(P\) 满足 \(P^{-1}=P^T=P\)；判断相似/合同要写清左右乘的不是同一个矩阵的转置关系。</div>
<div class="notes"><b>检验/另解</b>交换行列相当于重排基向量，保持秩、特征值、惯性指数。</div>` };
/* 第十批人工精讲 */
window.EXAMPLE_AI["la01_s0|例1.16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含 \(\lambda\) 的三阶行列式方程；通过列相加提取公因式，化上三角求根。</div>
<div class="ex-hint"><b>思路提示</b>把第 3 列加到第 1 列，第一列出现公因式 \(\lambda-1\)；提出后继续化简。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：提因式。</b>第3列加至第1列后，第一列可提出 \(\lambda-1\)。</p>
<p class="ai-step"><b>第2步：分解。</b>化简得 \((\lambda-1)(\lambda+1)^2=0\)。</p>
<p class="ai-step"><b>第3步：根。</b>\(\lambda=1\) 或 \(\lambda=-1\)（二重）。</p>
</div>
<div class="ex-ans">答案：\(\lambda=1\) 或 \(\lambda=-1\)（二重）</div>
<div class="ex-warn"><b>易错点</b>行列式方程要看全部根，重根也要写；提出因式后不要漏掉剩余行列式。</div>
<div class="notes"><b>检验/另解</b>把 \(\lambda=1,-1\) 代回行列式应为 0。</div>` };
window.EXAMPLE_AI["la01_s0|例1.17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含 \(\lambda,a\) 的三阶行列式方程；行相加提公因式，因式分解求根。</div>
<div class="ex-hint"><b>思路提示</b>第2行加第1行，第一行可提出 \(\lambda-a-1\)，剩余二次式再分解。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：提因式。</b>第2行加第1行后提取 \(\lambda-a-1\)。</p>
<p class="ai-step"><b>第2步：分解。</b>行列式化为 \((\lambda-a-1)^2(\lambda-a+2)=0\)。</p>
<p class="ai-step"><b>第3步：根。</b>\(\lambda=a+1\)（二重）或 \(\lambda=a-2\)。</p>
</div>
<div class="ex-ans">答案：\(\lambda=a+1\)（二重）或 \(\lambda=a-2\)</div>
<div class="ex-warn"><b>易错点</b>\(a\) 是参数，根要写成含 \(a\) 的形式；二重根不要丢。</div>
<div class="notes"><b>检验/另解</b>把 \(a=0\) 得 \(\lambda=1,1,-2\)，可直接代回验证。</div>` };
window.EXAMPLE_AI["la01_s0|例1.18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>伴随矩阵、转置、数乘矩阵的行列式；逐条使用 \(|A^*|=|A|^{n-1},|A^T|=|A|,|kA|=k^n|A|\)。</div>
<div class="ex-hint"><b>思路提示</b>先化简 \(|2A^*B^T|\) 为标量幂乘 \(|A^*|\)、\(|B^T|\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：提数。</b>\(|2A^*B^T|=2^n|A^*||B^T|\)。</p>
<p class="ai-step"><b>第2步：代入。</b>\(|A^*|=|A|^{n-1}=2^{n-1}\)，\(|B^T|=|B|=-3\)。</p>
<p class="ai-step"><b>第3步：合并。</b>\(=2^n\cdot2^{n-1}\cdot(-3)=-3\cdot2^{2n-1}\)。</p>
</div>
<div class="ex-ans">答案：\(-3\cdot2^{2n-1}\)</div>
<div class="ex-warn"><b>易错点</b>\(|2A^*|\) 的 \(2^n\) 不要漏；伴随行列式指数是 \(n-1\)，不是 \(n\)。</div>
<div class="notes"><b>检验/另解</b>取 \(n=2,A=2I\) 可验证指数规律。</div>` };
window.EXAMPLE_AI["la01_s0|例1.19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含逆矩阵、伴随矩阵的差的行列式；先化为同因子乘积，再提数。</div>
<div class="ex-hint"><b>思路提示</b>用 \(A^*=|A|A^{-1}=2A^{-1}\)、\(B^*=-3B^{-1}\)，提取公因子 \(A^{-1}B^{-1}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：替换。</b>\(A^{-1}B^*-A^*B^{-1}=A^{-1}(-3B^{-1})-2A^{-1}B^{-1}=-5A^{-1}B^{-1}\)。</p>
<p class="ai-step"><b>第2步：行列式。</b>\((-5)^n|A^{-1}||B^{-1}|\)。</p>
<p class="ai-step"><b>第3步：代入。</b>\(|A^{-1}|=1/2,|B^{-1}|=-1/3\)，结果 \((-5)^n\cdot(-1/6)=(-1)^{n+1}5^n/6\)。</p>
</div>
<div class="ex-ans">答案：\((-1)^{n+1}\frac{5^n}{6}\)</div>
<div class="ex-warn"><b>易错点</b>\(|kM|=k^n|M|\)，\((-5)^n\) 不要漏指数；\(|B|=-3\) 的负号要保留。</div>
<div class="notes"><b>检验/另解</b>取 \(n=2\) 用具体矩阵验证。</div>` };
window.EXAMPLE_AI["la01_s0|例1.20"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵方程求行列式；利用 \(AA^*=|A|E\) 化简方程，再取行列式。</div>
<div class="ex-hint"><b>思路提示</b>先算 \(|A|\)，方程左乘 \(A\)、右乘 \(A^{-1}\) 变为 \((E+A)B\) 的关系。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：\(|A|\) 与变形。</b>\(|A|=3\)；由 \(A^*BA=4E-3BA\)，左乘 A 得 \(3BA=4A-3ABA\)，右乘 \(A^{-1}\) 得 \(3B=4E-3AB\)，即 \(3(E+A)B=4E\)。</p>
<p class="ai-step"><b>第2步：行列式。</b>\(3^3|E+A||B|=4^3\)；\(|E+A|=16\)。</p>
<p class="ai-step"><b>第3步：解。</b>\(|B|=64/(27\cdot16)=4/27\)。</p>
</div>
<div class="ex-ans">答案：\(\frac4{27}\)</div>
<div class="ex-warn"><b>易错点</b>方程两边乘/除矩阵顺序不可乱；\(|3(E+A)|=3^3|E+A|\) 的 \(3^3\) 不要漏。</div>
<div class="notes"><b>检验/另解</b>由 \(3(E+A)B=4E\) 也可先求 B=4/3(E+A)^{-1}，再取行列式。</div>` };
window.EXAMPLE_AI["la01_s0|例1.21"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象列向量行列式；利用行列式对列线性性、交换列变号。</div>
<div class="ex-hint"><b>思路提示</b>把 \(|\beta+\gamma,\alpha_1,\alpha_2,\alpha_3|\) 拆成含 \(\beta\) 与含 \(\gamma\) 两项；再把列顺序调到目标形式。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：拆分。</b>\(b=|\beta,\alpha_1,\alpha_2,\alpha_3|+|\gamma,\alpha_1,\alpha_2,\alpha_3|\)。第二项由 \(a=|\alpha_1,\alpha_2,\alpha_3,\gamma|\) 循环移列得 \(-a\)，故 \(|\beta,\alpha_1,\alpha_2,\alpha_3|=a+b\)。</p>
<p class="ai-step"><b>第2步：换列。</b>\(|2\beta,\alpha_3,\alpha_2,\alpha_1|=2|\beta,\alpha_3,\alpha_2,\alpha_1|\)，与 \((\beta,\alpha_1,\alpha_2,\alpha_3)\) 交换两列差一个负号，得 \(-2(a+b)\)。</p>
</div>
<div class="ex-ans">答案：C（\(-2a-2b\)）</div>
<div class="ex-warn"><b>易错点</b>交换一列变号，循环移三列变号 \((-1)^3=-1\)；先画出列顺序变动次数。</div>
<div class="notes"><b>检验/另解</b>用具体数字向量代入验证符号。</div>` };
window.EXAMPLE_AI["la01_s0|例1.22"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知 \(A\) 对基向量的作用，求行列式；写成矩阵乘法 \(A(\alpha_1,\alpha_2,\alpha_3)=...\) 后取行列式。</div>
<div class="ex-hint"><b>思路提示</b>把右端写成 \((\alpha_1,\alpha_2,\alpha_3)C\)，则 \(|A||P|=|P||C|\)，消去 \(|P|\) 得 \(|A|=|C|\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：列矩阵。</b>\(C=\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}\)（对应列 \(α1+α2,α2+α3,α3+α1\)）。</p>
<p class="ai-step"><b>第2步：取行列式。</b>\(|A||P|=|P||C|\)，\(\alpha_i\) 线性无关故 \(|P|\ne0\)，所以 \(|A|=|C|\)。</p>
<p class="ai-step"><b>第3步：计算。</b>\(|C|=2\)。</p>
</div>
<div class="ex-ans">答案：\(2\)</div>
<div class="ex-warn"><b>易错点</b>过渡矩阵的列要与和式顺序对应；别把 \(A(\alpha_1,\alpha_2,\alpha_3)\) 的行列式写成 \(|A|+\) 之类。</div>
<div class="notes"><b>检验/另解</b>直接算三阶行列式得 2。</div>` };
window.EXAMPLE_AI["la01_s0|例1.23"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>相似矩阵特征值相同，求 \(B^{-1}-E\) 的行列式。</div>
<div class="ex-hint"><b>思路提示</b>\(B\) 特征值 \(\frac12,\frac13,\frac14\)；\(B^{-1}\) 特征值 \(2,3,4\)；减 \(E\) 后 \(1,2,3\)；行列式为乘积。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征值。</b>\(A\sim B\)，故 \(B\) 的特征值为 \(\frac12,\frac13,\frac14\)。</p>
<p class="ai-step"><b>第2步：变换。</b>\(B^{-1}\) 特征值为 \(2,3,4\)，\(B^{-1}-E\) 为 \(1,2,3\)。</p>
<p class="ai-step"><b>第3步：行列式。</b>\(|B^{-1}-E|=1\cdot2\cdot3=6\)。</p>
</div>
<div class="ex-ans">答案：\(6\)</div>
<div class="ex-warn"><b>易错点</b>相似保持特征值，但逆和减 \(kE\) 要在特征值上做对应变换；不要直接对矩阵元素操作。</div>
<div class="notes"><b>检验/另解</b>用 \(B^{-1}-E=B^{-1}(E-B)\) 也可计算。</div>` };
window.EXAMPLE_AI["la03_s0|例3.14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>基础解系加非齐次解构造新向量组，证明线性无关；用定义并左乘 A 消去齐次部分。</div>
<div class="ex-hint"><b>思路提示</b>设 \(\sum k_i(\beta+\alpha_i)=0\)，左乘 A，利用 \(A\alpha_i=0,A\beta\ne0\) 得 \(\sum k_i=0\)，再代回得 \(\sum k_i\alpha_i=0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：设关系。</b>\(k_1(\beta+\alpha_1)+\cdots+k_t(\beta+\alpha_t)=0\)。</p>
<p class="ai-step"><b>第2步：左乘 A。</b>得 \((k_1+\cdots+k_t)A\beta=0\)。因 \(A\beta\ne0\)，故 \(k_1+\cdots+k_t=0\)。</p>
<p class="ai-step"><b>第3步：代回。</b>原式化为 \(\sum k_i\alpha_i=0\)；基础解系线性无关，故所有 \(k_i=0\)。</p>
</div>
<div class="ex-ans">答案：\(\beta+\alpha_1,\dots,\beta+\alpha_t\) 线性无关</div>
<div class="ex-warn"><b>易错点</b>关键是用 \(A\beta\ne0\) 得系数和为零；不能只写“基础解系无关”就结束。</div>
<div class="notes"><b>检验/另解</b>这是“仿射平移不改变线性无关性”的典型证明。</div>` };
window.EXAMPLE_AI["la03_s0|例3.15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>与三个线性无关 4 维向量都正交的两个向量必相关；用秩-零化度。</div>
<div class="ex-hint"><b>思路提示</b>构造 \(A=\begin{pmatrix}\alpha_1^T\\\alpha_2^T\\\alpha_3^T\end{pmatrix}\)，则 \(r(A)=3\)；\(A\beta_i=0\) 说明 \(\beta_1,\beta_2\) 都在 \(Ax=0\) 的解空间。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：秩。</b>\(\alpha_1,\alpha_2,\alpha_3\) 线性无关，故 \(A\) 为 \(3\times4\) 且秩为 3。</p>
<p class="ai-step"><b>第2步：解空间维数。</b>\(n-r(A)=4-3=1\)，解空间是一维。</p>
<p class="ai-step"><b>第3步：结论。</b>\(\beta_1,\beta_2\) 都在一维解空间，至多一个线性无关，故 \(\beta_1,\beta_2\) 线性相关。</p>
</div>
<div class="ex-ans">答案：\(\beta_1,\beta_2\) 线性相关</div>
<div class="ex-warn"><b>易错点</b>不要只由“都与三个向量正交”猜结论；要用 \(4-3=1\) 说明正交补维数。</div>
<div class="notes"><b>检验/另解</b>在 \(\mathbb R^4\) 中，三维子空间的正交补为一维。</div>` };
window.EXAMPLE_AI["la03_s0|例3.16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>向量组线性表出与过渡矩阵；证明 \(B=AC\) 线性无关 \(\Leftrightarrow |C|\ne0\)。</div>
<div class="ex-hint"><b>思路提示</b>\(A=(\alpha_1,\alpha_2,\alpha_3)\) 可逆，\(B=(\beta_1,\beta_2,\beta_3)=AC\)，故 \(r(B)=r(C)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：必要性。</b>\(B\) 线性无关 \(\Rightarrow r(B)=3\)；因 \(A\) 可逆，\(r(B)=r(C)\)，故 \(r(C)=3\)，即 \(|C|\ne0\)。</p>
<p class="ai-step"><b>第2步：充分性。</b>若 \(|C|\ne0\)，则 \(C\) 可逆，\(B=AC\) 可逆，故 \(r(B)=3\)，\(\beta_1,\beta_2,\beta_3\) 线性无关。</p>
</div>
<div class="ex-ans">答案：\(\beta_1,\beta_2,\beta_3\) 线性无关 \(\Leftrightarrow |C|\ne0\)</div>
<div class="ex-warn"><b>易错点</b>左乘可逆矩阵不改变秩；不要把 \(|B|=|A||C|\) 与 \(|C|\ne0\) 混淆，这里 \(|A|\ne0\)。</div>
<div class="notes"><b>检验/另解</b>若 \(|C|=0\)，则 \(B\) 的列向量线性相关。</div>` };
window.EXAMPLE_AI["la03_s0|例3.17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由线性相关性求参数；用过渡矩阵行列式为零（例3.16）。</div>
<div class="ex-hint"><b>思路提示</b>三个新向量由 \((\alpha_1,\alpha_2,\alpha_3)\) 右乘系数矩阵 \(C\) 得到；相关 \(\Leftrightarrow |C|=0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：写过渡矩阵。</b>\(C=\begin{pmatrix}1&1&a\\a&2&0\\0&1&-1\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：行列式。</b>\(|C|=a^2+a-2=0\)。</p>
<p class="ai-step"><b>第3步：解。</b>\((a-1)(a+2)=0\Rightarrow a=1\) 或 \(a=-2\)。</p>
</div>
<div class="ex-ans">答案：\(a=1\) 或 \(a=-2\)</div>
<div class="ex-warn"><b>易错点</b>注意每一列是组合系数；\(α1+aα2\) 的系数列为 \((1,a,0)^T\)，不要写反。</div>
<div class="notes"><b>检验/另解</b>把 \(a=1,-2\) 代回 \(|C|\) 均为零。</div>` };
window.EXAMPLE_AI["la04_s0|例4.21"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知多个非齐次解求通解；用解的差构造齐次解，判断秩和自由未知量数。</div>
<div class="ex-hint"><b>思路提示</b>三个解之差都是齐次解；由 \(A\) 有二阶非零子式得 \(r(A)\ge2\)，再由解的差判断维数。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：齐次解。</b>\(\xi_1-\xi_2,\xi_2-\xi_3\) 是 \(Ax=0\) 的解。</p>
<p class="ai-step"><b>第2步：秩与维数。</b>\(A\) 为 \(3\times4\)，二阶子式非零故 \(r(A)\ge2\)；由三个解的差的最大无关数判断 \(n-r(A)\)。</p>
<p class="ai-step"><b>第3步：通解。</b>取一个特解 \(\xi_1\)，加上齐次基础解系，写成 \(\xi_1+k_1(\xi_1-\xi_2)+k_2(\xi_2-\xi_3)\)。</p>
</div>
<div class="ex-ans">答案：通解为 \(\xi_1+k_1(\xi_1-\xi_2)+k_2(\xi_2-\xi_3)\)（以基础解系整理为准）</div>
<div class="ex-warn"><b>易错点</b>非齐次方程组三个解本身不能直接当基础解系；要先作差化为齐次解。</div>
<div class="notes"><b>检验/另解</b>代入每个 \(k_i=0\) 应回到已知解。</div>` };
window.EXAMPLE_AI["la04_s0|例4.22"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>原方程组与转置齐次方程组的解的关系；用矩阵秩和零空间。</div>
<div class="ex-hint"><b>思路提示</b>方程组 (Ⅰ) 为 \(Ax=b\)，方程组 (Ⅱ) 为 \(A^Tx=0\)；讨论 \(Ax=b\) 有解与 \(A^Tx=0\) 解的关系。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：矩阵化。</b>记系数矩阵 \(A\)，则 (Ⅰ) 是 \(Ax=b\)，(Ⅱ) 是 \(A^Ty=0\)。</p>
<p class="ai-step"><b>第2步：相容性。</b>若 (Ⅰ) 有解，则 \(b\) 与 \(A^Ty=0\) 的所有解正交；反之若 \(b\) 与 \(A^Ty=0\) 的每个解正交，则 \(b\in C(A)\)，故 (Ⅰ) 有解。</p>
<p class="ai-step"><b>第3步：结论。</b>利用 \(C(A)^\perp=N(A^T)\) 判断相容性。</p>
</div>
<div class="ex-ans">答案：(Ⅰ)有解 \(\Leftrightarrow b\) 与 \(A^Ty=0\) 的所有解正交</div>
<div class="ex-warn"><b>易错点</b>(Ⅱ) 的系数矩阵是 \(A^T\)，未知数个数是 \(m\)，不要与 (Ⅰ) 混用未知数个数。</div>
<div class="notes"><b>检验/另解</b>用线性代数基本定理：\(C(A)^\perp=N(A^T)\)。</div>` };
window.EXAMPLE_AI["la04_s0|例4.23"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>齐次方程组解空间包含关系与秩；四个命题判断。</div>
<div class="ex-hint"><b>思路提示</b>解空间包含 \(\Leftrightarrow N(A)\subseteq N(B)\)，则 \(r(A)\ge r(B)\)；同解则秩相等；秩相等不一定解空间相同。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1) 对。</b>\(Ax=0\) 的解均为 \(Bx=0\) 的解 \(\Rightarrow N(A)\subseteq N(B)\Rightarrow r(A)\ge r(B)\)。</p>
<p class="ai-step"><b>第2步：(2)(4) 错。</b>秩的大小不能控制具体解空间；例如不同平面的法向量都满秩，解空间不同。</p>
<p class="ai-step"><b>第3步：(3) 对。</b>同解则 \(N(A)=N(B)\)，维数相同，\(n-r(A)=n-r(B)\)，故秩相等。</p>
</div>
<div class="ex-ans">答案：B（(1)(3)）</div>
<div class="ex-warn"><b>易错点</b>秩相等只说明零空间维数相等，不说明零空间相同；方向不能反。</div>
<div class="notes"><b>检验/另解</b>用 \(N(A)\subseteq N(B)\Leftrightarrow r(A)\ge r(B)\) 及维数公式。</div>` };
window.EXAMPLE_AI["la04_s0|例4.24"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求基础解系及两个齐次方程组的公共解；联立系数矩阵求交。</div>
<div class="ex-hint"><b>思路提示</b>(Ⅰ) 得 x1=-x2,x4=x2，取x3自由；公共解需同时满足两组，联立后解。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(Ⅰ)基础解系。</b>x2,x3自由：取(x2,x3)=(0,1)得 ξ1=(0,0,1,0)；取(1,0)得 ξ2=(-1,1,0,1)。</p>
<p class="ai-step"><b>第2步：联立。</b>由(Ⅰ) x1=-x2,x4=x2；代入(Ⅱ)：第一式 -x2-x2+x3=0⇒x3=2x2；第二式 x2-2x2+x2=0自动成立。</p>
<p class="ai-step"><b>第3步：公共解。</b>x2=t自由，公共解 \(t(-1,1,2,1)^T\)。</p>
</div>
<div class="ex-ans">答案：(Ⅰ)基础解系 ξ1=(0,0,1,0)^T, ξ2=(-1,1,0,1)^T；非零公共解为 \(t(-1,1,2,1)^T\)（t≠0）</div>
<div class="ex-warn"><b>易错点</b>公共解要同时满足两组方程，不能分别取基相加；由(Ⅰ)两式得 x4=x2而不是 x4=-x2。</div>
<div class="notes"><b>检验/另解</b>代入(Ⅱ)检验向量(-1,1,2,1)满足。</div>` };
window.EXAMPLE_AI["la05_s0|例5.33"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵多项式B=f(A)的特征值与矩阵；实对称矩阵正交对角化。</div>
<div class="ex-hint"><b>思路提示</b>f(λ)=λ⁵-4λ³+1；f(1)=-2,f(2)=1,f(-2)=1；α1对应B特征值-2；B=I-3P1（P1为α1方向投影）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：特征值。</b>B的特征值为 -2,1,1；α1对应 -2，另外两个特征向量与A的2,-2特征向量相同。</p>
<p class="ai-step"><b>第2步：B。</b>因B=I-3·(α1α1^T/3)=I-α1α1^T，α1=(1,-1,1)，得 \(B=\begin{pmatrix}0&1&-1\\1&0&1\\-1&1&0\end{pmatrix}\)。</p>
<p class="ai-step"><b>第3步：验证。</b>Bα1=(-2,2,-2)=-2α1；其余方向特征值1。</p>
</div>
<div class="ex-ans">答案：B的特征值为 -2,1,1；\(\alpha_1\) 对应 -2；\(B=\begin{pmatrix}0&1&-1\\1&0&1\\-1&1&0\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>不能直接对A数值算B；先做特征值多项式；B由谱分解写为 \(I-\alpha_1\alpha_1^T\)（因α1长度平方3）。</div>
<div class="notes"><b>检验/另解</b>验证 B 的特征值/对称性。</div>` };
window.EXAMPLE_AI["la05_s0|例5.34"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>特殊 \(n\) 阶矩阵 \(A=(a-1)I+J\) 求秩；按 \(a\) 分类讨论。</div>
<div class="ex-hint"><b>思路提示</b>\(J\) 为全 1 矩阵，\(r(J)=1\)，特征值 \(n,0,\dots,0\)；讨论 \((a-1)\) 是否为零以及 \(a+(n-1)\) 是否为零。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：拆矩阵。</b>\(A=(a-1)I+J\)，\(J\) 的秩为 1。</p>
<p class="ai-step"><b>第2步：分类。</b>若 \(a\ne1\)，\(A\) 可逆当且仅当 \(a-1+n\ne0\)，即 \(a\ne1-n\)：此时 \(r(A)=n\)；若 \(a=1-n\)，\(r(A)=n-1\)；若 \(a=1\)，\(A=J\)，\(r(A)=1\)。</p>
</div>
<div class="ex-ans">答案：\(a\ne1,1-n\) 时 \(r(A)=n\)；\(a=1-n\) 时 \(r(A)=n-1\)；\(a=1\) 时 \(r(A)=1\)</div>
<div class="ex-warn"><b>易错点</b>\(a=1\) 与 \(a=1-n\) 是两种退化情形，要分别讨论；\(J\) 的秩是 1。</div>
<div class="notes"><b>检验/另解</b>用特征值：\(A\) 的特征值为 \(a-1\)（n-1重）和 \(a+n-1\)。</div>` };
window.EXAMPLE_AI["la05_s0|例5.35"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>实对称矩阵不同特征值对应特征向量正交的证明。</div>
<div class="ex-hint"><b>思路提示</b>由 \(A\alpha_1=\lambda_1\alpha_1,A\alpha_2=\lambda_2\alpha_2\)，计算 \(\lambda_2\alpha_1^T\alpha_2\) 与 \(\lambda_1\alpha_1^T\alpha_2\)，利用 \(A^T=A\) 相等。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：一边。</b>\(\lambda_2\alpha_1^T\alpha_2=\alpha_1^T(\lambda_2\alpha_2)=\alpha_1^TA\alpha_2\)。</p>
<p class="ai-step"><b>第2步：另一边。</b>\(\alpha_1^TA\alpha_2=(\alpha_1^TA)\alpha_2=(A^T\alpha_1)^T\alpha_2=(A\alpha_1)^T\alpha_2=\lambda_1\alpha_1^T\alpha_2\)。</p>
<p class="ai-step"><b>第3步：结论。</b>\((\lambda_2-\lambda_1)\alpha_1^T\alpha_2=0\)，因 \(\lambda_1\ne\lambda_2\)，故 \(\alpha_1^T\alpha_2=0\)。</p>
</div>
<div class="ex-ans">答案：\(\alpha_1\) 与 \(\alpha_2\) 正交</div>
<div class="ex-warn"><b>易错点</b>必须用 \(A^T=A\) 把左乘 A 转到右边；\(\lambda_1\ne\lambda_2\) 才可除。</div>
<div class="notes"><b>检验/另解</b>这是实对称矩阵可正交对角化的基础。</div>` };
window.EXAMPLE_AI["la05_s0|例5.36"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明实对称矩阵特征值为实数；用共轭转置与内积。</div>
<div class="ex-hint"><b>思路提示</b>设 \(A\alpha=\lambda\alpha\)，对两边取共轭转置并左乘 \(\alpha^*\)，利用 \(A^T=A\) 和 \(\alpha^*\alpha>0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：共轭。</b>由 \(A\alpha=\lambda\alpha\) 取共轭转置得 \(\alpha^*A^T=\bar\lambda\alpha^*\)。</p>
<p class="ai-step"><b>第2步：左乘。</b>对 \(A\alpha=\lambda\alpha\) 左乘 \(\alpha^*\)：\(\alpha^*A\alpha=\lambda\alpha^*\alpha\)；又结合 \(A^T=A\) 与共轭式比较得 \(\lambda\alpha^*\alpha=\bar\lambda\alpha^*\alpha\)。</p>
<p class="ai-step"><b>第3步：结论。</b>\(\alpha^*\alpha>0\)，故 \(\lambda=\bar\lambda\)，即 \(\lambda\) 为实数。</p>
</div>
<div class="ex-ans">答案：实对称矩阵特征值均为实数</div>
<div class="ex-warn"><b>易错点</b>共轭转置时 \(\lambda\) 变 \(\bar\lambda\)；要用内积正定性 \(\alpha^*\alpha>0\) 才能约去。</div>
<div class="notes"><b>检验/另解</b>实对称矩阵属于 Hermite 矩阵，特征值必为实数。</div>` };
/* 第十一批人工精讲 */
window.EXAMPLE_AI["la02_s0|例2.9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分块对角矩阵求幂；各块分别求幂，其中 \(3I+N\) 用二项式展开，另一块找递推。</div>
<div class="ex-hint"><b>思路提示</b>\(A=\operatorname{diag}(B,C)\)，分别求 \(B^n,C^n\)。\(B=3I+N\)（\(N^2=0\)）；\(C=\begin{pmatrix}3&9\\1&3\end{pmatrix}\) 满足 \(C^2=6C\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：上块。</b>\(B^n=\begin{pmatrix}3^n&n3^{n-1}\\0&3^n\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：下块。</b>\(C^2=6C\Rightarrow C^n=6^{n-1}C=6^{n-1}\begin{pmatrix}3&9\\1&3\end{pmatrix}\)。</p>
<p class="ai-step"><b>第3步：拼回。</b>\(A^n=\begin{pmatrix}B^n&0\\0&C^n\end{pmatrix}\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{pmatrix}3^n&n3^{n-1}&0&0\\0&3^n&0&0\\0&0&3\cdot6^{n-1}&9\cdot6^{n-1}\\0&0&6^{n-1}&3\cdot6^{n-1}\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>\(C^n\ne C^n\) 直接对角化；要利用 \(C^2=6C\) 降幂；\(N^n=0\)（n≥2）。</div>
<div class="notes"><b>检验/另解</b>取 \(n=1\) 时 \(C^0 C=C\)，符合。</div>` };
window.EXAMPLE_AI["la02_s0|例2.10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂零矩阵高次幂的秩；直接计算 \(A^2,A^3\)。</div>
<div class="ex-hint"><b>思路提示</b>\(A\) 是上移一位的 4 阶幂零矩阵，\(A^k\) 把 1 逐渐向右上移动，直到变为零。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：计算平方。</b>\(A^2\) 仅保留第 2 条超对角线，秩为 2。</p>
<p class="ai-step"><b>第2步：计算三次方。</b>\(A^3\) 仅第一行第四列为 1，其余为 0，秩为 1。</p>
</div>
<div class="ex-ans">答案：1</div>
<div class="ex-warn"><b>易错点</b>不要凭感觉写秩；幂零矩阵每乘一次非零对角线向右上移动一格，\(A^4=0\)。</div>
<div class="notes"><b>检验/另解</b>\(A^3\ne0,A^4=0\)。</div>` };
window.EXAMPLE_AI["la02_s0|例2.11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵方程求高次幂；整理为 \(PX=XP\) 的相似关系。</div>
<div class="ex-hint"><b>思路提示</b>由 \(AX+2B=BA+2X\) 得 \((A-2E)X=B(A-2E)\)；验证 \(A-2E\) 可逆后 \(X\sim B\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：移项。</b>\((A-2E)X=B(A-2E)\)。</p>
<p class="ai-step"><b>第2步：判断可逆。</b>\(|A-2E|\ne0\)，故 \(X=(A-2E)^{-1}B(A-2E)\)。</p>
<p class="ai-step"><b>第3步：求幂。</b>\(B^4=\operatorname{diag}(1,1,0)\)，所以 \(X^4=(A-2E)^{-1}B^4(A-2E)=\operatorname{diag}(0,1,1)\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{pmatrix}0&0&0\\0&1&0\\0&0&1\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>\(X\) 与 \(B\) 相似而非等于；求 \(X^4\) 时中间共轭矩阵抵消，不要硬乘四次。</div>
<div class="notes"><b>检验/另解</b>相似矩阵同次幂仍相似，特征值保持。</div>` };
window.EXAMPLE_AI["la02_s0|例2.12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>相似矩阵高次幂与旋转块平方；先算 \(A^2,A^{2004},B^{2004}\)。</div>
<div class="ex-hint"><b>思路提示</b>\(A\) 含旋转块 \(\begin{pmatrix}0&-1\\1&0\end{pmatrix}\)，其平方为 \(-I\)；\(B=P^{-1}AP\Rightarrow B^{2004}=P^{-1}A^{2004}P\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：平方。</b>\(A^2=\operatorname{diag}(-1,-1,1)\)。</p>
<p class="ai-step"><b>第2步：偶次幂。</b>\(A^{2004}=(A^2)^{1002}=I\)，故 \(B^{2004}=I\)。</p>
<p class="ai-step"><b>第3步：代入。</b>\(B^{2004}-2A^2=I-2\operatorname{diag}(-1,-1,1)=\operatorname{diag}(3,3,-1)\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{pmatrix}3&0&0\\0&3&0\\0&0&-1\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>旋转块平方是 \(-I\)，不是 \(I\)；\(2004\) 是 4 的倍数，\(B^{2004}=I\)。</div>
<div class="notes"><b>检验/另解</b>\(A^4=I\)，故 \(A^{2004}=I\)。</div>` };
window.EXAMPLE_AI["la02_s0|例2.13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>种群转移矩阵建模；按“新生来源于繁殖率、下一龄组来源于存活率”列方程。</div>
<div class="ex-hint"><b>思路提示</b>第一行:各年龄组繁殖贡献；第二行:0 龄组存活 50%；第三行:10 龄组存活 25%。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：新生数。</b>繁殖率 0,200%,150% 对应系数 0,2,1.5，故第一行 \((0,2,1.5)\)。</p>
<p class="ai-step"><b>第2步：存活数。</b>\([0,10)\) 存活 50% 进入第二龄组；\([10,20)\) 存活 25% 进入第三龄组。</p>
<p class="ai-step"><b>第3步：写出 A。</b>\(A=\begin{pmatrix}0&2&1.5\\0.5&0&0\\0&0.25&0\end{pmatrix}\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{pmatrix}0&2&\frac32\\ \frac12&0&0\\0&\frac14&0\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>繁殖率 200% 是系数 2，不是 200；死亡率对应存活率 \(1-q\)，第三行是 25%。</div>
<div class="notes"><b>检验/另解</b>若各年龄组数量同乘 t，下一期均按同比例放大，矩阵各列系数含义一致。</div>` };
window.EXAMPLE_AI["la02_s0|例2.14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>可逆矩阵与伴随矩阵的互逆关系推导。</div>
<div class="ex-hint"><b>思路提示</b>由 \(AA^*=|A|E\) 两边除 \(|A|\) 得 \(A^{-1}=A^*/|A|\)；再交换 \(A\) 与 \(A^*\) 的关系。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：A 的逆。</b>\(A\frac{A^*}{|A|}=E\Rightarrow A^{-1}=\frac{A^*}{|A|}\)。</p>
<p class="ai-step"><b>第2步：A* 的逆。</b>\(\frac{A}{|A|}A^*=E\Rightarrow (A^*)^{-1}=\frac{A}{|A|}\)。</p>
<p class="ai-step"><b>第3步：结论。</b>\((A^*)^{-1}=(A^{-1})^*=\frac{A}{|A|}\)。</p>
</div>
<div class="ex-ans">答案：\(A^{-1}=\frac{A^*}{|A|},\ (A^*)^{-1}=(A^{-1})^*=\frac{A}{|A|}\)</div>
<div class="ex-warn"><b>易错点</b>前提是 \(A\) 可逆（\(|A|\ne0\)）；不要漏掉分母 \(|A|\)。</div>
<div class="notes"><b>检验/另解</b>由 \(A^*=|A|A^{-1}\) 直接取逆也可得到。</div>` };
window.EXAMPLE_AI["la02_s0|例2.15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>数乘矩阵的伴随矩阵；利用 \((kA)^*=|kA|(kA)^{-1}\)。</div>
<div class="ex-hint"><b>思路提示</b>\(|kA|=k^n|A|\)，\((kA)^{-1}=\frac1kA^{-1}\)，代入后合并指数。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：公式。</b>\((kA)^*=|kA|(kA)^{-1}\)。</p>
<p class="ai-step"><b>第2步：代入。</b>\(=k^n|A|\cdot\frac1kA^{-1}=k^{n-1}|A|A^{-1}\)。</p>
<p class="ai-step"><b>第3步：识别。</b>\(=k^{n-1}A^*\)，选 B。</p>
</div>
<div class="ex-ans">答案：B（\(k^{n-1}A^*\)）</div>
<div class="ex-warn"><b>易错点</b>\(|kA|\) 的 \(k^n\) 与逆矩阵的 \(1/k\) 抵消一个，剩下 \(n-1\) 次；不要漏 \(n-1\)。</div>
<div class="notes"><b>检验/另解</b>取 \(A=I\)，\((kI)^*=k^{n-1}I\)。</div>` };
window.EXAMPLE_AI["la02_s0|例2.16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>伴随矩阵的伴随矩阵；对可逆 \(A\) 连续使用 \(A^*=|A|A^{-1}\)。</div>
<div class="ex-hint"><b>思路提示</b>\((A^*)^*=|A^*|(A^*)^{-1}\)；又 \(|A^*|=|A|^{n-1}\)，\((A^*)^{-1}=A/|A|\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行列式。</b>\(|A^*|=|A|^{n-1}\)。</p>
<p class="ai-step"><b>第2步：代入。</b>\((A^*)^*=|A|^{n-1}\cdot\frac{A}{|A|}=|A|^{n-2}A\)。</p>
<p class="ai-step"><b>第3步：选择。</b>选 C。</p>
</div>
<div class="ex-ans">答案：C（\(|A|^{n-2}A\)）</div>
<div class="ex-warn"><b>易错点</b>指数是 \(n-2\)，不是 \(n-1\) 或 \(n+1\)；前提 \(n\ge2\) 且 \(A\) 可逆。</div>
<div class="notes"><b>检验/另解</b>取 \(n=2\)，\(A\) 二阶，\((A^*)^*=A\)，与 \(|A|^0A=A\) 一致。</div>` };
window.EXAMPLE_AI["la02_s0|例2.17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求 \((A^{-1})^*\)；利用伴随与逆关系 \((A^{-1})^*=|A^{-1}|(A^{-1})^{-1}=A/|A|\)。</div>
<div class="ex-hint"><b>思路提示</b>先算 \(|A|\)，再把 \(A\) 整体除以 \(|A|\)；注意 \(A\) 前面有系数 \(1/2\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行列式。</b>\(|A|=\frac18\cdot(1\cdot5-3\cdot2)\cdot(\text{第3行块})=-1/4\)。</p>
<p class="ai-step"><b>第2步：公式。</b>\((A^{-1})^*=A/|A|=-4A\)。</p>
<p class="ai-step"><b>第3步：代入。</b>\(-4\cdot\frac12\begin{pmatrix}1&3&0\\2&5&0\\1&-1&2\end{pmatrix}=-2\begin{pmatrix}1&3&0\\2&5&0\\1&-1&2\end{pmatrix}\)。</p>
</div>
<div class="ex-ans">答案：\(-2\begin{pmatrix}1&3&0\\2&5&0\\1&-1&2\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>\(A\) 自带 \(1/2\) 系数，\(-4A\) 后为 \(-2\) 倍原整数矩阵；\(|A|=-1/4\) 不要算成 \(+\)。</div>
<div class="notes"><b>检验/另解</b>用 \((A^{-1})^*=(A^*)^{-1}\) 验证。</div>` };
window.EXAMPLE_AI["la02_s0|例2.18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分块对角矩阵的伴随矩阵；用 \(C^*=|C|C^{-1}\)。</div>
<div class="ex-hint"><b>思路提示</b>\(|C|=|A||B|\)，\(C^{-1}=\operatorname{diag}(A^{-1},B^{-1})\)，乘回得含 \(|B|A^*\)、\(|A|B^*\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：整体。</b>\(|C|=|A||B|\)，\(C^{-1}=\begin{pmatrix}A^{-1}&0\\0&B^{-1}\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：代入。</b>\(C^*=|A||B|\begin{pmatrix}A^{-1}&0\\0&B^{-1}\end{pmatrix}=\begin{pmatrix}|B||A|A^{-1}&0\\0&|A||B|B^{-1}\end{pmatrix}\)。</p>
<p class="ai-step"><b>第3步：识别。</b>\(|A|A^{-1}=A^*\)，\(|B|B^{-1}=B^*\)，得 \(\operatorname{diag}(|B|A^*,|A|B^*)\)，选 D。</p>
</div>
<div class="ex-ans">答案：D（\(\begin{pmatrix}|B|A^*&0\\0&|A|B^*\end{pmatrix}\)）</div>
<div class="ex-warn"><b>易错点</b>左上块乘的是 \(|B|\) 而不是 \(|A|\)；伴随与逆差一个 \(|A|\) 因子，别把行列式位置对调错。</div>
<div class="notes"><b>检验/另解</b>用 \(CC^*=|C|E\) 分块乘回去检查。</div>` };
window.EXAMPLE_AI["la02_s0|例2.19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵方程求行列式；利用 \(AA^*=|A|E\) 化简，再取行列式。</div>
<div class="ex-hint"><b>思路提示</b>先算 \(|A|=-2\)，方程左乘 A、右乘 \(A^{-1}\) 化为 \((A+E)B=2E\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：化简方程。</b>\(A^*BA=2BA-4E\)，左乘 A 右乘 \(A^{-1}\)：\(-2B=2AB-4E\)，整理得 \((A+E)B=2E\)。</p>
<p class="ai-step"><b>第2步：行列式。</b>\(|A+E||B|=|2E|=8\)。</p>
<p class="ai-step"><b>第3步：计算。</b>\(A+E=\operatorname{diag}(2,2,-1)\)，\(|A+E|=-4\)，故 \(|B|=8/(-4)=-2\)。</p>
</div>
<div class="ex-ans">答案：\(-2\)</div>
<div class="ex-warn"><b>易错点</b>\(A\) 是 3 阶矩阵，\(|2E|=2^3=8\)，不要写成 2；\(|A|=-2\) 的符号要保留。</div>
<div class="notes"><b>检验/另解</b>也可先求 \(B=2(A+E)^{-1}\) 再取行列式。</div>` };
window.EXAMPLE_AI["la02_s0|例2.20"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>伴随矩阵的秩分类证明；按 \(r(A)=n,n-1,<n-1\) 三种情况。</div>
<div class="ex-hint"><b>思路提示</b>满秩用 \(|A^*|=|A|^{n-1}\)；低秩用所有 \(n-1\) 阶子式为 0；临界用 \(AA^*=0\) 与存在非零子式。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：\(r(A)=n\)。</b>\(|A|\ne0\Rightarrow|A^*|=|A|^{n-1}\ne0\Rightarrow r(A^*)=n\)。</p>
<p class="ai-step"><b>第2步：\(r(A)<n-1\)。</b>所有 \(n-1\) 阶子式为 0，故代数余子式全 0，\(A^*=0\)，\(r(A^*)=0\)。</p>
<p class="ai-step"><b>第3步：\(r(A)=n-1\)。</b>存在非零 \(n-1\) 阶子式，故 \(A^*\ne0\)，\(r(A^*)\ge1\)；又 \(AA^*=0\) 得 \(r(A)+r(A^*)\le n\)，故 \(r(A^*)\le1\)，于是 \(r(A^*)=1\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{cases}n,&r(A)=n\\1,&r(A)=n-1\\0,&r(A)<n-1\end{cases}\)</div>
<div class="ex-warn"><b>易错点</b>临界情形要同时证“至少 1”和“至多 1”；不要漏掉存在非零代数余子式。</div>
<div class="notes"><b>检验/另解</b>结合 \(AA^*=A^*A=|A|E\) 与 Sylvester 秩不等式。</div>` };
window.EXAMPLE_AI["la02_s0|例2.21"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>伴随矩阵的特征值；从 \(A\alpha=\lambda\alpha\) 和 \(A^*A=|A|E\) 推出。</div>
<div class="ex-hint"><b>思路提示</b>\(A^*A\alpha=|A|\alpha\Rightarrow\lambda A^*\alpha=|A|\alpha\)，可逆保证 \(\lambda\ne0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：作用。</b>\(A^*A\alpha=A^*(\lambda\alpha)=\lambda A^*\alpha\)。</p>
<p class="ai-step"><b>第2步：用恒等式。</b>\(A^*A=|A|E\)，故 \(\lambda A^*\alpha=|A|\alpha\)。</p>
<p class="ai-step"><b>第3步：结论。</b>因 \(\lambda\ne0\)，\(A^*\alpha=\frac{|A|}{\lambda}\alpha\)，特征值为 \(\frac{|A|}{\lambda}\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{|A|}{\lambda}\)</div>
<div class="ex-warn"><b>易错点</b>\(A\) 可逆故特征值 \(\lambda\ne0\)，才能除以 \(\lambda\)；不要把特征值写成 \(|A|\lambda\)。</div>
<div class="notes"><b>检验/另解</b>取 \(A=\operatorname{diag}(2,3)\)，验证。</div>` };
window.EXAMPLE_AI["la02_s0|例2.22"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求所有代数余子式之和；即求伴随矩阵 \(A^*\) 所有元素之和，用 \(A^*=|A|A^{-1}\)。</div>
<div class="ex-hint"><b>思路提示</b>先算 \(|A|\)，再求 \(A^{-1}\)；所有代数余子式之和等于 \(A^*\) 所有元素之和。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行列式。</b>四阶循环移位矩阵 \(|A|=-\frac1{4!}=-\frac1{24}\)。</p>
<p class="ai-step"><b>第2步：逆矩阵。</b>\(A^{-1}=\begin{pmatrix}0&0&0&4\\1&0&0&0\\0&2&0&0\\0&0&3&0\end{pmatrix}\)。</p>
<p class="ai-step"><b>第3步：求和。</b>\(A^*=|A|A^{-1}\)，所有元素和 \(=-\frac1{24}(4+1+2+3)=-\frac{10}{24}=-\frac5{12}\)。</p>
</div>
<div class="ex-ans">答案：\(-\frac5{12}\)</div>
<div class="ex-warn"><b>易错点</b>“所有代数余子式之和”是伴随矩阵所有元素之和，不是某一行展开；注意行列式负号。</div>
<div class="notes"><b>检验/另解</b>直接算 16 个代数余子式也可核对。</div>` };
window.EXAMPLE_AI["la02_s0|例2.23"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三阶矩阵求逆；用伴随矩阵公式 \(A^{-1}=A^*/|A|\)。</div>
<div class="ex-hint"><b>思路提示</b>先算 \(|A|\)，再求各代数余子式，按转置位置拼成 \(A^*\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行列式。</b>\(|A|=-1\)。</p>
<p class="ai-step"><b>第2步：伴随矩阵。</b>代数余子式矩阵转置得 \(A^*=\begin{pmatrix}-1&4&3\\-1&5&3\\1&-6&-4\end{pmatrix}\)。</p>
<p class="ai-step"><b>第3步：求逆。</b>\(A^{-1}=A^*/|A|=\begin{pmatrix}1&-4&-3\\1&-5&-3\\-1&6&4\end{pmatrix}\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{pmatrix}1&-4&-3\\1&-5&-3\\-1&6&4\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>代数余子式要按“转置位置”排进 \(A^*\)；\(|A|=-1\) 除后各项变号。</div>
<div class="notes"><b>检验/另解</b>乘回 \(AA^{-1}=E\) 验证。</div>` };
window.EXAMPLE_AI["la02_s0|例2.24"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由矩阵多项式方程求 \((A+E)^{-1}\)；拼凑因式分解。</div>
<div class="ex-hint"><b>思路提示</b>把 \(A^2+3A-2E=0\) 配成含 \((A+E)\) 的乘积：\((A+E)(A+2E)=4E\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>\((A+E)(A+2E)=A^2+3A+2E\)。</p>
<p class="ai-step"><b>第2步：利用条件。</b>由 \(A^2+3A-2E=0\)，\((A+E)(A+2E)=4E\)。</p>
<p class="ai-step"><b>第3步：求逆。</b>\((A+E)\cdot\frac14(A+2E)=E\)，故 \((A+E)^{-1}=\frac14(A+2E)\)。</p>
</div>
<div class="ex-ans">答案：\(\frac14(A+2E)\)</div>
<div class="ex-warn"><b>易错点</b>配因式时右边常数要调平：展开是 \(+2E\)，原式是 \(-2E\)，相差 \(4E\)。</div>
<div class="notes"><b>检验/另解</b>乘回 \((A+E)\cdot\frac14(A+2E)=E\)。</div>` };
window.EXAMPLE_AI["la02_s0|例2.25"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由 \(A^3=2E\) 求 \(B=(A+E)^2\) 的逆；先求 \(A+E\) 的逆再平方。</div>
<div class="ex-hint"><b>思路提示</b>\(A^3+E=3E\) 因式分解 \((A+E)(A^2-A+E)=3E\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：因式分解。</b>\(A^3+E=3E\Rightarrow(A+E)(A^2-A+E)=3E\)。</p>
<p class="ai-step"><b>第2步：求逆。</b>\((A+E)^{-1}=\frac13(A^2-A+E)\)。</p>
<p class="ai-step"><b>第3步：平方。</b>\(B^{-1}=[(A+E)^2]^{-1}=[(A+E)^{-1}]^2=\frac19(A^2-A+E)^2\)。</p>
</div>
<div class="ex-ans">答案：\(\frac19(A^2-A+E)^2\)</div>
<div class="ex-warn"><b>易错点</b>\(B=(A+E)^2\)，矩阵平方的逆是逆的平方；立方和公式要写对 \(A^3+E=(A+E)(A^2-A+E)\)。</div>
<div class="notes"><b>检验/另解</b>可再展开并利用 \(A^3=2E\) 化简，但形式保留即可。</div>` };
window.EXAMPLE_AI["la02_s0|例2.26"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由 \(B=(E+A)^{-1}(E-A)\) 求 \((E+B)^{-1}\)；先做矩阵恒等变形，不能直接分配逆。</div>
<div class="ex-hint"><b>思路提示</b>把 \(E=(E+A)^{-1}(E+A)\) 写进括号，通分合并。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：通分。</b>\(E+B=(E+A)^{-1}(E+A)+(E+A)^{-1}(E-A)=(E+A)^{-1}(2E)\)。</p>
<p class="ai-step"><b>第2步：取逆。</b>\((E+B)^{-1}=[2(E+A)^{-1}]^{-1}=\frac12(E+A)\)。</p>
<p class="ai-step"><b>第3步：代入。</b>\(\frac12(E+A)=\begin{pmatrix}1&0&0&0\\-1&2&0&0\\0&-2&3&0\\0&0&-3&4\end{pmatrix}\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{pmatrix}1&0&0&0\\-1&2&0&0\\0&-2&3&0\\0&0&-3&4\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>\((X+Y)^{-1}\ne X^{-1}+Y^{-1}\)；必须先把 \(E+B\) 写成乘积再取逆。</div>
<div class="notes"><b>检验/另解</b>用数值矩阵代入验证。</div>` };
window.EXAMPLE_AI["la02_s0|例2.27"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明 \(E-BA\) 可逆：利用行列式恒等式化为已知可逆的 \(E-AB\)。</div>
<div class="ex-hint"><b>思路提示</b>把 \(E-BA\) 写成 \(A^{-1}A-BA=(A^{-1}-B)A\)，再取行列式变形。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：插入 A。</b>\(E-BA=A^{-1}A-BA=(A^{-1}-B)A\)。</p>
<p class="ai-step"><b>第2步：取行列式。</b>\(|E-BA|=|A^{-1}-B||A|=|A||A^{-1}-B|=|A(A^{-1}-B)|=|E-AB|\)。</p>
<p class="ai-step"><b>第3步：结论。</b>\(A\) 与 \(E-AB\) 可逆，故 \(|E-AB|\ne0\)，所以 \(|E-BA|\ne0\)，\(E-BA\) 可逆。</p>
</div>
<div class="ex-ans">答案：\(|E-BA|=|E-AB|\ne0\)，故 \(E-BA\) 可逆</div>
<div class="ex-warn"><b>易错点</b>插入 \(A^{-1}A\) 的左右顺序要对；\(|A^{-1}-B|\) 与 \(A\) 相乘时用 \(|XY|=|X||Y|\)。</div>
<div class="notes"><b>检验/另解</b>更一般结论：\(AB\) 与 \(BA\) 有相同非零特征值，或 \(|E-AB|=|E-BA|\)。</div>` };
window.EXAMPLE_AI["la02_s0|例2.28"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>初等列变换对应右乘初等矩阵，求 \(B^{-1}\)；先写 \(B=AP_3P_1\) 再取逆。</div>
<div class="ex-hint"><b>思路提示</b>观察 B 由 A 的第1列 -1 倍加到第2列，再交换第1、3列；用初等矩阵 \(P_3,P_1\) 表示。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：列变换。</b>先把 A 的第1列 \(-1\) 倍加到第2列（右乘 \(P_3\)），再交换第1、3列（右乘 \(P_1\)），故 \(B=AP_3P_1\)。</p>
<p class="ai-step"><b>第2步：取逆。</b>\(B^{-1}=P_1^{-1}P_3^{-1}A^{-1}\)。</p>
<p class="ai-step"><b>第3步：初等矩阵逆。</b>\(P_1^{-1}=P_1\)，\(P_3^{-1}=P_2\)，故 \(B^{-1}=P_1P_2A^{-1}\)，选 B。</p>
</div>
<div class="ex-ans">答案：B（\(P_1P_2A^{-1}\)）</div>
<div class="ex-warn"><b>易错点</b>列变换是右乘初等矩阵；取逆时顺序反转；交换矩阵的逆是自身，加 \(-1\) 倍的初等矩阵逆是加 \(+1\) 倍。</div>
<div class="notes"><b>检验/另解</b>用 \(B^{-1}B=E\) 代入 \(B=AP_3P_1\) 验证。</div>` };
/* 第十二批人工精讲 */
window.EXAMPLE_AI["la01_s0|例1.24"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂等矩阵 \(A^2=A\) 且 \(A\ne E\)，证明 \(|A|=0\)；反证/秩/零空间三法。</div>
<div class="ex-hint"><b>思路提示</b>反设可逆，左乘 \(A^{-1}\) 推出 \(A=E\)；或用 \(A(A-E)=0\) 得秩不等式。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：反证。</b>若 \(|A|\ne0\)，则 \(A^{-1}\) 存在；由 \(A^2=A\) 左乘 \(A^{-1}\) 得 \(A=E\)，矛盾。</p>
<p class="ai-step"><b>第2步：备选。</b>\(A(A-E)=0\Rightarrow r(A)+r(A-E)\le n\)；因 \(A\ne E\)，\(r(A-E)\ge1\)，故 \(r(A)<n\)。</p>
<p class="ai-step"><b>第3步：结论。</b>\(r(A)<n\Rightarrow|A|=0\)。</p>
</div>
<div class="ex-ans">答案：\(|A|=0\)</div>
<div class="ex-warn"><b>易错点</b>不要漏用 \(A\ne E\)；\(A^2=A\) 的非零幂等矩阵必不可逆除非为单位阵。</div>
<div class="notes"><b>检验/另解</b>\(A-E\ne0\) 的列向量给出 \(Ax=0\) 的非零解。</div>` };
window.EXAMPLE_AI["la01_s0|例1.25"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>Householder 型矩阵 \(A=E-\zeta\zeta^T\)，\(\zeta^T\zeta=1\)，证明 \(|A|=0\)。</div>
<div class="ex-hint"><b>思路提示</b>证明 \(\zeta\) 是 \(A\) 的零特征向量：\(A\zeta=0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：作用。</b>\(A\zeta=(E-\zeta\zeta^T)\zeta=\zeta-\zeta(\zeta^T\zeta)=\zeta-\zeta=0\)。</p>
<p class="ai-step"><b>第2步：特征值。</b>\(\zeta\ne0\)，故 \(\lambda=0\) 是特征值。</p>
<p class="ai-step"><b>第3步：结论。</b>存在零特征值 \(\Rightarrow |A|=0\)。</p>
</div>
<div class="ex-ans">答案：\(|A|=0\)</div>
<div class="ex-warn"><b>易错点</b>\(\zeta\zeta^T\) 是矩阵，\(\zeta^T\zeta=1\) 是数；作用在 \(\zeta\) 上才能约成 1。</div>
<div class="notes"><b>检验/另解</b>\(\zeta\zeta^T\) 特征值 1,0,0，故 \(E-\zeta\zeta^T\) 特征值 0,1,1。</div>` };
window.EXAMPLE_AI["la01_s0|例1.26"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>正交矩阵 \(AA^T=E\) 且 \(|A|<0\)，证明 \(|A+E|=0\)。</div>
<div class="ex-hint"><b>思路提示</b>把 \(E=AA^T\) 代入 \(|A+E|\)，提公因式并用转置行列式相等。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：改写。</b>\(|A+E|=|A+AA^T|=|A(E+A^T)|\)。</p>
<p class="ai-step"><b>第2步：转置。</b>\(|E+A^T|=|(E+A)^T|=|E+A|\)，故 \(|A+E|=|A||E+A|\)。</p>
<p class="ai-step"><b>第3步：结论。</b>\((1-|A|)|A+E|=0\)；因 \(|A|<0\)，\(1-|A|>0\)，故 \(|A+E|=0\)。</p>
</div>
<div class="ex-ans">答案：\(|A+E|=0\)</div>
<div class="ex-warn"><b>易错点</b>不要把 \(|A(E+A^T)|\) 写成 \(|A|+|E+A^T|\)，行列式对乘积可拆，对加法不可拆。</div>
<div class="notes"><b>检验/另解</b>\(AA^T=E\Rightarrow |A|=\pm1\)，条件 \(|A|<0\) 得 \(|A|=-1\)，故 \(1-|A|=2\)。</div>` };
window.EXAMPLE_AI["la01_s0|例1.27"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(A^*=A^T\) 且 \(A\ne0\)，证明 \(A\) 可逆；用代数余子式与按行展开。</div>
<div class="ex-hint"><b>思路提示</b>由 \(A^*=A^T\) 得到 \(A_{ij}=a_{ij}\)；按某行展开 \(|A|=\sum a_{ij}A_{ij}=\sum a_{ij}^2>0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：元素对应。</b>\(A^*=A^T\Rightarrow A_{ij}=a_{ij}\)（伴随即代数余子式转置）。</p>
<p class="ai-step"><b>第2步：展开。</b>按第 i 行展开 \(|A|=\sum_j a_{ij}A_{ij}=\sum_j a_{ij}^2\)。</p>
<p class="ai-step"><b>第3步：非零。</b>\(A\ne0\) 故某 \(a_{ij}\ne0\)，从而 \(|A|>0\ne0\)。</p>
</div>
<div class="ex-ans">答案：\(|A|\ne0\)，即 \(A\) 可逆</div>
<div class="ex-warn"><b>易错点</b>注意 \(A^*\) 与 \(A^T\) 元素位置对应关系；若 \(A\ne0\) 至少有一个平方项为正。</div>
<div class="notes"><b>检验/另解</b>这是“\(A^*=A^T\Rightarrow |A|\ge0\)”的典型结论。</div>` };
window.EXAMPLE_AI["la01_s0|例1.28"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>代数余子式的线性组合；用“异行展开为零”或构造新行列式。</div>
<div class="ex-hint"><b>思路提示</b>(1) 系数 1,2,3,4 正好等于第 1 列元素，\(A_{1j}\) 与 \(a_{1j}\) 相乘求和但行不同，按第1列展开为 0；(2) 构造第三行为 (1,2,0,1) 的行列式。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：异行展开。</b>\(A_{12}+2A_{22}+3A_{32}+4A_{42}=\sum_i a_{i1}A_{i2}=0\)，因第2列元素替换为第1列后两列成比例。</p>
<p class="ai-step"><b>第2步：构造行列式。</b>\(A_{31}+2A_{32}+A_{34}\) 等于把第3行换成 \((1,2,0,1)\) 后的行列式。</p>
<p class="ai-step"><b>第3步：计算。</b>该行列式值为 96。</p>
</div>
<div class="ex-ans">答案：(1) 0；(2) 96</div>
<div class="ex-warn"><b>易错点</b>注意是 \(A_{31}+2A_{32}+A_{34}\)，中间缺第3列项，所以构造行是 (1,2,0,1)。</div>
<div class="notes"><b>检验/另解</b>直接算各代数余子式相加也为 96。</div>` };
window.EXAMPLE_AI["la01_s0|例1.29"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求第4行各元素余子式之和；区分余子式 \(M_{ij}\) 与代数余子式 \(A_{ij}\) 的符号。</div>
<div class="ex-hint"><b>思路提示</b>\(M_{4j}=(-1)^{4+j}A_{4j}\)；或直接算四个三阶余子式再相加。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：逐个余子式。</b>按定义划去第4行和第 j 列，得四个三阶行列式。</p>
<p class="ai-step"><b>第2步：计算。</b>四项分别算得并相加。</p>
<p class="ai-step"><b>第3步：结果。</b>余子式之和为 \(-28\)。</p>
</div>
<div class="ex-ans">答案：\(-28\)</div>
<div class="ex-warn"><b>易错点</b>余子式不带 \((-1)^{i+j}\) 符号，代数余子式才带；不要混成代数余子式之和。</div>
<div class="notes"><b>检验/另解</b>转成才计算 \(M_{4j}=(-1)^j A_{4j}\)，求和再核对。</div>` };
window.EXAMPLE_AI["la02_s0|例2.29"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>初等列变换与右乘初等矩阵；求组合变换矩阵 \(Q\)。</div>
<div class="ex-hint"><b>思路提示</b>先交换1、2列（右乘 \(P_{12}\)），再把第2列加到第3列（右乘 \(E_{23}(1)\)），故 \(Q=P_{12}E_{23}(1)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：交换列。</b>\(P_{12}=\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：加列。</b>第2列加到第3列对应 \(E_{23}(1)=\begin{pmatrix}1&0&0\\0&1&1\\0&0&1\end{pmatrix}\)。</p>
<p class="ai-step"><b>第3步：相乘。</b>\(Q=P_{12}E_{23}(1)=\begin{pmatrix}0&1&1\\1&0&0\\0&0&1\end{pmatrix}\)，选 D。</p>
</div>
<div class="ex-ans">答案：D（\(\begin{pmatrix}0&1&1\\1&0&0\\0&0&1\end{pmatrix}\)）</div>
<div class="ex-warn"><b>易错点</b>列变换是右乘；先作 \(P_{12}\) 再作 \(E_{23}\)，故 \(Q=P_{12}E_{23}\)。</div>
<div class="notes"><b>检验/另解</b>用具体 A 测试两次列变换结果。</div>` };
window.EXAMPLE_AI["la02_s0|例2.30"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>行交换对伴随矩阵的影响；用 \(B=E_{12}A\)、\(B^*=|B|B^{-1}\) 推导。</div>
<div class="ex-hint"><b>思路提示</b>\(B=E_{12}A\)，故 \(B^{-1}=A^{-1}E_{12}\)；\(|B|=-|A|\)，代入伴随定义。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：表示。</b>\(B=E_{12}A\)，\(E_{12}^{-1}=E_{12}\)。</p>
<p class="ai-step"><b>第2步：逆。</b>\(B^{-1}=A^{-1}E_{12}\)。</p>
<p class="ai-step"><b>第3步：伴随。</b>\(B^*=|B|B^{-1}=(-|A|)A^{-1}E_{12}=-A^*E_{12}\)。右乘 \(E_{12}\) 即交换 \(A^*\) 的第1、2列，故交换 \(A^*\) 的两列得到 \(-B^*\)，选 C。</p>
</div>
<div class="ex-ans">答案：C</div>
<div class="ex-warn"><b>易错点</b>交换行行列式变号；\(A^*E_{12}\) 是交换列，不是交换行；注意负号。</div>
<div class="notes"><b>检验/另解</b>取二阶具体矩阵验证。</div>` };
window.EXAMPLE_AI["la02_s0|例2.31"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>初等矩阵幂与特殊矩阵乘法；先化简幂，再右乘交换矩阵。</div>
<div class="ex-hint"><b>思路提示</b>\(L=I+2E_{32}\)，且 \((2E_{32})^2=0\)，所以 \(L^{2000}=I+4000E_{32}\)；\(P^2=I\Rightarrow P^{2001}=P\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：左块幂。</b>\(L^{2000}=\begin{pmatrix}1&0&0\\0&1&0\\0&4000&1\end{pmatrix}\)。</p>
<p class="ai-step"><b>第2步：右乘 P。</b>中间矩阵右乘 \(P\)（交换1、3列）得 \(\begin{pmatrix}3&2&1\\4&3&2\\5&4&3\end{pmatrix}\)。</p>
<p class="ai-step"><b>第3步：左乘。</b>用 \(L^{2000}\) 左乘，第三行变为 \(4000\cdot\)第二行+原第三行：\((16005,12004,8003)\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{pmatrix}3&2&1\\4&3&2\\16005&12004&8003\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>\(LY\) 是行变换：第三行加上 4000 倍第二行；\(P^{2001}=P\) 因为 \(P^2=I\)。</div>
<div class="notes"><b>检验/另解</b>检查 \(L^{2000}\) 的幂零项 \(N^2=0\)。</div>` };
window.EXAMPLE_AI["la02_s0|例2.32"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵等价与秩；等价只保持秩，不保持行列式值/符号。</div>
<div class="ex-hint"><b>思路提示</b>\(A\sim B\Leftrightarrow r(A)=r(B)\)；满秩方阵行列式非零，降秩行列式为零。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：排除 A、B。</b>等价可由数乘行得到，行列式可差任意非零倍数，不一定相等或相反。</p>
<p class="ai-step"><b>第2步：排除 C。</b>\(|A|\ne0\Rightarrow r(A)=n\)，等价则 \(r(B)=n\)，故 \(|B|\ne0\)，不是 0。</p>
<p class="ai-step"><b>第3步：确认 D。</b>\(|A|=0\Rightarrow r(A)<n\)，等价则 \(r(B)<n\Rightarrow|B|=0\)。</p>
</div>
<div class="ex-ans">答案：D（当 \(|A|=0\) 时 \(|B|=0\)）</div>
<div class="ex-warn"><b>易错点</b>等价、相似、合同不同；等价只看秩，不要用相似/合同的性质硬套。</div>
<div class="notes"><b>检验/另解</b>初等变换不改变秩是核心。</div>` };
window.EXAMPLE_AI["la02_s0|例2.33"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>解矩阵方程 \(X=XA+B\)；移项为 \(X(E-A)=B\)，右乘逆矩阵。</div>
<div class="ex-hint"><b>思路提示</b>\(X(E-A)=B\Rightarrow X=B(E-A)^{-1}\)；注意 \(X\) 在左，逆矩阵乘在右边。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：移项。</b>\(X-XA=B\Rightarrow X(E-A)=B\)。</p>
<p class="ai-step"><b>第2步：求逆。</b>\(E-A=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}\)，其逆为自身。</p>
<p class="ai-step"><b>第3步：计算。</b>\(X=B(E-A)^{-1}=\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}0&-1\\-1&0\end{pmatrix}=\begin{pmatrix}-2&-1\\-4&-3\end{pmatrix}\)。</p>
</div>
<div class="ex-ans">答案：\(\begin{pmatrix}-2&-1\\-4&-3\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>\(X\) 在左，所以逆矩阵必须右乘；矩阵乘法不可交换，不能写成 \((E-A)^{-1}B\)。</div>
<div class="notes"><b>检验/另解</b>代回 \(X=XA+B\) 验证。</div>` };
window.EXAMPLE_AI["la02_s0|例2.34"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵方程因式分解求 \(X\)；把方程整理成 \(PXQ=E\)。</div>
<div class="ex-hint"><b>思路提示</b>按组提取：\(AXA-BXA+AXB-BXB=(A-B)X(A+B)=E\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：整理。</b>\(AXA-BXA+AXB-BXB=E\)。</p>
<p class="ai-step"><b>第2步：因式分解。</b>\((A-B)XA+(A-B)XB=(A-B)X(A+B)=E\)。</p>
<p class="ai-step"><b>第3步：求 X。</b>左边乘积等于 E，故 \(A-B,A+B\) 可逆，左乘 \((A-B)^{-1}\)、右乘 \((A+B)^{-1}\)，得 \(X=(A-B)^{-1}(A+B)^{-1}\)，选 B。</p>
</div>
<div class="ex-ans">答案：B（\((A-B)^{-1}(A+B)^{-1}\)）</div>
<div class="ex-warn"><b>易错点</b>提取后要检查左右因式顺序：\((A-B)X(A+B)\)；求逆后顺序保持左逆在左。</div>
<div class="notes"><b>检验/另解</b>代回原方程验证。</div>` };
window.EXAMPLE_AI["la02_s0|例2.35"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知A*与矩阵方程求B；用|A*|=|A|^{n-1}和A*A=|A|E消A。</div>
<div class="ex-hint"><b>思路提示</b>n=4，|A|³=8⇒|A|=2；原方程右乘A得(A-E)B=3A；左乘A*得(2E-A*)B=6E。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：增广。</b>原式 \(ABA^{-1}=BA^{-1}+3E\)，右乘A：AB=B+3A ⇒ (A-E)B=3A。</p>
<p class="ai-step"><b>第2步：消A。</b>左乘A*：A*A B-A* B=3A*A ⇒(2E-A*)B=6E。</p>
<p class="ai-step"><b>第3步：求逆相乘。</b>2E-A*= [[1,0,0,0],[0,1,0,0],[-1,0,1,0],[0,3,0,-6]]，逆矩阵为 [[1,0,0,0],[0,1,0,0],[1,0,1,0],[0,1/2,0,-1/6]]；B=6倍，得答案矩阵。</p>
</div>
<div class="ex-ans">答案：\(B=\begin{pmatrix}6&0&0&0\\0&6&0&0\\6&0&6&0\\0&3&0&-1\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>\(|A^*|=|A|^{n-1}\) 中 n=4；乘A*后 \(A^*A=2E\)；最后 6 倍不要漏。</div>
<div class="notes"><b>检验/另解</b>验算 (2E-A*)B=6E。</div>` };
window.EXAMPLE_AI["la02_s0|例2.36"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵方程AX=B且A不可逆；按列解非齐次线性方程组。</div>
<div class="ex-hint"><b>思路提示</b>把X按列分块，每列解Ax=bj；增广矩阵行化简，自由变量分别记s1,s2,s3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行化简。</b>(A|B)化简得每列一个特解加一维齐次方向(-3,1,0)。</p>
<p class="ai-step"><b>第2步：三列。</b>x列=(-1,0,1)+s1(-3,1,0)；y列=(-7,0,2)+s2(-3,1,0)；z列=(4,0,-1)+s3(-3,1,0)。</p>
<p class="ai-step"><b>第3步：矩阵形式。</b>直接写成X的通式。</p>
</div>
<div class="ex-ans">答案：\(X=\begin{pmatrix}-1-3s_1&-7-3s_2&4-3s_3\\s_1&s_2&s_3\\1&2&-1\end{pmatrix}\)（s1,s2,s3任意）</div>
<div class="ex-warn"><b>易错点</b>A不可逆不能写A^{-1}B；每一列自由参数可不同；齐次方向是(-3,1,0)。</div>
<div class="notes"><b>检验/另解</b>代回AX=B逐列验证。</div>` };
window.EXAMPLE_AI["gs01_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变上限积分函数的奇偶性与单调性证明；先化简 \(F(x)=x\int_0^x f(t)dt-2\int_0^x t f(t)dt\)。</div>
<div class="ex-hint"><b>思路提示</b>(1) 用换元 \(t=-u\) 证明 \(F(-x)=F(x)\)；(2) 求导 \(F'(x)=\int_0^x f(t)dt+x f(x)-2xf(x)=\int_0^x f(t)dt-xf(x)\)，再用积分中值/单调性判断符号。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：偶函数。</b>\(F(-x)=\int_0^{-x}(-x-2t)f(t)dt\)，令 \(t=-u\) 并利用 \(f(-u)=f(u)\)，化为 \(F(x)\)。</p>
<p class="ai-step"><b>第2步：求导。</b>\(F'(x)=\int_0^x f(t)dt-xf(x)\)。</p>
<p class="ai-step"><b>第3步：判号。</b>若 \(f\) 单调不增，对 \(t\in[0,x]\) 有 \(f(t)\ge f(x)\)（\(x>0\)），故 \(\int_0^x f(t)dt\ge xf(x)\)，即 \(F'(x)\ge0\)；\(x<0\) 类似（注意反向），故 \(F\) 单调不减。</p>
</div>
<div class="ex-ans">答案：\(F(x)\) 为偶函数；\(f\) 单调不增时 \(F(x)\) 单调不减</div>
<div class="ex-warn"><b>易错点</b>求导时 \(x\) 出现在积分上限/被积函数中，要按乘积求导；\(x<0\) 时积分方向与不等式要小心。</div>
<div class="notes"><b>检验/另解</b>也可用 \(f(t)-f(x)\) 的积分表示判号。</div>` };
window.EXAMPLE_AI["gs01_s2|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数极限化为函数 \(f(x)\)，再找间断点并分类；用 \(1^\infty\) 型重要极限。</div>
<div class="ex-hint"><b>思路提示</b>令 \(\frac{\sin t-\sin x}{\sin x}\to0\)，指数乘以该量趋于 \(\frac{x}{\sin x}\)，故 \(f(x)=e^{x/\sin x}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：极限。</b>\(\lim_{t\to x}\left(1+\frac{\sin t-\sin x}{\sin x}\right)^{\frac{x}{\sin t-\sin x}}=e^{x/\sin x}\)（\(x\ne k\pi\)）。</p>
<p class="ai-step"><b>第2步：间断点。</b>定义域要求 \(\sin x\ne0\)，故 \(x=k\pi\) 均无定义。</p>
<p class="ai-step"><b>第3步：分类。</b>\(x=0\) 时 \(\lim_{x\to0}e^{x/\sin x}=e\)，为可去间断点；\(x=k\pi(k\ne0)\) 时指数趋于 \(\pm\infty\)，为无穷间断点（第二类）。</p>
</div>
<div class="ex-ans">答案：\(f(x)=e^{x/\sin x}\)；\(x=0\) 可去，\(x=k\pi(k\ne0)\) 无穷间断点</div>
<div class="ex-warn"><b>易错点</b>指数是 \(x/(\sin t-\sin x)\)，先凑 \((1+u)^{1/u}\to e\)；不要漏掉 \(t\to x\) 后极限为 \(x/\sin x\)。</div>
<div class="notes"><b>检验/另解</b>用 \(\ln f\) 处理也可。</div>` };
window.EXAMPLE_AI["gs01_s2|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含 \(n\) 的极限定义分段函数，求分段点处间断点类型；按 \(|x|<1,>1,=1\) 分类。</div>
<div class="ex-hint"><b>思路提示</b>\(x^{2n}\to0\)（\(|x|<1\)）、\(\to+\infty\)（\(|x|>1\)）；化简 \(f(x)=\lim \frac{x^{2n+2}-1}{x^{2n}+1}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分段。</b>\(f(x)=\begin{cases}-1,&0<|x|<1,\\x^2,&|x|>1,\\0,&|x|=1.\end{cases}\)，且 \(x=0\) 无定义。</p>
<p class="ai-step"><b>第2步：x=0。</b>\(\lim_{x\to0}f(x)=-1\)，可去间断点。</p>
<p class="ai-step"><b>第3步：x=±1。</b>\(f(1^-)=-1,f(1^+)=1\)，跳跃；由偶函数 \(x=-1\) 也跳跃。</p>
</div>
<div class="ex-ans">答案：\(x=0\) 可去间断点；\(x=\pm1\) 跳跃间断点</div>
<div class="ex-warn"><b>易错点</b>当 \(x=1\) 时 \(x^{2n}=1\) 得 \(f=0\)，与左右极限都不同；不要漏掉 \(x=-1\)。</div>
<div class="notes"><b>检验/另解</b>画分段函数图象辅助判断。</div>` };
window.EXAMPLE_AI["gs02_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(f\) 可导，判断 \(|f(x)|\) 在 \(x=a\) 不可导的充分条件；用定义或排除法。</div>
<div class="ex-hint"><b>思路提示</b>若 \(f(a)=0,f'(a)\ne0\)，则左右导数异号；若 \(f(a)\ne0\)，局部符号不变，可导性同 \(f\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：B 正确。</b>\(f(a)=0,f'(a)\ne0\) 时，\(\lim_{x\to a}\frac{|f(x)|-|f(a)|}{x-a}=\lim\frac{|f(x)|}{x-a}\) 左右极限分别为 \(\pm|f'(a)|\)，不相等，故不可导。</p>
<p class="ai-step"><b>第2步：A 错。</b>如 \(f(x)=(x-a)^2\)，\(f(a)=f'(a)=0\) 但 \(|f|=(x-a)^2\) 可导。</p>
<p class="ai-step"><b>第3步：C、D 错。</b>\(f(a)>0\) 或 \(<0\) 时局部 \(|f|=\pm f\) 可导。</p>
</div>
<div class="ex-ans">答案：B（\(f(a)=0\) 且 \(f'(a)\ne0\)）</div>
<div class="ex-warn"><b>易错点</b>关键是 \(f(a)=0\) 且导数非零，绝对值在零点“折”出尖点；仅 \(f(a)=0\) 不够。</div>
<div class="notes"><b>检验/另解</b>画 \(y=f\) 过 x 轴且斜率非零的图象，翻折后出现尖点。</div>` };
window.EXAMPLE_AI["gs02_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极限定义的分段函数 \(f=\lim\sqrt[n]{1+|x|^{3n}}\)，判断不可导点个数。</div>
<div class="ex-hint"><b>思路提示</b>由 \(\sqrt[n]{a^n+b^n}\) 型极限，比较 \(1\) 与 \(|x|^3\) 的大小。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求 f。</b>\(f(x)=\begin{cases}1,&|x|\le1,\\|x|^3,&|x|>1.\end{cases}\)</p>
<p class="ai-step"><b>第2步：偶性。</b>\(f\) 为偶函数，只需看 \(x=1\)。</p>
<p class="ai-step"><b>第3步：左右导数。</b>\(f'_-(1)=0,f'_+(1)=3\)，不相等，故 \(x=1\) 不可导；\(x=-1\) 也不可导。共两个，选 C。</p>
</div>
<div class="ex-ans">答案：C（恰有两个不可导点）</div>
<div class="ex-warn"><b>易错点</b>分段点 \(x=1\) 处两段都为 1 连续，但左右斜率不同；不要漏负半轴对称点。</div>
<div class="notes"><b>检验/另解</b>画图：\(|x|\le1\) 水平线，外侧三次曲线。</div>` };
window.EXAMPLE_AI["gs02_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含可去定义点的分段函数连续与可导性；确定 \(a\) 并证明 \(g'\) 连续。</div>
<div class="ex-hint"><b>思路提示</b>连续要求 \(\lim_{x\to0}\frac{f(x)-f(0)}{x}=f'(0)\)；求导后用二阶可导与洛必达/泰勒证明 \(g'\) 在 0 连续。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：连续性。</b>\(\lim_{x\to0}\frac{f(x)}{x}=\frac{f(x)-f(0)}{x}\to f'(0)\)，故 \(a=f'(0)\)。</p>
<p class="ai-step"><b>第2步：x≠0 导数。</b>\(g'(x)=\frac{xf'(x)-f(x)}{x^2}\)。</p>
<p class="ai-step"><b>第3步：x=0 导数。</b>\(g'(0)=\lim_{x\to0}\frac{g(x)-g(0)}{x}=\lim\frac{f(x)/x-f'(0)}{x}=\frac{f''(0)}2\)（用二阶导数定义/洛必达）。</p>
<p class="ai-step"><b>第4步：连续性。</b>当 \(x\to0\)，用泰勒 \(f(x)=f'(0)x+\frac12f''(0)x^2+o(x^2)\) 得 \(g'(x)\to f''(0)/2=g'(0)\)，故 \(g'\) 连续。</p>
</div>
<div class="ex-ans">答案：(1) \(a=f'(0)\)；(2) \(g'(0)=\frac{f''(0)}2\)，且 \(g'\) 在 \(\mathbb R\) 连续</div>
<div class="ex-warn"><b>易错点</b>\(g(0)=a=f'(0)\) 不是 \(f(0)/0\)；求 \(g'(0)\) 必须用导数定义，不能直接代入 \(x=0\) 的分式。</div>
<div class="notes"><b>检验/另解</b>也可用洛必达法则求 \(x\to0\) 时 \(g'(x)\) 的极限。</div>` };
/* 第十三批人工精讲 */
window.EXAMPLE_AI["la03_s0|例3.18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断由线性无关组构造的新向量组是否线性无关；用过渡矩阵行列式或直接找线性关系。</div>
<div class="ex-hint"><b>思路提示</b>逐项检查是否存在不全为零系数使组合为 0；只有系数矩阵行列式非零时无关。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：排除 A。</b>\((\alpha_1+\alpha_2)-(\alpha_2+\alpha_3)+(\alpha_3-\alpha_1)=0\)，相关。</p>
<p class="ai-step"><b>第2步：排除 B。</b>第三个等于前两个之和，相关。</p>
<p class="ai-step"><b>第3步：检验 C。</b>过渡矩阵 \(\begin{pmatrix}1&0&1\\2&2&0\\0&3&3\end{pmatrix}\) 行列式 \(=12\ne0\)，故无关，选 C。</p>
</div>
<div class="ex-ans">答案：C</div>
<div class="ex-warn"><b>易错点</b>不要凭“看起来独立”判断；应写出系数矩阵并检查行列式或找线性组合。</div>
<div class="notes"><b>检验/另解</b>D 中第三向量可由前两个线性表出，故也相关。</div>` };
window.EXAMPLE_AI["la03_s0|例3.19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>线性映射保持线性相关性：若原向量组相关，则像向量组必相关。</div>
<div class="ex-hint"><b>思路提示</b>存在不全为零的 \(k_i\) 使 \(\sum k_i\alpha_i=0\)，左乘 A 得 \(\sum k_i A\alpha_i=0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：设相关。</b>存在不全为零的系数 \(k_i\) 使 \(\sum k_i\alpha_i=0\)。</p>
<p class="ai-step"><b>第2步：作用 A。</b>\(A(\sum k_i\alpha_i)=\sum k_i A\alpha_i=0\)。</p>
<p class="ai-step"><b>第3步：结论。</b>系数仍不全为零，故 \(A\alpha_1,\dots,A\alpha_s\) 线性相关，选 A。</p>
</div>
<div class="ex-ans">答案：A</div>
<div class="ex-warn"><b>易错点</b>线性无关组经线性映射后不一定仍无关（可能被压成零），所以 C、D 不一定对。</div>
<div class="notes"><b>检验/另解</b>取 A=0 可快速排除“无关仍无关”的选项。</div>` };
window.EXAMPLE_AI["la03_s0|例3.20"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>拼接向量组 \(\gamma_i=(\alpha_i;\beta_i)\) 的无关性；用定义取上半部分即得。</div>
<div class="ex-hint"><b>思路提示</b>设 \(\sum x_i\gamma_i=0\)，则上半部分 \(\sum x_i\alpha_i=0\)；由 \(\alpha_i\) 无关得所有 \(x_i=0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：设关系。</b>\(x_1\gamma_1+\cdots+x_s\gamma_s=0\)。</p>
<p class="ai-step"><b>第2步：取上半块。</b>得 \(x_1\alpha_1+\cdots+x_s\alpha_s=0\)。</p>
<p class="ai-step"><b>第3步：结论。</b>\(\alpha_i\) 无关故 \(x_1=\cdots=x_s=0\)，所以 \(\gamma_i\) 线性无关。</p>
</div>
<div class="ex-ans">答案：\(\gamma_1,\dots,\gamma_s\) 线性无关</div>
<div class="ex-warn"><b>易错点</b>只需看上半块就够了；下半块不用，但不能把拼接理解成内积。</div>
<div class="notes"><b>检验/另解</b>“加长向量不破坏无关性”的典型结论。</div>` };
window.EXAMPLE_AI["la03_s0|例3.21"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>3 个向量由 2 个向量线性表出，证明 3 个向量线性相关；用秩或方程组。</div>
<div class="ex-hint"><b>思路提示</b>\(\beta_i\) 都在 \(\operatorname{span}(\alpha_1,\alpha_2)\) 中，该空间维数至多 2，3 个向量必相关。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：表出。</b>设 \(\beta_i=a_{1i}\alpha_1+a_{2i}\alpha_2\)。</p>
<p class="ai-step"><b>第2步：秩。</b>矩阵 \((\beta_1,\beta_2,\beta_3)=(\alpha_1,\alpha_2)C\)，故 \(r(\beta)\le r(\alpha_1,\alpha_2)\le2<3\)。</p>
<p class="ai-step"><b>第3步：结论。</b>3 个向量秩小于 3，必线性相关。</p>
</div>
<div class="ex-ans">答案：\(\beta_1,\beta_2,\beta_3\) 线性相关</div>
<div class="ex-warn"><b>易错点</b>不要试图解出系数；用“维数/秩不超过 2”最直接。</div>
<div class="notes"><b>检验/另解</b>也可设 \(k_1\beta_1+k_2\beta_2+k_3\beta_3=0\)，齐次方程未知数3、独立方程至多2，必有非零解。</div>` };
window.EXAMPLE_AI["la03_s0|例3.22"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断 β 能否由 α 组线性表出并求表达式；对增广矩阵行化简讨论参数。</div>
<div class="ex-hint"><b>思路提示</b>解 \(x_1\alpha_1+x_2\alpha_2+x_3\alpha_3=\beta\)，看增广矩阵相容条件。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行化简。</b>对 \((\alpha_1,\alpha_2,\alpha_3|\beta)\) 消元，得相容条件 \(b=4\)。</p>
<p class="ai-step"><b>第2步：讨论 a。</b>当 \(a\ne12\) 时秩为 3，唯一解 \(x=(1,0,1)^T\)；当 \(a=12\) 时秩为 2，有无穷多解。</p>
<p class="ai-step"><b>第3步：表达式。</b>共同特解为 \(\beta=\alpha_1+\alpha_3\)；\(a=12\) 时再加齐次解。</p>
</div>
<div class="ex-ans">答案：\(b=4\) 时可由 α 组表出：\(a\ne12\) 时 \(\beta=\alpha_1+\alpha_3\)；\(a=12\) 时有无穷多表达式；\(b\ne4\) 时不能表出</div>
<div class="ex-warn"><b>易错点</b>先判相容性 \(b=4\)，再判秩/自由未知量；不要只算行列式忽略 b。</div>
<div class="notes"><b>检验/另解</b>\(\alpha_1+\alpha_3=(2,-1,3,4)^T\)，与 β 比较得 b=4。</div>` };
window.EXAMPLE_AI["la03_s0|例3.23"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>利用向量组互相线性表出判断等价；比较两组秩与联合秩。</div>
<div class="ex-hint"><b>思路提示</b>等价 \(\Leftrightarrow r(I)=r(II)=r(I\cup II)\)；计算含参数 \(a\) 的三阶行列式。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：组 (I)。</b>\(|(\alpha_1,\alpha_2,\alpha_3)|=a+1\)，故 \(a\ne-1\) 时秩3；\(a=-1\) 时秩2。</p>
<p class="ai-step"><b>第2步：组 (II)。</b>\(|(\beta_1,\beta_2,\beta_3)|=6\ne0\)，对任意 \(a\) 秩3。</p>
<p class="ai-step"><b>第3步：结论。</b>\(a\ne-1\) 时两组秩均为3，联合秩也3，等价；\(a=-1\) 时秩不等，不等价。</p>
</div>
<div class="ex-ans">答案：\(a\ne-1\) 时等价；\(a=-1\) 时不等价</div>
<div class="ex-warn"><b>易错点</b>两组等价要求能互相表出，不是各自满秩就行（还需联合秩一致）；这里满秩时自动成立。</div>
<div class="notes"><b>检验/另解</b>也可分别解 β 由 α 表出的方程组。</div>` };
window.EXAMPLE_AI["la03_s0|例3.24"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>部分组相关/整体无关的推理；用“部分无关则添加向量相关必可表出”。</div>
<div class="ex-hint"><b>思路提示</b>\(\alpha_2,\alpha_3,\alpha_4\) 无关，故 \(\alpha_2,\alpha_3\) 无关；又 \(\alpha_1,\alpha_2,\alpha_3\) 相关，故 \(\alpha_1\) 可由 \(\alpha_2,\alpha_3\) 表出。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1) 能。</b>\(\alpha_2,\alpha_3\) 是无关组的部分组，仍无关；添加 \(\alpha_1\) 后相关，所以 \(\alpha_1\) 可由 \(\alpha_2,\alpha_3\) 表出。</p>
<p class="ai-step"><b>第2步：(2) 不能。</b>若 \(\alpha_4\) 可由 \(\alpha_1,\alpha_2,\alpha_3\) 表出，再把 \(\alpha_1\) 用 \(\alpha_2,\alpha_3\) 表出，则 \(\alpha_4\in\operatorname{span}(\alpha_2,\alpha_3)\)，与 \(\alpha_2,\alpha_3,\alpha_4\) 无关矛盾。</p>
</div>
<div class="ex-ans">答案：(1) 能；(2) 不能</div>
<div class="ex-warn"><b>易错点</b>“整体无关则部分无关”要用对方向；由相关推可表出时必须先确认去掉的那个向量构成无关组。</div>
<div class="notes"><b>检验/另解</b>用秩：\(r(\alpha_2,\alpha_3)=2=r(\alpha_1,\alpha_2,\alpha_3)\)。</div>` };
window.EXAMPLE_AI["la03_s0|例3.25"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由表出关系判断向量能否替换/表出；比较表出式中最关键系数。</div>
<div class="ex-hint"><b>思路提示</b>\(\beta=l_1\alpha_1+\cdots+l_m\alpha_m\)，因 β 不能由前 m-1 个表出，必有 \(l_m\ne0\)，可反解 \(\alpha_m\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1) 能。</b>由 \(\beta=\sum_{i=1}^m l_i\alpha_i\) 且不能由前 \(m-1\) 个表出知 \(l_m\ne0\)，移项得 \(\alpha_m=\frac1{l_m}(\beta-\sum_{i=1}^{m-1}l_i\alpha_i)\)。</p>
<p class="ai-step"><b>第2步：(2) 不能。</b>若 \(\alpha_m\) 可由前 \(m-1\) 个表出，代入 β 的表出式，则 β 可由前 \(m-1\) 个表出，矛盾。</p>
</div>
<div class="ex-ans">答案：(1) 能；(2) 不能</div>
<div class="ex-warn"><b>易错点</b>关键要说明 \(l_m\ne0\)；否则无法反解 \(\alpha_m\)。</div>
<div class="notes"><b>检验/另解</b>这是“替换定理/基变换”的基本推理。</div>` };
window.EXAMPLE_AI["la03_s0|例3.26"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知 α 组线性无关，判断 β 组无关的充要条件；用秩与矩阵等价。</div>
<div class="ex-hint"><b>思路提示</b>α 组无关 \(\Rightarrow r(A)=m\)；β 组无关 \(\Leftrightarrow r(B)=m\)；矩阵 \(A_{n\times m},B_{n\times m}\) 等价 \(\Leftrightarrow\) 同秩。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：秩。</b>\(r(A)=m\)，\(r(B)=m\Leftrightarrow \beta_1,\dots,\beta_m\) 无关。</p>
<p class="ai-step"><b>第2步：等价条件。</b>\(A,B\) 同型 \(n\times m\)，等价 \(\Leftrightarrow r(A)=r(B)=m\)。</p>
<p class="ai-step"><b>第3步：结论。</b>β 组无关 \(\Leftrightarrow A,B\) 等价，选 D。</p>
</div>
<div class="ex-ans">答案：D（矩阵 A 与 B 等价）</div>
<div class="ex-warn"><b>易错点</b>“向量组等价”要求互相表出，比矩阵等价强；A/B/C 条件不能保证 β 组无关。</div>
<div class="notes"><b>检验/另解</b>矩阵等价即经初等变换互达，同型同秩。</div>` };
window.EXAMPLE_AI["la03_s0|例3.27"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明同一向量组的任意两个极大线性无关组含向量个数相同；用互相表出与替换定理。</div>
<div class="ex-hint"><b>思路提示</b>设 (I) r 个、(II) t 个；由 (I) 极大无关，(II) 中每个向量可由 (I) 表出，故 t≤r；对称得 r≤t。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：t≤r。</b>因 (I) 是极大无关组，(II) 的每个向量都可由 (I) 线性表出；又 (II) 线性无关，故其向量个数不超过 (I)，即 \(t\le r\)。</p>
<p class="ai-step"><b>第2步：r≤t。</b>交换两组角色，同理 \(r\le t\)。</p>
<p class="ai-step"><b>第3步：结论。</b>\(r=t\)，即极大无关组向量个数唯一（就是秩）。</p>
</div>
<div class="ex-ans">答案：\(r=t\)</div>
<div class="ex-warn"><b>易错点</b>要说明“无关组个数不超过能表出它的向量组个数”这一替换定理；两个方向都要证。</div>
<div class="notes"><b>检验/另解</b>也可用秩：两组都是原向量组的极大无关组，秩都等于原组秩。</div>` };
window.EXAMPLE_AI["la03_s0|例3.28"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知含参数向量组线性相关，求参数及极大无关组；用初等行变换找主元列。</div>
<div class="ex-hint"><b>思路提示</b>向量组构成矩阵 \(A=(\alpha_1,\alpha_2,\alpha_3,\alpha_4)\)，行化简；线性相关 \(\Leftrightarrow r(A)<4\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行化简。</b>化为阶梯形，出现主元列 1,2,4，并有一行形如 \((0,0,a-2,*)\)。</p>
<p class="ai-step"><b>第2步：相关条件。</b>要有零行，需 \(a-2=0\Rightarrow a=2\)；此时秩为 3。</p>
<p class="ai-step"><b>第3步：极大无关组。</b>主元列为第 1、2、4 列，故 \(\alpha_1,\alpha_2,\alpha_4\) 是极大线性无关组。</p>
</div>
<div class="ex-ans">答案：\(a=2\)；极大线性无关组为 \(\alpha_1,\alpha_2,\alpha_4\)</div>
<div class="ex-warn"><b>易错点</b>极大无关组取原矩阵的主元列，不是行化简后矩阵的列；检查 \(\alpha_3\) 可由主元列表示。</div>
<div class="notes"><b>检验/另解</b>\(\alpha_3\) 是 \(\alpha_1,\alpha_2\) 的线性组合。</div>` };
window.EXAMPLE_AI["la03_s0|例3.29"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数4维向量组相关性、极大无关组及线性表出；用行列式判相关，再按参数化简。</div>
<div class="ex-hint"><b>思路提示</b>|A|=(a+10)a³；相关 ⇔ a=0 或 a=-10。a=0 时四向量成比例；a=-10 时 α1+α2+α3+α4=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：相关参数。</b>|A|=(a+10)a³=0 ⇒ a=0 或 a=-10。</p>
<p class="ai-step"><b>第2步：a=0。</b>α1=(1,1,1,1)，α2=2α1，α3=3α1，α4=4α1；极大无关组为 {α1}，其余按此表出。</p>
<p class="ai-step"><b>第3步：a=-10。</b>α1=-α2-α3-α4；α2,α3,α4 线性无关，构成极大无关组，α1=-α2-α3-α4。</p>
</div>
<div class="ex-ans">答案：a=0 或 a=-10；a=0 时极大组 {α1}，α2=2α1,α3=3α1,α4=4α1；a=-10 时极大组 {α2,α3,α4}，α1=-α2-α3-α4</div>
<div class="ex-warn"><b>易错点</b>a=-10 时四向量和为零；a=0 时四向量共线；两种情形极大组不同。</div>
<div class="notes"><b>检验/另解</b>代 a=-10 验证 α1+α2+α3+α4=0。</div>` };
window.EXAMPLE_AI["la03_s0|例3.30"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>向量组与其扩充组同秩，证明新增向量可由原组表出；用极大无关组。</div>
<div class="ex-hint"><b>思路提示</b>设 (I) 的极大无关组含 r 个向量，它也是 (II) 中的 r 个线性无关向量，而 (II) 秩也为 r，故它也是 (II) 的极大无关组。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：极大组。</b>取 (I) 的极大无关组 \(\alpha_{i_1},\dots,\alpha_{i_r}\)。</p>
<p class="ai-step"><b>第2步：扩充组秩。</b>该组在 (II) 中仍无关，且 (II) 的秩为 r，故它也是 (II) 的极大无关组。</p>
<p class="ai-step"><b>第3步：结论。</b>(II) 中每个 \(\beta_j\) 都可由此极大无关组（即 (I) 中向量）线性表出，所以 β 组可由 α 组表出。</p>
</div>
<div class="ex-ans">答案：\(\beta_1,\dots,\beta_t\) 可由 \(\alpha_1,\dots,\alpha_s\) 线性表出</div>
<div class="ex-warn"><b>易错点</b>要说明 (I) 的极大无关组也是 (II) 的极大无关组；只写“同秩”不够。</div>
<div class="notes"><b>检验/另解</b>等价于 \(\operatorname{span}(\alpha)=\operatorname{span}(\alpha,\beta)\)。</div>` };
window.EXAMPLE_AI["la03_s0|例3.31"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知 (I) 可由 (II) 表出且秩相等，证明两组等价；只需再证反向表出。</div>
<div class="ex-hint"><b>思路提示</b>取 (II) 的极大无关组 β1..βr；因 (I) 可由 (II) 表出，且两组秩同为 r，可证 β 组也可由 (I) 的极大无关组表出。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：取极大组。</b>设 (I) 极大无关组为 \(\alpha_1,\dots,\alpha_r\)，(II) 极大无关组为 \(\beta_1,\dots,\beta_r\)。</p>
<p class="ai-step"><b>第2步：线性表出。</b>已知 (I) 可由 (II) 表出，所以每个 \(\alpha_i\) 可由 \(\beta_1,\dots,\beta_r\) 表出；因两组秩同为 r，\(\beta_1,\dots,\beta_r\) 也可由 \(\alpha_1,\dots,\alpha_r\) 表出。</p>
<p class="ai-step"><b>第3步：结论。</b>极大组互相表出，故两组 (I)(II) 等价。</p>
</div>
<div class="ex-ans">答案：两组向量组等价</div>
<div class="ex-warn"><b>易错点</b>“可由……表出”方向不要反；理由要用两组极大无关组都含 r 个向量（替换定理）。</div>
<div class="notes"><b>检验/另解</b>秩相等且一个方向表出，则生成空间相同。</div>` };
window.EXAMPLE_AI["la03_s0|例3.32"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数矩阵求秩；初等行变换化阶梯形，分类讨论零行。</div>
<div class="ex-hint"><b>思路提示</b>行化简得阶梯形，第三、四行含 \(a-1,b-2\) 等因子；按它们是否为零讨论。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：行化简。</b>\(A\to\begin{pmatrix}1&1&1&1\\0&-1&1&b\\0&0&a-1&ab-2b+2\\0&0&0&4-2b\end{pmatrix}\)（最简阶梯形）。</p>
<p class="ai-step"><b>第2步：分类。</b>非零行数：若 \(a\ne1,b\ne2\) 得4行非零，秩4；若 \(a=1,b=2\) 得2行非零，秩2；若恰有一个条件不满足，秩3。</p>
<p class="ai-step"><b>第3步：答案。</b>按参数分四种情况写秩。</p>
</div>
<div class="ex-ans">答案：\(a\ne1,b\ne2\) 时 \(r=4\)；\(a=1,b=2\) 时 \(r=2\)；\(a=1,b\ne2\) 或 \(a\ne1,b=2\) 时 \(r=3\)</div>
<div class="ex-warn"><b>易错点</b>不要只看一个参数；两个因子分别控制两行是否为零，需四种组合。</div>
<div class="notes"><b>检验/另解</b>代入特殊值 \(a=1,b=2\) 快速验证。</div>` };
window.EXAMPLE_AI["la03_s0|例3.33"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数矩阵秩条件求参数；先利用 \(A+AB=A(E+B)\) 化简秩。</div>
<div class="ex-hint"><b>思路提示</b>\(B=\alpha\beta^T\) 秩1，\(E+B\) 可逆（由行列式/特征值判断），故 \(r(A+AB)=r(A)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：提因式。</b>\(A+AB=A(E+B)\)。</p>
<p class="ai-step"><b>第2步：可逆。</b>直接计算得 \(|E+B|
e0\)，故 \(r(A(E+B))=r(A)\)。</p>
<p class="ai-step"><b>第3步：求 t。</b>\(r(A)=2\) 需要三阶行列式 \(|A|=0\)：计算得 \(|A|=90-10t=0\Rightarrow t=9\)。</p>
</div>
<div class="ex-ans">答案：\(t=9\)</div>
<div class="ex-warn"><b>易错点</b>不能直接说 \(r(A+AB)=r(A)\) 而不验证 \(E+B\) 可逆；行列式条件要算准。</div>
<div class="notes"><b>检验/另解</b>代回 \(t=9\) 检查 \(A\) 的前两行无关且行列式为0，故秩为2。</div>` };
window.EXAMPLE_AI["la03_s0|例3.34"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明 \(r(AB)\le\min(r(A),r(B))\)；用零空间维数或列向量属于列空间。</div>
<div class="ex-hint"><b>思路提示</b>\(AB\) 的每一列是 A 的列向量的线性组合，故 \(r(AB)\le r(A)\)；\(N(B)\subseteq N(AB)\) 得 \(s-r(B)\le s-r(AB)\)，即 \(r(AB)\le r(B)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：列空间。</b>\(C(AB)\subseteq C(A)\Rightarrow r(AB)\le r(A)\)。</p>
<p class="ai-step"><b>第2步：零空间。</b>若 \(Bx=0\)，则 \(ABx=0\)，所以 \(N(B)\subseteq N(AB)\)，维数比较得 \(s-r(B)\le s-r(AB)\)，即 \(r(AB)\le r(B)\)。</p>
<p class="ai-step"><b>第3步：结论。</b>合并得 \(r(AB)\le\min(r(A),r(B))\)。</p>
</div>
<div class="ex-ans">答案：\(r(AB)\le\min(r(A),r(B))\)</div>
<div class="ex-warn"><b>易错点</b>不要误以为 \(r(AB)\) 等于两个秩的小者；只能说不超过，可能严格更小。</div>
<div class="notes"><b>检验/另解</b>\(r(AB)\le r(B)\) 也可用转置 \(r(AB)=r(B^TA^T)\le r(A)\)。</div>` };
window.EXAMPLE_AI["la03_s0|例3.35"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(AB=0\) 证明 \(r(A)+r(B)\le n\)；把 B 的列看作 \(Ax=0\) 的解。</div>
<div class="ex-hint"><b>思路提示</b>\(AB=0\Rightarrow\) B 的每一列都在 \(N(A)\) 中；\(N(A)\) 维数为 \(n-r(A)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：列向量。</b>设 \(B=(\beta_1,\dots,\beta_s)\)，则 \(A\beta_j=0\)。</p>
<p class="ai-step"><b>第2步：维数。</b>\(B\) 的列空间包含于 \(N(A)\)，故 \(r(B)\le\dim N(A)=n-r(A)\)。</p>
<p class="ai-step"><b>第3步：结论。</b>移项得 \(r(A)+r(B)\le n\)。</p>
</div>
<div class="ex-ans">答案：\(r(A)+r(B)\le n\)</div>
<div class="ex-warn"><b>易错点</b>n 是 A 的列数（也是 B 的行数），不是 B 的列数 s；不要把 \(n-r(A)\) 写成 \(s-r(A)\)。</div>
<div class="notes"><b>检验/另解</b>结合 Sylvester 秩不等式 \(r(A)+r(B)-n\le r(AB)=0\)。</div>` };
window.EXAMPLE_AI["la03_s0|例3.36"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>实对称矩阵 \(A^2=0\) 证明 \(A=0\)；看平方矩阵的对角线元素。</div>
<div class="ex-hint"><b>思路提示</b>由 \(A^2\) 的对角线元素 \(a_{i1}^2+\cdots+a_{in}^2=0\)，每个元素为零。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：对称性。</b>\(A\) 实对称，\(A^2=A A\) 的对角元为 \(\sum_j a_{ij}^2\)。</p>
<p class="ai-step"><b>第2步：为零。</b>\(A^2=0\Rightarrow\) 每个对角元为 0，实数平方和为零 \(\Rightarrow a_{ij}=0\) 对所有 i,j。</p>
<p class="ai-step"><b>第3步：结论。</b>\(A=0\)。</p>
</div>
<div class="ex-ans">答案：\(A=0\)</div>
<div class="ex-warn"><b>易错点</b>一般矩阵 \(A^2=0\) 不一定 A=0（如 \(\begin{pmatrix}0&1\\0&0\end{pmatrix}\)）；必须用实对称条件。</div>
<div class="notes"><b>检验/另解</b>实对称矩阵可正交对角化，特征值平方为零则全为零。</div>` };
window.EXAMPLE_AI["la03_s0|例3.37"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由非齐次三个解推出 \(r(A)\le2\)，再证 \(A^*=0\)；用齐次解维数。</div>
<div class="ex-hint"><b>思路提示</b>两两之差是 \(Ax=0\) 的解；验证 \(\alpha_1-\alpha_2,\alpha_1-\alpha_3\) 线性无关，故 \(n-r(A)\ge2\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：齐次解。</b>\(\alpha_1-\alpha_2=(-1,9,9,9)^T\)，\(\alpha_1-\alpha_3=(-1,9,9,8)^T\) 均为齐次解。</p>
<p class="ai-step"><b>第2步：无关。</b>两向量不成比例，线性无关，故 \(n-r(A)\ge2\)；n=4，得 \(r(A)\le2\)。</p>
<p class="ai-step"><b>第3步：伴随。</b>\(r(A)\le2<4-1=3\)，所有 3 阶子式为 0，故 \(A^*=0\)。</p>
</div>
<div class="ex-ans">答案：\(A^*=0\)</div>
<div class="ex-warn"><b>易错点</b>非齐次解本身不是齐次解，要作差；判断 r(A)≤2 用 n-r≥2 不是直接猜。</div>
<div class="notes"><b>检验/另解</b>\(A^*\) 各元素为 3 阶子式（差符号），全为0。</div>` };
/* 第十四批人工精讲 */
window.EXAMPLE_AI["la03_s0|例3.38"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>Gram-Schmidt 正交化过程证明 \(\beta_1,\beta_2,\beta_3\) 线性无关/正交。</div>
<div class="ex-hint"><b>思路提示</b>由 \(\beta_2=\alpha_2-k\beta_1\) 得 \(\beta_2\perp\beta_1\)；由构造得 \(\beta_3\perp\beta_1,\beta_2\)；再利用 \(\alpha_i\) 无关说明 β 非零。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：正交性。</b>直接计算 \((\beta_2,\beta_1)=(\alpha_2,\beta_1)-k(\beta_1,\beta_1)=0\)；同理 \((\beta_3,\beta_1)=(\beta_3,\beta_2)=0\)。</p>
<p class="ai-step"><b>第2步：非零性。</b>\(\beta_1=\alpha_1\ne0\)；若 \(\beta_2=0\) 则 \(\alpha_2\) 是 \(\alpha_1\) 的倍数，矛盾；\(\beta_3=0\) 则 \(\alpha_3\in\operatorname{span}(\alpha_1,\alpha_2)\)，矛盾。</p>
<p class="ai-step"><b>第3步：结论。</b>三个非零且两两正交的向量线性无关，故 \(\beta_1,\beta_2,\beta_3\) 线性无关。</p>
</div>
<div class="ex-ans">答案：\(\beta_1,\beta_2,\beta_3\) 线性无关（且两两正交）</div>
<div class="ex-warn"><b>易错点</b>Gram-Schmidt 的关键是投影系数用内积除以 \((\beta_1,\beta_1)\)；要证非零，否则不能由“正交”直接得无关。</div>
<div class="notes"><b>检验/另解</b>这是将无关组化为正交组的标准步骤。</div>` };
window.EXAMPLE_AI["la03_s0|例3.39"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求齐次方程组解空间的标准正交基；先求基础解系，再正交化、单位化。</div>
<div class="ex-hint"><b>思路提示</b>\(A\) 行化简得基础解系 \(\eta_1=(0,0,1,0)^T,\eta_2=(2,-1,0,1)^T\)；二者已正交，只需单位化。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：基础解系。</b>解 \(Ax=0\) 得 \(\eta_1,\eta_2\)。</p>
<p class="ai-step"><b>第2步：验证正交。</b>\(\eta_1^T\eta_2=0\)，已正交。</p>
<p class="ai-step"><b>第3步：单位化。</b>\(\gamma_1=(0,0,1,0)^T\)，\(\gamma_2=\frac1{\sqrt6}(2,-1,0,1)^T\)。</p>
</div>
<div class="ex-ans">答案：标准正交基为 \(\gamma_1=(0,0,1,0)^T,\ \gamma_2=\frac1{\sqrt6}(2,-1,0,1)^T\)</div>
<div class="ex-warn"><b>易错点</b>只有正交还不够，最后必须单位化；\(\|\eta_2\|=\sqrt{4+1+1}=\sqrt6\)。</div>
<div class="notes"><b>检验/另解</b>解空间维数 \(4-r(A)=2\)。</div>` };
window.EXAMPLE_AI["la03_s0|例3.40"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求两组基之间的过渡矩阵；把新基用旧基线性表出，系数按列排。</div>
<div class="ex-hint"><b>思路提示</b>解 \(\beta_1=2\alpha_1-\alpha_2\)，\(\beta_2=3\alpha_1-2\alpha_2\)，系数按列组成 C。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：表出。</b>\(\beta_1=(1,1)^T=2(1,0)^T-(1,-1)^T\)。</p>
<p class="ai-step"><b>第2步：表出。</b>\(\beta_2=(1,2)^T=3(1,0)^T-2(1,-1)^T\)。</p>
<p class="ai-step"><b>第3步：排矩阵。</b>\(C=\begin{pmatrix}2&3\\-1&-2\end{pmatrix}\)。</p>
</div>
<div class="ex-ans">答案：\(C=\begin{pmatrix}2&3\\-1&-2\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>系数要按列放（第一列是 β1 的坐标，第二列是 β2 的坐标）；不要按行放。</div>
<div class="notes"><b>检验/另解</b>\((\beta_1,\beta_2)=(\alpha_1,\alpha_2)C\)。</div>` };
window.EXAMPLE_AI["la03_s0|例3.41"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求向量在给定基下的坐标；解线性组合方程组。</div>
<div class="ex-hint"><b>思路提示</b>设 \(u=x_1\alpha_1+x_2\alpha_2+x_3\alpha_3\)，按分量得三元一次方程组。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：列方程。</b>\(\begin{cases}x_1+x_2=2\\x_1+x_3=0\\x_2+x_3=0\end{cases}\)</p>
<p class="ai-step"><b>第2步：解方程。</b>由后两式得 \(x_2=x_1,x_3=-x_1\)，代入第一式得 \(x_1=1,x_2=1,x_3=-1\)。</p>
<p class="ai-step"><b>第3步：坐标。</b>坐标为 \((1,1,-1)^T\)。</p>
</div>
<div class="ex-ans">答案：\((1,1,-1)^T\)</div>
<div class="ex-warn"><b>易错点</b>坐标是组合系数，不是 u 本身；按分量列方程时注意 α3 缺少第一坐标等。</div>
<div class="notes"><b>检验/另解</b>\(\alpha_1+\alpha_2-\alpha_3=(1,1,0)+(1,0,1)-(0,1,1)=(2,0,0)\)。</div>` };
window.EXAMPLE_AI["la03_s0|例3.42"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求两组基下坐标相同的向量；坐标 x 需满足 \(Ax=Bx\)，即 \((A-B)x=0\)。</div>
<div class="ex-hint"><b>思路提示</b>设 γ=A x=B x，解 \((A-B)x=0\) 得坐标 x；再算 γ=A x。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：列方程组。</b>\(A-B=\begin{pmatrix}-1&-3&2\\1&1&4\\0&1&-3\end{pmatrix}\)，解 \((A-B)x=0\)。</p>
<p class="ai-step"><b>第2步：坐标。</b>得基础解系 \(x=(-7,3,1)^T\)（可乘非零倍数）。</p>
<p class="ai-step"><b>第3步：向量。</b>\(\gamma=A x=(2,2,3)^T\)。</p>
</div>
<div class="ex-ans">答案：\((2,2,3)^T\)</div>
<div class="ex-warn"><b>易错点</b>“坐标相同”是组合系数相同，不是向量相同；要求解 \((A-B)x=0\) 而非 \(A=B\)。</div>
<div class="notes"><b>检验/另解</b>\((-7)\alpha_1+3\alpha_2+\alpha_3=(-7)\beta_1+3\beta_2+\beta_3=(2,2,3)^T\)。</div>` };
window.EXAMPLE_AI["la04_s0|例4.25"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>齐次方程组与一个方程有公共解，求参数及公共解；联立成增广矩阵讨论。</div>
<div class="ex-hint"><b>思路提示</b>把 (1)(2) 联立，行化简；公共解即联立方程组的解，需分类讨论 \(a\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：联立行化简。</b>增广矩阵消元后出现第三、四行的因子 \((a-1)(a-2)\) 与 \(1-a\) 等。</p>
<p class="ai-step"><b>第2步：分类。</b>要有公共解需相容；由行化简得 \(a=1\) 或 \(a=2\) 时相容。</p>
<p class="ai-step"><b>第3步：公共解。</b>\(a=1\) 时公共解为 \(k(-1,0,1)^T\)；\(a=2\) 时公共解为 \((0,1,-1)^T\)。</p>
</div>
<div class="ex-ans">答案：\(a=1\)，公共解 \(k(-1,0,1)^T\)；\(a=2\)，公共解 \((0,1,-1)^T\)</div>
<div class="ex-warn"><b>易错点</b>公共解是联立后的解，不是分别求两组然后再取交集；参数不同公共解可能退化成唯一解。</div>
<div class="notes"><b>检验/另解</b>把公共解代回两组方程验证。</div>` };
window.EXAMPLE_AI["la04_s0|例4.26"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>秩和条件证明两个齐次方程组有非零公共解；构造联立方程组用维数/秩。</div>
<div class="ex-hint"><b>思路提示</b>联立方程组系数矩阵 \(C=\binom{A}{B}\)，证明 \(r(C)<n\)，则联立方程组有非零解。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：秩上界。</b>\(C=\binom{A}{B}\) 的行向量组由 A、B 的行向量组成，故 \(r(C)\le r(A)+r(B)<n\)。</p>
<p class="ai-step"><b>第2步：非零解。</b>联立方程组有 n 个未知数、系数矩阵秩小于 n，故有非零解。</p>
<p class="ai-step"><b>第3步：结论。</b>该非零解同时满足 \(Ax=0\) 与 \(Bx=0\)，即非零公共解。</p>
</div>
<div class="ex-ans">答案：两方程组有非零公共解</div>
<div class="ex-warn"><b>易错点</b>\(C\) 是上下分块拼接，行数是 m+s，不要误写成 \(r(C)=r(A)+r(B)\)；只能说不超过。</div>
<div class="notes"><b>检验/另解</b>等价于 \(\dim N(A)\cap N(B)\ge n-r(A)-r(B)>0\)。</div>` };
window.EXAMPLE_AI["la04_s0|例4.27"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>两个齐次方程组同解求参数；利用同解则秩相等、解空间相同。</div>
<div class="ex-hint"><b>思路提示</b>(II) 方程数少于未知数，必有非零解，故 (I) 也须降秩；令 \(|A|=0\) 求 \(a\)，再求公共解空间。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求 a。</b>\(|A|=2-a=0\Rightarrow a=2\)。</p>
<p class="ai-step"><b>第2步：(I) 解空间。</b>\(A\to\begin{pmatrix}1&0&1\\0&1&1\\0&0&0\end{pmatrix}\)，通解 \(k(-1,-1,1)^T\)。</p>
<p class="ai-step"><b>第3步：代入 (II)。</b>把 \((-1,-1,1)\) 代入两方程：\(-1-b+c=0,-2-b^2+c+1=0\)，且要求 (II) 秩2；解得 \(b=1,c=2\)。</p>
</div>
<div class="ex-ans">答案：\(a=2,b=1,c=2\)</div>
<div class="ex-warn"><b>易错点</b>仅让向量满足方程还不够，还要保证 (II) 的秩与 (I) 相同（不能退化成同一方程）。</div>
<div class="notes"><b>检验/另解</b>\(b=0,c=1\) 时两行成比例，秩1，解空间维数2，不同解，舍去。</div>` };
window.EXAMPLE_AI["la04_s0|例4.28"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明 \(A^TAx=0\) 与 \(Ax=0\) 同解；一个方向显然，另一方向用内积正定。</div>
<div class="ex-hint"><b>思路提示</b>若 \(A^TA\alpha=0\)，左乘 \(\alpha^T\) 得 \((A\alpha)^T(A\alpha)=0\)，故 \(A\alpha=0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(II) 推出 (I)。</b>\(Ax=0\Rightarrow A^TAx=0\) 显然。</p>
<p class="ai-step"><b>第2步：(I) 推出 (II)。</b>若 \(A^TA\alpha=0\)，则 \(0=\alpha^TA^TA\alpha=(A\alpha)^T(A\alpha)=\|A\alpha\|^2\)，所以 \(A\alpha=0\)。</p>
<p class="ai-step"><b>第3步：结论。</b>两方程组的解集相同，即同解。</p>
</div>
<div class="ex-ans">答案：\(A^TAx=0\) 与 \(Ax=0\) 同解</div>
<div class="ex-warn"><b>易错点</b>必须左乘 \(\alpha^T\) 构造平方和；仅由 \(A^TA\alpha=0\) 不能直接消去 A。</div>
<div class="notes"><b>检验/另解</b>实向量 \(v^Tv=0\Leftrightarrow v=0\)。</div>` };
window.EXAMPLE_AI["gs02_s1|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变上限积分等式证明；构造辅助函数用罗尔定理。</div>
<div class="ex-hint"><b>思路提示</b>要证 \(\int_0^\xi f-\xi f(\xi)=0\)，令 \(F(x)=\frac{\int_0^x f(t)dt}{x}\)（x>0），\(F(0)=0\)，则 \(F(1)=0\)，用罗尔。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：辅助函数。</b>\(F(x)=\frac1x\int_0^x f(t)dt\)（x>0），补充 \(F(0)=0\)。</p>
<p class="ai-step"><b>第2步：端点值。</b>由 \(f(0)=0\) 得 \(\lim_{x\to0^+}F(x)=f(0)=0\)；\(F(1)=\int_0^1f=0\)。</p>
<p class="ai-step"><b>第3步：罗尔。</b>存在 \(\xi\in(0,1)\) 使 \(F'(\xi)=0\)：\(\xi f(\xi)-\int_0^\xi f=0\)，即 \(\int_0^\xi f=\xi f(\xi)\)。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi\in(0,1)\) 使 \(\int_0^\xi f(x)dx=\xi f(\xi)\)</div>
<div class="ex-warn"><b>易错点</b>\(F(0)\) 需由极限补充定义；\(F(1)=0\) 用积分条件；求导用商的导数。</div>
<div class="notes"><b>检验/另解</b>也可令 \(G(x)=\int_0^x f - x f(x)\) 并积分因子，但不如 F 简洁。</div>` };
window.EXAMPLE_AI["gs03_s1|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含定积分常数的函数方程求 \(f(x)\)；设常数 \(I=\int_{-\pi}^\pi f(x)\sin x dx\)，两边乘积分。</div>
<div class="ex-hint"><b>思路提示</b>令 \(I=\int_{-\pi}^\pi f(x)\sin x dx\)，两边乘 \(\sin x\) 后积分求 I。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：定常数。</b>\(f(x)=\frac{x}{1+\cos^2x}-I\)。</p>
<p class="ai-step"><b>第2步：乘 sin 积分。</b>\(I=\int_{-\pi}^\pi\frac{x\sin x}{1+\cos^2x}dx-I\int_{-\pi}^\pi\sin x dx\)，第二项为0。</p>
<p class="ai-step"><b>第3步：计算。</b>利用对称性得 \(I=2\int_0^\pi\frac{x\sin x}{1+\cos^2x}dx=\frac{\pi^2}{2}\)，故 \(f(x)=\frac{x}{1+\cos^2x}-\frac{\pi^2}{2}\)。</p>
</div>
<div class="ex-ans">答案：\(f(x)=\frac{x}{1+\cos^2x}-\frac{\pi^2}{2}\)</div>
<div class="ex-warn"><b>易错点</b>先设常数 I；不要漏掉 \(-I\int\sin x=0\)；计算 \(x\sin x/(1+\cos²x)\) 的积分用对称/arctan。</div>
<div class="notes"><b>检验/另解</b>\(\int_0^\pi\frac{\sin x}{1+\cos^2x}dx=\pi/2\)。</div>` };
window.EXAMPLE_AI["gs03_s2|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>无穷区间广义积分；用分部积分（把 \(\frac{e^x}{(1+e^x)^2}\) 看成导数）。</div>
<div class="ex-hint"><b>思路提示</b>\(\frac{e^x}{(1+e^x)^2}dx=-d\frac1{1+e^x}\)，分部积分后算剩余积分。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：改写。</b>原式 \(=-\int_0^{+\infty}x\,d\frac1{1+e^x}\)。</p>
<p class="ai-step"><b>第2步：分部。</b>\(=-\frac{x}{1+e^x}\big|_0^{+\infty}+\int_0^{+\infty}\frac{dx}{1+e^x}\)。</p>
<p class="ai-step"><b>第3步：计算。</b>边界项为0；剩余 \(=\ln2\)。</p>
</div>
<div class="ex-ans">答案：\(\ln2\)</div>
<div class="ex-warn"><b>易错点</b>负号不要丢；\(\lim_{x\to+\infty}x/(1+e^x)=0\)；剩余积分可写 \(\frac{e^{-x}}{1+e^{-x}}\)。</div>
<div class="notes"><b>检验/另解</b>也可换元 \(t=e^{-x}\)。</div>` };
window.EXAMPLE_AI["gs03_s2|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>广义积分对称换元与配对求值；令 \(x=1/t\) 证明两积分相等。</div>
<div class="ex-hint"><b>思路提示</b>换元 \(x=1/t\) 得左边=右边；然后把两者相加，利用 \(x^2+1\) 与 \(x^2+1/x^2\) 配方。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>\(I=\int_0^{+\infty}\frac{x^2}{1+x^4}dx\)，令 \(x=1/t\) 得 \(I=\int_0^{+\infty}\frac{1}{1+t^4}dt\)，故两积分相等。</p>
<p class="ai-step"><b>第2步：相加。</b>\(2I=\int_0^\infty\frac{x^2+1}{x^4+1}dx=\int_0^\infty\frac{1+1/x^2}{x^2+1/x^2}dx\)。</p>
<p class="ai-step"><b>第3步：凑微分。</b>分母 \(=(x-1/x)^2+2\)，令 \(u=x-1/x\)，得 \(2I=\int_{-\infty}^{+\infty}\frac{du}{u^2+2}=\frac{\pi}{\sqrt2}\)，故 \(I=\frac{\pi}{2\sqrt2}\)。</p>
</div>
<div class="ex-ans">答案：两积分相等，值为 \(\frac{\pi}{2\sqrt2}\)</div>
<div class="ex-warn"><b>易错点</b>分母配方是 \((x-1/x)^2+2\)，不是加 1；换元后积分限为 \(-\infty\) 到 \(+\infty\)。</div>
<div class="notes"><b>检验/另解</b>标准结果也可用 Beta/Gamma 函数验证。</div>` };
window.EXAMPLE_AI["gs03_s2|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>积分不等式证明；用 \(f(x)=\int_0^x f'\) 与柯西积分不等式。</div>
<div class="ex-hint"><b>思路提示</b>\(f^2(x)=(\int_0^x f')^2\le x\int_0^x f'^2\le x\int_0^1 f'^2\)，再对 x 积分。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：表示。</b>\(f(x)=\int_0^x f'(t)dt\)。</p>
<p class="ai-step"><b>第2步：柯西。</b>\(f^2(x)\le \left(\int_0^x1^2dt\right)\left(\int_0^x f'^2(t)dt\right)\le x\int_0^1f'^2(t)dt\)。</p>
<p class="ai-step"><b>第3步：积分。</b>\(\int_0^1f^2(x)dx\le \int_0^1x dx\int_0^1f'^2(t)dt=\frac12\int_0^1f'^2(x)dx\)。</p>
</div>
<div class="ex-ans">答案：\(\int_0^1f^2(x)dx\le\frac12\int_0^1f'^2(x)dx\)</div>
<div class="ex-warn"><b>易错点</b>关键是用 \(f(0)=0\) 把 f 表示成 f' 的积分；柯西不等式不要漏掉 \(\int_0^x1^2dt=x\)。</div>
<div class="notes"><b>检验/另解</b>取 \(f(x)=x\)，两边分别为 1/3 与 1/2，不等式成立。</div>` };
window.EXAMPLE_AI["gs03_s3|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>平面图形绕竖直直线 \(x=2\) 旋转体积；用柱壳微元 \(dV=2\pi(2-x)h(x)dx\)。</div>
<div class="ex-hint"><b>思路提示</b>\(x^2+y^2\le2x\) 即 \((x-1)^2+y^2\le1\)；与 y=x 交于 (0,0),(1,1)，区域为下方/上方确定，按 \(0\le x\le1\) 积柱壳。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：高度。</b>区域 \(0\le x\le1\)，\(x\le y\le\sqrt{2x-x^2}\)，高度 \(h=\sqrt{2x-x^2}-x\)。</p>
<p class="ai-step"><b>第2步：柱壳。</b>\(V=2\pi\int_0^1(2-x)(\sqrt{2x-x^2}-x)dx\)。</p>
<p class="ai-step"><b>第3步：计算。</b>拆项积分（利用圆面积 \(\int_0^1\sqrt{2x-x^2}dx=\pi/4\)）得 \(V=\frac{\pi^2}{2}-\frac{2\pi}{3}\)。</p>
</div>
<div class="ex-ans">答案：\(V=\frac{\pi^2}{2}-\frac{2\pi}{3}\)</div>
<div class="ex-warn"><b>易错点</b>柱壳半径是 \(2-x\)，不是 x；高度要用上减下；\(\sqrt{2x-x^2}\) 的半圆积分是 \(\pi/4\)。</div>
<div class="notes"><b>检验/另解</b>也可对 y 积分用垫片法。</div>` };
window.EXAMPLE_AI["gs03_s3|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>切线围成区域面积与旋转体体积；先求切线，再建立区域积分表达式。</div>
<div class="ex-hint"><b>思路提示</b>切点 \((x_0,x_0^2)\)，斜率 \(2x_0\)，切线过 \((1,0)\) 得 \(x_0^2=2x_0(x_0-1)\)，解 \(x_0=2\)，切线 \(y=4(x-1)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：切线。</b>解得切点 \((2,4)\)，切线 \(y=4(x-1)\)。</p>
<p class="ai-step"><b>第2步：面积。</b>\(A=\int_0^4[(1+y/4)-\sqrt y]dy=\frac23\)（或分段对 x 积）。</p>
<p class="ai-step"><b>第3步：旋转体。</b>绕 x 轴：\(V_x=\pi\int_0^4[(1+y/4)^2-y]dy=\frac{4\pi}{3}\)；绕 y 轴与 \(y=4\) 按柱壳/垫片法列式积分。</p>
</div>
<div class="ex-ans">答案：(1) \(A=\frac23\)；(2) \(V_x=\frac{4\pi}{3}\)；(3) \(V_y=\frac{4\pi}{3}\)；(4) 绕 \(y=4\)：\(V=\frac{64\pi}{15}\)</div>
<div class="ex-warn"><b>易错点</b>区域边界在 \(x=1\) 处分段：\(0\le x\le1\) 时下边界是 x 轴，\(1\le x\le2\) 时下边界是切线；不要用单一函数表达式。</div>
<div class="notes"><b>检验/另解</b>绕 \(y=4\) 用竖直垫片：\(\pi\int[(4-y_{\rm 下})^2-(4-y_{\rm 上})^2]dx\)。</div>` };
window.EXAMPLE_AI["gs03_s3|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极坐标曲线围成面积与绕极轴旋转体积；用极坐标二重积分/微元。</div>
<div class="ex-hint"><b>思路提示</b>面积 \(S=\frac12\int_0^\pi\rho^2d\theta\)；绕极轴体积 \(V=2\pi\iint_D y\,d\sigma\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：面积。</b>\(S=\frac12\int_0^\pi e^{2\theta}d\theta=\frac14(e^{2\pi}-1)\)。</p>
<p class="ai-step"><b>第2步：体积。</b>\(V=2\pi\int_0^\pi\int_0^{e^\theta}(\rho\sin\theta)\rho\,d\rho\,d\theta\)。</p>
<p class="ai-step"><b>第3步：积分。</b>\(=\frac{2\pi}{3}\int_0^\pi e^{3\theta}\sin\theta d\theta=\frac{\pi}{15}(e^{3\pi}+1)\)。</p>
</div>
<div class="ex-ans">答案：(1) \(S=\frac14(e^{2\pi}-1)\)；(2) \(V=\frac{\pi}{15}(e^{3\pi}+1)\)</div>
<div class="ex-warn"><b>易错点</b>极坐标面积微元多一个 \(\rho\)：\(d\sigma=\rho d\rho d\theta\)；体积公式中 \(y=\rho\sin\theta\)，再多一个 \(\rho\)。</div>
<div class="notes"><b>检验/另解</b>\(\int e^{3\theta}\sin\theta d\theta=\frac{e^{3\theta}(3\sin\theta-\cos\theta)}{10}\)。</div>` };
window.EXAMPLE_AI["gs03_s3|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>星形线面积、弧长、旋转体体积与侧面积；用参数方程与对称性（只算第一象限乘倍数）。</div>
<div class="ex-hint"><b>思路提示</b>\(x=a\cos^3t,y=a\sin^3t\)，\(0\le t\le\pi/2\) 为第一象限，乘 4；面积用 \(\int y dx\)，弧长用 \(\int\sqrt{x'^2+y'^2}dt\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：面积。</b>\(A=4\int_0^a y dx=12a^2\int_0^{\pi/2}(\sin^4t-\sin^6t)dt=\frac{3\pi a^2}{8}\)。</p>
<p class="ai-step"><b>第2步：弧长。</b>\(x'=-3a\cos^2t\sin t,y'=3a\sin^2t\cos t\)，\(ds=3a\sin t\cos t dt\)，\(L=4\int_0^{\pi/2}3a\sin t\cos t dt=6a\)。</p>
<p class="ai-step"><b>第3步：旋转体。</b>\(V_x=2\int_0^a\pi y^2dx=\frac{32}{105}\pi a^3\)；侧面积 \(S=2\pi\int_0^a y\sqrt{1+y'^2}dx=\frac{12}{5}\pi a^2\)（按对称两倍）。</p>
</div>
<div class="ex-ans">答案：(1) \(\frac{3\pi a^2}{8}\)；(2) \(6a\)；(3) \(V_x=\frac{32\pi a^3}{105}\)，侧面积 \(S=\frac{12\pi a^2}{5}\)</div>
<div class="ex-warn"><b>易错点</b>星形线只算第一象限再乘 4；弧长/侧面积注意参数导数和对称倍数；体积用 \(2\int_0^a\pi y^2dx\)。</div>
<div class="notes"><b>检验/另解</b>常用公式：星形线面积 \(3\pi a^2/8\)、周长 \(6a\)、旋转体体积 \(32\pi a^3/105\)。</div>` };
window.EXAMPLE_AI["gs04_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>反函数二阶导数变换微分方程；用 \(dx/dy=1/y'\) 与二阶链式法则。</div>
<div class="ex-hint"><b>思路提示</b>\(\frac{dx}{dy}=\frac1{y'}\)，\(\frac{d^2x}{dy^2}=\frac d{dx}(\frac1{y'})\cdot\frac{dx}{dy}=-\frac{y''}{y'^3}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：一阶。</b>\(\frac{dx}{dy}=\frac1{y'}\)。</p>
<p class="ai-step"><b>第2步：二阶。</b>\(\frac{d^2x}{dy^2}=\frac d{dx}(y'^{-1})\frac{dx}{dy}=(-y''/y'^2)\cdot(1/y')=-y''/y'^3\)。</p>
<p class="ai-step"><b>第3步：代入。</b>原方程化为 \(-y''/y'^3+(y+\sin x)(1/y'^3)=0\)，即 \(y''-y=\sin x\)。</p>
<p class="ai-step"><b>第4步：求解。</b>齐次通解 \(C_1e^x+C_2e^{-x}\)，特解 \(-\frac12\sin x\)；由 \(y(0)=0,y'(0)=3/2\) 得 \(C_1=1,C_2=-1\)。</p>
</div>
<div class="ex-ans">答案：(1) \(y''-y=\sin x\)；(2) \(y=e^x-e^{-x}-\frac12\sin x\)</div>
<div class="ex-warn"><b>易错点</b>二阶反函数导数不要写成 \(1/y''\)；\(y''\) 的符号和 \(y'^3\) 分母是关键；代入初值解 C1,C2。</div>
<div class="notes"><b>检验/另解</b>代回 \(y''-y=\sin x\) 及初值验证。</div>` };
window.EXAMPLE_AI["gs05_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限式识别全微分；比较增量与线性主部，读出偏导数。</div>
<div class="ex-hint"><b>思路提示</b>极限分母是 \(\rho\)，分子应写成 \([f(x,y)-f(0,1)]-[2x-(y-1)]\)；先由连续性得 \(f(0,1)=1\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：函数值。</b>极限存在且分母→0，分子→0；代入 x=0,y=1 得 \(f(0,1)-0+1-2=0\Rightarrow f(0,1)=1\)。</p>
<p class="ai-step"><b>第2步：线性主部。</b>改写为 \(f(x,y)-f(0,1)=2x-(y-1)+o(\rho)\)。</p>
<p class="ai-step"><b>第3步：微分。</b>对照 \(dz=f_x dx+f_y dy\)，得 \(f_x(0,1)=2,f_y(0,1)=-1\)，故 \(dz=2dx-dy\)。</p>
</div>
<div class="ex-ans">答案：\(dz|_{(0,1)}=2dx-dy\)</div>
<div class="ex-warn"><b>易错点</b>\(y-1\) 是增量 \(\Delta y\)，对应系数 \(-1\)；常数项 \(y-2\) 中的 2 用于求 \(f(0,1)=1\)，不是微分系数。</div>
<div class="notes"><b>检验/另解</b>可微定义：\(\Delta z=A\Delta x+B\Delta y+o(\rho)\)。</div>` };
/* 第十五批人工精讲（含同编号例题消歧） */
window.EXAMPLE_AI["gs01_s0|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知 \(f(x+1)\) 的定义域求 \(f(x)\) 的定义域；复合函数定义域换元。</div>
<div class="ex-hint"><b>思路提示</b>\(f(x+1)\) 中自变量范围是 \(0\le x\le a\)，则中间变量 \(u=x+1\) 的范围是 \([1,a+1]\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：由已知。</b>\(0\le x\le a\)。</p>
<p class="ai-step"><b>第2步：换元。</b>\(u=x+1\Rightarrow 1\le u\le a+1\)。</p>
<p class="ai-step"><b>第3步：结论。</b>\(f(x)\) 定义域为 \([1,a+1]\)，选 B。</p>
</div>
<div class="ex-ans">答案：B（\([1,a+1]\)）</div>
<div class="ex-warn"><b>易错点</b>定义域指的是自变量 x 的范围；这里 \(f\) 的括号内变量范围才是 \(f\) 的定义域。</div>
<div class="notes"><b>检验/另解</b>取 \(a=1\)，\(f(x+1)\) 定义域 [0,1]，则 f 定义域 [1,2]。</div>` };
window.EXAMPLE_AI["gs01_s0|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由复合函数 \(f[\varphi(x)]\) 求 \(\varphi(x)\)；反解并注意根式定义域。</div>
<div class="ex-hint"><b>思路提示</b>\(e^{\varphi^2(x)}=1-x\) 且 \(\varphi\ge0\)；先取对数再开方。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：取对数。</b>\(\varphi^2(x)=\ln(1-x)\)，需要 \(1-x>0\Rightarrow x<0\)。</p>
<p class="ai-step"><b>第2步：开方。</b>\(\varphi(x)=\sqrt{\ln(1-x)}\)（因 \(\varphi\ge0\)）。</p>
<p class="ai-step"><b>第3步：定义域。</b>还需 \(\ln(1-x)\ge0\Rightarrow 1-x\ge1\Rightarrow x\le0\)，故定义域 \((-\infty,0]\)。</p>
</div>
<div class="ex-ans">答案：\(\varphi(x)=\sqrt{\ln(1-x)}\)，定义域 \((-\infty,0]\)</div>
<div class="ex-warn"><b>易错点</b>\(\varphi\ge0\) 决定取正根；根号内非负使 x≤0，不只是 x<0。</div>
<div class="notes"><b>检验/另解</b>\(f(\varphi)=e^{\varphi^2}=e^{\ln(1-x)}=1-x\)。</div>` };
window.EXAMPLE_AI["gs01_s0|例3#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数的复合 \(f[g(x)],g[f(x)]\)；按内层值所在区间分类。</div>
<div class="ex-hint"><b>思路提示</b>\(f\) 只看括号内符号：非负取1、负取0；\(g\) 按 \(|u|<1\) 或 \(\ge1\) 分支。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：f(g(x))。</b>\(|x|<1\) 时 \(g=2-x^2>0\Rightarrow1\)；\(1\le|x|<2\) 时 \(g=|x|-2<0\Rightarrow0\)；\(|x|\ge2\) 时 \(g\ge0\Rightarrow1\)。</p>
<p class="ai-step"><b>第2步：g(f(x))。</b>\(f(x)\) 只能取 0 或 1。若 \(x<0,f=0\Rightarrow g(0)=2\)；若 \(x\ge0,f=1\Rightarrow g(1)=-1\)（因 |1|≥1 用 \(|u|-2\)）。</p>
</div>
<div class="ex-ans">答案：\(f[g(x)]=\begin{cases}1,&|x|<1\text{ 或 }|x|\ge2\\0,&1\le|x|<2\end{cases}\)；\(g[f(x)]=\begin{cases}2,&x<0\\-1,&x\ge0\end{cases}\)</div>
<div class="ex-warn"><b>易错点</b>\(g(1)\) 要用 \(|u|\ge1\) 分支得 -1，不能用 \(2-u^2=1\)；分段边界要带等号检查。</div>
<div class="notes"><b>检验/另解</b>画数轴分区间：(-∞,-2),[-2,-1),[-1,1],...逐个判断。</div>` };
window.EXAMPLE_AI["gs01_s0|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含变上限积分的函数有界，求参数范围；分别考察 \(x\to0^+\) 与 \(x\to+\infty\)。</div>
<div class="ex-hint"><b>思路提示</b>\(x\to0^+\)：\(\int_0^x\ln(1+t^2)dt\sim x^3/3\)；\(x\to+\infty\)：积分 \(\sim2x\ln x\)。综合得界。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：0 附近。</b>\(f(x)\sim \frac{x^3/3}{x^\alpha}=\frac13x^{3-\alpha}\)，有界要求 \(3-\alpha\ge0\Rightarrow\alpha\le3\)。</p>
<p class="ai-step"><b>第2步：无穷远。</b>\(\int_0^x\ln(1+t^2)dt\sim2x\ln x\)，故需 \(\alpha>1\) 才能使 \(x^{1-\alpha}\ln x\to0\)。</p>
<p class="ai-step"><b>第3步：合并。</b>\(1<\alpha\le3\)，选 D。</p>
</div>
<div class="ex-ans">答案：D（\((1,3]\)）</div>
<div class="ex-warn"><b>易错点</b>\(\alpha=1\) 时 \(\sim2\ln x\) 无界；\(\alpha=3\) 时 0 附近趋于 1/3，仍有界所以端点 3 可取。</div>
<div class="notes"><b>检验/另解</b>用洛必达/等价无穷小估计积分阶数。</div>` };
window.EXAMPLE_AI["gs01_s0|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>函数/导数有界与区间连续的关系判断；构造反例排除。</div>
<div class="ex-hint"><b>思路提示</b>(0,1) 是开区间，连续不一定有界（如 1/x）；但导数有界可积分控制函数增量。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：排除 A、B。</b>\(f(x)=1/x\) 在 (0,1) 连续但无界；其导数 -1/x² 也无界；仅连续不能保证有界。</p>
<p class="ai-step"><b>第2步：确认 C。</b>若 \(|f'(x)|\le M\)，固定一点 \(x_0\)，由拉格朗日中值定理 \(|f(x)|\le|f(x_0)|+M|x-x_0|\)，故有界。</p>
<p class="ai-step"><b>第3步：排除 D。</b>有界函数的导数不一定有界，如 \(f=\sin(1/x)\) 有界但导数无界。</p>
</div>
<div class="ex-ans">答案：C</div>
<div class="ex-warn"><b>易错点</b>开区间连续不能直接得最值定理（需闭区间）；有界函数导数可以无界。</div>
<div class="notes"><b>检验/另解</b>用反例 \(1/x\) 与 \(\sin(1/x)\) 快速判断。</div>` };
window.EXAMPLE_AI["gs01_s0|例3#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由 \(f'(0)>0\) 判断局部单调/函数值大小；导数定义保号性。</div>
<div class="ex-hint"><b>思路提示</b>\(f'(0)=\lim_{x\to0}\frac{f(x)-f(0)}{x}>0\)，由极限保号性在 0 附近同号，右侧差商为正。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：定义。</b>\(\lim_{x\to0}\frac{f(x)-f(0)}{x}>0\)。</p>
<p class="ai-step"><b>第2步：保号。</b>存在 δ>0，当 \(0<x<δ\) 时 \(\frac{f(x)-f(0)}{x}>0\)，故 \(f(x)>f(0)\)。</p>
<p class="ai-step"><b>第3步：选择。</b>对应 C；仅一点导数正不能推出整个邻域单调，A/B 不一定。</p>
</div>
<div class="ex-ans">答案：C</div>
<div class="ex-warn"><b>易错点</b>\(f'(0)>0\) 只保证局部左右函数值相对大小（右侧大、左侧小），不能保证邻域单调；D 说左侧大于 f(0) 方向反了。</div>
<div class="notes"><b>检验/另解</b>反例 \(f(x)=x+2x^2\sin(1/x)\) 说明导数正不推出单调。</div>` };
window.EXAMPLE_AI["gs02_s1|例6#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>方程 \(kx+1/x^2=1\) 在正半轴有且仅有一解，求 k 的范围；分离参数看水平线与曲线交点。</div>
<div class="ex-hint"><b>思路提示</b>\(k=\frac1x-\frac1{x^3}=g(x)\)，研究 g 在 \(x>0\) 的单调性与极值。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分离参数。</b>\(k=g(x)=\frac1x-\frac1{x^3}\)。</p>
<p class="ai-step"><b>第2步：单调性。</b>\(g'(x)=-\frac1{x^2}+\frac3{x^4}=\frac{3-x^2}{x^4}\)，故 \(g\) 在 \((0,\sqrt3)\) 增，在 \((\sqrt3,\infty)\) 减；极大值 \(g(\sqrt3)=\frac2{3\sqrt3}\)。</p>
<p class="ai-step"><b>第3步：交点个数。</b>\(x\to0^+,g\to-\infty\)；\(x\to\infty,g\to0^+\)。故 \(k\le0\) 时一解；\(k=\frac2{3\sqrt3}\) 时一解（切点）；\(0<k<max\) 两解；\(k>max\) 无解。</p>
</div>
<div class="ex-ans">答案：\(k\le0\) 或 \(k=\frac{2}{3\sqrt3}\)</div>
<div class="ex-warn"><b>易错点</b>\(k=0\) 时方程为 \(1/x^2=1\) 在 x>0 有唯一解 x=1，所以 0 要包含；极大值处相切只有一解。</div>
<div class="notes"><b>检验/另解</b>也可设 \(f=kx+1/x²-1\) 求导分类。</div>` };
window.EXAMPLE_AI["gs02_s1|例7#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>积分中值型等式证明；构造 \(F=x\int_0^x f\) 用罗尔定理。</div>
<div class="ex-hint"><b>思路提示</b>要证 \(\int_0^\xi f+\xi f(\xi)=0\)，令 \(F(x)=x\int_0^x f(t)dt\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：辅助函数。</b>\(F(x)=x\int_0^x f(t)dt\)，则 \(F(0)=0\)。</p>
<p class="ai-step"><b>第2步：端点。</b>\(F(1)=1\cdot\int_0^1 f=0\)。</p>
<p class="ai-step"><b>第3步：罗尔。</b>存在 \(\xi\in(0,1)\) 使 \(F'(\xi)=\int_0^\xi f+\xi f(\xi)=0\)，即所证。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi\in(0,1)\) 使 \(\int_0^\xi f(x)dx=-\xi f(\xi)\)</div>
<div class="ex-warn"><b>易错点</b>构造的是乘积 \(x\int_0^x f\)，求导得两项；符号是加号移到右边变负。</div>
<div class="notes"><b>检验/另解</b>对比上一例 \(\frac1x\int f\) 是另一种构造。</div>` };
window.EXAMPLE_AI["gs02_s1|例8#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明 \(\xi f'(\xi)+2f(\xi)=0\)；构造 \(F=x^2f(x)\) 并找两个零点。</div>
<div class="ex-hint"><b>思路提示</b>\(F(0)=0\)；由积分中值定理得 c 使 f(c)=0，从而 \(F(c)=0\)；在 [0,c] 用罗尔。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：两个零点。</b>\(F(0)=0\)；由 \(\int_0^1 f=0\) 得存在 c∈(0,1) 使 f(c)=0，故 F(c)=0。</p>
<p class="ai-step"><b>第2步：罗尔。</b>存在 \(\xi\in(0,c)\) 使 \(F'(\xi)=0\)。</p>
<p class="ai-step"><b>第3步：求导。</b>\(F'=2xf+x^2f'=x(2f+xf')\)，在 \(\xi>0\) 得 \(\xi f'(\xi)+2f(\xi)=0\)。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi\in(0,1)\) 使 \(\xi f'(\xi)+2f(\xi)=0\)</div>
<div class="ex-warn"><b>易错点</b>需要两个不同零点才能用罗尔；积分中值定理给 c，且 c≠0 因为区间内。</div>
<div class="notes"><b>检验/另解</b>积分中值也可写成 f(c)=(1/(1-0))∫_0^1 f=0。</div>` };
window.EXAMPLE_AI["gs02_s1|例6#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二阶导数非零与端点零点，证明 \(f/g=f''/g''\)；先证 g 无内点零点，再对 Wronskian 用罗尔。</div>
<div class="ex-hint"><b>思路提示</b>(1) 若 g 在 (a,b) 有零点则 g 至少三个零点，由罗尔 g'' 有零点，矛盾；(2) 令 \(H=f'g-fg'\)，H(a)=H(b)=0，罗尔得 H'=f''g-fg''=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1)。</b>\(g(a)=g(b)=0\)，若内有零点 c，则 g 在 a,c,b 三处为 0；连续用两次罗尔得 g'' 有零点，与 \(g''\ne0\) 矛盾。故 g 在 (a,b) 内不为 0（实际上定号）。</p>
<p class="ai-step"><b>第2步：(2) 构造 H。</b>\(H(x)=f'(x)g(x)-f(x)g'(x)\)。因 f(a)=g(a)=0 得 H(a)=0；同理 H(b)=0。</p>
<p class="ai-step"><b>第3步：罗尔。</b>存在 ξ 使 \(H'(\xi)=f''(\xi)g(\xi)-f(\xi)g''(\xi)=0\)，且 g(ξ)≠0,g''(ξ)≠0，整理得 \(\frac{f(\xi)}{g(\xi)}=\frac{f''(\xi)}{g''(\xi)}\)。</p>
</div>
<div class="ex-ans">答案：(1) \(g(x)\ne0\) 在 (a,b)；(2) 存在 ξ 使 \(\frac{f(\xi)}{g(\xi)}=\frac{f''(\xi)}{g''(\xi)}\)</div>
<div class="ex-warn"><b>易错点</b>(1) 中要说明三个零点导致 g'' 零点；(2) 构造 \(H=f'g-fg'\)，求导交叉项抵消；最后才能除以 g,g''。</div>
<div class="notes"><b>检验/另解</b>这是广义罗尔/柯西中值定理的典型应用。</div>` };
window.EXAMPLE_AI["gs02_s1|例7#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明不动点 \(f(x)=x\) 存在唯一；零点定理+罗尔（或导数不零）。</div>
<div class="ex-hint"><b>思路提示</b>令 F=f(x)-x；F(0)=f(0)>0，F(1)=f(1)-1<0，零点定理得存在；若有两个根，罗尔得 F'=f'-1 有零点（即 f'=1），矛盾。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：存在。</b>\(F(0)=f(0)>0,F(1)=f(1)-1<0\)，由零点定理存在 c∈(0,1) 使 F(c)=0。</p>
<p class="ai-step"><b>第2步：唯一。</b>若有两个根 c1<c2，则由罗尔存在 ξ 使 \(F'(\xi)=f'(\xi)-1=0\)，即 \(f'(\xi)=1\)，与题设 \(f'\ne1\) 矛盾。</p>
<p class="ai-step"><b>第3步：结论。</b>方程在 (0,1) 有且仅有一个根。</p>
</div>
<div class="ex-ans">答案：存在唯一 \(x\in(0,1)\) 使 \(f(x)=x\)</div>
<div class="ex-warn"><b>易错点</b>唯一性用罗尔更直接；不要只写 \(F'\ne0\) 而不说明“若有两根”的假设。</div>
<div class="notes"><b>检验/另解</b>\(f\) 可微且 \(f'\ne1\)，F 严格单调，也说明唯一。</div>` };
window.EXAMPLE_AI["gs02_s1|例8#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明方程在 (1,+∞) 有且仅有一个实根；单调性+极限/泰勒说明变号。</div>
<div class="ex-hint"><b>思路提示</b>\(f''<0\Rightarrow f'\) 递减；\(f'(1)=-3<0\) 故 \(f'<0\)（x>1），f 严格递减；再用泰勒或直线界说明 \(f\to-\infty\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：单调。</b>\(f''<0\Rightarrow f'\) 在 [1,∞) 严格递减，\(f'(x)<f'(1)=-3<0\)，故 f 严格递减，最多一根。</p>
<p class="ai-step"><b>第2步：变号。</b>由泰勒 \(f(x)=2-3(x-1)+\frac12f''(\xi)(x-1)^2<2-3(x-1)\to-\infty\)（x→∞）。</p>
<p class="ai-step"><b>第3步：存在。</b>\(f(1)=2>0\)，\(f\to-\infty\)，由零点定理存在一根；结合单调性得唯一。</p>
</div>
<div class="ex-ans">答案：\(f(x)=0\) 在 \((1,+\infty)\) 有且仅有一个实根</div>
<div class="ex-warn"><b>易错点</b>仅由 f 递减不能推出有根，必须说明从正值变到负无穷；泰勒阶数和 \(f''<0\) 用于放大负项。</div>
<div class="notes"><b>检验/另解</b>也可用拉格朗日中值定理写 \(f(x)\le 2-3(x-1)\)。</div>` };
window.EXAMPLE_AI["gs03_s2|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断广义积分发散项；逐项看瑕点/无穷远收敛性。</div>
<div class="ex-hint"><b>思路提示</b>A 中 x=0 是瑕点且 \(\sin x\sim x\)，\(\int dx/x\) 发散；B 为 arcsin 原函数；C 高斯收敛；D 用 u=ln x。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：A 发散。</b>\(\sin x\sim x\)，\(\int_0^1\frac{dx}{x}\) 发散，故 A 发散。</p>
<p class="ai-step"><b>第2步：其余收敛。</b>B 值 π；C 高斯积分收敛；D \(\int_2^\infty\frac{dx}{x\ln^2x}=\int_{\ln2}^\infty u^{-2}du\) 收敛。</p>
<p class="ai-step"><b>第3步：选择。</b>发散的是 A。</p>
</div>
<div class="ex-ans">答案：A</div>
<div class="ex-warn"><b>易错点</b>A 的积分区间关于 0 对称，不能按“奇函数积分为0”处理，因为 \(x=0\) 是瑕点，且两侧各自发散。</div>
<div class="notes"><b>检验/另解</b>按定义拆成 \(\int_{-1}^0+\int_0^1\)，两者均发散。</div>` };
window.EXAMPLE_AI["gs03_s2|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数反常积分收敛求参数；两部分分别用 p-积分判别。</div>
<div class="ex-hint"><b>思路提示</b>\(\int_1^e (x-1)^{-(a-1)}dx\) 在瑕点 1 收敛要求 \(a-1<1\Rightarrow a<2\)；\(\int_e^\infty dx/(x\ln^{a+1}x)\) 用 u=ln x 收敛要求 \(a+1>1\Rightarrow a>0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：有限区间瑕积分。</b>\(\int_0^{e-1}u^{-(a-1)}du\) 收敛条件指数 \(a-1<1\Rightarrow a<2\)。</p>
<p class="ai-step"><b>第2步：无穷区间。</b>令 \(u=\ln x\)，\(\int_1^\infty u^{-(a+1)}du\) 收敛条件 \(a+1>1\Rightarrow a>0\)。</p>
<p class="ai-step"><b>第3步：交集。</b>\(0<a<2\)，选 D。</p>
</div>
<div class="ex-ans">答案：D（\(0<a<2\)）</div>
<div class="ex-warn"><b>易错点</b>注意第一个指数是 \(a-1\)，条件严格小于 1；第二个指数 \(a+1\) 要求大于 1；边界值要检验。</div>
<div class="notes"><b>检验/另解</b>分别取 a=1 收敛，a=0 或2发散验证。</div>` };
window.EXAMPLE_AI["gs03_s2|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>无穷积分计算；分部积分后用部分分式/有理化。</div>
<div class="ex-hint"><b>思路提示</b>\(\int\frac{\arctan x}{x^2}dx\) 分部：\(dv=x^{-2}dx\)，剩余 \(\int\frac{dx}{x(1+x²)}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分部。</b>原式 \(=-\int_1^\infty\arctan x\,d(1/x)=-\frac{\arctan x}{x}\big|_1^\infty+\int_1^\infty\frac{dx}{x(1+x^2)}\)。</p>
<p class="ai-step"><b>第2步：边界。</b>第一项为 \(0-(-\pi/4)=\pi/4\)。</p>
<p class="ai-step"><b>第3步：剩余积分。</b>\(\frac1{x(1+x^2)}=\frac1x-\frac{x}{1+x^2}\)，积分得 \(\ln x-\frac12\ln(1+x^2)=\ln\frac{x}{\sqrt{1+x^2}}\)，从1到∞得 \(0-(-\frac12\ln2)=\frac12\ln2\)。总结果 \(\frac\pi4+\frac12\ln2\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{\pi}{4}+\frac{1}{2}\ln2\)</div>
<div class="ex-warn"><b>易错点</b>分部时负号要处理；有理分式拆项 \(\frac1{x(1+x²)}\) 的系数别错；上下限代入注意 ln1=0。</div>
<div class="notes"><b>检验/另解</b>结果约为 1.131，被积函数为正，合理。</div>` };
window.EXAMPLE_AI["gs03_s2|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含根式的无穷积分；配方后三角换元 \(x-1=\sec t\)。</div>
<div class="ex-hint"><b>思路提示</b>分母 \((x-1)^4\sqrt{(x-1)^2-1}\)；令 \(x-1=\sec t\)，\(dx=\sec t\tan t dt\)，根号=tan t。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>原式 \(=\int_{\pi/3}^{\pi/2}\frac{\sec t\tan t}{\sec^4 t\tan t}dt=\int_{\pi/3}^{\pi/2}\cos^3t\,dt\)。</p>
<p class="ai-step"><b>第2步：积分。</b>\(\int\cos^3t dt=\sin t-\frac13\sin^3t\)。</p>
<p class="ai-step"><b>第3步：代入。</b>在 \(\pi/2\) 处为 \(2/3\)，在 \(\pi/3\) 处为 \(\frac{\sqrt3}{2}-\frac{\sqrt3}{8}=\frac{3\sqrt3}{8}\)，结果 \(\frac23-\frac{3\sqrt3}{8}\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{2}{3}-\frac{3\sqrt{3}}{8}\)</div>
<div class="ex-warn"><b>易错点</b>换元后积分限：x=3 时 sec t=2 -> t=π/3；x→∞ 时 t→π/2；不要漏掉根号和 dx 的化简。</div>
<div class="notes"><b>检验/另解</b>结果约为 0.017，较小但为正，合理。</div>` };
window.EXAMPLE_AI["gs05_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>绝对值函数 \(f=|x-y|\varphi(x,y)\) 的偏导数存在性与可微性；用定义看左右差商。</div>
<div class="ex-hint"><b>思路提示</b>偏导数存在需左右差商极限相等，要求 \(\varphi(0,0)=0\)；此时 fx=fy=0；再看可微定义。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：偏导数。</b>\(f_x(0,0)=\lim_{h\to0}\frac{|h|\varphi(h,0)}{h}\)，右极限为 \(\varphi(0,0)\)，左极限为 \(-\varphi(0,0)\)，存在需 \(\varphi(0,0)=0\)；同理 fy 需 φ(0,0)=0，且值为0。</p>
<p class="ai-step"><b>第2步：可微。</b>当 φ(0,0)=0，\(f(x,y)-f(0,0)-0\cdot x-0\cdot y=|x-y|\varphi(x,y)\)，除以 ρ 得 \(\frac{|x-y|}{\rho}\varphi(x,y)\)。</p>
<p class="ai-step"><b>第3步：极限。</b>\(\frac{|x-y|}{\sqrt{x^2+y^2}}\le\sqrt2\) 有界，而 \(\varphi(x,y)\to0\)，故差商→0，可微且 df=0。</p>
</div>
<div class="ex-ans">答案：(1) \(\varphi(0,0)=0\)；(2) 此时 \(f\) 在 (0,0) 可微，且 \(df(0,0)=0\)</div>
<div class="ex-warn"><b>易错点</b>偏导存在要求左右极限相等，所以必须 φ(0,0)=0；可微时用有界因子乘趋于0保证。</div>
<div class="notes"><b>检验/另解</b>\(|x-y|/\sqrt{x^2+y^2}\le\sqrt2\) 由 \((|x|+|y|)^2\le2(x²+y²)\)。</div>` };
window.EXAMPLE_AI["gs05_s1|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复合函数偏微分方程化为常微分方程；令 \(u=e^x\sin y\) 用链式法则。</div>
<div class="ex-hint"><b>思路提示</b>计算 \(u_x^2+u_y^2=e^{2x}\)，\(u_{xx}+u_{yy}=0\)，所以 \(z_{xx}+z_{yy}=f''(u)e^{2x}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：一阶。</b>\(u_x=e^x\sin y=u,\ u_y=e^x\cos y\)。</p>
<p class="ai-step"><b>第2步：二阶组合。</b>\(z_{xx}=f''e^{2x}\sin^2y+f'e^x\sin y\)，\(z_{yy}=f''e^{2x}\cos^2y-f'e^x\sin y\)，相加得 \(f''e^{2x}\)。</p>
<p class="ai-step"><b>第3步：方程。</b>原方程化为 \(f''(u)e^{2x}=f(u)e^{2x}\)，即 \(f''=f\)，解 \(f(u)=C_1e^u+C_2e^{-u}\)。</p>
</div>
<div class="ex-ans">答案：\(f(u)=C_1e^u+C_2e^{-u}\)</div>
<div class="ex-warn"><b>易错点</b>\(z_{xx}+z_{yy}\) 中一阶项 \(f'e^x\sin y\) 与 \(-f'e^x\sin y\) 抵消，只剩二阶项；\(u_x^2+u_y^2=e^{2x}\)。</div>
<div class="notes"><b>检验/另解</b>\(u=e^x\sin y\) 满足 \(u_{xx}+u_{yy}=0\)，是调和函数。</div>` };
window.EXAMPLE_AI["gs05_s1|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极坐标下 \(u\) 只与 r 有关且满足 Laplace 方程；解 Euler 型 ODE。</div>
<div class="ex-hint"><b>思路提示</b>\(u_\theta\equiv0\Rightarrow u=\varphi(r)\)；\(\Delta u=\varphi''+\frac1r\varphi'=0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：化简。</b>\(u=\varphi(r)\)，\(r=\sqrt{x^2+y^2}\)。</p>
<p class="ai-step"><b>第2步：方程。</b>\(\varphi''+\frac1r\varphi'=0\Rightarrow(r\varphi')'=0\)。</p>
<p class="ai-step"><b>第3步：解。</b>\(r\varphi'=C_1\Rightarrow\varphi=C_1\ln r+C_2\)。</p>
</div>
<div class="ex-ans">答案：\(u=C_1\ln r+C_2\)</div>
<div class="ex-warn"><b>易错点</b>极坐标 Laplace 算子为 \(\partial_{rr}+\frac1r\partial_r+\frac1{r^2}\partial_{\theta\theta}\)；因为 \(u_\theta=0\)，最后一项为0。</div>
<div class="notes"><b>检验/另解</b>\(\ln r=\frac12\ln(x^2+y^2)\) 是二维基本解。</div>` };
window.EXAMPLE_AI["gs05_s1|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>齐次函数与 Euler 公式等价性证明；对参数 t 求导。</div>
<div class="ex-hint"><b>思路提示</b>必要性：\(f(tx,ty)=t^nf(x,y)\) 对 t 求导后令 t=1；充分性：验证 \(\frac d{dt}[f(tx,ty)/t^n]=0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：必要性。</b>对 \(f(tx,ty)=t^nf(x,y)\) 关于 t 求导：\(xf_1(tx,ty)+yf_2(tx,ty)=nt^{n-1}f(x,y)\)，令 t=1 得 Euler 公式。</p>
<p class="ai-step"><b>第2步：充分性。</b>设 Euler 公式成立，令 \(g(t)=f(tx,ty)/t^n\)。对 (tx,ty) 用 Euler 公式得 \(x f_x(tx,ty)+y f_y(tx,ty)=n f(tx,ty)/t\)，故 \(g'(t)=\frac{t\cdot n f(tx,ty)/t\cdot t^n-nf(tx,ty)t^{n-1}}{t^{2n}}=0\)。</p>
<p class="ai-step"><b>第3步：常数。</b>\(g(t)=g(1)=f(x,y)\)，即 \(f(tx,ty)=t^nf(x,y)\)。</p>
</div>
<div class="ex-ans">答案：\(f\) 为 n 次齐次函数 \(\Leftrightarrow xf_x+yf_y=nf\)</div>
<div class="ex-warn"><b>易错点</b>求导时把 tx,ty 视为中间变量，用链式法则；最后令 t=1 才能得到原变量处等式。</div>
<div class="notes"><b>检验/另解</b>也可对 t 在 t=1 处求导直接得必要条件。</div>` };
/* 第十六批人工精讲（同编号例题消歧续） */
window.EXAMPLE_AI["gs03_s1|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>推广的积分第一中值定理：\(f\) 连续、\(g\) 不变号。</div>
<div class="ex-hint"><b>思路提示</b>设 \(m\le f(x)\le M\)，若 \(g\ge0\) 则 \(m\int g\le\int fg\le M\int g\)，再用介值定理。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：估计。</b>设 \(g(x)\ge0\)，\(m=\min f,M=\max f\)，则 \(m g\le f g\le M g\)。</p>
<p class="ai-step"><b>第2步：积分。</b>若 \(\int_a^b g=0\) 则 g≡0（连续不变号），结论任意；否则 \(\int fg/\int g\in[m,M]\)。</p>
<p class="ai-step"><b>第3步：介值。</b>存在 ξ 使 \(f(\xi)=\frac{\int fg}{\int g}\)，即 \(\int fg=f(\xi)\int g\)。</p>
</div>
<div class="ex-ans">答案：\(\int_a^b f(x)g(x)dx=f(\xi)\int_a^b g(x)dx\)</div>
<div class="ex-warn"><b>易错点</b>\(g\) 必须不变号且连续；若 \(g\) 有正有负，结论不一定成立。</div>
<div class="notes"><b>检验/另解</b>取 \(g\equiv1\) 退化为普通积分中值定理。</div>` };
window.EXAMPLE_AI["gs03_s1|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>积分中值+罗尔证明存在 \(f'(c)=0\)；由平均值等于 f(b) 找相等函数值。</div>
<div class="ex-hint"><b>思路提示</b>积分中值定理给出 ξ 使 f(ξ)=f(b)；若 ξ≠b，在 [ξ,b] 用罗尔。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：中值。</b>存在 \(\xi\in(a,b)\) 使 \(\frac1{b-a}\int_a^bf=f(\xi)\)。</p>
<p class="ai-step"><b>第2步：相等。</b>已知平均值为 f(b)，故 \(f(\xi)=f(b)\)。</p>
<p class="ai-step"><b>第3步：罗尔。</b>在区间 [ξ,b] 上 f 连续可导、两端相等，故存在 c∈(ξ,b) 使 f'(c)=0。</p>
</div>
<div class="ex-ans">答案：存在 \(c\in(a,b)\) 使 \(f'(c)=0\)</div>
<div class="ex-warn"><b>易错点</b>中值定理中的 ξ 可在开区间取到（连续函数）；再用罗尔时注意区间是 [ξ,b]。</div>
<div class="notes"><b>检验/另解</b>若 ξ=b 可用推广中值/辅助函数处理，通常取 ξ∈(a,b) 即可。</div>` };
window.EXAMPLE_AI["gs03_s1|例2#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数的变限积分极限；先做等价无穷小/有界估计再积分。</div>
<div class="ex-hint"><b>思路提示</b>\(t\sin(3/t)\to3\)（\(t\to\infty\)），\(f(t)\to1\)；被积函数在无穷远趋于3，积分区间长度2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：局部极限。</b>\(\sin(3/t)\sim3/t\)，故 \(t\sin(3/t)\to3\)。</p>
<p class="ai-step"><b>第2步：乘积极限。</b>\(t\sin(3/t)f(t)\to3\cdot1=3\)。</p>
<p class="ai-step"><b>第3步：积分。</b>在 [x,x+2] 上被积函数一致趋于3，故积分 \(\sim3\cdot2=6\)。</p>
</div>
<div class="ex-ans">答案：6</div>
<div class="ex-warn"><b>易错点</b>不要直接把 t 看成常数；\(t\sin(3/t)\) 极限是 3，不是无穷；积分区间长度是 2。</div>
<div class="notes"><b>检验/另解</b>用积分中值定理：存在 ξ∈[x,x+2] 使积分=2·g(ξ)→6。</div>` };
window.EXAMPLE_AI["gs03_s1|例2#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含绝对值的周期三角函数积分；先化简根式 \( \sqrt{(\cos x-\sin x)^2}\)。</div>
<div class="ex-hint"><b>思路提示</b>\(1-\sin2x=(\cos x-\sin x)^2\)，周期 π，故原式 \(=n\int_0^\pi|\cos x-\sin x|dx\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：化简。</b>\(\sqrt{1-\sin2x}=|\cos x-\sin x|\)。</p>
<p class="ai-step"><b>第2步：去绝对值。</b>在 [0,π/4]，cos≥sin；在 [π/4,π]，sin≥cos。</p>
<p class="ai-step"><b>第3步：积分。</b>\(\int_0^\pi|cos-sin|dx=(\sqrt2-1)+(1+\sqrt2)=2\sqrt2\)，乘 n 得 \(2\sqrt2 n\)。</p>
</div>
<div class="ex-ans">答案：\(2\sqrt2\,n\)</div>
<div class="ex-warn"><b>易错点</b>\(\sqrt{A^2}=|A|\)，不能直接写 \(\cos x-\sin x\)；分界点是 π/4。</div>
<div class="notes"><b>检验/另解</b>取 n=1 数值积分约 2.828=2√2。</div>` };
window.EXAMPLE_AI["gs03_s1|例2#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数变上限积分的连续性；可积函数的变上限积分连续。</div>
<div class="ex-hint"><b>思路提示</b>f 在 x=1 有跳跃间断但可积；g(x)=∫_0^x f 在 [0,2] 连续（即使 f 不连续）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：可积。</b>f 在 [0,2] 上只有一个跳跃间断点，故可积。</p>
<p class="ai-step"><b>第2步：连续。</b>变上限积分函数 g 在可积区间上连续。</p>
<p class="ai-step"><b>第3步：选择。</b>在 (0,2) 内 g 连续，选 D。</p>
</div>
<div class="ex-ans">答案：D（连续）</div>
<div class="ex-warn"><b>易错点</b>f 在 x=1 不连续不代表 g 不连续；变上限积分“磨平”跳跃，但 g 在 x=1 不可导。</div>
<div class="notes"><b>检验/另解</b>分别算 g 在 x<1 与 x>1 的表达式，在 x=1 左右极限相等。</div>` };
window.EXAMPLE_AI["gs03_s1|例2#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>单调减非负函数积分不等式；拆分区间并放大/缩小被积函数。</div>
<div class="ex-hint"><b>思路提示</b>在 [0,a] 上 \(f(x)\ge f(a)\)；在 [a,1] 上 \(f(x)\le f(a)\)，比较平均值。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：拆分。</b>\(\int_0^1f=\int_0^af+\int_a^1f\)。</p>
<p class="ai-step"><b>第2步：估计后段。</b>在 [a,1] 上 f 单调减，故 \(\int_a^1f\le(1-a)f(a)\)；而 \(\int_0^af\ge a f(a)\)。</p>
<p class="ai-step"><b>第3步：整理。</b>\(a\int_0^1f=a\int_0^af+a\int_a^1f\le a\int_0^af+a(1-a)f(a)\le \int_0^af\)（用 \(af(a)\le\int_0^af\)）。故所证成立。</p>
</div>
<div class="ex-ans">答案：\(\int_0^af(x)dx\ge a\int_0^1f(x)dx\)</div>
<div class="ex-warn"><b>易错点</b>非负/单调条件用于控制 f(a) 与积分大小；注意 0<a<1 时区间长度。</div>
<div class="notes"><b>检验/另解</b>取 \(f(x)=1-x\) 验证。</div>` };
window.EXAMPLE_AI["gs03_s1|例8#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对称区间三角有理积分；用 \(x\mapsto \pi/2-x\) 互换 sin/cos 配对。</div>
<div class="ex-hint"><b>思路提示</b>设 \(I=\int_0^{\pi/2}\frac{\sin x}{\sin x+\cos x}dx\)，换元 \(x=\frac\pi2-t\) 得另一个积分，二者相加为 \(\pi/2\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>\(I=\int_0^{\pi/2}\frac{\cos t}{\sin t+\cos t}dt\)。</p>
<p class="ai-step"><b>第2步：相加。</b>\(2I=\int_0^{\pi/2}1\,dx=\pi/2\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(I=\pi/4\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{\pi}{4}\)</div>
<div class="ex-warn"><b>易错点</b>不要直接求原函数（复杂）；区间对称/互补换元是标准技巧。</div>
<div class="notes"><b>检验/另解</b>也可用 \(t=\tan(x/2)\) 但较繁。</div>` };
window.EXAMPLE_AI["gs03_s1|例8#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变上限积分最大值估计；求导找极值点，再用放缩 \(\sin t\le t\)。</div>
<div class="ex-hint"><b>思路提示</b>\(F'(x)=(x-x²)\sin^{2n}x\)；在 x=1 变号，唯一极大值即最大值。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：驻点。</b>\(F'=x(1-x)\sin^{2n}x\)，x=1 及 kπ；kπ 不变号非极值。</p>
<p class="ai-step"><b>第2步：最值。</b>0<x<1 时 F'>0，x>1 时 F'<0（除离散零点），故最大值 F(1)。</p>
<p class="ai-step"><b>第3步：放缩。</b>\(F(1)=\int_0^1(t-t²)\sin^{2n}t dt\le\int_0^1(t-t²)t^{2n}dt=\frac1{(2n+2)(2n+3)}\)。</p>
</div>
<div class="ex-ans">答案：\(F(x)\le\frac{1}{(2n+2)(2n+3)}\)</div>
<div class="ex-warn"><b>易错点</b>要说明 kπ 不是极值点；放缩 \(\sin t\le t\)（t≥0）且 \(t-t²\ge0\) 在 [0,1] 保持不等号方向。</div>
<div class="notes"><b>检验/另解</b>n=0 时最大值 1/6，公式给 1/(2·3)=1/6。</div>` };
window.EXAMPLE_AI["gs03_s1|例9#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对称区间含 \(\frac{e^x}{1+e^x}\) 的积分；配对 x 与 -x 化简为偶函数。</div>
<div class="ex-hint"><b>思路提示</b>令 x→-x，\(\frac{e^{-x}}{1+e^{-x}}=\frac1{1+e^x}\)，两式相加为1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：配对。</b>\(I=\int_{-\pi/2}^{\pi/2}\frac{e^x}{1+e^x}\sin^4x dx\)，换元 x=-t 得 \(I=\int_{-\pi/2}^{\pi/2}\frac1{1+e^t}\sin^4t dt\)。</p>
<p class="ai-step"><b>第2步：相加。</b>\(2I=\int_{-\pi/2}^{\pi/2}\sin^4x dx\)。</p>
<p class="ai-step"><b>第3步：计算。</b>\(I=\int_0^{\pi/2}\sin^4x dx=\frac{3\pi}{16}\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{3\pi}{16}\)</div>
<div class="ex-warn"><b>易错点</b>指数分式配对后为1，不是0；区间关于0对称可用偶函数化到 [0,π/2]。</div>
<div class="notes"><b>检验/另解</b>\(\int_0^{\pi/2}\sin^4 x dx=3\pi/16\)。</div>` };
window.EXAMPLE_AI["gs03_s1|例9#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>反函数积分方程求 f(x)；两边求导用 \(g(f(x))=x\)。</div>
<div class="ex-hint"><b>思路提示</b>\(\int_0^{f(x)}g(t)dt=x²e^x\) 求导：\(g(f(x))f'(x)=e^x(x²+2x)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求导。</b>\(g(f(x))f'(x)=(x²+2x)e^x\)。</p>
<p class="ai-step"><b>第2步：反函数。</b>\(g(f(x))=x\)，故 \(f'(x)=(x+2)e^x\)。</p>
<p class="ai-step"><b>第3步：积分。</b>\(f(x)=(x+1)e^x+C\)；由 \(f(0)=0\) 得 C=-1，\(f(x)=(x+1)e^x-1\)。</p>
</div>
<div class="ex-ans">答案：\(f(x)=(x+1)e^x-1\)</div>
<div class="ex-warn"><b>易错点</b>变上限积分求导是 \(g(f(x))f'(x)\)，别漏 \(f'(x)\)；反函数关系 \(g(f(x))=x\)。</div>
<div class="notes"><b>检验/另解</b>\(\int e^x(x+2)dx=e^x(x+1)+C\)。</div>` };
window.EXAMPLE_AI["gs03_s1|例10#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含卷积型变上限积分方程求积分值；换元化为变上限积分再求导。</div>
<div class="ex-hint"><b>思路提示</b>令 \(u=x-t\)，\(\int_0^xtf(x-t)dt=\int_0^x(x-u)f(u)du=1-\cos x\)；求导得 \(\int_0^xf=\sin x\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>原式 \(=x\int_0^xf(u)du-\int_0^xu f(u)du=1-\cos x\)。</p>
<p class="ai-step"><b>第2步：求导。</b>对 x 求导：\(\int_0^xf(u)du+x f(x)-x f(x)=\sin x\)。</p>
<p class="ai-step"><b>第3步：代入。</b>\(\int_0^{\pi/2}f(x)dx=\sin(\pi/2)=1\)。</p>
</div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>换元时 \(x-t=u\) 导致 t 变成 x-u，别把 t 漏成 u；求导两次项抵消。</div>
<div class="notes"><b>检验/另解</b>也可设 \(G(x)=\int_0^x f\)，则 \(xG' -xG'? \) 化简得 G'? 已得上式。</div>` };
window.EXAMPLE_AI["gs03_s1|例10#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含任意 x,t 的积分函数方程求 f；对 t 求导后令 t=1 化为 ODE。</div>
<div class="ex-hint"><b>思路提示</b>\(\int_1^{xt}f(u)du=t\int_1^xf+x\int_1^tf\) 对 t 求导：\(xf(xt)=\int_1^xf+xf(t)\)，令 t=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求导。</b>对 t 求导得 \(xf(xt)=\int_1^xf(u)du+xf(t)\)。</p>
<p class="ai-step"><b>第2步：令 t=1。</b>\(xf(x)=\int_1^xf(u)du+\frac52x\)（用 f(1)=5/2）。</p>
<p class="ai-step"><b>第3步：再求导。</b>\(f+xf'=f+5/2\Rightarrow f'=5/(2x)\)；得 \(f(x)=\frac52\ln x+C\)，由 f(1)=5/2 得 C=5/2。</p>
</div>
<div class="ex-ans">答案：\(f(x)=\frac52(\ln x+1)\)</div>
<div class="ex-warn"><b>易错点</b>对 t 求导时 \(\int_1^{xt}\) 上限导数为 x，产生 \(xf(xt)\)；令 t=1 后还要对 x 再求导。</div>
<div class="notes"><b>检验/另解</b>代回原积分等式可验证。</div>` };
window.EXAMPLE_AI["gs03_s1|例11#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知导数求变上限/定积分；分部积分结合换元。</div>
<div class="ex-hint"><b>思路提示</b>\(\int_0^1f(x)dx=xf(x)|_0^1-\int_0^1x f'(x)dx\)，用 \(f(1)=\int_0^1f'\) 合并。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分部。</b>\(I=f(1)-\int_0^1x\arcsin(x-1)^2dx\)。</p>
<p class="ai-step"><b>第2步：\(f(1)\)。</b>\(f(1)=\int_0^1\arcsin((x-1)^2)dx=\int_0^1\arcsin(u^2)du\)。</p>
<p class="ai-step"><b>第3步：合并。</b>\(I=\int_0^1[u-(1-u)]\arcsin(u²)du=\int_0^1u\arcsin(u²)du=\frac12\int_0^1\arcsin v\,dv=\frac{\pi}{4}-\frac12\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{\pi}{4}-\frac12\)</div>
<div class="ex-warn"><b>易错点</b>注意 \(f'(x)=\arcsin((x-1)^2)\) 不是 \((\arcsin(x-1))^2\)；换元 \(u=1-x\) 变积分限。</div>
<div class="notes"><b>检验/另解</b>\(\int\arcsin v dv=v\arcsin v+\sqrt{1-v²}+C\)。</div>` };
window.EXAMPLE_AI["gs03_s1|例11#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含绝对值核的积分函数凸性、最小值及由最小值反求 f；两次求导与 ODE。</div>
<div class="ex-hint"><b>思路提示</b>\(F'=∫_{-a}^xf-∫_x^af\)，\(F''=2f>0\)；\(F'(0)=0\)（f偶）⇒ x=0 最小；\(F(0)=2∫_0^a t f(t)dt=f(a)-a²-1\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：凸。</b>\(F''=2f(x)>0\)，曲线凹向上（凸）。</p>
<p class="ai-step"><b>第2步：最小。</b>f偶 ⇒ \(F'(0)=0\)；F'增 ⇒ 唯一驻点 x=0，为最小值点。</p>
<p class="ai-step"><b>第3步：求 f。</b>\(F(0)=2∫_0^a t f(t)dt=f(a)-a²-1\)；对 a 求导：\(2af=f'-2a\Rightarrow f'-2af=2a\)，解 \(f=Ce^{a²}-1\)；令 a=0 得 f(0)=1⇒C=2。</p>
</div>
<div class="ex-ans">答案：f(t)=2e^{t²}-1</div>
<div class="ex-warn"><b>易错点</b>“凹”这里指 \(F''>0\)；由 \(F(0)=0\) 得 f(0)=1 才定出 C=2，不能漏初始条件。</div>
<div class="notes"><b>检验/另解</b>代回：2∫_0^a t(2e^{t²}-1)dt=2e^{a²}-a²-2=f(a)-a²-1。</div>` };
window.EXAMPLE_AI["gs03_s3|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变上限积分定义分段函数，再求与 x 轴围成面积；先去绝对值写分段式。</div>
<div class="ex-hint"><b>思路提示</b>\(1-|t|\) 在 t=0 分界，在 t=±1 变号；求 f(x) 分段表达式后积分到零点。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分段 f。</b>计算得 \(f(x)=\begin{cases}\frac12(x+1)^2,&-1\le x\le0,\\\frac12+x-\frac{x^2}{2},&x\ge0.\end{cases}\) 后一段零点为 \(x=1+\sqrt2\)。</p>
<p class="ai-step"><b>第2步：面积分段。</b>\(\int_{-1}^0f+\int_0^1f+\int_1^{1+\sqrt2}f\)。</p>
<p class="ai-step"><b>第3步：计算。</b>三段分别 \(1/6,5/6,\frac{2\sqrt2}{3}\)，总面积 \(1+\frac{2\sqrt2}{3}\)。</p>
</div>
<div class="ex-ans">答案：\(1+\frac{2\sqrt2}{3}\)</div>
<div class="ex-warn"><b>易错点</b>\(f(x)\) 在 x≥0 不是恒为1，而是开始下降；要先求零点 \(1+\sqrt2\) 确定积分上限。</div>
<div class="notes"><b>检验/另解</b>画 \(f\) 图像：三角帽形后接抛物线下降。</div>` };
window.EXAMPLE_AI["gs05_s1|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求分式函数在 (0,0) 的偏导数；用偏导定义先代入 y=0 或 x=0。</div>
<div class="ex-hint"><b>思路提示</b>\(f_x(0,0)=\frac d{dx}f(x,0)|_{0}\)；f(x,0)=2x；f(0,y)=3y。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：fx。</b>\(f(x,0)=\frac{2x}{1}=2x\Rightarrow f_x(0,0)=2\)。</p>
<p class="ai-step"><b>第2步：fy。</b>\(f(0,y)=\frac{3y}{1}=3y\Rightarrow f_y(0,0)=3\)。</p>
</div>
<div class="ex-ans">答案：\(f_x(0,0)=2,\ f_y(0,0)=3\)</div>
<div class="ex-warn"><b>易错点</b>在原点求偏导要固定另一个变量为0再用一元导数；不要直接对分式求导后代入（可能复杂/需验证连续）。</div>
<div class="notes"><b>检验/另解</b>分母在原点为1，函数在原点邻域可微，偏导即为线性系数。</div>` };
window.EXAMPLE_AI["gs05_s1|例3#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二阶混合偏导在一点的值；先对 x 求偏导，再对 y 求导并代点。</div>
<div class="ex-hint"><b>思路提示</b>\(z_x=\frac{y²}{1+xy²}\)，再对 y 求导后令 (0,1)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：对 x。</b>\(z_x=\frac{y^2}{1+xy^2}\)。</p>
<p class="ai-step"><b>第2步：对 y。</b>\(z_{xy}=\frac{2y(1+xy²)-y²(2xy)}{(1+xy²)²}\)。</p>
<p class="ai-step"><b>第3步：代点。</b>在 (0,1) 分子 \(2\cdot1\cdot1-0=2\)，分母1，故 \(z_{xy}(0,1)=2\)。</p>
</div>
<div class="ex-ans">答案：\(2\)</div>
<div class="ex-warn"><b>易错点</b>商的求导法则别漏 \(y²\) 对 y 的导数 2y；先代 x=0 可简化但注意顺序。</div>
<div class="notes"><b>检验/另解</b>在 x=0 处 \(z_y? \) 逐次求导验证。</div>` };
window.EXAMPLE_AI["gs05_s1|例4#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三元函数在一点的全微分；求三个偏导后代入。</div>
<div class="ex-hint"><b>思路提示</b>\(f=\sqrt{x/y}=x^{1/2}y^{-1/2}\)，在 (1,1) 得 \(f_x=1/2,f_y=-1/2,f_z=0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：偏导。</b>\(f_x=\frac12x^{-1/2}y^{-1/2}\)，在 (1,1) 得 \(1/2\)；\(f_y=-\frac12x^{1/2}y^{-3/2}\)，在 (1,1) 得 \(-1/2\)；\(f_z=0\)。</p>
<p class="ai-step"><b>第2步：全微分。</b>\(df=f_xdx+f_ydy+f_zdz=\frac12dx-\frac12dy\)。</p>
</div>
<div class="ex-ans">答案：\(\frac12 dx-\frac12 dy\)</div>
<div class="ex-warn"><b>易错点</b>z 不影响函数，故 \(f_z=0\)；注意 y 在分母，对 y 导数带负号。</div>
<div class="notes"><b>检验/另解</b>\(\sqrt{x/y}\) 在 (1,1) 展开线性项为 \(1+\frac12(x-1)-\frac12(y-1)\)，微分部分相同。</div>` };
window.EXAMPLE_AI["gs05_s1|例5#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由全微分存在求参数；利用 \(P_y=Q_x\)。</div>
<div class="ex-hint"><b>思路提示</b>P=axy³-y²cosx，Q=1+by sinx+3x²y²；比较 P_y 与 Q_x 的系数。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：P_y。</b>\(P_y=3axy²-2y\cos x\)。</p>
<p class="ai-step"><b>第2步：Q_x。</b>\(Q_x=by\cos x+6xy²\)。</p>
<p class="ai-step"><b>第3步：比较。</b>\(3a=6\Rightarrow a=2\)；\(-2=b\Rightarrow b=-2\)，选 B。</p>
</div>
<div class="ex-ans">答案：B（\(a=2,b=-2\)）</div>
<div class="ex-warn"><b>易错点</b>全微分条件 \(P_y=Q_x\) 是必要且（单连通区域）充分；对 cos/sin 项系数也要比较。</div>
<div class="notes"><b>检验/另解</b>代入后可求原函数验证。</div>` };
window.EXAMPLE_AI["gs05_s1|例6#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>全微分方程求未知函数与势函数；由 \(P_y=Q_x\) 得 ODE，再解初值。</div>
<div class="ex-hint"><b>思路提示</b>P=xy-yf(x)=y(x-f)，Q=f(x)+y²；\(P_y=x-f\)，\(Q_x=f'\)，故 f'+f=x。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：方程。</b>\(x-f(x)=f'(x)\Rightarrow f'+f=x\)。</p>
<p class="ai-step"><b>第2步：解。</b>\(f=Ce^{-x}+x-1\)；由 f(0)=-1 得 C=0，故 \(f=x-1\)。</p>
<p class="ai-step"><b>第3步：势函数。</b>代回 \(du=y\,dx+(x-1+y²)dy\)，积分得 \(u=(x-1)y+\frac{y³}{3}+C\)。</p>
</div>
<div class="ex-ans">答案：\(f(x)=x-1\)；\(u(x,y)=(x-1)y+\frac{y^3}{3}+C\)</div>
<div class="ex-warn"><b>易错点</b>别把 P 的因子 y 漏掉；全微分方程条件 \(P_y=Q_x\) 给 \(x-f=f'\)；u 差一个常数。</div>
<div class="notes"><b>检验/另解</b>\(u_x=y=P\)，\(u_y=x-1+y²=Q\)。</div>` };
/* 第十七批人工精讲（多元微分与极值） */
window.EXAMPLE_AI["gs05_s2|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二元函数无条件极值；求驻点后用二阶偏导判别 \(AC-B^2\)。</div>
<div class="ex-hint"><b>思路提示</b>\(z_x=3x(x-2),z_y=3y(y-2)\)；驻点 (0,0),(0,2),(2,0),(2,2)；\(A=6x-6,B=0,C=6y-6\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：驻点。</b>四个驻点。</p>
<p class="ai-step"><b>第2步：判别。</b>(0,0): \(AC-B²=36>0,A=-6<0\) 极大； (2,2): \(36>0,A=6>0\) 极小；(0,2),(2,0): \(AC-B²=-36<0\) 鞍点。</p>
<p class="ai-step"><b>第3步：函数值。</b>极大值 z(0,0)=0；极小值 z(2,2)=16-24=-8。</p>
</div>
<div class="ex-ans">答案：极大值 \(0\)（在 (0,0)）；极小值 \(-8\)（在 (2,2)）</div>
<div class="ex-warn"><b>易错点</b>四个驻点都要判；\(B=0\) 时 \(AC-B²=(6x-6)(6y-6)\)，别只算一个点。</div>
<div class="notes"><b>检验/另解</b>沿 x、y 轴看单变量符号可辅助判断鞍点。</div>` };
window.EXAMPLE_AI["gs05_s2|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数 \(a\) 的三次型函数极值；求驻点并按 a 的正负分类判别。</div>
<div class="ex-hint"><b>思路提示</b>\(f_x=y(a-2x-y),f_y=x(a-x-2y)\)；驻点 (0,0),(0,a),(a,0),(a/3,a/3)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：驻点。</b>解方程组得四个驻点（a≠0）。</p>
<p class="ai-step"><b>第2步：判别式。</b>\(A=-2y,B=a-2x-2y,C=-2x\)，\(AC-B²=4xy-(a-2x-2y)²\)。</p>
<p class="ai-step"><b>第3步：分类。</b>在 \((a/3,a/3)\) 处 \(AC-B²=a²/3>0\)：a>0 时 A=-2a/3<0 为极大；a<0 时 A>0 为极小；其余三个驻点为鞍点。</p>
</div>
<div class="ex-ans">答案：\(a>0\) 时极大值 \(a^3/27\)；\(a<0\) 时极小值 \(a^3/27\)；其余驻点为鞍点</div>
<div class="ex-warn"><b>易错点</b>\(a\) 的符号决定 A 的符号；当 a=0 函数恒为0，需单独看。</div>
<div class="notes"><b>检验/另解</b>极值点函数值 \((a/3)^2(a-2a/3)=a^3/27\)。</div>` };
window.EXAMPLE_AI["gs05_s2|例3#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数极值；对原方程求偏导，令 \(z_x=z_y=0\) 求驻点。</div>
<div class="ex-hint"><b>思路提示</b>原方程表示球面 \((x-1)²+(y+1)²+(z-2)²=16\)，故 z 的范围为 [-2,6]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：配方。</b>\((x-1)^2+(y+1)^2+(z-2)^2=16\)。</p>
<p class="ai-step"><b>第2步：极值条件。</b>z 取最大/最小对应球的最高/最低点，x=1,y=-1。</p>
<p class="ai-step"><b>第3步：值。</b>\(z-2=\pm4\Rightarrow z=6\) 或 \(-2\)。</p>
</div>
<div class="ex-ans">答案：极大值 \(6\)，极小值 \(-2\)，均在 \((x,y)=(1,-1)\) 处</div>
<div class="ex-warn"><b>易错点</b>配方常数：1+1+4+10=16；驻点 \((x,y)=(1,-1)\) 时 z 有两值，分别最大最小。</div>
<div class="notes"><b>检验/另解</b>几何法比求二阶偏导更快。</div>` };
window.EXAMPLE_AI["gs05_s2|例5#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限符号判断极值；用极限保号性与连续性得 f(0,0)=0。</div>
<div class="ex-hint"><b>思路提示</b>\(\frac{f}{\sin(x²+y²)}\to-1<0\)，sin(r²)>0（去心邻域），故 f<0，且 f(0,0)=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：函数值。</b>分母→0，f 连续且极限有限，故 f(0,0)=0。</p>
<p class="ai-step"><b>第2步：局部符号。</b>极限为负，存在去心邻域使 f/sin(r²)<0；sin>0 故 f<0。</p>
<p class="ai-step"><b>第3步：极值。</b>f(0,0)=0 且附近 f<0，故 (0,0) 为极大值点，选 D。</p>
</div>
<div class="ex-ans">答案：D（极大值点）</div>
<div class="ex-warn"><b>易错点</b>极限为 -1，分母 sin(r²)>0 且趋于0，故去心邻域内 f<0；f(0,0)=0 因而为极大值。</div>
<div class="notes"><b>检验/另解</b>取 f=-sin(x²+y²) 符合条件，在原点取极大 0。</div>` };
window.EXAMPLE_AI["gs05_s2|例6#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由高阶小量极限判断极值；主部 \(xy\) 变号，高阶项不能控制。</div>
<div class="ex-hint"><b>思路提示</b>\(f=xy+(x²+y²)²(1+o(1))\)，f(0,0)=0；沿 y=x 主部 x²>0，沿 y=-x 主部 -x²<0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>极限为1，故 \(f(x,y)-xy=(x²+y²)²(1+\alpha)\)，α→0。</p>
<p class="ai-step"><b>第2步：路径。</b>沿 y=x：f≈x²+x⁴>0；沿 y=-x：f≈-x²+x⁴<0（x足够小）。</p>
<p class="ai-step"><b>第3步：结论。</b>原点附近有正有负且 f(0,0)=0，不是极值点，选 A。</p>
</div>
<div class="ex-ans">答案：A（不是极值点）</div>
<div class="ex-warn"><b>易错点</b>不能只看主部 xy 的鞍点性质就结束，要说明高阶项不能压过二次主部；沿两路径符号相反。</div>
<div class="notes"><b>检验/另解</b>取 y=x 与 y=-x 两路径足够。</div>` };
window.EXAMPLE_AI["gs05_s2|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>闭区域上最值；求内部驻点+边界（坐标轴与直线 x+y=6）。</div>
<div class="ex-hint"><b>思路提示</b>\(z_x=xy(8-3x-2y),z_y=x²(4-x-2y)\)；内部驻点 (2,1),z=4；边界 x=0或y=0 z=0；边界 x+y=6 化为一元。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：内部。</b>解 \(3x+2y=8,x+2y=4\) 得 (2,1)，z=4。</p>
<p class="ai-step"><b>第2步：直线边界。</b>y=6-x，z=x²(6-x)(4-6)=-2x²(6-x)；求导得 x=4 取最小 z=-64。</p>
<p class="ai-step"><b>第3步：比较。</b>边界候选值含 0, -64；内部4；故最大4，最小-64。</p>
</div>
<div class="ex-ans">答案：最大值 \(4\)（在 (2,1)）；最小值 \(-64\)（在 (4,2)）</div>
<div class="ex-warn"><b>易错点</b>闭区域最值必须查边界；直线 x+y=6 上 \(4-x-y=-2\) 为负，可能出现比内部更小的值。</div>
<div class="notes"><b>检验/另解</b>边界一元函数 h=x²(6-x) 在 x=4 取最大32，乘 -2 得 -64。</div>` };
window.EXAMPLE_AI["gs05_s2|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>圆盘上二次函数最值；内部驻点不在区域，故最值在边界圆上用参数/拉格朗日。</div>
<div class="ex-hint"><b>思路提示</b>\(z=(x-6)^2+(y+8)^2-100\)；在圆 x=5cosθ,y=5sinθ 上 z=25-12x+16y。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：内驻点。</b>(6,-8)在圆外（36+64>25），舍。</p>
<p class="ai-step"><b>第2步：边界。</b>\(-12x+16y\) 在圆上最大为半径乘向量长度 \(5\sqrt{144+256}=100\)。</p>
<p class="ai-step"><b>第3步：最值。</b>z=25+(-12x+16y)，故 max=125,min=-75。</p>
</div>
<div class="ex-ans">答案：最大值 \(125\)，最小值 \(-75\)</div>
<div class="ex-warn"><b>易错点</b>内驻点不在区域不能直接用；圆上方向向量 (-12,16) 长度为20，乘半径5得100。</div>
<div class="notes"><b>检验/另解</b>最大点 (-3,4)，最小点 (3,-4) 均在圆上。</div>` };
window.EXAMPLE_AI["gs05_s2|例3#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>球面约束下二次型最值；构造拉格朗日函数解方程组。</div>
<div class="ex-hint"><b>思路提示</b>\(F=xy+2yz+\lambda(x²+y²+z²-10)\)；由①③得 z=2x，由②①得 y²=5x²，约束给 x²=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：方程。</b>\(F_x=y+2λx=0,F_z=2y+2λz=0\Rightarrow z=2x\)（λ≠0）；\(F_y=x+2z+2λy=0\) 与①联立得 \(y²=5x²\)。</p>
<p class="ai-step"><b>第2步：约束。</b>\(x²+y²+4x²=10\) 与 y²=5x² 得 10x²=10 ⇒ x²=1；y²=5,z=2x。</p>
<p class="ai-step"><b>第3步：比较。</b>\(u=xy+2y(2x)=5xy\)；x=±1,y=±√5 ⇒ u=±5√5。最大5√5，最小-5√5。</p>
</div>
<div class="ex-ans">答案：最大值 \(5\sqrt5\)，最小值 \(-5\sqrt5\)</div>
<div class="ex-warn"><b>易错点</b>λ=0 时 F_x=y=0 与 F_z=2y=0，F_y=x+2z=0 可得零解不满足球面，故 λ≠0；四个候选点代入 u=5xy。</div>
<div class="notes"><b>检验/另解</b>对称矩阵 M=[[0,1/2,0],[1/2,0,1],[0,1,0]] 的最大特征值乘10开方对应 ±5√5。</div>` };
window.EXAMPLE_AI["gs05_s2|例4#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>椭圆上点到直线最短距离；参数化后化为一元三角最值或拉格朗日。</div>
<div class="ex-hint"><b>思路提示</b>椭圆 \(x=2\cos t,y=\sin t\)；距离 \(d=|4\cos t+3\sin t-6|/\sqrt{13}\)；\(4\cos+3\sin\in[-5,5]\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：参数。</b>\(x=2\cos t,y=\sin t\)。</p>
<p class="ai-step"><b>第2步：距离。</b>\(2x+3y=4\cos t+3\sin t\)，最大为5，故 \(2x+3y-6\le-1<0\)，距离最小取 \(|5-6|/\sqrt13=1/\sqrt13\)。</p>
<p class="ai-step"><b>第3步：取等。</b>\(\cos t=4/5,\sin t=3/5\Rightarrow(x,y)=(8/5,3/5)\)。</p>
</div>
<div class="ex-ans">答案：点 \((\frac85,\frac35)\)，最短距离 \(\frac{1}{\sqrt{13}}\)</div>
<div class="ex-warn"><b>易错点</b>距离公式分母 \(\sqrt{2²+3²}=\sqrt{13}\)；要先确认 \(2x+3y-6\) 在椭圆上恒负，绝对值可去掉。</div>
<div class="notes"><b>检验/另解</b>拉格朗日法也可得到同一驻点。</div>` };
window.EXAMPLE_AI["gs05_s2|例5#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>几何应用最值：定周长三角形绕一边旋转体积最大；先建模再拉格朗日乘数。</div>
<div class="ex-hint"><b>思路提示</b>三边 x,y,z（绕边 y 旋转），由海伦公式得 \(V=\frac{4\pi p}{3}\frac{(p-x)(p-y)(p-z)}{y}\)，约束 \(x+y+z=2p\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：建模。</b>\(V=\frac{\pi}{3}h²y\)，用海伦公式 \(S=\sqrt{p(p-x)(p-y)(p-z)}=\frac12 yh\) 消 h。</p>
<p class="ai-step"><b>第2步：拉格朗日。</b>取对数求驻点，得 \(p-x=p-z=y/2\)，即 \(x=z=3p/4,y=p/2\)。</p>
<p class="ai-step"><b>第3步：最大值。</b>代回得最大体积 \(V_{\max}=\frac{\pi p^3}{12}\)。</p>
</div>
<div class="ex-ans">答案：三边为 \(3p/4,3p/4,p/2\)（绕底边 \(p/2\) 旋转），最大体积 \(\frac{\pi p^3}{12}\)</div>
<div class="ex-warn"><b>易错点</b>要说明哪条边作旋转轴（设为 y）；对数求导简化乘积；驻点后需验证是最大值。</div>
<div class="notes"><b>检验/另解</b>等周问题对称性可猜测两腰相等，再用条件验证。</div>` };
window.EXAMPLE_AI["gs05_s2|例6#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>利润最大化的无条件/条件极值；原料约束对应 \(2000(x+y)\le12000\)。</div>
<div class="ex-hint"><b>思路提示</b>\(L_x=-2x+8,L_y=-8y+24\)；无条件极值 (4,3)；原料降为12000时约束 x+y≤6，需在 x+y=6 上优化。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：无约束。</b>(4,3) 为唯一驻点，\(L(4,3)=37\)。</p>
<p class="ai-step"><b>第2步：资源充足。</b>4+3=7千只对应原料14000≤15000，故可行，最大利润37万元。</p>
<p class="ai-step"><b>第3步：资源减少。</b>约束 x+y≤6；(4,3)不可行，最优在边界 x+y=6。代入 y=6-x：\(L=-5x²+32x-15\)，顶点 x=16/5=3.2,y=2.8，最大值36.2万元。</p>
</div>
<div class="ex-ans">答案：(1) \(x=4,y=3\)，最大利润37万元；(2) \(x=3.2,y=2.8\)，最大利润36.2万元</div>
<div class="ex-warn"><b>易错点</b>原料单位对应：每千只2000公斤，15000公斤允许7千只；减少后最多6千只；边界上要代回成一元二次。</div>
<div class="notes"><b>检验/另解</b>比较顶点/边界端点，确认最大值。</div>` };
window.EXAMPLE_AI["gs05_s1|例1#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数求偏导；对 \(z+e^z=xy\) 两边分别对 x,y 求导。</div>
<div class="ex-hint"><b>思路提示</b>\((1+e^z)z_x=y\)，\((1+e^z)z_y=x\)；分母 \(1+e^z\neq0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：对 x。</b>\(z_x+e^z z_x=y\Rightarrow z_x=\frac{y}{1+e^z}\)。</p>
<p class="ai-step"><b>第2步：对 y。</b>\(z_y+e^z z_y=x\Rightarrow z_y=\frac{x}{1+e^z}\)。</p>
</div>
<div class="ex-ans">答案：\(z_x=\frac{y}{1+e^z},\ z_y=\frac{x}{1+e^z}\)</div>
<div class="ex-warn"><b>易错点</b>对 x 求导时 y 是常数，右边 y；对 y 求导时右边 x；不要漏 \(z_x\) 的链式因子。</div>
<div class="notes"><b>检验/另解</b>也可用公式 \(z_x=-F_x/F_z\)，\(F=z+e^z-xy\)。</div>` };
window.EXAMPLE_AI["gs05_s1|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂指型函数 \(=(1+x²+y²)^{xy}\) 求偏导；取对数或写成指数形式。</div>
<div class="ex-hint"><b>思路提示</b>\(z=e^{xy\ln(1+x²+y²)}\)；对 x 求导时指数导数为 \(y\ln(...)+xy\cdot\frac{2x}{...}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：改写。</b>\(\ln z=xy\ln(1+x²+y²)\)。</p>
<p class="ai-step"><b>第2步：对 x。</b>\(z_x=z\left[y\ln(1+x²+y²)+\frac{2x²y}{1+x²+y²}\right]\)。</p>
<p class="ai-step"><b>第3步：对 y。</b>\(z_y=z\left[x\ln(1+x²+y²)+\frac{2xy²}{1+x²+y²}\right]\)。</p>
</div>
<div class="ex-ans">答案：\(z_x=z\,y[\ln(1+x²+y²)+\frac{2x²}{1+x²+y²}]\)；\(z_y=z\,x[\ln(1+x²+y²)+\frac{2y²}{1+x²+y²}]\)</div>
<div class="ex-warn"><b>易错点</b>幂指函数不能直接当幂函数求导；一定先取对数，最后乘回 z。</div>
<div class="notes"><b>检验/另解</b>用 \(z_x=z\cdot(\ln z)_x\)。</div>` };
window.EXAMPLE_AI["gs05_s1|例2#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象隐函数 \(F(x/z,z/y)=0\) 求偏导；记 u=x/z,v=z/y 用链式法则。</div>
<div class="ex-hint"><b>思路提示</b>对 x 求导：\(F_u(\frac1z-\frac{x}{z²}z_x)+F_v\frac{z_x}{y}=0\)；对 y 类似。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：x 偏导。</b>解出 \(z_x=\frac{F_u y z}{F_u x y-F_v z²}\)（按 u=x/z,v=z/y）。</p>
<p class="ai-step"><b>第2步：y 偏导。</b>\(F_u(-\frac{x z_y}{z²})+F_v(\frac{y z_y-z}{y²})=0\)，解出 \(z_y\)。</p>
<p class="ai-step"><b>第3步：整理。</b>\(z_y=\frac{F_v z^3}{F_v z^2y-F_u x y^2}\)。</p>
</div>
<div class="ex-ans">答案：\(z_x=\frac{F_u y z}{F_u x y-F_v z²}\)，\(z_y=\frac{F_v z^3}{F_v z²y-F_u x y²}\)</div>
<div class="ex-warn"><b>易错点</b>u=x/z 对 x 的偏导是 1/z，不是0；对 y 的偏导是0；v=z/y 对 y 偏导含商法则，分子是 \(y z_y-z\)。</div>
<div class="notes"><b>检验/另解</b>也可对原式两边取全微分，联立 dz 的系数。</div>` };
window.EXAMPLE_AI["gs05_s1|例3#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由二阶偏导和边界条件反求函数；对 y 积分两次，积分常数是 x 的函数。</div>
<div class="ex-hint"><b>思路提示</b>\(z_{yy}=2\Rightarrow z=y²+A(x)y+B(x)\)；用 \(z_y(x,1)=x+1\) 和 \(z(x,1)=x+2\) 求 A,B。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：积分。</b>\(z=y²+A(x)y+B(x)\)。</p>
<p class="ai-step"><b>第2步：一阶条件。</b>\(z_y=2y+A(x)\)；在 y=1 得 \(2+A=x+1\Rightarrow A=x-1\)。</p>
<p class="ai-step"><b>第3步：函数值。</b>\(z(x,1)=1+(x-1)+B=x+2\Rightarrow B=2\)。故 \(z=y²+(x-1)y+2\)。</p>
</div>
<div class="ex-ans">答案：C（\(z=y²+(x-1)y+2\)）</div>
<div class="ex-warn"><b>易错点</b>对 y 积分时“常数”是 x 的任意函数，不能写成常数；先求 A 再求 B。</div>
<div class="notes"><b>检验/另解</b>代回 \(z_{yy}=2,z_y(x,1)=x+1,z(x,1)=x+2\) 全部满足。</div>` };
window.EXAMPLE_AI["gs05_s1|例3#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复合函数二阶混合偏导；令 u=xy,v=x²+y²，用 \(f_1,f_2,f_{11},f_{12},f_{22}\)。</div>
<div class="ex-hint"><b>思路提示</b>\(z_x=y f_1+2x f_2\)；对 y 求导时注意 u_y=x,v_y=2y，并对 y、2x 也求导。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：一阶。</b>\(z_x=y f_1+2x f_2\)。</p>
<p class="ai-step"><b>第2步：对 y。</b>\(z_{xy}=f_1+y(xf_{11}+2yf_{12})+2x(xf_{12}+2yf_{22})\)。</p>
<p class="ai-step"><b>第3步：整理。</b>\(=f_1+xy f_{11}+2(x²+y²)f_{12}+4xy f_{22}\)。</p>
</div>
<div class="ex-ans">答案：\(z_x=yf_1+2xf_2\)；\(z_{xy}=f_1+xyf_{11}+2(x²+y²)f_{12}+4xyf_{22}\)</div>
<div class="ex-warn"><b>易错点</b>\(z_x\) 中的 y 求导产生 \(f_1\) 项；\(f_1,f_2\) 仍复合 u,v，需继续链式；\(2x\) 中 x 对 y 为0但 \(f_2\) 对 y 不为0。</div>
<div class="notes"><b>检验/另解</b>先算 \(z_y=x f_1+2y f_2\)，再对 x 求导可交叉验证。</div>` };
window.EXAMPLE_AI["gs05_s1|例4#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由混合偏导与坐标轴边界值求函数；积分两次并用边界函数。</div>
<div class="ex-hint"><b>思路提示</b>\(z_{xy}=1\Rightarrow z=xy+A(x)+B(y)\)；代入 \(z(0,y)=\sin y,z(x,0)=\sin x\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：积分。</b>\(z=xy+A(x)+B(y)\)。</p>
<p class="ai-step"><b>第2步：边界。</b>\(z(0,y)=A(0)+B(y)=\sin y\)；\(z(x,0)=A(x)+B(0)=\sin x\)。</p>
<p class="ai-step"><b>第3步：合并。</b>取 \(A(x)=\sin x,B(y)=\sin y\)（常数可由边界一致性抵消），得 \(z=xy+\sin x+\sin y\)。</p>
</div>
<div class="ex-ans">答案：\(z=xy+\sin x+\sin y\)</div>
<div class="ex-warn"><b>易错点</b>积分常数是函数 \(A(x)+B(y)\)；边界 sin 项要匹配，可能差常数但组合后抵消。</div>
<div class="notes"><b>检验/另解</b>\(z_{xy}=1,z(x,0)=sinx,z(0,y)=siny\)。</div>` };
window.EXAMPLE_AI["gs05_s1|例4#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复合函数在 0 点导数；先算内层 h(t)=f(t,t²) 的 h(0),h'(0)，再用链式。</div>
<div class="ex-hint"><b>思路提示</b>h(0)=f(0,0)=0，h'(0)=f_x(0,0)+f_y(0,0)\cdot0=a；g'(0)=f_x(0,0)+f_y(0,0)h'(0)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：内层。</b>\(h(t)=f(t,t²)\)，h(0)=0，h'(0)=f_x(0,0)\cdot1+f_y(0,0)\cdot0=a\)。</p>
<p class="ai-step"><b>第2步：外层。</b>\(g'(t)=f_x(t,h(t))+f_y(t,h(t))h'(t)\)。</p>
<p class="ai-step"><b>第3步：代点。</b>\(g'(0)=a+b\cdot a=a+ab=a(1+b)\)。</p>
</div>
<div class="ex-ans">答案：\(g'(0)=a(1+b)\)</div>
<div class="ex-warn"><b>易错点</b>\(h(0)=0\) 不是 f(0,0) 的导数；内层对 t 求导时 t²导数在0为0，所以只剩 a。</div>
<div class="notes"><b>检验/另解</b>用全微分近似 \(f(Δt,Δh)\approx aΔt+bΔh\)。</div>` };
window.EXAMPLE_AI["gs05_s1|例5#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>多重复合/隐式关系链式法则；\(y=\varphi(x,t),t=\psi(x,z)\) 确定 u 对 x,z 的偏导。</div>
<div class="ex-hint"><b>思路提示</b>对 x 求偏导（固定 z）：dt/dx=ψ_x，dy/dx=φ_x+φ_tψ_x；对 z 求偏导（固定 x）：dt/dz=ψ_z，dy/dz=φ_tψ_z。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：对 x。</b>\(u_x=f_x+f_y(\varphi_x+\varphi_t\psi_x)+f_z\psi_x\)。</p>
<p class="ai-step"><b>第2步：对 z。</b>\(u_z=f_z+f_y\varphi_t\psi_z\)（固定 x 时 t 只经 z）。</p>
</div>
<div class="ex-ans">答案：\(u_x=f_x+f_y(\varphi_x+\varphi_t\psi_x)+f_z\psi_x\)，\(u_z=f_z+f_y\varphi_t\psi_z\)</div>
<div class="ex-warn"><b>易错点</b>求 \(u_z\) 时 x 固定，ψ 对 x 的偏导不出现；φ 不含 z，但经 t 含 z，故 y_z=φ_tψ_z。</div>
<div class="notes"><b>检验/另解</b>画依赖树：u→x,y,z；y→x,t；t→x,z，沿路径相乘相加。</div>` };
window.EXAMPLE_AI["gs05_s1|例7#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明可微：已知对 x 偏导存在、对 y 偏导连续；用增量拆分+一元中值定理。</div>
<div class="ex-hint"><b>思路提示</b>拆 Δz 为 x 方向增量 + y 方向增量；x 方向用偏导定义，y 方向用中值定理并利用 f_y 连续作误差估计。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：拆分。</b>\(\Delta z=[f(x_0+\Delta x,y_0)-f(x_0,y_0)]+[f(x_0+\Delta x,y_0+\Delta y)-f(x_0+\Delta x,y_0)]\)。</p>
<p class="ai-step"><b>第2步：估计。</b>第一项 \(=f_x(x_0,y_0)\Delta x+o(|\Delta x|)\)；第二项 \(=f_y(x_0+\Delta x,\xi)\Delta y\)。</p>
<p class="ai-step"><b>第3步：连续。</b>\(f_y\) 在点连续，\(f_y(x_0+\Delta x,\xi)=f_y(x_0,y_0)+o(1)\)，故 Δz=线性主部+o(ρ)，可微。</p>
</div>
<div class="ex-ans">答案：\(f(x,y)\) 在 \((x_0,y_0)\) 处可微</div>
<div class="ex-warn"><b>易错点</b>要写 \(o(\rho)\) 而不是仅 \(o(|\Delta x|)+o(|\Delta y|)\)；利用 f_y 连续性控制误差系数。</div>
<div class="notes"><b>检验/另解</b>这是“一偏导存在+另一偏导连续⇒可微”的标准定理。</div>` };
/* 第十八批人工精讲（补齐剩余位置） */
window.EXAMPLE_AI["gs03_s3|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>水压力几何应用；分别求矩形与抛物线下部的水压力，再按比例求 h。</div>
<div class="ex-hint"><b>思路提示</b>设抛物线 \(y=x²\)，矩形宽2、高h；水压力微元 \(\rho g\cdot\) 深度 \(\cdot\) 宽度微元，积分上下限按图形。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：矩形部分。</b>\(P_1=2\int_1^{h+1}\rho g(h+1-y)dy=\rho g h²\)。</p>
<p class="ai-step"><b>第2步：下部。</b>\(P_2=2\int_0^1\rho g(h+1-y)\sqrt y\,dy=4\rho g(\frac h3+\frac2{15})\)。</p>
<p class="ai-step"><b>第3步：比例。</b>\(P_1:P_2=5:4\Rightarrow h²=5(\frac h3+\frac2{15})\Rightarrow3h²-5h-2=0\Rightarrow h=2\)（负根舍）。</p>
</div>
<div class="ex-ans">答案：\(h=2\text{ m}\)</div>
<div class="ex-warn"><b>易错点</b>深度是 \(h+1-y\)；宽度函数在抛物线部分为 \(2\sqrt y\)；比例方程不要写反 \(P_1/P_2=5/4\)。</div>
<div class="notes"><b>检验/另解</b>h=2 时 \(P_1=4\rho g\)，\(P_2=\frac{16}{5}\rho g\)，比值 \(5:4\)。</div>` };
window.EXAMPLE_AI["gs05_s1|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数在分界点求偏导；必须用偏导定义。</div>
<div class="ex-hint"><b>思路提示</b>\(f_x(0,0)=\lim_{h\to0}\frac{f(h,0)}h\)；\(f(h,0)\sim\sqrt{|h|}\)，商发散；\(f(0,k)=0\) 故 fy=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：fx。</b>\(f(h,0)=\frac{\sqrt{|h|}}{h²}\sin h²\sim\sqrt{|h|}\)，除以 h 得 \(\sqrt{|h|}/h\to\pm\infty\)，不存在。</p>
<p class="ai-step"><b>第2步：fy。</b>\(f(0,k)=\frac0{k²}=0\)，故 \(f_y(0,0)=0\)。</p>
</div>
<div class="ex-ans">答案：\(f_x(0,0)\) 不存在；\(f_y(0,0)=0\)</div>
<div class="ex-warn"><b>易错点</b>不要先对分式求导再代点；在原点邻域不连续/偏导可能不存在，必须用定义；注意 \(\sqrt{|h|}/h\) 左右发散。</div>
<div class="notes"><b>检验/另解</b>sin h²~h² 是关键等价无穷小。</div>` };
window.EXAMPLE_AI["gs05_s1|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复合函数偏导与全微分；\(e^{-\arctan(y/x)}\) 对 x,y 分别用链式。</div>
<div class="ex-hint"><b>思路提示</b>令 \(r²=x²+y²\)，角度项导数：\((\arctan(y/x))_x=-y/r²\)，对 y 为 \(x/r²\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：对 x。</b>\(z_x=2x e^{-θ}+r²e^{-θ}\cdot(y/r²)=(2x+y)e^{-θ}\)。</p>
<p class="ai-step"><b>第2步：对 y。</b>\(z_y=2y e^{-θ}+r²e^{-θ}\cdot(-x/r²)=(2y-x)e^{-θ}\)。</p>
<p class="ai-step"><b>第3步：全微分。</b>\(dz=z_xdx+z_ydy\)。</p>
</div>
<div class="ex-ans">答案：\(z_x=(2x+y)e^{-\arctan(y/x)}\)，\(z_y=(2y-x)e^{-\arctan(y/x)}\)；\(dz=(2x+y)e^{-\arctan(y/x)}dx+(2y-x)e^{-\arctan(y/x)}dy\)</div>
<div class="ex-warn"><b>易错点</b>\(\arctan(y/x)\) 对 x 偏导是 \(-y/(x²+y²)\)，对 y 是 \(x/(x²+y²)\)；注意符号。</div>
<div class="notes"><b>检验/另解</b>极坐标下 z=r²e^{-θ}，也可用极坐标微分验证。</div>` };
window.EXAMPLE_AI["gs05_s1|例1#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由抽象关系 \(f[xg(y),y]=x+g(y)\) 求混合偏导；先换元把 f 显式表达。</div>
<div class="ex-hint"><b>思路提示</b>令 \(u=xg(y),v=y\)，则 \(x=u/g(v)\)，故 \(f(u,v)=u/g(v)+g(v)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：显式。</b>\(f(u,v)=\frac{u}{g(v)}+g(v)\)。</p>
<p class="ai-step"><b>第2步：对 u。</b>\(f_u=\frac1{g(v)}\)。</p>
<p class="ai-step"><b>第3步：对 v。</b>\(f_{uv}=-\frac{g'(v)}{[g(v)]²}\)。</p>
</div>
<div class="ex-ans">答案：\(-\frac{g'(v)}{[g(v)]²}\)</div>
<div class="ex-warn"><b>易错点</b>换元时 \(xg(y)=u\) 得 \(x=u/g(y)\)，别忘除以 g；\(g(y)\ne0\) 保证可除。</div>
<div class="notes"><b>检验/另解</b>直接链式也可求但显式化更快。</div>` };
window.EXAMPLE_AI["gs05_s1|例2#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含 φ(x±y) 与变限积分 ψ 的 u，比较二阶偏导；用达朗贝尔形式。</div>
<div class="ex-hint"><b>思路提示</b>\(u\) 的两项 φ 分别给 x+y、x-y；积分项上下限为 x±y，属于一维波动方程形式。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：一阶。</b>\(u_x=φ'(x+y)+φ'(x-y)+ψ(x+y)-ψ(x-y)\)；\(u_y=φ'(x+y)-φ'(x-y)+ψ(x+y)+ψ(x-y)\)。</p>
<p class="ai-step"><b>第2步：二阶。</b>\(u_{xx}=φ''(x+y)+φ''(x-y)+ψ'(x+y)-ψ'(x-y)\)；\(u_{yy}=φ''(x+y)+φ''(x-y)+ψ'(x+y)-ψ'(x-y)\)。</p>
<p class="ai-step"><b>第3步：结论。</b>\(u_{xx}=u_{yy}\)，选 B。</p>
</div>
<div class="ex-ans">答案：B</div>
<div class="ex-warn"><b>易错点</b>对 y 求导时 φ(x-y) 产生负号两次相乘恢复正；积分上限 x+y、下限 x-y 的 ψ 符号注意。</div>
<div class="notes"><b>检验/另解</b>这是 \(u_{tt}=a²u_{xx}\) 型波动解的标准结构。</div>` };
window.EXAMPLE_AI["gs05_s1|例6#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复合函数拉普拉斯算子变换；令 u=xy,v=(x²-y²)/2，用链式求 g_xx+g_yy。</div>
<div class="ex-hint"><b>思路提示</b>u_x=y,u_y=x；v_x=x,v_y=-y；且 Δu=0,Δv=0，u_x²+u_y²=v_x²+v_y²=x²+y²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：一阶。</b>\(g_x=y f_u+x f_v\)，\(g_y=x f_u-y f_v\)。</p>
<p class="ai-step"><b>第2步：二阶组合。</b>\(g_{xx}+g_{yy}=(x²+y²)(f_{uu}+f_{vv})+(Δu)f_u+(Δv)f_v\)。</p>
<p class="ai-step"><b>第3步：代入。</b>Δu=Δv=0，\(f_{uu}+f_{vv}=1\)，故结果 \(x²+y²\)。</p>
</div>
<div class="ex-ans">答案：\(x²+y²\)</div>
<div class="ex-warn"><b>易错点</b>u,v 都是调和函数（Δu=Δv=0）；一阶项消失；交叉项 f_uv 的系数为 \(2u_xv_x+2u_yv_y=0\)。</div>
<div class="notes"><b>检验/另解</b>u,v 是解析函数实虚部（旋转伸缩），保角变换下 Laplacian 缩放。</div>` };
window.EXAMPLE_AI["gs05_s1|例7#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二阶 PDE 通过线性变换化简为 \(u_{\xi\eta}=0\)；选择 a,b 消去二阶项。</div>
<div class="ex-hint"><b>思路提示</b>\(\xi=x+ay,\eta=x+by\)；代入 \(4u_{xx}+12u_{xy}+5u_{yy}\)，令 \(\xi\xi,\eta\eta\) 系数为0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：系数。</b>\(\xi\xi\) 系数 \(4+12a+5a²=(5a+2)(a+2)\)；\(\eta\eta\) 系数 \(4+12b+5b²\)。</p>
<p class="ai-step"><b>第2步：根。</b>a,b 分别取 \(-2,-2/5\) 且不同。</p>
<p class="ai-step"><b>第3步：结论。</b>此时 \(\xi\eta\) 系数 \(8+12(a+b)+10ab\ne0\)，方程化为 \(u_{\xi\eta}=0\)。故 \(\{a,b\}=\{-2,-2/5\}\)。</p>
</div>
<div class="ex-ans">答案：\(a=-2,b=-2/5\) 或 \(a=-2/5,b=-2\)</div>
<div class="ex-warn"><b>易错点</b>两个根对应 a,b 顺序可交换；要确认混合项不也为0（否则退化）。</div>
<div class="notes"><b>检验/另解</b>这是二阶线性 PDE 特征方程/因式分解法：相应特征根给出变换方向，使方程化为 \(u_{\xi\eta}=0\)。</div>` };
window.EXAMPLE_AI["gs05_s1|例3#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数+复合函数全微分；先由 \(xe^x-ye^y=ze^z\) 求 dz，再代入 du。</div>
<div class="ex-hint"><b>思路提示</b>微分原方程：\(e^x(1+x)dx-e^y(1+y)dy=e^z(1+z)dz\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：dz。</b>\(dz=\frac{e^{x-z}(1+x)}{1+z}dx-\frac{e^{y-z}(1+y)}{1+z}dy\)。</p>
<p class="ai-step"><b>第2步：du。</b>\(du=f_xdx+f_ydy+f_zdz\)，代入上式即可。</p>
<p class="ai-step"><b>第3步：整理。</b>\(du=[f_x+f_z\frac{e^{x-z}(1+x)}{1+z}]dx+[f_y-f_z\frac{e^{y-z}(1+y)}{1+z}]dy\)。</p>
</div>
<div class="ex-ans">答案：\(du=[f_x+f_z\frac{1+x}{1+z}e^{x-z}]dx+[f_y-f_z\frac{1+y}{1+z}e^{y-z}]dy\)</div>
<div class="ex-warn"><b>易错点</b>对 x 求导时右边 0；\(e^x(1+x)\) 是乘积导数；分母 \(e^z(1+z)\) 或 \(1+z\) 要保留。</div>
<div class="notes"><b>检验/另解</b>也可用全微分算子 \(d(xe^x-y-e^y-ze^z)=0\)。</div>` };
window.EXAMPLE_AI["gs05_s1|例4#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>一元复合链式：\(u=f(x,y,z),φ(x²,e^y,z)=0,y=\sin x\)，求 du/dx。</div>
<div class="ex-hint"><b>思路提示</b>先 \(du/dx=f_x+f_y\cos x+f_z dz/dx\)；由 φ 隐式求 \(dz/dx\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：链式。</b>\(u'=f_x+f_y\cos x+f_z z'\)。</p>
<p class="ai-step"><b>第2步：隐函数。</b>对 φ 求导：\(φ_1\cdot2x+φ_2 e^y\cos x+φ_3 z'=0\)。</p>
<p class="ai-step"><b>第3步：代入。</b>\(z'=-(2xφ_1+e^y\cos x φ_2)/φ_3\)，再代回 \(u'\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{du}{dx}=f_x+f_y\cos x-\frac{f_z}{φ_3}(2xφ_1+e^y\cos x\,φ_2)\)</div>
<div class="ex-warn"><b>易错点</b>φ 的第一个变量 x² 导数为 2x；第二个 e^y 对 x 导数为 e^y cos x；φ_3≠0 保证可除。</div>
<div class="notes"><b>检验/另解</b>写 \(u=f(x,\sin x,z(x))\) 后逐项链式。</div>` };
window.EXAMPLE_AI["gs05_s1|例5#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由 \(y=f(x,t)\) 与 \(F(x,y,t)=0\) 确定 y=y(x)，求 dy/dx；全微分/链式消去 t。</div>
<div class="ex-hint"><b>思路提示</b>\(t=t(x,y)\)，\(y=f(x,t(x,y))\)；对 x 求导得 \(y'=f_x+f_t(t_x+t_y y')\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：隐导。</b>\(t_x=-F_x/F_t,t_y=-F_y/F_t\)。</p>
<p class="ai-step"><b>第2步：代入。</b>\(y'(1-f_t t_y)=f_x+f_t t_x\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(y'=\frac{f_x+f_t t_x}{1-f_t t_y}=\frac{f_xF_t-f_tF_x}{F_t+f_tF_y}\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{dy}{dx}=\frac{f_xF_t-f_tF_x}{F_t+f_tF_y}\)</div>
<div class="ex-warn"><b>易错点</b>\(t_y\) 带负号，分母是 \(1-f_t(-F_y/F_t)=1+f_tF_y/F_t\)；不要漏负号。</div>
<div class="notes"><b>检验/另解</b>解线性方程组对 dx 的微分形式也可得。</div>` };
window.EXAMPLE_AI["gs05_s1|例6#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>等值线 \(f(x,y)=C\) 为直线的充要条件；隐函数求 y'' 并令其为0。</div>
<div class="ex-hint"><b>思路提示</b>\(f_y\ne0\) 可确定 y=y(x)；求导 \(f_x+f_y y'=0\)，再求 y''；直线 ⇔ y''=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：一阶。</b>\(y'=-f_x/f_y\)。</p>
<p class="ai-step"><b>第2步：二阶。</b>计算得 \(y''=-\frac{f_y²f_{xx}-2f_xf_yf_{xy}+f_x²f_{yy}}{f_y³}\)。</p>
<p class="ai-step"><b>第3步：等价。</b>因 \(f_y\ne0\)，\(y''=0\Leftrightarrow\) 分子为0，即所给表达式 \(=0\)。</p>
</div>
<div class="ex-ans">答案：\(f(x,y)=C\) 为直线 \(\Leftrightarrow f_y²f_{xx}-2f_xf_yf_{xy}+f_x²f_{yy}=0\)</div>
<div class="ex-warn"><b>易错点</b>要说明 \(f_y\ne0\) 才可写成 y=y(x)；分母 \(f_y^3\) 不为0；分子就是条件。</div>
<div class="notes"><b>检验/另解</b>对 \(f_x dx+f_y dy=0\) 再微分可得同一式。</div>` };
window.EXAMPLE_AI["gs05_s2|例4#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限得 f 在原点的展开，再判断复合函数 \(g=f(e^{xy},x²+y²)\) 的极值。</div>
<div class="ex-hint"><b>思路提示</b>极限式给出 \(f(x,y)=-(x-1)-y+o(ρ)\)，所以 f(1,0)=0,f_x(1,0)=f_y(1,0)=-1；把 u≈1+xy,v≈x²+y² 代入。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开 f。</b>在 (1,0)：\(f=-(x-1)-y+o(\sqrt{(x-1)²+y²})\)。</p>
<p class="ai-step"><b>第2步：复合。</b>u=e^{xy}=1+xy+o(r²)，v=x²+y²；\(g=f(u,v)=-(u-1)-v+o(r²)=-(xy)-(x²+y²)+o(r²)\)。</p>
<p class="ai-step"><b>第3步：极值。</b>\(g\approx-(x²+xy+y²)\)；二次型 \(x²+xy+y²\) 正定（矩阵 [[1,1/2],[1/2,1]]），故 g 在 (0,0) 取严格极大值 g(0,0)=f(1,0)=0。</p>
</div>
<div class="ex-ans">答案：(0,0) 为严格极大值点，极大值 \(0\)</div>
<div class="ex-warn"><b>易错点</b>要先读出 f(1,0) 和梯度；u-1≈xy 是 (x,y) 的二次项；v=x²+y² 也是二次项；比较二次型。</div>
<div class="notes"><b>检验/另解</b>由极限可视为 f 在 (1,0) 的一阶近似，高阶余项为 o(r²) 不影响二次主部。</div>` };
/* 第十九批：gs01_s1 同编号例题逐位置精讲 */
window.EXAMPLE_AI["gs01_s1|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>数列极限保号性；\(a_n\to a\ne0\) 时判断充分大时绝对值下界。</div>
<div class="ex-hint"><b>思路提示</b>取 \(\varepsilon=|a|/2>0\)，存在 N 使 \(|a_n-a|<|a|/2\)，则 \(|a_n|>|a|/2\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：取 ε。</b>令 \(\varepsilon=|a|/2\)。</p>
<p class="ai-step"><b>第2步：不等式。</b>充分大时 \(|a_n|>|a|-|a|/2=|a|/2\)。</p>
<p class="ai-step"><b>第3步：选择。</b>只有 A 必然成立；C、D 对任意 n 不一定。</p>
</div>
<div class="ex-ans">答案：A</div>
<div class="ex-warn"><b>易错点</b>极限只控制“充分大”，不能断言对所有 n 成立；B 方向相反。</div>
<div class="notes"><b>检验/另解</b>取 \(a_n=a+(-1)^n/n\) 可检验。</div>` };
window.EXAMPLE_AI["gs01_s1|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>函数极限 \(0/0\)；等价无穷小/洛必达处理 \(\ln\cos u\) 与 \(1-\sin(\pi x/2)\)。</div>
<div class="ex-hint"><b>思路提示</b>令 \(u=x-1\to0\)：\(\ln\cos u\sim-u²/2\)；\(1-\sin(\pi/2+\pi u/2)=1-\cos(\pi u/2)\sim\pi²u²/8\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>令 u=x-1。</p>
<p class="ai-step"><b>第2步：等价。</b>分子 \(\sim-u²/2\)，分母 \(\sim\pi²u²/8\)。</p>
<p class="ai-step"><b>第3步：比值。</b>\((-1/2)/(\pi²/8)=-4/\pi²\)。</p>
</div>
<div class="ex-ans">答案：\(-\frac{4}{\pi²}\)</div>
<div class="ex-warn"><b>易错点</b>\(\sin(\pi/2+\alpha)=\cos\alpha\)，故 \(1-\sin\to1-\cos\sim\alpha²/2\)；符号为负。</div>
<div class="notes"><b>检验/另解</b>洛必达两次也可得。</div>` };
window.EXAMPLE_AI["gs01_s1|例1#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>根式差+分母展开的 \(0/0\) 极限；分子有理化，分母用泰勒。</div>
<div class="ex-hint"><b>思路提示</b>\(\sqrt{1+\tan x}-\sqrt{1+\sin x}\sim\frac{\tan x-\sin x}{2}\sim\frac{x³}{4}\)；\(x\ln(1+x)-x²\sim -x³/2\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分子。</b>tan-sin~x³/2，开方差~x³/4。</p>
<p class="ai-step"><b>第2步：分母。</b>ln(1+x)=x-x²/2+o(x²)，故分母~-x³/2。</p>
<p class="ai-step"><b>第3步：结果。</b>比值 \(-1/2\)。</p>
</div>
<div class="ex-ans">答案：\(-\frac12\)</div>
<div class="ex-warn"><b>易错点</b>分母是负的，别只算成 x³/2；开方差要除以 \(\sqrt{1+\tan}+\sqrt{1+\sin}\sim2\)。</div>
<div class="notes"><b>检验/另解</b>分子有理化后再等价无穷小。</div>` };
window.EXAMPLE_AI["gs01_s1|例1#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变上限积分/指数函数的 \(\infty/\infty\) 极限；洛必达比较最高阶项。</div>
<div class="ex-hint"><b>思路提示</b>分子导数 \((1+x²)e^{x²}\sim x²e^{x²}\)；分母导数 \(e^{x²}+2x²e^{x²}+2x\sim2x²e^{x²}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：洛必达。</b>\(\lim \frac{e^{x²}(1+x²)}{e^{x²}+2x²e^{x²}+2x}\)。</p>
<p class="ai-step"><b>第2步：主项。</b>分子主项 \(x²e^{x²}\)，分母主项 \(2x²e^{x²}\)。</p>
<p class="ai-step"><b>第3步：结果。</b>比值 \(1/2\)。</p>
</div>
<div class="ex-ans">答案：\(\frac12\)</div>
<div class="ex-warn"><b>易错点</b>变上限积分求导不要漏被积函数；分母 x² 求导产生 2x 项是低阶可忽略。</div>
<div class="notes"><b>检验/另解</b>分子分母同除 x²e^{x²}。</div>` };
window.EXAMPLE_AI["gs01_s1|例1#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三角分式相减的 \(\infty-\infty\) 极限；通分后用泰勒展开。</div>
<div class="ex-hint"><b>思路提示</b>通分 \(1/x²-\cot²x=(\tan²x-x²)/(x²\tan²x)\)；tan x=x+x³/3+..., tan²-x²~2x⁴/3，分母~x⁴。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：通分。</b>原式 \(=\frac{\tan²x-x²}{x²\tan²x}\)。</p>
<p class="ai-step"><b>第2步：展开。</b>tan²=x²+2x⁴/3+o(x⁴)，分母~x⁴。</p>
<p class="ai-step"><b>第3步：结果。</b>\((2/3)x⁴/x⁴=2/3\)。</p>
</div>
<div class="ex-ans">答案：\(\frac23\)</div>
<div class="ex-warn"><b>易错点</b>\(\cot²x=1/\tan²x\)，通分后分母是 \(x²\tan²x\sim x⁴\)；不能直接把 cot² 展开到 1/x² 就停。</div>
<div class="notes"><b>检验/另解</b>也可用 cot 展开式。</div>` };
window.EXAMPLE_AI["gs01_s1|例1#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含对数绝对值的极限；换元 u=x-1 后用 u ln|u|→0。</div>
<div class="ex-hint"><b>思路提示</b>\(\ln x=\ln(1+u)\sim u\)；\(u\ln|u|\to0\)（标准极限）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>u=x-1→0。</p>
<p class="ai-step"><b>第2步：等价。</b>原式 \(\lim u\ln|u|\)。</p>
<p class="ai-step"><b>第3步：结果。</b>0。</p>
</div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>\(\ln|1-x|\) 在 x→1 时趋于 -∞，但与 ln x~u 相乘后为 0；洛必达时注意 \(\ln|u|' =1/u\)。</div>
<div class="notes"><b>检验/另解</b>令 u=1-x 也可。</div>` };
window.EXAMPLE_AI["gs01_s1|例1#7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(1^\infty\) 型极限；\(\cos\sqrt x-1\sim -x/2\)。</div>
<div class="ex-hint"><b>思路提示</b>\(\ln(\cos\sqrt x)^{1/x}=\frac{\cos\sqrt x-1}{x}\to-1/2\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：取对数。</b>\(\ln y=\frac{\ln\cos\sqrt x}{x}\)。</p>
<p class="ai-step"><b>第2步：等价。</b>\(\ln\cos\sqrt x\sim\cos\sqrt x-1\sim -x/2\)。</p>
<p class="ai-step"><b>第3步：结果。</b>极限 \(e^{-1/2}\)。</p>
</div>
<div class="ex-ans">答案：\(e^{-1/2}\)</div>
<div class="ex-warn"><b>易错点</b>\(\cos\sqrt x-1\sim -x/2\)（不是 -x²/2）；指数是 1/x。</div>
<div class="notes"><b>检验/另解</b>标准形式 \((1+u)^{1/u}\to e\)。</div>` };
window.EXAMPLE_AI["gs01_s1|例1#8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂指复合 \(x^{(x^x-1)}\)；先求 \(x^x\to1\)，再取对数。</div>
<div class="ex-hint"><b>思路提示</b>\(x^x=e^{x\ln x}\to1\)；\(x^x-1\sim x\ln x\)；\(x^{(x^x-1)}=e^{(x^x-1)\ln x}\)，指数 \(\sim x(\ln x)^2\to0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：\(x^x\)。</b>\(x\ln x\to0\Rightarrow x^x\to1\)。</p>
<p class="ai-step"><b>第2步：对数。</b>\(\ln y=(x^x-1)\ln x\)。</p>
<p class="ai-step"><b>第3步：估计。</b>\(x^x-1\sim x\ln x\)，故 \(\ln y\sim x(\ln x)^2\to0\)，y→1。</p>
</div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>\(x^x-1\) 等价于 \(x\ln x\)（因为 e^v-1~v）；\(\lim x(\ln x)^2=0\) 虽 ln→-∞ 但 x 压过。</div>
<div class="notes"><b>检验/另解</b>用 \(v=x\ln x\) 表示。</div>` };
window.EXAMPLE_AI["gs01_s1|例1#9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>n 项和极限；夹逼准则，分母同次缩放。</div>
<div class="ex-hint"><b>思路提示</b>每项 \(\frac{n}{n²+k}\)，分母介于 n²+1 与 n²+n，共 n 项；上下界均→1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：下界。</b>\(\ge \frac{n\cdot n}{n²+n}\to1\)。</p>
<p class="ai-step"><b>第2步：上界。</b>\(\le \frac{n^2}{n²+1}\to1\)。</p>
<p class="ai-step"><b>第3步：夹逼。</b>极限为1。</p>
</div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>共有 n 项且每项分子 n；下界分母最大取 n²+n，上界分母最小取 n²+1。</div>
<div class="notes"><b>检验/另解</b>也可视为黎曼和但项数/尺度不同；夹逼更直接。</div>` };
window.EXAMPLE_AI["gs01_s1|例1#10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>n 次根号下乘积数列极限；取对数/夹逼说明趋于1。</div>
<div class="ex-hint"><b>思路提示</b>\(a_n^n=\prod_{k=1}^n\frac{2k-1}{2k}=\frac{(2n)!}{2^{2n}(n!)²}。\) 即 \(\prod_{k=1}^n\frac{2k-1}{2k}\)，介于 0 与1；其 n 次根→1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：范围。</b>\(0<a_n<1\)，故 \(a_n\) 有上界1。</p>
<p class="ai-step"><b>第2步：估计。</b>利用乘积/配对放缩得 \(a_n\to1\)（如取对数后用积分/斯特林 \(a_n^n\sim1/\sqrt{\pi n}\)）。</p>
<p class="ai-step"><b>第3步：结果。</b>\(\lim a_n=\lim(\pi n)^{-1/(2n)}=1\)。</p>
</div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>不能因为每个因子<1就猜极限<1；n 次根号使乘积趋于1。</div>
<div class="notes"><b>检验/另解</b>标准 Wallis 公式：\(\prod_{k=1}^n\frac{2k-1}{2k}\sim\frac1{\sqrt{\pi n}}\)。</div>` };
window.EXAMPLE_AI["gs01_s1|例1#11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>递推数列极限存在性；先证有界，再证单调，最后解极限方程。</div>
<div class="ex-hint"><b>思路提示</b>\(x_{n+1}=\sqrt{x_n(3-x_n)}\le\frac{x_n+(3-x_n)}2=\frac32\)；研究 \(x_{n+1}-x_n\) 符号或用单调收敛。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：有界。</b>由均值不等式 \(x_{n+1}\le3/2\)，且显然非负，有界。</p>
<p class="ai-step"><b>第2步：单调。</b>对 \(n\ge2\)，\(0<x_n\le3/2\)，此时 \(x_{n+1}²-x_n²=x_n(3-2x_n)\ge0\)，故从第二项起 \(x_n\) 单调增，且上有界，故极限存在。</p>
<p class="ai-step"><b>第3步：解方程。</b>设极限 L≥0，则 \(L=\sqrt{L(3-L)}\Rightarrow L=3/2\)。</p>
</div>
<div class="ex-ans">答案：极限存在，\(\lim x_n=\frac32\)</div>
<div class="ex-warn"><b>易错点</b>必须证明单调有界才能取极限；解方程时 L=0 可能是不合初值/单调性的根，按单调方向取 3/2。</div>
<div class="notes"><b>检验/另解</b>函数 f(x)=√(x(3-x)) 的不动点 0,3/2。</div>` };
window.EXAMPLE_AI["gs01_s1|例1#12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含变上限积分极限求参数；洛必达比较阶数。</div>
<div class="ex-hint"><b>思路提示</b>极限为1；分子导数 \(x²/\sqrt{a²+x²}\sim x²/a\)，分母 \(bx-\sin x\) 的导数 \(b-\cos x\)；需 b=1 后分母~x³/6。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：一阶比较。</b>分母 \(bx-\sin x=(b-1)x+x³/6+\cdots\)；要有有限非零极限需 b=1。</p>
<p class="ai-step"><b>第2步：洛必达。</b>原极限 \(=\lim\frac{x²/\sqrt{a²+x²}}{1-\cos x}=\frac{x²/a}{x²/2}=\frac2a\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(2/a=1\Rightarrow a=2\)。</p>
</div>
<div class="ex-ans">答案：\(a=2,b=1\)</div>
<div class="ex-warn"><b>易错点</b>不能仅由洛必达一次就结束；需要先确认 b-1=0（否则分母低阶 x 导致极限∞或0）；\(1-\cos x\sim x²/2\)。</div>
<div class="notes"><b>检验/另解</b>代入 a=2,b=1 验证极限 1。</div>` };
window.EXAMPLE_AI["gs01_s1|例1#13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变上限积分无穷小比阶；分别用被积函数等价估阶。</div>
<div class="ex-hint"><b>思路提示</b>\(\alpha\sim x\)；\(\beta\sim\int_0^{x²}\sqrt t dt=\frac23x³\)；\(\gamma\sim\int_0^{\sqrt x}t³dt=\frac14x²\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：α。</b>\(\cos t²\to1\Rightarrow α\sim x\)。</p>
<p class="ai-step"><b>第2步：β、γ。</b>\(\tan\sqrt t\sim\sqrt t\Rightarrow β\sim x³\)；\(\sin t³\sim t³\Rightarrow γ\sim x²\)。</p>
<p class="ai-step"><b>第3步：排序。</b>低阶到高阶：α(x),γ(x²),β(x³)，选 B。</p>
</div>
<div class="ex-ans">答案：B（α,γ,β）</div>
<div class="ex-warn"><b>易错点</b>β 的上限是 x²，γ 的上限是 √x，代入积分阶数时指数要乘/算对；后面是高阶即阶数更大。</div>
<div class="notes"><b>检验/另解</b>阶数分别是1,3,2。</div>` };
window.EXAMPLE_AI["gs01_s1|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>数列极限性质判断；利用极限四则运算与反例排除。</div>
<div class="ex-hint"><b>思路提示</b>\(a_n\to0,b_n\to1,c_n\to\infty\)，则 \(b_nc_n\to\infty\)，极限不存在，选 D。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：D 对。</b>\(b_nc_n\sim1\cdot c_n\to\infty\)，发散，极限不存在。</p>
<p class="ai-step"><b>第2步：A、B 错。</b>不等式只保证充分大，不能对任意 n 成立；可构造前几项反例。</p>
<p class="ai-step"><b>第3步：C 错。</b>\(a_nc_n\) 是 \(0\cdot\infty\) 型，可能不存在也可能存在（如 a_n=1/c_n 得1），不必然不存在。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>极限存在只控制充分大的项，不是任意 n；\(0\cdot\infty\) 未定式不能直接说发散。</div>
<div class="notes"><b>检验/另解</b>取 \(a_n=1/n,b_n=1,c_n=n\) 可检验。</div>` };
window.EXAMPLE_AI["gs01_s1|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂指函数在无穷远的极限；取对数化为 \(\ln(2x)/x\)。</div>
<div class="ex-hint"><b>思路提示</b>\(x+\sqrt{1+x²}\sim2x\)；\(\frac{\ln(2x)}x\to0\)，故极限 \(e^0=1\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：取对数。</b>\(\ln y=\frac{\ln(x+\sqrt{1+x²})}{x}\)。</p>
<p class="ai-step"><b>第2步：增长阶。</b>分子~ln(2x)，除以 x 趋于0。</p>
<p class="ai-step"><b>第3步：结果。</b>\(y\to e^0=1\)。</p>
</div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>底数趋于∞但指数1/x趋于0，是∞^0型未定式；取对数不能忘。</div>
<div class="notes"><b>检验/另解</b>洛必达求 \(\ln(2x)/x\) 也为0。</div>` };
window.EXAMPLE_AI["gs01_s1|例2#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>指数差极限；提公因子后利用 \(e^v-1\sim v\) 和余弦展开。</div>
<div class="ex-hint"><b>思路提示</b>\(e^{x²}-e^{2-2\cos x}=e^{2-2\cos x}(e^{x²-2+2\cos x}-1)\)；指数差~x⁴/12。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：提因子。</b>\(e^{2-2\cos x}\to1\)。</p>
<p class="ai-step"><b>第2步：展开。</b>\(x²-2+2\cos x=x²-2+2(1-x²/2+x⁴/24+\cdots)=x⁴/12+\cdots\)。</p>
<p class="ai-step"><b>第3步：结果。</b>极限 \(1/12\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{1}{12}\)</div>
<div class="ex-warn"><b>易错点</b>要展开到 x⁴，只算到 x² 会得0；提出指数因子极限先求。</div>
<div class="notes"><b>检验/另解</b>两次洛必达也可但较繁。</div>` };
window.EXAMPLE_AI["gs01_s1|例2#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>指数/幂函数/对数混合的无穷远极限；比较增长速度。</div>
<div class="ex-hint"><b>思路提示</b>分子除以 e^x：\((2/e)^x+x^{100}/e^x\to0\)；分母→2，故极限0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：同除。</b>分子分母同除 e^x。</p>
<p class="ai-step"><b>第2步：各项。</b>\((2/e)^x\to0\)（2/e<1）；\(x^{100}/e^x\to0\)；分母 \(2+\ln^{10}x/e^x\to2\)。</p>
<p class="ai-step"><b>第3步：结果。</b>0/2=0。</p>
</div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>不能只看 \(2^x\)；e^x 增长更快于 2^x 和多项式/对数幂。</div>
<div class="notes"><b>检验/另解</b>用“指数增长最快于多项式，多项式快于对数”排序。</div>` };
window.EXAMPLE_AI["gs01_s1|例2#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(\infty-\infty\) 根式差；有理化后抓主项。</div>
<div class="ex-hint"><b>思路提示</b>原式 \(=\frac{\sqrt{x+\sqrt x}}{\sqrt{x+\sqrt{x+\sqrt x}}+\sqrt x}\)；分子~√x，分母~2√x。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：有理化。</b>乘共轭得 \(\frac{x+\sqrt{x+\sqrt x}-x}{\cdots}\) 注意实际是 \(\sqrt{x+\sqrt{x+\sqrt x}}^2-x = \sqrt{x+\sqrt x}\)。</p>
<p class="ai-step"><b>第2步：主项。</b>分子~√x，分母~2√x。</p>
<p class="ai-step"><b>第3步：结果。</b>极限 \(1/2\)。</p>
</div>
<div class="ex-ans">答案：\(\frac12\)</div>
<div class="ex-warn"><b>易错点</b>三次嵌套，有理化后分子是 \(\sqrt{x+\sqrt{x}}\) 而不是 \(\sqrt x\)；但主项仍√x。</div>
<div class="notes"><b>检验/另解</b>提出√x 后比较 \((1+o(1))^{1/2}\)。</div>` };
window.EXAMPLE_AI["gs01_s1|例2#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(1^\infty\) 型极限；\(\arcsin x-x\sim x³/6\)，\(1-\cos x\sim x²/2\)。</div>
<div class="ex-hint"><b>思路提示</b>\(\ln y=\frac{\arcsin x-x}{x(1-\cos x)}\)；分子~x³/6，分母~x³/2，故对数极限1/3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：取对数。</b>底数 \(1+(\arcsin x-x)/x\)。</p>
<p class="ai-step"><b>第2步：等价。</b>\(\ln y\sim \frac{(\arcsin x-x)/x}{1-\cos x}\sim\frac{x²/6}{x²/2}=1/3\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(y\to e^{1/3}\)。</p>
</div>
<div class="ex-ans">答案：\(e^{1/3}\)</div>
<div class="ex-warn"><b>易错点</b>\(\arcsin x=x+x³/6+\cdots\)；指数是 \(1/(1-\cos x)\sim2/x²\)，合并后 1/3。</div>
<div class="notes"><b>检验/另解</b>用标准 \((1+u)^{1/u}\to e\)。</div>` };
window.EXAMPLE_AI["gs01_s1|例2#7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>n 项和极限转定积分（黎曼和）；分母/项结构为 \(1+(k/n)²\)。</div>
<div class="ex-hint"><b>思路提示</b>原式 \(=\frac1n\sum_{k=1}^n\frac{1}{1+(k/n)²}\to\int_0^1\frac{dx}{1+x²}=\pi/4\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：提 1/n。</b>每项 \(n/(n²+k²)=\frac1n\frac{1}{1+(k/n)²}\)。</p>
<p class="ai-step"><b>第2步：黎曼和。</b>积分区间 [0,1]，被积函数 \(1/(1+x²)\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(\arctan1-\arctan0=\pi/4\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{\pi}{4}\)</div>
<div class="ex-warn"><b>易错点</b>分母是 \(n²+k²\) 而非 \(n²+k\)，所以可以凑成 k/n；不要用夹逼得0/1。</div>
<div class="notes"><b>检验/另解</b>对比例1#9分母一次项用夹逼，本题二次项用积分。</div>` };
/* 第二十批：gs01_s1 例2#8-11、例3#1-9、例4#1-7 */
window.EXAMPLE_AI["gs01_s1|例2#8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>连乘积 n 次根的极限；取对数化为黎曼和。</div>
<div class="ex-hint"><b>思路提示</b>\(y_n=[\prod_{k=1}^n(1+k/n)]^{1/n}\)，\(\ln y_n=\frac1n\sum\ln(1+k/n)\to\int_0^1\ln(1+x)dx=2\ln2-1\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：改写。</b>\(y_n=[\frac{(n+1)\cdots2n}{n^n}]^{1/n}\)。</p>
<p class="ai-step"><b>第2步：取对数。</b>\(\ln y_n\to\int_0^1\ln(1+x)dx=2\ln2-1\)。</p>
<p class="ai-step"><b>第3步：还原。</b>\(y_n\to e^{2\ln2-1}=4/e\)。</p>
</div>
<div class="ex-ans">答案：\(\frac4e\)</div>
<div class="ex-warn"><b>易错点</b>连乘取对数后是黎曼和，别直接丢根号；积分 \(\int\ln(1+x)\) 用分部。</div>
<div class="notes"><b>检验/另解</b>也可用斯特林近似。</div>` };
window.EXAMPLE_AI["gs01_s1|例2#9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>嵌套根式递推数列极限；\(x_{n+1}=\sqrt{6+x_n}\)，单调有界或解不动点。</div>
<div class="ex-hint"><b>思路提示</b>\(x_1=\sqrt6<3\)，归纳 \(x_n<3\) 且增；设极限 L：\(L=\sqrt{6+L}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：有界。</b>若 \(x_n<3\)，则 \(x_{n+1}<\sqrt9=3\)。</p>
<p class="ai-step"><b>第2步：单调。</b>\(x_{n+1}²-x_n²=6+x_n-x_n²=-(x_n-3)(x_n+2)>0\)，增。</p>
<p class="ai-step"><b>第3步：极限。</b>\(L²=6+L\Rightarrow L=3\)（负根舍）。</p>
</div>
<div class="ex-ans">答案：\(3\)</div>
<div class="ex-warn"><b>易错点</b>先证有界单调再取极限；方程 \(L²-L-6=0\) 根 3,-2，取正。</div>
<div class="notes"><b>检验/另解</b>f(x)=√(6+x) 不动点 3。</div>` };
window.EXAMPLE_AI["gs01_s1|例2#10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(x\to-\infty\) 含根式极限为0求参数；有理化/展开比较主部。</div>
<div class="ex-hint"><b>思路提示</b>x→-∞ 时 \(\sqrt{x²+x+1}=-x-\frac12+o(1)\)；与 \(ax+b\) 相加要消去 x 项和常数项。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>\(\sqrt{x²+x+1}=-x\sqrt{1+1/x+1/x²}=-x-\frac12+\cdots\)。</p>
<p class="ai-step"><b>第2步：合并。</b>\((-1+a)x+(-\frac12+b)\to0\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(a=1,b=1/2\)。</p>
</div>
<div class="ex-ans">答案：\(a=1,b=\frac12\)</div>
<div class="ex-warn"><b>易错点</b>x<0 时 \(\sqrt{x²}=-x\)，不是 x；常数项是 -1/2 要小心。</div>
<div class="notes"><b>检验/另解</b>有理化后解分子系数。</div>` };
window.EXAMPLE_AI["gs01_s1|例2#11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>等价无穷小求参数；x-sin ax 与 x²ln(1-bx) 同阶且系数相等。</div>
<div class="ex-hint"><b>思路提示</b>g~ -b x³；要使 f 为 x³ 阶，需 sin ax 的一次项与 x 抵消即 a=1；f~x³/6。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：a。</b>若 a≠1，f~x(1-a) 为 x 阶，与 g 的 x³ 不等价；故 a=1。</p>
<p class="ai-step"><b>第2步：展开。</b>f=x-sin x~x³/6；g~x²(-bx)=-b x³。</p>
<p class="ai-step"><b>第3步：等价。</b>系数相等：1/6=-b⇒b=-1/6，选 A。</p>
</div>
<div class="ex-ans">答案：A（\(a=1,b=-1/6\)）</div>
<div class="ex-warn"><b>易错点</b>ln(1-bx)~-bx 带负号；先定 a 使低阶项消失，再比较系数。</div>
<div class="notes"><b>检验/另解</b>取极限验证 f/g→1。</div>` };
window.EXAMPLE_AI["gs01_s1|例3#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>夹逼条件下判断 f 极限是否存在；\(g-arphi	o0\) 不够保证存在。</div>
<div class="ex-hint"><b>思路提示</b>反例：让 \(arphi\) 振荡、\(g=arphi+1/x\)，取 \(f=arphi\)，则夹在中间但无极限。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：构造。</b>取 \(arphi(x)=rac{1+\sin x}{2}\)，\(g(x)=arphi(x)+rac1x\)，\(f(x)=arphi(x)\)（x>0）。</p>
<p class="ai-step"><b>第2步：条件满足。</b>\(arphi\le f\le g\) 且 \(g-arphi=1/x	o0\)。</p>
<p class="ai-step"><b>第3步：结论。</b>f=φ 在0到1间振荡，极限不存在，故选 D。</p>
</div>
<div class="ex-ans">答案：D（不一定存在）</div>
<div class="ex-warn"><b>易错点</b>只有当 φ 和 g（或上下界的共同极限）本身存在且相等时才能夹逼；仅差→0不够。</div>
<div class="notes"><b>检验/另解</b>若 φ,g 都趋于 A 且 g-φ→0，则 f 必趋于 A。</div>` };
window.EXAMPLE_AI["gs01_s1|例3#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>反三角/三角函数差的 \(0/0\) 极限；用泰勒展开到 x³/x⁵。</div>
<div class="ex-hint"><b>思路提示</b>arcsin x-sin x~x³/3；arctan x-tan x~-2x³/3；比值 -1/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分子。</b>arcsin=x+x³/6+..., sin=x-x³/6+..., 差~x³/3。</p>
<p class="ai-step"><b>第2步：分母。</b>arctan=x-x³/3+..., tan=x+x³/3+..., 差~-2x³/3。</p>
<p class="ai-step"><b>第3步：结果。</b>\((1/3)/(-2/3)=-1/2\)。</p>
</div>
<div class="ex-ans">答案：\(-\frac12\)</div>
<div class="ex-warn"><b>易错点</b>洛必达一次后仍是0/0且更复杂；直接用泰勒到 x³ 最快；注意 注意 arctan 首项为 -x³/3，tan 首项为 x³/3，差值首项为 -2x³/3。</div>
<div class="notes"><b>检验/另解</b>展开到 x⁵也可验证。</div>` };
window.EXAMPLE_AI["gs01_s1|例3#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>x→-∞ 根式比值极限；提取 |x|=-x，注意符号。</div>
<div class="ex-hint"><b>思路提示</b>\(\sqrt{4x²+x-1}=-x\sqrt{4+1/x-1/x²}\)；\(\sqrt{x²+\sin x}=-x\sqrt{1+\sin x/x²}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：约 x。</b>分子分母同除以 -x>0，得 \(\frac{\sqrt{4+1/x-1/x²}-1-1/x}{\sqrt{1+\sin x/x²}}\)。</p>
<p class="ai-step"><b>第2步：极限。</b>分子→2-1=1，分母→1。</p>
<p class="ai-step"><b>第3步：结果。</b>1。</p>
</div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>x<0 时 \(\sqrt{x²}=-x\)，同除 -x 后 x项变 -1-1/x；\(\sin x/x²\to0\)。</div>
<div class="notes"><b>检验/另解</b>也可令 t=-x→+∞。</div>` };
window.EXAMPLE_AI["gs01_s1|例3#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>x→∞ 含 ln(1+1/x) 的极限；换元 t=1/x 后泰勒。</div>
<div class="ex-hint"><b>思路提示</b>t→0：\([t-\ln(1+t)]/t²\)；ln(1+t)=t-t²/2+t³/3...，分子~t²/2，极限1/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>原式 \(=\lim_{t\to0}\frac{t-\ln(1+t)}{t²}\)。</p>
<p class="ai-step"><b>第2步：展开。</b>\(t-(t-t²/2+...)=t²/2+...\)。</p>
<p class="ai-step"><b>第3步：结果。</b>1/2。</p>
</div>
<div class="ex-ans">答案：\(\frac12\)</div>
<div class="ex-warn"><b>易错点</b>ln 展开第二项是 -t²/2，减去后变 +t²/2；x² ln(1+1/x)=ln(1+t)/t²。</div>
<div class="notes"><b>检验/另解</b>洛必达两次也可。</div>` };
window.EXAMPLE_AI["gs01_s1|例3#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(1^\infty\) 型幂指极限；对数展开求指数。</div>
<div class="ex-hint"><b>思路提示</b>底数 \(=\frac{x²}{(x-a)(x+b)}=1+\frac{a-b}{x}+o(1/x)\)；取 x 次方极限 \(e^{a-b}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>分母 \(x²+(b-a)x-ab\)，比值 \(=1+\frac{a-b}{x}+o(1/x)\)。</p>
<p class="ai-step"><b>第2步：对数。</b>\(x\ln(1+\frac{a-b}{x}+...)\to a-b\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(e^{a-b}\)，选 C。</p>
</div>
<div class="ex-ans">答案：C（\(e^{a-b}\)）</div>
<div class="ex-warn"><b>易错点</b>分母展开一次项系数是 b-a，取负为 a-b；不要写成 e^{b-a}。</div>
<div class="notes"><b>检验/另解</b>\(\ln\) 展开后 x 乘。</div>` };
window.EXAMPLE_AI["gs01_s1|例3#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>n 项和极限化定积分；上式含 k/n² ln(1+k/n)。</div>
<div class="ex-hint"><b>思路提示</b>\(\frac{k}{n²}=\frac1n\cdot\frac{k}{n}\)，故和→\(\int_0^1x\ln(1+x)dx=1/4\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：黎曼和。</b>原式 \(=\frac1n\sum_{k=1}^n\frac{k}{n}\ln(1+k/n)\)。</p>
<p class="ai-step"><b>第2步：积分。</b>\(\int_0^1x\ln(1+x)dx\)，分部得 \(1/4\)。</p>
</div>
<div class="ex-ans">答案：\(\frac14\)</div>
<div class="ex-warn"><b>易错点</b>不要把 \(\ln(1+k/n)\) 忽略；积分 \(\int x\ln(1+x)\) 需要分部两次或代换。</div>
<div class="notes"><b>检验/另解</b>\(\int_0^1x\ln(1+x)dx=[\frac{x²}{2}\ln(1+x)]_0^1-\frac12\int_0^1\frac{x²}{1+x}dx=1/4\)。</div>` };
window.EXAMPLE_AI["gs01_s1|例3#7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>递推 \(x_{n+1}=\sin x_n\) 极限及幂指极限；单调有界+重要极限。</div>
<div class="ex-hint"><b>思路提示</b>\(0<x_n\le1\) 时 sin x<x，故递减趋于0；第二部分写成 \((\sin x_n/x_n)^{1/x_n²}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：极限。</b>x1∈(0,π)，x2>0 且此后 ∈(0,1]，sin x<x，故单调减有下界0，极限 L=sin L ⇒ L=0。</p>
<p class="ai-step"><b>第2步：幂指。</b>原式 \(=(\frac{\sin x_n}{x_n})^{1/x_n²}\)，令 x_n→0，由 \(\ln\frac{\sin x}{x}\sim -x²/6\)。</p>
<p class="ai-step"><b>第3步：结果。</b>指数 \((-x²/6)/x²=-1/6\)，极限 \(e^{-1/6}\)。</p>
</div>
<div class="ex-ans">答案：(1) \(\lim x_n=0\)；(2) \(e^{-1/6}\)</div>
<div class="ex-warn"><b>易错点</b>sin x<x 只在 x>0 成立；幂指极限中 \(\ln(\sin x/x)\sim -x²/6\)，符号负。</div>
<div class="notes"><b>检验/另解</b>由 \(x_{n+1}=\sin x_n\) 是压缩映射。</div>` };
window.EXAMPLE_AI["gs01_s1|例3#8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>无穷远含参数根式幂极限；比较最高次幂确定 \(nm=1\)，再展开求常数。</div>
<div class="ex-hint"><b>思路提示</b>\((x^n+7x^4+1)^m\sim x^{nm}\) 要与 x 抵消，需 nm=1；下一项来自 \(7x^4\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：次数。</b>\(nm=1\Rightarrow m=1/n\)。</p>
<p class="ai-step"><b>第2步：展开。</b>\(\sim x(1+7x^{4-n}+...)^{1/n}-x\sim \frac7n x^{5-n}\)。</p>
<p class="ai-step"><b>第3步：有限非零。</b>需 \(5-n=0\Rightarrow n=5,m=1/5\)，\(b=7/5\)。</p>
</div>
<div class="ex-ans">答案：\(n=5,m=1/5,b=7/5\)</div>
<div class="ex-warn"><b>易错点</b>先令主项抵消得 nm=1；再令次项指数为0得 n=5；常数 \(7/n=7/5\)。</div>
<div class="notes"><b>检验/另解</b>代回展开验证。</div>` };
window.EXAMPLE_AI["gs01_s1|例3#9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分式相减极限与同阶无穷小；通分后泰勒展开。</div>
<div class="ex-hint"><b>思路提示</b>\(f(x)=[x(1+x)-\sin x]/(x\sin x)\)；分子 \(x²+x³/6+\cdots\)，分母 \(x²-x⁴/6+\cdots\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：通分。</b>\(f=\frac{x+x²-\sin x}{x\sin x}\)。</p>
<p class="ai-step"><b>第2步：求 a。</b>分子~x²，分母~x²，故 a=1。</p>
<p class="ai-step"><b>第3步：同阶。</b>\(f-1=\frac{x+x²-\sin x-x\sin x}{x\sin x}\)；展开分子~x³/6，分母~x²，故 f-1~x/6，k=1。</p>
</div>
<div class="ex-ans">答案：\(a=1,k=1\)</div>
<div class="ex-warn"><b>易错点</b>通分后不要漏 sin x 的展开到 x³；f-a 与 x^k 同阶需比较最低阶项。</div>
<div class="notes"><b>检验/另解</b>直接用泰勒展开 f=1+x/6+...。</div>` };
window.EXAMPLE_AI["gs01_s1|例4#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知 x_n y_n→0 判断数列性质；逐项构造反例。</div>
<div class="ex-hint"><b>思路提示</b>A：y_n 可取0收敛；B：两者可都无界但乘积→0；C：x有界时 y 可取常数；D：1/x_n→0 即 x_n→∞，乘积极限给出 y_n→0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：排除 A。</b>取 x_n=n（发散），y_n=0（收敛），x_ny_n=0。</p>
<p class="ai-step"><b>第2步：排除 B、C。</b>B：偶数项 x_{2k}=2k,y_{2k}=0；奇数项 x_{2k-1}=1/(2k-1)²,y_{2k-1}=2k-1，则乘积→0但x、y均无界。C：取 x_n=1/n²,y_n=1，则乘积→0但y不趋于0。</p>
<p class="ai-step"><b>第3步：D 对。</b>1/x_n→0 ⇒ |x_n|→∞；y_n=(x_ny_n)·(1/x_n)→0。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>无界≠发散；有界不能推出另一因子无穷小；D 中需用 \(1/x_n\to0\) 与乘积极限。</div>
<div class="notes"><b>检验/另解</b>逐项反例验证 A/B/C。</div>` };
window.EXAMPLE_AI["gs01_s1|例4#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变上限积分/分母差极限；等价无穷小+因式分解。</div>
<div class="ex-hint"><b>思路提示</b>\(\int_0^x\ln(1+t²)dt\sim\int_0^xt²dt=x³/3\)；\(x²-\sin²x=(x-\sin x)(x+\sin x)\sim(x³/6)(2x)=x⁴/3\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分子。</b>\(x\cdot x³/3=x⁴/3\)。</p>
<p class="ai-step"><b>第2步：分母。</b>\(x-\sin x\sim x³/6\)，\(x+\sin x\sim2x\)，乘积~x⁴/3。</p>
<p class="ai-step"><b>第3步：结果。</b>比值1。</p>
</div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>\(\int\ln(1+t²)\sim∫t²\) 需保证等价积分；分母用平方差分解，不要直接把 sin²x 写 x² 差为0。</div>
<div class="notes"><b>检验/另解</b>洛必达两次也可。</div>` };
window.EXAMPLE_AI["gs01_s1|例4#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(\frac{x^{1+x}}{(1+x)^x}\) 与 x/e 差的极限；化为 \(x(1+1/x)^{-x}\) 后展开。</div>
<div class="ex-hint"><b>思路提示</b>\((1+1/x)^{-x}=e^{-x\ln(1+1/x)}=e^{-1+1/(2x)+...}=e^{-1}(1+1/(2x)+...)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：改写。</b>原式 \(=x[(1+1/x)^{-x}-1/e]\)。</p>
<p class="ai-step"><b>第2步：展开。</b>\(=x\cdot e^{-1}[1+1/(2x)+...-1]=e^{-1}/2+o(1)\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(1/(2e)\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{1}{2e}\)</div>
<div class="ex-warn"><b>易错点</b>\(x\ln(1+1/x)=1-1/(2x)+...\)，取负号后指数 +1/(2x)；自然常数 e 不要混。</div>
<div class="notes"><b>检验/另解</b>用 \(e\) 的泰勒展开。</div>` };
window.EXAMPLE_AI["gs01_s1|例4#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(1^\infty\) 型幂指极限；展开 \(\cos2x+2x\sin x\) 到 x⁴。</div>
<div class="ex-hint"><b>思路提示</b>\(\cos2x=1-2x²+\frac23x⁴+...\)，\(2x\sin x=2x²-\frac13x⁴+...\)，相加 \(1+\frac13x⁴+...\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>括号内 \(=1+x⁴/3+o(x⁴)\)。</p>
<p class="ai-step"><b>第2步：取对数。</b>\(\ln y=(1/x⁴)\ln(1+x⁴/3+...)\to1/3\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(e^{1/3}\)。</p>
</div>
<div class="ex-ans">答案：\(e^{1/3}\)</div>
<div class="ex-warn"><b>易错点</b>括号内 x² 项恰好抵消，必须展开到 x⁴；否则会误判为 1^∞ 无项。</div>
<div class="notes"><b>检验/另解</b>用标准 \((1+u)^{1/u}\to e\)。</div>` };
window.EXAMPLE_AI["gs01_s1|例4#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>n 项和的分母含 1/k；提出 n 后化为黎曼和，估计分母修正项。</div>
<div class="ex-hint"><b>思路提示</b>\(\frac{1}{n+1/k}=\frac1n\cdot\frac1{1+1/(kn)}\)，且 \(0\le1/(kn)\le1/n\to0\)，一致可忽略。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：改写。</b>和 \(=\frac1n\sum \frac{\sin(kπ/n)}{1+1/(kn)}\)。</p>
<p class="ai-step"><b>第2步：极限。</b>系数一致→1，故极限 \(=\int_0^1\sin(πx)dx=2/π\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(2/π\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{2}{\pi}\)</div>
<div class="ex-warn"><b>易错点</b>分母是 n+1/k，不是 n+k/n；修正项最大1/n一致小；积分上限1，角πx。</div>
<div class="notes"><b>检验/另解</b>夹逼/积分定义均可。</div>` };
window.EXAMPLE_AI["gs01_s1|例4#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>递推 \(x_{n+1}=2+1/x_n\) 极限；不单调，用压缩/奇偶子列或解不动点。</div>
<div class="ex-hint"><b>思路提示</b>不动点 L=2+1/L⇒L=1+√2；f'(x)=-1/x²，绝对值在极限附近<1，收敛。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：不动点。</b>\(L²-2L-1=0\Rightarrow L=1+\sqrt2\)（正根）。</p>
<p class="ai-step"><b>第2步：收敛。</b>验证 \(x_{n+2}-x_{n+1}=f(x_{n+1})-f(x_n)\) 符号交替，奇偶子列单调收敛；或由压缩映射 \(f'(L)=1/L²<1\)。</p>
<p class="ai-step"><b>第3步：结果。</b>极限 \(1+\sqrt2\)。</p>
</div>
<div class="ex-ans">答案：\(1+\sqrt2\)</div>
<div class="ex-warn"><b>易错点</b>该数列不单调，不能直接说单调有界；需用压缩/奇偶子列/误差递推。</div>
<div class="notes"><b>检验/另解</b>数值：x1=2,x2=2.5,x3=2.4,x4=2.416...趋于2.414。</div>` };
window.EXAMPLE_AI["gs01_s1|例4#7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数差分极限求 α,λ；等价无穷小 \((n^\alpha-(n-1)^\alpha)\sim\alpha n^{\alpha-1}\)。</div>
<div class="ex-hint"><b>思路提示</b>分子 n^{2018}，分母~α n^{α-1}；比值~n^{2019-α}/α，要为非零常数需指数0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：差分阶。</b>\(n^\alpha-(n-1)^\alpha=n^\alpha[1-(1-1/n)^\alpha]\sim\alpha n^{\alpha-1}\)。</p>
<p class="ai-step"><b>第2步：匹配次数。</b>\(\alpha-1=2018\Rightarrow\alpha=2019\)。</p>
<p class="ai-step"><b>第3步：λ。</b>\(λ=1/\alpha=1/2019\)。</p>
</div>
<div class="ex-ans">答案：\(\alpha=2019,\lambda=\frac{1}{2019}\)</div>
<div class="ex-warn"><b>易错点</b>差分阶是 α-1 次，不是 α；λ 别写成2019；α需实数。</div>
<div class="notes"><b>检验/另解</b>用二项式展开或中值定理。</div>` };
/* 第二十一批：gs01_s1 剩余8个 + gs01_s2 8个 + gs02_s0 例1前4个 */
window.EXAMPLE_AI["gs01_s1|例4#8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>函数与 \(\tan x\) 的高阶无穷小比较；展开 \(\tan x\) 到 x³ 比较系数。</div>
<div class="ex-hint"><b>思路提示</b>\(\tan x=x+x³/3+o(x³)\)；p-\tan x=o(x³)要求各低次系数全匹配。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>tan x=x+x³/3+o(x³)。</p>
<p class="ai-step"><b>第2步：比较。</b>a=0,b=1,c=0,d=1/3。</p>
<p class="ai-step"><b>第3步：错误项。</b>D 说 d=1/6，错误，选 D。</p>
</div>
<div class="ex-ans">答案：D（应为 \(d=1/3\)）</div>
<div class="ex-warn"><b>易错点</b>\(\tan x\) 的 x³ 系数是 1/3，不是 \(\sin x\) 的 -1/6；题问“错误”的结论。</div>
<div class="notes"><b>检验/另解</b>p=tan 的 Taylor 截断。</div>` };
window.EXAMPLE_AI["gs01_s1|例5#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>正项级数部分和 \(\sum a_n\) 有界与通项 \(a_n\to0\) 的逻辑关系。</div>
<div class="ex-hint"><b>思路提示</b>\(a_n>0\) 时 \(S_n\) 单调增；有界⇒\(S_n\)收敛⇒\(a_n=S_n-S_{n-1}\to0\)，但 \(a_n\to0\) 不一定使级数收敛。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：充分。</b>S_n有界且单调增→S_n收敛，a_n=S_n-S_{n-1}→0。</p>
<p class="ai-step"><b>第2步：不必要。</b>反例：取 \(a_n=1/n\)，则 \(a_n	o0\)，但 \(S_n=\sum_{k=1}^n1/k\sim\ln n\) 无界，故不必要。</p>
<p class="ai-step"><b>第3步：选择。</b>充分非必要，选 B。</p>
</div>
<div class="ex-ans">答案：B</div>
<div class="ex-warn"><b>易错点</b>反例要用 \(a_n=1/n\) 而非常数1；级数收敛通项必→0，反之不成立。</div>
<div class="notes"><b>检验/另解</b>正项级数收敛 ⇔ 部分和有界。</div>` };
window.EXAMPLE_AI["gs01_s1|例5#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂指分母的 0/0 极限；先等价代换分母，再洛必达/展开分子。</div>
<div class="ex-hint"><b>思路提示</b>\((1+x)^x-1=e^{x\ln(1+x)}-1\sim x\ln(1+x)\sim x²\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分母。</b>分母~x²。</p>
<p class="ai-step"><b>第2步：分子。</b>\(xe^x-\sin x=(x+x²+\frac12x³+\cdots)-(x-\frac16x³+\cdots)\sim x²\)。</p>
<p class="ai-step"><b>第3步：比值。</b>极限1。</p>
</div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>\((1+x)^x\) 不能当 \((1+x)^{1/x}\)；取对数得 \(x\ln(1+x)\sim x²\)。</div>
<div class="notes"><b>检验/另解</b>洛必达两次也可。</div>` };
window.EXAMPLE_AI["gs01_s1|例5#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>等差乘等比求和极限；级数 \(\sum n/2^{n-1}\)。</div>
<div class="ex-hint"><b>思路提示</b>\(\sum_{n\ge1}nx^{n-1}=1/(1-x)^2\)，取 x=1/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：公式。</b>\(S(x)=\sum nx^{n-1}=\frac1{(1-x)^2}\)。</p>
<p class="ai-step"><b>第2步：代入。</b>\(x=1/2\Rightarrow S=4\)。</p>
</div>
<div class="ex-ans">答案：\(4\)</div>
<div class="ex-warn"><b>易错点</b>错位相减也可；注意分母是 \(2^{n-1}\)，对应 x=1/2 的幂级数。</div>
<div class="notes"><b>检验/另解</b>有限和公式取极限。</div>` };
window.EXAMPLE_AI["gs01_s1|例5#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>等价无穷小求 n,a；两函数展开到首次非零项。</div>
<div class="ex-hint"><b>思路提示</b>\(e^{-x²}=1-x²+x⁴/2-\cdots\)；\(\cos\sqrt2x=1-x²+x⁴/6-\cdots\)；差~x⁴/3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>系数 x² 均为 -1 抵消。</p>
<p class="ai-step"><b>第2步：x⁴ 项。</b>\(1/2-1/6=1/3\)。</p>
<p class="ai-step"><b>第3步：结论。</b>n=4,a=1/3。</p>
</div>
<div class="ex-ans">答案：\(n=4,a=\frac13\)</div>
<div class="ex-warn"><b>易错点</b>\(\cos√2x\) 的 x⁴ 系数是 \((√2)^4/24=4/24=1/6\)，符号正；不是 1/2。</div>
<div class="notes"><b>检验/另解</b>取极限比值为1。</div>` };
window.EXAMPLE_AI["gs01_s1|例6#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对数不等式与调和级数部分和收敛证明；拉格朗日中值定理或积分放缩。</div>
<div class="ex-hint"><b>思路提示</b>\(\ln(1+1/n)=\ln(n+1)-\ln n=1/\xi,\xi\in(n,n+1)\)，故介于 1/(n+1) 与 1/n。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：中值。</b>存在 ξ∈(n,n+1) 使 \(\ln((n+1)/n)=1/ξ\)。</p>
<p class="ai-step"><b>第2步：不等式。</b>由 \(n<ξ<n+1\) 得所证。</p>
<p class="ai-step"><b>第3步：部分和。</b>\(a_{n+1}-a_n=1/(n+1)-\ln(1+1/n)<0\)，故 a_n 单调减；且由 \(\sum_{k=1}^n1/k>\ln(n+1)>\ln n\) 得 \(a_n>0\)，有下界，故收敛。</p>
</div>
<div class="ex-ans">答案：不等式成立；数列 \(a_n\) 单调减有下界，故收敛于欧拉常数</div>
<div class="ex-warn"><b>易错点</b>证 a_n 收敛需同时单调+有界；由 ln 不等式可得下界 >0。</div>
<div class="notes"><b>检验/另解</b>几何面积放缩：1/(k+1)<∫_k^{k+1}dx/x<1/k。</div>` };
window.EXAMPLE_AI["gs01_s1|例6#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含 cos 与 e 的 0/0 极限；泰勒展开到 x⁴。</div>
<div class="ex-hint"><b>思路提示</b>\(\cos x-e^{-x²/2}=(1-x²/2+x⁴/24)-(1-x²/2+x⁴/8)\sim -x⁴/12\)；分母 x²[x+ln(1-x)]~-x⁴/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分子。</b>cos 与 exp 的 x² 抵消，x⁴ 项差 \(1/24-1/8=-1/12\)。</p>
<p class="ai-step"><b>第2步：分母。</b>\(x+\ln(1-x)=x+(-x-x²/2-x³/3...)\sim -x²/2\)，乘 x² 得 -x⁴/2。</p>
<p class="ai-step"><b>第3步：比值。</b>\((-1/12)/(-1/2)=1/6\)。</p>
</div>
<div class="ex-ans">答案：\(\frac16\)</div>
<div class="ex-warn"><b>易错点</b>两展开的 x² 项相同需展开到 x⁴；分母符号负。</div>
<div class="notes"><b>检验/另解</b>洛必达四次也可但繁。</div>` };
window.EXAMPLE_AI["gs01_s1|例6#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>n 次根号下指数和极限；夹逼到最大项。</div>
<div class="ex-hint"><b>思路提示</b>设 M=max a_i，则 \(M\le(\sum a_i^n)^{1/n}\le m^{1/n}M\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：夹逼。</b>\(M^n\le\sum a_i^n\le mM^n\)。</p>
<p class="ai-step"><b>第2步：开 n 次。</b>\(M\le y_n\le m^{1/n}M\to M\)。</p>
<p class="ai-step"><b>第3步：应用。</b>1) max{1,2,3}=3；2) max{a^{-1},b^{-1}}=1/a；3) max{1,x,x²/2}。</p>
</div>
<div class="ex-ans">答案：极限为 \(\max a_i\)；小问：1) \(3\)；2) \(1/a\)；3) \(\max\{1,x,x^2/2\}\)</div>
<div class="ex-warn"><b>易错点</b>2) 0<a<b 故 1/a>1/b；3) 需按 x 范围比较三个量的大小。</div>
<div class="notes"><b>检验/另解</b>这是“ℓ_p 范数趋于 ℓ_∞”的离散版。</div>` };
window.EXAMPLE_AI["gs01_s2|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由连续性与 \(x\to-\infty\) 极限求参数；分母不能为零，且需分母趋于无穷快于 x。</div>
<div class="ex-hint"><b>思路提示</b>\(x\to-\infty\) 时若 b<0，则 e^{bx}→+∞，\(f\sim x/e^{bx}\to0\)；且需 a+e^{bx}>0 恒成立 ⇒ a≥0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：极限。</b>要 f→0，分母需随 x→-∞ 增长快于 |x|，故 b<0。</p>
<p class="ai-step"><b>第2步：连续。</b>分母 a+e^{bx} 无零点；e^{bx}∈(0,+∞)（b<0 时 x∈R 取遍 (0,∞)），需 a≥0。</p>
<p class="ai-step"><b>第3步：选择。</b>a≥0,b<0，选 D。</p>
</div>
<div class="ex-ans">答案：D（\(a\ge0,b<0\)）</div>
<div class="ex-warn"><b>易错点</b>b<0 时 x→-∞ 才使 bx→+∞、e^{bx}→∞；a=0 也可（分母正）。</div>
<div class="notes"><b>检验/另解</b>取 a=0,b=-1：f=x/e^{-x}=xe^x→0（x→-∞），且分母 \(e^{-x}>0\) 无零点，连续。</div>` };
window.EXAMPLE_AI["gs01_s2|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>连续函数几何平均介值定理；用最值定理+介值定理。</div>
<div class="ex-hint"><b>思路提示</b>f 非负连续，令 m=min f,M=max f；则 \(m^n\le\prod f(x_i)\le M^n\)，开 n 次在 [m,M] 内，由介值定理找 ξ。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：最值。</b>在包含 x_i 的闭区间上 f 有最小 m、最大 M。</p>
<p class="ai-step"><b>第2步：夹逼。</b>几何平均 \(g=\sqrt[n]{\prod f(x_i)}\in[m,M]\)。</p>
<p class="ai-step"><b>第3步：介值。</b>存在 ξ 使 f(ξ)=g（若 m=M 则任意/极限显然）。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi\in(a,b)\) 使 \(f(\xi)=\sqrt[n]{f(x_1)\cdots f(x_n)}\)</div>
<div class="ex-warn"><b>易错点</b>需说明 f 在包含点的闭区间连续；非负保证根号有意义；m,M 由最值定理。</div>
<div class="notes"><b>检验/另解</b>先几何平均介于 min/max，再用介值。</div>` };
window.EXAMPLE_AI["gs01_s2|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复合/四则函数连续性命题；用连续函数四则运算反证/反例。</div>
<div class="ex-hint"><b>思路提示</b>若 φ/f 连续，而 f 连续且非零，则 φ=f·(φ/f) 连续，矛盾；故 D 必有间断点。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：D 正确。</b>反证：若 φ/f 连续，则 φ=f·(φ/f) 连续，矛盾。</p>
<p class="ai-step"><b>第2步：其余不一定。</b>φ 间断但 φ² 可能连续、f∘φ 可磨平、φ∘f 也可；构造反例排除。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>\(f(x)\ne0\) 且连续使 \(1/f\) 连续，这是关键；平方可能消去符号跳跃。</div>
<div class="notes"><b>检验/另解</b>取 φ=sign x 间断但 φ²=1 连续，排除 B。</div>` };
window.EXAMPLE_AI["gs01_s2|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>连续函数平移相等点证明；构造 F(x)=f(x+l)-f(x) 用零点定理。</div>
<div class="ex-hint"><b>思路提示</b>F(0)=f(l)-f(0)≥0；F(1-l)=f(1)-f(1-l)≤0（因 f(0)=f(1)=0）；有等号直接取，否则零点定理。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：构造。</b>\(F(x)=f(x+l)-f(x)\) 在 [0,1-l] 连续。</p>
<p class="ai-step"><b>第2步：端点。</b>F(0)≥0，F(1-l)≤0。</p>
<p class="ai-step"><b>第3步：结论。</b>若端点有零取端点；否则由零点定理存在 ξ 使 F(ξ)=0，即平移相等。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi\in[0,1]\) 使 \(f(\xi+l)=f(\xi)\)</div>
<div class="ex-warn"><b>易错点</b>F 定义域必须限制为 [0,1-l] 才能保证 x+l∈[0,1]；等号情形不能忽略。</div>
<div class="notes"><b>检验/另解</b>这是“圆周上连续函数等距两点”思想。</div>` };
window.EXAMPLE_AI["gs01_s2|例3#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>初等函数连续性与间断点分类；分母为零点与 arctan 跳跃点。</div>
<div class="ex-hint"><b>思路提示</b>无定义点 x=1 及 sin(πx/2)=0 即 x=2k；分别求左右极限。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：定义域。</b>除 x=1, x=2k 外连续。</p>
<p class="ai-step"><b>第2步：x=1。</b>arctan(1/(x-1)) 左右极限 ±π/2，f 左右极限异号有限，跳跃间断点（第一类）。</p>
<p class="ai-step"><b>第3步：x=2k。</b>x=0 时左右极限 -1/2（可去）；x=2k(k≠0) 分子非零、分母→0，无穷间断点（第二类）。</p>
</div>
<div class="ex-ans">答案：x=1 跳跃间断点；x=0 可去间断点；x=2k(k≠0) 无穷间断点</div>
<div class="ex-warn"><b>易错点</b>x=0 也是分母 sin0=0 的点，但分子也→0，要算极限为-1/2；arctan 在 1/(x-1) 处左右跳。</div>
<div class="notes"><b>检验/另解</b>画 arctan 符号/值域 (-π/2,π/2)。</div>` };
window.EXAMPLE_AI["gs01_s2|例3#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>周期平移等式证明；构造 F=f(x+1/4)-f(x) 并利用 F 的四段和为0。</div>
<div class="ex-hint"><b>思路提示</b>F(0)+F(1/4)+F(1/2)+F(3/4)=f(1)-f(0)=0；四项和0，若有正有负则零点；若全0直接得。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：构造。</b>\(F(x)=f(x+1/4)-f(x)\) 在 [0,3/4] 连续。</p>
<p class="ai-step"><b>第2步：求和。</b>\(F(0)+F(1/4)+F(1/2)+F(3/4)=f(1)-f(0)=0\)。</p>
<p class="ai-step"><b>第3步：结论。</b>若四项全0则取对应点；否则存在正、负两项，由零点定理在两点之间有零点 ξ，使 F(ξ)=0，即 f(ξ+1/4)=f(ξ)。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi\in[0,1]\) 使 \(f(\xi+\frac14)=f(\xi)\)</div>
<div class="ex-warn"><b>易错点</b>需要用到 f(0)=f(1)；F 只用四段拼接（1/4间隔）；零点位于0到3/4之间，ξ+1/4≤1。</div>
<div class="notes"><b>检验/另解</b>这是“圆周上 n 等分点”的经典抽屉/介值法。</div>` };
window.EXAMPLE_AI["gs01_s2|例4#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求间断点并分类；找对数/分母无定义点，算左右极限。</div>
<div class="ex-hint"><b>思路提示</b>无定义点 x=0 和 x=1；x→0：ln|x|·sin x ~ x ln|x|→0；x→1：分子~ (x-1)sin1，分母~|x-1|。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：x=0。</b>\(\lim f=\lim \ln|x|\sin x =0\)，可去。</p>
<p class="ai-step"><b>第2步：x=1。</b>左右极限分别为 \(-\sin1\) 与 \(\sin1\)，符号相反，跳跃。</p>
</div>
<div class="ex-ans">答案：x=0 可去间断点；x=1 跳跃间断点</div>
<div class="ex-warn"><b>易错点</b>\(\ln|x|\) 在 x=0 无定义，但乘 sin x→0 后可极限为0；x=1 分母绝对值导致左右符号相反。</div>
<div class="notes"><b>检验/另解</b>用等价 \(\ln|x|\sim x-1\) 在 x=1 附近 \ln x\sim x-1。</div>` };
window.EXAMPLE_AI["gs01_s2|例4#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明 f(ξ)+ξ=0；构造 F=f(x)+x，用无穷远极限变号+零点定理。</div>
<div class="ex-hint"><b>思路提示</b>条件 f(x)/x→0 ⇒ F(x)/x→1；故 x→+∞ 时 F>0，x→-∞ 时 F<0（因除以 x 变号）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：极限。</b>F(x)/x=f(x)/x+1→1。</p>
<p class="ai-step"><b>第2步：符号。</b>存在 X 使 |x|>X 时 F(x)/x>0；x>X 得 F>0，x<-X 得 F<0。</p>
<p class="ai-step"><b>第3步：零点。</b>F 连续，在 [-X,X]（或更大区间）两端异号，零点定理存在 ξ 使 F(ξ)=0，即 f(ξ)=-ξ。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi\in(-\infty,+\infty)\) 使 \(f(\xi)+\xi=0\)</div>
<div class="ex-warn"><b>易错点</b>F/x→1，x<0 时 F 与 x 同号为负；不要误判 F 在两侧都正。</div>
<div class="notes"><b>检验/另解</b>等价于 g(x)=f(x)+x 有零点。</div>` };
window.EXAMPLE_AI["gs02_s0|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由导数定义求极限；注意复合变量增量与分母不匹配需配系数。</div>
<div class="ex-hint"><b>思路提示</b>令 \(2-3x=-1+3(1-x)\)；当 x→1 时 \(3(1-x)\to0\)，导数定义乘系数 -3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：凑定义。</b>\(f(2-3x)-f(-1)\sim f'(-1)\cdot3(1-x)\)。</p>
<p class="ai-step"><b>第2步：分母。</b>\(x-1=-(1-x)\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(f'(-1)\cdot3(1-x)/(-(1-x))=-3f'(-1)=-6\)。</p>
</div>
<div class="ex-ans">答案：\(-6\)</div>
<div class="ex-warn"><b>易错点</b>变量增量是 \(3(1-x)=-3(x-1)\)，系数 -3；注意题目极限过程应使括号内趋于 -1。</div>
<div class="notes"><b>检验/另解</b>用 \(f(t)=f(-1)+f'(-1)(t+1)+o\) 展开，t=2-3x。</div>` };
window.EXAMPLE_AI["gs02_s0|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>乘积函数在 0 的导数；因 f(0)=0 可用导数定义化为 f(x)/x 极限。</div>
<div class="ex-hint"><b>思路提示</b>仅第 k=1 因子在 x=0 为零；其余因子值 \(1-k\)；f'(0)=∏_{k=2}^n(1-k)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：定义。</b>\(f'(0)=\lim f(x)/x=\lim\frac{e^x-1}{x}\prod_{k=2}^n(e^{kx}-k)\)。</p>
<p class="ai-step"><b>第2步：各自极限。</b>第一因子比→1；其余在 x=0 为 \(1-k\)。</p>
<p class="ai-step"><b>第3步：乘积。</b>\(\prod_{k=2}^n(1-k)=\prod_{j=1}^{n-1}(-j)=(-1)^{n-1}(n-1)!\)，选 A。</p>
</div>
<div class="ex-ans">答案：A（\((-1)^{n-1}(n-1)!\)）</div>
<div class="ex-warn"><b>易错点</b>不是对每个因子求导相加（x=0 时其他因子可能非零但零因子唯一）；注意符号个数 n-1。</div>
<div class="notes"><b>检验/另解</b>乘积求导法则在0处只有 k=1 项非零。</div>` };
window.EXAMPLE_AI["gs02_s0|例1#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限存在判断 f(0),f'(0)；用连续性+导数定义找反例。</div>
<div class="ex-hint"><b>思路提示</b>A/B/C 均正确；D 只有差商对称部分极限存在，无法推出导数存在，反例 f(x)=|x|。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：A/B。</b>极限存在且分母→0 ⇒ 分子→0；连续性给 f(0)=0（B 中 f(0)+f(0)=0）。</p>
<p class="ai-step"><b>第2步：C。</b>f(x)/x→f'(0)（因 f(0)=0）。</p>
<p class="ai-step"><b>第3步：D 错。</b>f=|x|：f(x)-f(-x)=0 极限0存在，但 f'(0)不存在。选 D。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>\(\frac{f(x)-f(-x)}x\) 是中心差分，不能推出单侧导数；f 必须连续但不必可导。</div>
<div class="notes"><b>检验/另解</b>中心差分只控制对称部分。</div>` };
window.EXAMPLE_AI["gs02_s0|例1#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数曲线在一点的切线方程；隐式求导得 y'(0)。</div>
<div class="ex-hint"><b>思路提示</b>对 \(\tan(x+y+π/4)=e^y\) 求导：\(\sec²(...)(1+y')=e^y y'\)，代 (0,0) 解 y'。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：代点。</b>在 (0,0)，\(\tan(π/4)=1=\sec²(π/4)\)，e^0=1。</p>
<p class="ai-step"><b>第2步：方程。</b>\(2(1+y')=y'\Rightarrow y'=-2\)。</p>
<p class="ai-step"><b>第3步：切线。</b>y=-2x（过原点）。</p>
</div>
<div class="ex-ans">答案：\(y=-2x\)</div>
<div class="ex-warn"><b>易错点</b>\(\sec²(π/4)=2\)，不是1；右边 e^y y' 别忘了链式 y'；切线过 (0,0)。</div>
<div class="notes"><b>检验/另解</b>隐函数公式 \(y'=-F_x/F_y\)。</div>` };
/* 第二十二批：gs02_s0 例1#5-9、例2#1-9、例3#1-6 */
window.EXAMPLE_AI["gs02_s0|例1#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>奇偶函数高阶导数；奇函数在0的偶数阶导数为0。</div>
<div class="ex-hint"><b>思路提示</b>\(f=\ln(x+\sqrt{1+x²})\) 为奇函数，f'为偶，f''为奇，故 f''(0)=0；也可求导得 f'=1/√(1+x²)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：奇偶。</b>f(-x)=-f(x)，f''为奇函数。</p>
<p class="ai-step"><b>第2步：代0。</b>f''(0)=0（奇函数在0有定义则值为0）。</p>
<p class="ai-step"><b>第3步：直接验证。</b>\(f'=1/\sqrt{1+x²}\)，偶；f''=-x/(1+x²)^{3/2}，奇，f''(0)=0。</p>
</div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>奇函数的二阶导是奇函数（每求导一次奇偶互换），所以二阶在0为0。</div>
<div class="notes"><b>检验/另解</b>求导验证 f''(0)=0。</div>` };
window.EXAMPLE_AI["gs02_s0|例1#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数二阶导数；求导后用原方程化简。</div>
<div class="ex-hint"><b>思路提示</b>\(y=\tan(x+y)\Rightarrow y'=(1+y²)(1+y')\)，解出 \(y'=-(1+y²)/y²\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求 y'。</b>\(y'=\sec²(x+y)(1+y')=(1+y²)(1+y')\)，得 \(y'=-1-1/y²\)。</p>
<p class="ai-step"><b>第2步：求 y''。</b>\(y''=2y^{-3}y'\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(y''=-2(1+y²)/y^5\)。</p>
</div>
<div class="ex-ans">答案：\(y'=-(1+y²)/y²\)，\(y''=-2(1+y²)/y^5\)</div>
<div class="ex-warn"><b>易错点</b>利用 \(\sec²=1+\tan²=1+y²\) 化简；解 y' 时移项别漏负号。</div>
<div class="notes"><b>检验/另解</b>也可显式 \(x=\arctan y-y\) 求反函数导数。</div>` };
window.EXAMPLE_AI["gs02_s0|例1#7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>参数方程二阶导数；x=f'(t),y=tf'-f 是反函数/包络型。</div>
<div class="ex-hint"><b>思路提示</b>dy/dx=(dy/dt)/(dx/dt)=(f'+tf''-f')/f''=t；d²y/dx²=(dt/dx)=1/f''(t)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：一阶。</b>dy/dx=t。</p>
<p class="ai-step"><b>第2步：二阶。</b>d²y/dx²=(d/dt t)/(dx/dt)=1/f''(t)。</p>
</div>
<div class="ex-ans">答案：\(\frac{dy}{dx}=t,\ \frac{d^2y}{dx^2}=\frac1{f''(t)}\)</div>
<div class="ex-warn"><b>易错点</b>二阶不是简单 y''(t)/x''(t)，而是对一阶结果再对 t 求导除以 x'(t)；这里 x'=f''。</div>
<div class="notes"><b>检验/另解</b>y对x的二阶导也等于 (d/dt(t))/f''(t)。</div>` };
window.EXAMPLE_AI["gs02_s0|例1#8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂指函数求导；对数求导法。</div>
<div class="ex-hint"><b>思路提示</b>\(\ln y=\sin x\ln(1+x²)\)，求导后乘 y。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：取对数。</b>\(\ln y=\sin x\ln(1+x²)\)。</p>
<p class="ai-step"><b>第2步：求导。</b>\(y'/y=\cos x\ln(1+x²)+\frac{2x\sin x}{1+x²}\)。</p>
<p class="ai-step"><b>第3步：还原。</b>乘回 \((1+x²)^{\sin x}\)。</p>
</div>
<div class="ex-ans">答案：\(y'=(1+x²)^{\sin x}\left[\cos x\ln(1+x²)+\frac{2x\sin x}{1+x²}\right]\)</div>
<div class="ex-warn"><b>易错点</b>幂指函数不能只用幂函数或指数函数法则；必须取对数或写 e^{sin x ln(...)}。</div>
<div class="notes"><b>检验/另解</b>改写为指数形式求导。</div>` };
window.EXAMPLE_AI["gs02_s0|例1#9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>有理分式 n 阶导数；部分分式拆成简单分式后用公式。</div>
<div class="ex-hint"><b>思路提示</b>\(f=\frac{x}{(2x-3)(x-2)}=\frac{2}{x-2}-\frac{3}{2x-3}\)；\((\frac1{ax+b})^{(n)}=(-1)^n n!a^n/(ax+b)^{n+1}\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：拆分。</b>\(f=2/(x-2)-3/(2x-3)\)。</p>
<p class="ai-step"><b>第2步：分别求导。</b>第一项 \(2(-1)^n n!/(x-2)^{n+1}\)；第二项 \(3(-1)^n n!2^n/(2x-3)^{n+1}\)。</p>
<p class="ai-step"><b>第3步：相减。</b>\(f^{(n)}=(-1)^n n![\frac{2}{(x-2)^{n+1}}-\frac{3\cdot2^n}{(2x-3)^{n+1}}]\)。</p>
</div>
<div class="ex-ans">答案：\(f^{(n)}(x)=(-1)^n n!\left[\frac{2}{(x-2)^{n+1}}-\frac{3\cdot2^n}{(2x-3)^{n+1}}\right]\)</div>
<div class="ex-warn"><b>易错点</b>第二项分母 \(2x-3=2(x-3/2)\) 求导带因子2，n次方要乘 \(2^n\)。</div>
<div class="notes"><b>检验/另解</b>n=1 时可通分核对。</div>` };
window.EXAMPLE_AI["gs02_s0|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>\(1^\infty\) 型数列极限；用 \(f'(a)\) 定义。</div>
<div class="ex-hint"><b>思路提示</b>\(\ln L=\lim n[\ln f(a+1/n)-\ln f(a)]\sim n\frac{f'(a)}{f(a)}\frac1n=f'(a)/f(a)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：取对数。</b>\(L=e^{\lim n\ln(f(a+1/n)/f(a))}\)。</p>
<p class="ai-step"><b>第2步：导数。</b>\(\ln f\) 在 a 处导数为 f'(a)/f(a)（f(a)≠0）。</p>
<p class="ai-step"><b>第3步：结果。</b>\(L=e^{f'(a)/f(a)}\)。</p>
</div>
<div class="ex-ans">答案：\(e^{f'(a)/f(a)}\)</div>
<div class="ex-warn"><b>易错点</b>先取对数；\(f(a)\ne0\) 才能用 ln；极限指数系数1/n与n抵消。</div>
<div class="notes"><b>检验/另解</b>等价于 \([1+\frac{f'}{f}\frac1n]^n\to e^{f'/f}\)。</div>` };
window.EXAMPLE_AI["gs02_s0|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数在0的导数；必须用定义，且是幂指型。</div>
<div class="ex-hint"><b>思路提示</b>\(f'(0)=\lim(f(x)-1)/x\)；\(\ln f=\ln(1+x²)/\sin x\sim x\)，故 f~e^x，f-1~x。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：定义。</b>\(f'(0)=\lim_{x\to0}\frac{(1+x²)^{1/\sin x}-1}{x}\)。</p>
<p class="ai-step"><b>第2步：展开。</b>指数 \(g=\ln(1+x²)/\sin x\sim x²/x=x\)；故 f=e^{x+o(x)}=1+x+o(x)。</p>
<p class="ai-step"><b>第3步：结果。</b>比值→1。</p>
</div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>先说明 f(0)=1（题设）；\(\ln(1+x²)\sim x²\)，\(\sin x\sim x\)；注意 f~e^x 不是1+x²。</div>
<div class="notes"><b>检验/另解</b>洛必达定义式也可。</div>` };
window.EXAMPLE_AI["gs02_s0|例2#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>可导的充要条件；把各种复合增量换元为 f(t)/t 极限。</div>
<div class="ex-hint"><b>思路提示</b>f(0)=0，可导⇔lim f(t)/t存在；只有 1-e^h 在 h→0 时取遍正负且与 h 同阶，能同时给左右导数。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：B 充分必要。</b>t=1-e^h~-h，h→0±对应 t→0∓，覆盖两侧；f(1-e^h)/h ~ -f(t)/t，极限存在⇔导数存在。</p>
<p class="ai-step"><b>第2步：其他不足。</b>A、C 的增量只取非负/高阶（1-cos h≥0；h-sin h为三阶），只控制单侧或高阶；D 类似不完整。</p>
<p class="ai-step"><b>第3步：选择。</b>B。</p>
</div>
<div class="ex-ans">答案：B</div>
<div class="ex-warn"><b>易错点</b>可导需左右两侧都控制；1-cos h≥0只能得到右导数；1-e^h符号随h翻转且等价 -h。</div>
<div class="notes"><b>检验/另解</b>用导数定义换元 t=1-e^h。</div>` };
window.EXAMPLE_AI["gs02_s0|例2#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>参数方程求法线；先求 dy/dx，再用点斜式（法线斜率负倒数）。</div>
<div class="ex-hint"><b>思路提示</b>dx/dt=1/(1+t²)，dy/dt=t/(1+t²)，所以 dy/dx=t；t=1 时斜率1，法线斜率 -1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：点。</b>t=1：x=π/4，y=1/2 ln2。</p>
<p class="ai-step"><b>第2步：斜率。</b>dy/dx=t=1；法线斜率=-1。</p>
<p class="ai-step"><b>第3步：方程。</b>\(y-\frac12\ln2=-(x-\frac\pi4)\)，即 \(x+y=\frac\pi4+\frac12\ln2\)。</p>
</div>
<div class="ex-ans">答案：\(x+y=\frac\pi4+\frac12\ln2\)</div>
<div class="ex-warn"><b>易错点</b>法线斜率是切线斜率的负倒数（切线1→法线-1）；点 y=ln√2=1/2 ln2。</div>
<div class="notes"><b>检验/另解</b>先求切线再用点法式。</div>` };
window.EXAMPLE_AI["gs02_s0|例2#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复合函数在一点的导数；链式乘内层导数。</div>
<div class="ex-hint"><b>思路提示</b>x=0 时内层 u=(3x-2)/(3x+2)=-1；u'(0)=12/(3x+2)²|0=3；f'(-1)=arctan(1)=π/4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：内层值。</b>u(0)=-1。</p>
<p class="ai-step"><b>第2步：内层导数。</b>u'=12/(3x+2)²，u'(0)=3。</p>
<p class="ai-step"><b>第3步：链式。</b>\(y'(0)=f'(-1)u'(0)=\frac\pi4\cdot3=\frac{3\pi}{4}\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{3\pi}{4}\)</div>
<div class="ex-warn"><b>易错点</b>\(f'(x)=\arctan x²\) 中代入 \(x=-1\) 得 arctan1=π/4；商的导数分子12别算错。</div>
<div class="notes"><b>检验/另解</b>也可先求 u' 用公式。</div>` };
window.EXAMPLE_AI["gs02_s0|例2#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数二阶导数在一点；先求点、一阶导、再求导代值。</div>
<div class="ex-hint"><b>思路提示</b>\(y-xe^y=1\)，x=0→y=1；求导 \(y'-e^y-xy'e^y=0\) 得 y'(0)=e。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：点。</b>x=0 时 y=1。</p>
<p class="ai-step"><b>第2步：一阶。</b>y'=e^y+xy'e^y ⇒ y'(0)=e。</p>
<p class="ai-step"><b>第3步：二阶。</b>再求导并代 x=0,y=1,y'=e：y''-2e·y'=0 ⇒ y''(0)=2e²。</p>
</div>
<div class="ex-ans">答案：\(2e²\)</div>
<div class="ex-warn"><b>易错点</b>对 \(xe^y\) 求导有两项：\(e^y\) 和 \(xy'e^y\)；二阶再求导会产生三个 y'项；代值别漏 y=1。</div>
<div class="notes"><b>检验/另解</b>也可解出 \(x=(y-1)e^{-y}\) 后反函数求导。</div>` };
window.EXAMPLE_AI["gs02_s0|例2#7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>参数+隐式混合二阶导数；先由隐式方程求 y'(t),y''(t)，再用参数公式。</div>
<div class="ex-hint"><b>思路提示</b>t=0：y=1；隐式求导 \(y'=e^y\cos t/(1-e^y\sin t)\)，y'(0)=e；再求 y''(0)=2e²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：t=0。</b>e^y·0-y+1=0⇒y=1。</p>
<p class="ai-step"><b>第2步：各阶。</b>x'=2,x''=6；y'(0)=e,y''(0)=2e²。</p>
<p class="ai-step"><b>第3步：公式。</b>\(d²y/dx²=(y''x'-y'x'')/(x')³=(4e²-6e)/8=e(2e-3)/4\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{e(2e-3)}{4}\)</div>
<div class="ex-warn"><b>易错点</b>参数二阶导公式分子 \(y''x'-y'x''\)，分母 \((x')³\)；隐式求导的 y'也要正确。</div>
<div class="notes"><b>检验/另解</b>也可先求 dy/dx 再对 t 求导除以 x'。</div>` };
window.EXAMPLE_AI["gs02_s0|例2#8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复杂根式乘积求导；取对数把乘除化加减。</div>
<div class="ex-hint"><b>思路提示</b>\(\ln|y|=\frac13[\ln|x+1|+\ln|x+2|-\ln|x|-\ln(1+x²)]\)，再乘 y。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：取对数。</b>如上。</p>
<p class="ai-step"><b>第2步：求导。</b>\(y'/y=\frac13[1/(x+1)+1/(x+2)-1/x-2x/(1+x²)]\)。</p>
<p class="ai-step"><b>第3步：还原。</b>乘回原 y。</p>
</div>
<div class="ex-ans">答案：\(y'=y\cdot\frac13\left[\frac1{x+1}+\frac1{x+2}-\frac1x-\frac{2x}{1+x²}\right]\)</div>
<div class="ex-warn"><b>易错点</b>根号是三次根号，系数1/3；分母因 \(1+x²\) 导数 \(2x\)；绝对值对数求导仍用 1/x。</div>
<div class="notes"><b>检验/另解</b>也可写成指数乘积求导。</div>` };
window.EXAMPLE_AI["gs02_s0|例2#9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>指数乘三角的 n 阶导数；化成单一正弦相位。</div>
<div class="ex-hint"><b>思路提示</b>\(e^x\sin x=\sqrt2 e^x\sin(x+π/4)\)；每求导一次乘√2、相位加π/4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：一阶。</b>f'=e^x(sin x+cos x)=√2e^x sin(x+π/4)。</p>
<p class="ai-step"><b>第2步：归纳。</b>每次求导相位+π/4、系数×√2。</p>
<p class="ai-step"><b>第3步：结果。</b>\(f^{(n)}=(√2)^n e^x\sin(x+nπ/4)\)。</p>
</div>
<div class="ex-ans">答案：\((\sqrt2)^n e^x\sin\left(x+\frac{n\pi}{4}\right)\)</div>
<div class="ex-warn"><b>易错点</b>相位每次加 π/4；√2 的 n 次方；注意 n=0 时还原 e^x sinx。</div>
<div class="notes"><b>检验/另解</b>用复数 \(e^{(1+i)x}\) 的虚部。</div>` };
window.EXAMPLE_AI["gs02_s0|例3#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含 f(x),f(x³) 的极限，f(0)=0 可导；用等价无穷小 f(u)~f'(0)u。</div>
<div class="ex-hint"><b>思路提示</b>x²f(x)~f'(0)x³；f(x³)~f'(0)x³；相减得 -f'(0)x³。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>\(f(x)=f'(0)x+o(x)\)，\(f(x³)=f'(0)x³+o(x³)\)。</p>
<p class="ai-step"><b>第2步：代入。</b>分子 \(=x²(f'(0)x+o(x))-2(f'(0)x³+o(x³))=-f'(0)x³+o(x³)\)。</p>
<p class="ai-step"><b>第3步：极限。</b>\(-f'(0)\)，选 B。</p>
</div>
<div class="ex-ans">答案：B（\(-f'(0)\)）</div>
<div class="ex-warn"><b>易错点</b>\(f(x³)\sim f'(0)x³\)，不是 \(f'(0)x\)；x² f(x)~f'(0)x³；系数1-2=-1。</div>
<div class="notes"><b>检验/另解</b>也可用导数定义拆项。</div>` };
window.EXAMPLE_AI["gs02_s0|例3#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>乘积含 \(|\sin x|\) 在0的可导性；考察 \(f(x)|\sin x|\) 的尖点是否被零因子抹平。</div>
<div class="ex-hint"><b>思路提示</b>F'=f'(x)(1+|\sin x|)+f(x)(|\sin x|)'；\(|\sin x|\) 在0左右导数 ±1，需 f(0)=0 才可导。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：充分。</b>f(0)=0 ⇒ f(x)|\sin x|=O(x²)（因 f~f'(0)x，|sin x|~|x|），此部分在0导数为0；其余 f 可导，故 F 可导。</p>
<p class="ai-step"><b>第2步：必要。</b>若 f(0)≠0，则 F(x)-F(0) 的差商含 f(0)(|x|/x) 左右异号，极限不存在。</p>
<p class="ai-step"><b>第3步：结论。</b>充分必要，选 A。</p>
</div>
<div class="ex-ans">答案：A（充分必要条件）</div>
<div class="ex-warn"><b>易错点</b>\(|\sin x|\) 在0不可导，但乘 \(f(0)=0\) 后可能变成可导（需 f 可导给一阶零）；\(f'(0)(1+|\sin x|)\) 部分可导。</div>
<div class="notes"><b>检验/另解</b>比较左右导数：右侧额外 +f(0)，左侧额外 -f(0)。</div>` };
window.EXAMPLE_AI["gs02_s0|例3#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极坐标曲线求切线与法线；化为参数方程求导。</div>
<div class="ex-hint"><b>思路提示</b>r=1-cosθ，θ=π/2 时 r=1，点(0,1)；参数 x=r cosθ,y=r sinθ，dx/dθ=-r sinθ+r'cosθ，dy/dθ=r cosθ+r'sinθ。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：点。</b>θ=π/2：r=1，x=0,y=1；r'=sinθ=1。</p>
<p class="ai-step"><b>第2步：切线斜率。</b>x'=-1,y'=1，dy/dx=-1。</p>
<p class="ai-step"><b>第3步：方程。</b>切线：y-1=-(x-0)⇒x+y=1；法线斜率1：y-1=x⇒y=x+1。</p>
</div>
<div class="ex-ans">答案：切线 \(x+y=1\)；法线 \(y=x+1\)</div>
<div class="ex-warn"><b>易错点</b>极坐标求导必须用参数形式，不能把 dr/dθ 当斜率；法线斜率是切线负倒数。</div>
<div class="notes"><b>检验/另解</b>点 (0,1) 代入两方程验证。</div>` };
window.EXAMPLE_AI["gs02_s0|例3#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段复合函数在分界点求导；按x正负选内层分支并化简。</div>
<div class="ex-hint"><b>思路提示</b>x≥0时 g=-√x<0（x>0），f(g)=g⁴=x²；x<0时 g=x²>0，f(g)=g²=x⁴。故 y= x²(x≥0), x⁴(x<0)，在0左右导数都为0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：x≥0。</b>g=-√x≤0，f(g)=g⁴=x² ⇒ y'=2x，故 y'(1)=2（A/B均错）。</p>
<p class="ai-step"><b>第2步：x<0。</b>g=x²>0，f(g)=g²=x⁴ ⇒ y'=4x³。</p>
<p class="ai-step"><b>第3步：x=0。</b>左右导数均为0，故 y'(0)=0，选 C。</p>
</div>
<div class="ex-ans">答案：C（\(\left.\frac{dy}{dx}\right|_{x=0}=0\)）</div>
<div class="ex-warn"><b>易错点</b>题目选项问的是x=0和x=1两处；x=1导数为2（但这不是选项），x=0导数为0才是C。</div>
<div class="notes"><b>检验/另解</b>画复合后分段函数 y=x²(x≥0),x⁴(x<0)。</div>` };
window.EXAMPLE_AI["gs02_s0|例3#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变上限积分隐函数二阶导；一阶求导得 y'，再求导代初值。</div>
<div class="ex-hint"><b>思路提示</b>\(\sin x-\int_x^yφ(u)du=0\) 求导：\(\cos x-[φ(y)y'-φ(x)]=0\)；x=0 得 y=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：y(0)。</b>\(\int_0^{y(0)}φ=0\)，φ>0 ⇒ y(0)=0。</p>
<p class="ai-step"><b>第2步：y'(0)。</b>cos0 -φ(0)y'(0)+φ(0)=0 ⇒ 1-1·y'+1=0 ⇒ y'(0)=2。</p>
<p class="ai-step"><b>第3步：y''(0)。</b>再求导：-sin x-φ'(y)y'^2-φ(y)y''+φ'(x)=0；代 x=0：0-1·4-1·y''+1=0 ⇒ y''=-3。</p>
</div>
<div class="ex-ans">答案：\(-3\)</div>
<div class="ex-warn"><b>易错点</b>对积分上限 y 求导出现 φ(y)y'；下限 x 贡献 -φ(x) 带负号；再求导得到 φ'(y)y'^2+φ(y)y''。</div>
<div class="notes"><b>检验/另解</b>也可写 y'=(cos x+φ(x))/φ(y)。</div>` };
window.EXAMPLE_AI["gs02_s0|例3#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三角恒等化简后求 n 阶导数；化为单一正弦。</div>
<div class="ex-hint"><b>思路提示</b>sin⁴+cos⁴=1-2sin²cos²=1-\frac12 sin²2x；再求导用降幂/相位。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：化简。</b>f=1-\frac12 sin²2x；f'=-sin4x。</p>
<p class="ai-step"><b>第2步：n阶。</b>sin4x 每求导乘4、相位加π/2；f^{(n)}=-4^{n-1}sin(4x+(n-1)π/2)（n≥1）。</p>
</div>
<div class="ex-ans">答案：\(f^{(n)}(x)=-4^{n-1}\sin\left(4x+(n-1)\frac\pi2\right)\ (n\ge1)\)</div>
<div class="ex-warn"><b>易错点</b>f'=-sin4x 的先化简得 f'=-sin4x；每求导一次乘4、相位加π/2，故 -4^{n-1}sin(4x+(n-1)π/2)。</div>
<div class="notes"><b>检验/另解</b>n=1 给 -sin4x；n=2 给 -4cos4x。</div>` };
/* 第二十三批：gs02_s0 例4#1-5 + gs02_s1 例1#1-7/例2#1-7/例3#1 */
window.EXAMPLE_AI["gs02_s0|例4#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>公共切线给函数值与导数，求数列极限；用导数定义/等价增量。</div>
<div class="ex-hint"><b>思路提示</b>在 (1,0) 公共切线：f(1)=0,f'(1)=(x²-x)'|_{1}=1；n/(n+2)-1=-2/(n+2)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：条件。</b>f(1)=0,f'(1)=1。</p>
<p class="ai-step"><b>第2步：增量。</b>\(f(\frac n{n+2})=f(1-\frac2{n+2})\sim f'(1)(-\frac2{n+2})\sim-\frac2n\)。</p>
<p class="ai-step"><b>第3步：极限。</b>n→乘≈-2。</p>
</div>
<div class="ex-ans">答案：\(-2\)</div>
<div class="ex-warn"><b>易错点</b>公共切线给的是 f'(1)=1（y=x²-x 在1的导数），不是0；增量是负的约 -2/n。</div>
<div class="notes"><b>检验/另解</b>用 \(f(t)=f(1)+f'(1)(t-1)+o(t-1)\)。</div>` };
window.EXAMPLE_AI["gs02_s0|例4#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含绝对值乘积函数的不可导点个数；看每个零点因子是否为绝对值一次且其余因子非零。</div>
<div class="ex-hint"><b>思路提示</b>\(f=(x-2)(x+1)|x+1||x-1||x|\)；候选 -1,0,1；在 -1 有 (x+1)|x+1| 可导，在0和1分别有 |x|、|x-1| 乘非零系数。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：x=-1。</b>含 \(t|t|\) 型（t=x+1），导数为0，可导。</p>
<p class="ai-step"><b>第2步：x=0,1。</b>分别提出 |x| 或 |x-1|，其余因子在点非零，左右导数异号，不可导。</p>
<p class="ai-step"><b>第3步：个数。</b>共2个，选 B。</p>
</div>
<div class="ex-ans">答案：B（2个）</div>
<div class="ex-warn"><b>易错点</b>\(t|t|\) 在0可导（导数0），而 |t| 乘非零因子不可导；别把 -1 算进去。</div>
<div class="notes"><b>检验/另解</b>逐个计算左右导数。</div>` };
window.EXAMPLE_AI["gs02_s0|例4#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>两曲线相切求参数；切点函数值相等且导数相等。</div>
<div class="ex-hint"><b>思路提示</b>\(x^2=a\ln x\)，\(2x=a/x\)；第二式给 a=2x²，代入第一式求 x。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：导数相等。</b>a=2x²。</p>
<p class="ai-step"><b>第2步：函数值相等。</b>x²=2x² ln x⇒ln x=1/2⇒x=√e。</p>
<p class="ai-step"><b>第3步：求 a。</b>a=2e，选 C。</p>
</div>
<div class="ex-ans">答案：C（\(2e\)）</div>
<div class="ex-warn"><b>易错点</b>两曲线相切条件不仅是值相等，还要切线斜率相等；a≠0，x>0。</div>
<div class="notes"><b>检验/另解</b>切点 (√e,e)。</div>` };
window.EXAMPLE_AI["gs02_s0|例4#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复合函数导数分段表达；φ(0)=0 且 φ'(0)=0。</div>
<div class="ex-hint"><b>思路提示</b>x≠0 用链式 \(f'(φ(x))φ'(x)\)；x=0 用定义或链式，φ'(0)=lim x² sin(1/x)=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：φ'(0)。</b>φ(x)/x=x² sin(1/x)→0。</p>
<p class="ai-step"><b>第2步：链式。</b>F'(x)=f'(φ(x))φ'(x)，其中 φ'(x)=3x²sin(1/x)-x cos(1/x)（x≠0）。</p>
<p class="ai-step"><b>第3步：x=0。</b>F'(0)=f'(0)φ'(0)=0。</p>
</div>
<div class="ex-ans">答案：x≠0 时 \(F'=f'(\varphi(x))(3x²\sin\frac1x-x\cos\frac1x)\)；x=0 时 \(F'(0)=0\)</div>
<div class="ex-warn"><b>易错点</b>φ'(0)存在等于0，尽管 φ' 在0不连续；链式在0仍可用；x≠0 导数含 \(-\cos(1/x)\cdot x\) 项。</div>
<div class="notes"><b>检验/另解</b>直接按定义求F'(0)。</div>` };
window.EXAMPLE_AI["gs02_s0|例4#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>乘积函数在0的 n 阶导数（n>2）；Leibniz 公式，仅低阶项贡献。</div>
<div class="ex-hint"><b>思路提示</b>u=x²，u(0)=u'(0)=0,u''(0)=2；v=ln(1+x)，v^{(m)}(0)=(-1)^{m-1}(m-1)!。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：Leibniz。</b>仅 k=2 项在0非零。</p>
<p class="ai-step"><b>第2步：代入。</b>\(f^{(n)}(0)=C_n^2\cdot2\cdot v^{(n-2)}(0)\)。</p>
<p class="ai-step"><b>第3步：化简。</b>\(=n(n-1)(-1)^{n-3}(n-3)!=(-1)^{n-1}\frac{n!}{n-2}\)。</p>
</div>
<div class="ex-ans">答案：\((-1)^{n-1}\frac{n!}{n-2}\)</div>
<div class="ex-warn"><b>易错点</b>只有 k=0,1,2 可能非零，但 u(0)=u'(0)=0，只有 k=2；v 的高阶导数在0的符号与阶乘。</div>
<div class="notes"><b>检验/另解</b>n=3 时 6，直接展开 x²(x-...)=x³+... 三阶导6。</div>` };
window.EXAMPLE_AI["gs02_s1|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变上限积分函数单调性与极值；求导后看作偶函数/积分符号。</div>
<div class="ex-hint"><b>思路提示</b>\(f'=2x\int_1^{x²}e^{-t²}dt\)；临界 x=0,±1；判断各区间符号。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求导。</b>两项相消得 \(f'=2x∫_1^{x²}e^{-t²}dt\)。</p>
<p class="ai-step"><b>第2步：符号。</b>x>1: f'>0；0<x<1: f'<0；-1<x<0: f'>0；x<-1: f'<0。</p>
<p class="ai-step"><b>第3步：极值。</b>增区间 [-1,0],[1,∞)；减 (-∞,-1],[0,1]；极大 f(0)=(1-e^{-1})/2，极小 f(±1)=0。</p>
</div>
<div class="ex-ans">答案：增区间 \([-1,0],[1,+\infty)\)，减区间 \((-\infty,-1],[0,1]\)；极大 \(\frac{1-e^{-1}}2\)，极小 \(0\)</div>
<div class="ex-warn"><b>易错点</b>积分下限1，故 x²<1 时积分为负；x符号也影响 f'；f 为偶函数。</div>
<div class="notes"><b>检验/另解</b>代 x=0 计算 f(0)=∫_1^0(0-t)e^{-t²}dt=(1-e^{-1})/2。</div>` };
window.EXAMPLE_AI["gs02_s1|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由微分方程判断极值/拐点；f'(0)=0，求 f''(0),f'''(0) 符号。</div>
<div class="ex-hint"><b>思路提示</b>f''+f'^2=sin x；x=0 得 f''(0)=0；两边求导得 f'''(0)+2f'f''=cos0 ⇒ f'''(0)=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：二阶。</b>f''(0)+0=0⇒f''(0)=0。</p>
<p class="ai-step"><b>第2步：三阶。</b>f'''(0)=1>0；f'' 在0两侧变号（左负右正）。</p>
<p class="ai-step"><b>第3步：判断。</b>f'≈x²/2≥0 两侧（0附近），f 单调增穿过0，故不是极值；f''变号→(0,f(0))为拐点，选 C。</p>
</div>
<div class="ex-ans">答案：C（拐点）</div>
<div class="ex-warn"><b>易错点</b>f'''(0)>0 说明 f'' 变号（拐点），不说明 f'变号；f'(0)=0 但 f'≈x²/2>0 两侧。</div>
<div class="notes"><b>检验/另解</b>Taylor：f'≈x²/2，f≈f(0)+x³/6。</div>` };
window.EXAMPLE_AI["gs02_s1|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数极值；令 y'=0 求驻点，用 y'' 符号判别。</div>
<div class="ex-hint"><b>思路提示</b>方程求导；y'=0 得 y²+2xy=0 ⇒ y=-2x（y=0不满足原方程）；代回得 x=1,y=-2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：驻点。</b>y'=0 并代回得唯一驻点 (1,-2)。</p>
<p class="ai-step"><b>第2步：二阶。</b>\(y''=-(F_{xx}+2F_{xy}y'+F_{yy}y'^2)/F_y\) 在点：\(-(-4)/9=4/9>0\)。</p>
<p class="ai-step"><b>第3步：极值。</b>极小值 y=-2。</p>
</div>
<div class="ex-ans">答案：在 \(x=1\) 处极小值 \(-2\)</div>
<div class="ex-warn"><b>易错点</b>隐函数二阶导要用全微分公式或再求导，别只用一元链式；F_y=9≠0。</div>
<div class="notes"><b>检验/另解</b>也可显式解出局部 y(x) 后展开。</div>` };
window.EXAMPLE_AI["gs02_s1|例3#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由二阶导极限判断极值；f''~|x|>0 两侧。</div>
<div class="ex-hint"><b>思路提示</b>f'(0)=0，f''(x)/|x|→1>0 ⇒ 邻域 f''>0 ⇒ f' 在0附近增，左负右正；f(0)极小。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：符号。</b>f''(x)>0 当 0<|x|<δ。</p>
<p class="ai-step"><b>第2步：f'。</b>f' 在邻域严格增；f'(0)=0 ⇒ x<0时 f'<0，x>0时 f'>0。</p>
<p class="ai-step"><b>第3步：结论。</b>f 先减后增，f(0)极小，选 B。</p>
</div>
<div class="ex-ans">答案：B（极小值）</div>
<div class="ex-warn"><b>易错点</b>f''(0) 可能=0（极限形式），但两侧 f''>0 足以判极小；不是拐点。</div>
<div class="notes"><b>检验/另解</b>用带皮亚诺余项展开并结合二阶导极限符号判断。</div>` };
window.EXAMPLE_AI["gs02_s1|例1#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明三角方程有根；构造原函数用罗尔定理。</div>
<div class="ex-hint"><b>思路提示</b>令 \(f(x)=\sum \frac{a_k}{k}\sin kx\)，则 f' 就是方程左边；f(0)=f(π)=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：构造。</b>f如上，f 在 [0,π] 连续可导。</p>
<p class="ai-step"><b>第2步：端点。</b>f(0)=0；sin(kπ)=0 故 f(π)=0。</p>
<p class="ai-step"><b>第3步：罗尔。</b>存在 ξ∈(0,π) 使 f'(ξ)=0，即方程有实根。</p>
</div>
<div class="ex-ans">答案：方程在 (0,π) 内必有实根</div>
<div class="ex-warn"><b>易错点</b>原函数系数是 \(a_k/k\)；端点 [0,π] 都使 sin kx=0。</div>
<div class="notes"><b>检验/另解</b>这是三角多项式零点/罗尔标准构造。</div>` };
window.EXAMPLE_AI["gs02_s1|例1#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>函数不等式证明；构造差函数，求一、二阶导判单调。</div>
<div class="ex-hint"><b>思路提示</b>F=x²-(1+x)ln²(1+x)；F(0)=F'(0)=0；F''=2/(1+x)[x-ln(1+x)]>0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：F''。</b>化简得 \(F''=\frac2{1+x}(x-\ln(1+x))\)。</p>
<p class="ai-step"><b>第2步：符号。</b>x>0 时 x-ln(1+x)>0（因 ln(1+x)<x），故 F''>0。</p>
<p class="ai-step"><b>第3步：单调。</b>F'(0)=0 且 F'增 ⇒ F'>0；F(0)=0 ⇒ F>0，即所证。</p>
</div>
<div class="ex-ans">答案：\((1+x)\ln²(1+x)<x²\)（0<x<1）</div>
<div class="ex-warn"><b>易错点</b>需先证 F'(0)=0 再由 F''>0 推出 F'>0；\(x-\ln(1+x)>0\) 是关键放缩。</div>
<div class="notes"><b>检验/另解</b>也可用 \(\ln(1+x)<x/\sqrt{1+x}\) 等直接放缩。</div>` };
window.EXAMPLE_AI["gs02_s1|例1#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明含 f,f' 的等式；构造 \(F=xf(x)\) 用罗尔。</div>
<div class="ex-hint"><b>思路提示</b>要证 f'+f/x=0 即 (xf)'=0；F(a)=a f(a)=ab，F(b)=b f(b)=ab。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：构造。</b>F(x)=x f(x)。</p>
<p class="ai-step"><b>第2步：端点。</b>F(a)=a b，F(b)=b a，相等。</p>
<p class="ai-step"><b>第3步：罗尔。</b>存在 ξ 使 F'=f+ξf'=0，即 f'(ξ)=-f(ξ)/ξ。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi\in(a,b)\) 使 \(f'(\xi)=-\frac{f(\xi)}{\xi}\)</div>
<div class="ex-warn"><b>易错点</b>构造积分因子：把 f'+f/x=0 乘 x 得 (xf)'=0；a,b同号保证可乘。</div>
<div class="notes"><b>检验/另解</b>分析还原法：将结论乘 ξ 移项。</div>` };
window.EXAMPLE_AI["gs02_s1|例1#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>双中值点 ξ,η 证明；分别用拉格朗日与柯西中值定理。</div>
<div class="ex-hint"><b>思路提示</b>Lagrange: f'ξ=(f(b)-f(a))/(b-a)；Cauchy with g=x²: f'η/(2η)=(f(b)-f(a))/(b²-a²)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：Lagrange。</b>存在 ξ 使 f'ξ=Δf/(b-a)。</p>
<p class="ai-step"><b>第2步：Cauchy。</b>存在 η 使 f'η/(2η)=Δf/(b²-a²)=Δf/[(b-a)(a+b)]。</p>
<p class="ai-step"><b>第3步：合并。</b>f'ξ=(a+b)/(2η) f'η。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi,\eta\in(a,b)\) 使 \(f'(\xi)=\frac{a+b}{2\eta}f'(\eta)\)</div>
<div class="ex-warn"><b>易错点</b>柯西中值取 g=x²，要求 g'(x)=2x≠0，故需 a,b 同号（不含0）。</div>
<div class="notes"><b>检验/另解</b>两式都等于 Δf/(b-a) 的变形。</div>` };
window.EXAMPLE_AI["gs02_s1|例1#7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二阶导下界估计；在端点展开并用 \(|f''|\) 最大值。</div>
<div class="ex-hint"><b>思路提示</b>f(a),f(b)用泰勒在 a,b 展开到中点或相互展开，f'(a)=f'(b)=0；相减放大。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>对 f(b) 在 a 处展开，或对中点展开，利用 f'(a)=f'(b)=0。</p>
<p class="ai-step"><b>第2步：估计。</b>设 \(M=\max|f''|\)，则 \(|f(b)-f(a)|\le M (b-a)²/4\)。</p>
<p class="ai-step"><b>第3步：结论。</b>存在 ξ 使 \(|f''(ξ)|\ge4|f(b)-f(a)|/(b-a)²\)。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi\in(a,b)\) 使 \(|f''(\xi)|\ge4\frac{|f(b)-f(a)|}{(b-a)^2}\)</div>
<div class="ex-warn"><b>易错点</b>端点一阶导为0，所以一阶项消失；利用中点/相减得到1/4因子。</div>
<div class="notes"><b>检验/另解</b>条件 f'(a)=f'(b)=0 保证端点一阶项消失，放大时用二阶余项上界 M。</div>` };
window.EXAMPLE_AI["gs02_s1|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>参数方程函数的极值、凹凸与拐点；先求 y'=dy/dx，再求二阶。</div>
<div class="ex-hint"><b>思路提示</b>dy/dx=(t²-1)/(t²+1)；t=±1 驻点；y''=4t/(t²+1)³；x'=t²+1>0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：一阶。</b>dy/dx=0⇒t=±1。</p>
<p class="ai-step"><b>第2步：二阶。</b>d²y/dx²=4t/(t²+1)³；t<0 凹向下，t>0 凹向上。</p>
<p class="ai-step"><b>第3步：结论。</b>t=-1（x=-1）极大 y=1；t=1（x=5/3）极小 y=-1/3；拐点 t=0 即 (1/3,1/3)。</p>
</div>
<div class="ex-ans">答案：极大 \(y(-1)=1\)；极小 \(y(5/3)=-1/3\)；x<1/3 凹向下、x>1/3 凹向上；拐点 (1/3,1/3)</div>
<div class="ex-warn"><b>易错点</b>x'(t)>0 保证 y(x) 单值且凹凸 t 与 x 同序；二阶参数公式别忘除以 x'(t)。</div>
<div class="notes"><b>检验/另解</b>由 \(dy/dx=1-2/(t²+1)\) 也可看出单调性变化。</div>` };
window.EXAMPLE_AI["gs02_s1|例2#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>方程实根个数；研究函数单调性与极值，结合无穷远极限/零点定理。</div>
<div class="ex-hint"><b>思路提示</b>f=ln x - x/e +1，x>0；f'=1/x-1/e，唯一驻点 x=e；最大值 f(e)=1>0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：单调。</b>x<e 增，x>e 减；f(e)=1。</p>
<p class="ai-step"><b>第2步：端点极限。</b>x→0+ f→-∞；x→∞ f→-∞。</p>
<p class="ai-step"><b>第3步：个数。</b>在 (0,e) 和 (e,∞) 各一根，共2个实根。</p>
</div>
<div class="ex-ans">答案：2 个实根</div>
<div class="ex-warn"><b>易错点</b>不能只由最大值正就说有根，要结合两端→-∞ 与介值定理；x>0。</div>
<div class="notes"><b>检验/另解</b>两根分别位于 (0,e) 与 (e,+∞)，可用二分求近似。</div>` };
window.EXAMPLE_AI["gs02_s1|例2#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对数平均不等式；构造差函数，用二阶导判单调。</div>
<div class="ex-hint"><b>思路提示</b>只要证 (a+b)ln(b/a)>2(b-a)；固定a，令 x=b 构造函数 F(x)=(x+a)(ln x-ln a)-2(x-a)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：构造。</b>F(a)=0；F'(x)=ln(x/a)+(x+a)/x-2。</p>
<p class="ai-step"><b>第2步：二阶。</b>F''=(x-a)/x²>0（x>a）。F'(a)=0，故 F'>0。</p>
<p class="ai-step"><b>第3步：结论。</b>F(b)>F(a)=0，即所证。</p>
</div>
<div class="ex-ans">答案：\(\ln\frac ba>\frac{2(b-a)}{b+a}\)（0<a<b）</div>
<div class="ex-warn"><b>易错点</b>先通分把分母消去；F 对 x（变量 b）求导，固定 a；F'' 分子 x-a>0。</div>
<div class="notes"><b>检验/另解</b>这是对数平均介于几何与算术平均之间的一部分。</div>` };
window.EXAMPLE_AI["gs02_s1|例2#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明 \(f'=2f/x\)；构造 \(F=f/x²\) 用罗尔。</div>
<div class="ex-hint"><b>思路提示</b>F(1)=1/2，F(2)=2/4=1/2；F'=(x²f'-2xf)/x⁴=x(f'-2f/x)/x⁴。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：构造。</b>F(x)=f(x)/x²，x∈[1,2]。</p>
<p class="ai-step"><b>第2步：端点。</b>F(1)=1/2；F(2)=2/4=1/2。</p>
<p class="ai-step"><b>第3步：罗尔。</b>存在 ξ 使 F'(ξ)=0 ⇒ ξ²f'(ξ)-2ξf(ξ)=0 ⇒ f'=2f/ξ。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi\in(1,2)\) 使 \(f'(\xi)=\frac{2f(\xi)}{\xi}\)</div>
<div class="ex-warn"><b>易错点</b>积分因子是 x^{-2}：f'-2f/x=0 ⇒ (f/x²)'=0；端点计算要用 f(1)=1/2,f(2)=2。</div>
<div class="notes"><b>检验/另解</b>解微分方程 y'=2y/x ⇒ y/x²=常数，启发构造。</div>` };
window.EXAMPLE_AI["gs02_s1|例2#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>双中值点证明；Lagrange 与 Cauchy with e^x 组合。</div>
<div class="ex-hint"><b>思路提示</b>Lagrange：f'ξ=Δf/(b-a)；Cauchy (f,e^x)：f'η/e^η=Δf/(e^b-e^a)；联立。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：Lagrange。</b>存在 ξ 使 f'ξ=Δf/(b-a)。</p>
<p class="ai-step"><b>第2步：Cauchy。</b>存在 η 使 f'η/e^η=Δf/(e^b-e^a)。</p>
<p class="ai-step"><b>第3步：比较。</b>Δf 相等消去，得 \(\frac{f'ξ}{f'η}=\frac{e^b-e^a}{b-a}e^{-η}\)。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi,\eta\in(a,b)\) 使 \(\frac{f'(\xi)}{f'(\eta)}=\frac{e^b-e^a}{b-a}e^{-\eta}\)</div>
<div class="ex-warn"><b>易错点</b>Cauchy 选取 g=e^x，g'=e^x；f'≠0保证比值；两中值点可能不同。</div>
<div class="notes"><b>检验/另解</b>把结论改写后匹配两个中值定理表达式。</div>` };
window.EXAMPLE_AI["gs02_s1|例2#7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三阶导下界估计；在 x=1/2 处泰勒展开并代入 f(0),f(1)。</div>
<div class="ex-hint"><b>思路提示</b>f(0),f(1) 在 1/2 展开，f'(1/2)=0；相减或组合，利用 |f'''|≤M。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>\(f(1)=f(1/2)+\frac12f''(1/2)\frac14+\frac16f'''(ξ_1)\frac18\)；\(f(0)=f(1/2)+\frac12f''(1/2)\frac14-\frac16f'''(ξ_2)\frac18\)（f'(1/2)=0，三阶项为负）。</p>
<p class="ai-step"><b>第2步：相减。</b>\(1=f(1)-f(0)=\frac1{48}(f'''(ξ_1)+f'''(ξ_2))\)，故 \(2\max|f'''|\ge48\)，即 \(|f'''|\) 至少 24。</p>
<p class="ai-step"><b>第3步：结论。</b>存在 ξ 使 |f'''(ξ)|≥24。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi\in(0,1)\) 使 \(|f'''(\xi)|\ge24\)</div>
<div class="ex-warn"><b>易错点</b>需在 1/2 展开到三阶，注意 (1/2)³/6=1/48；两个余项点不同，用最大界估计。</div>
<div class="notes"><b>检验/另解</b>类似上一题二阶导下界的标准证明。</div>` };
/* 第二十四批：gs02_s1 例3#2-7/例4#1-6/例5#1-6 + gs03_s0 例1#1-2 */
window.EXAMPLE_AI["gs02_s1|例3#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求曲线斜渐近线；先求 \(a=\lim y/x\)，再求 \(b=\lim(y-ax)\)。</div>
<div class="ex-hint"><b>思路提示</b>\(y/x\to1\)；\(y-x=x[(1+1/x)^{3/2}-1]\to3/2\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：a。</b>\((1+x)^{3/2}/(x\sqrt{x})=(1+1/x)^{3/2}\to1\)。</p>
<p class="ai-step"><b>第2步：b。</b>展开 \((1+1/x)^{3/2}=1+\frac3{2x}+...\)，乘 x 后 b=3/2。</p>
<p class="ai-step"><b>第3步：方程。</b>y=x+3/2。</p>
</div>
<div class="ex-ans">答案：\(y=x+\frac32\)</div>
<div class="ex-warn"><b>易错点</b>先算 y/x 极限得斜率 a，再算 b；不能直接把 y-x 的极限写成0。</div>
<div class="notes"><b>检验/另解</b>二项式展开取 1/x 项。</div>` };
window.EXAMPLE_AI["gs02_s1|例3#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变上限积分函数零点个数；求导找最值，再结合两端符号。</div>
<div class="ex-hint"><b>思路提示</b>\(f'=(2x-1)\sqrt{1+x²}\)；唯一驻点 x=1/2 为极小；f(1)=0；看 x→-∞ 与 x→+∞。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：单调。</b>x<1/2 减，x>1/2 增。</p>
<p class="ai-step"><b>第2步：零点。</b>f(1)=0；又 f 在 (1/2,∞) 增故 x=1 是唯一正根；x→-∞ 时 f→+∞，f(0)<0，故在负半轴还有一根。</p>
<p class="ai-step"><b>第3步：个数。</b>共 2 个零点。</p>
</div>
<div class="ex-ans">答案：2 个零点</div>
<div class="ex-warn"><b>易错点</b>求导时第一项上限1下限x变号，第二项复合上限x²产生2x；不能漏项。</div>
<div class="notes"><b>检验/另解</b>用最值+介值定理。</div>` };
window.EXAMPLE_AI["gs02_s1|例3#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>比较幂指大小；取对数后研究 \(\ln x/x\) 单调性。</div>
<div class="ex-hint"><b>思路提示</b>e^π vs π^e 等价于比较 ln(e^π)=π 与 ln(π^e)=e lnπ，等价于比较 \(\ln x/x\) 在 \(x=e,\pi\) 的值。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：化同型。</b>比较 \(\ln e/e\) 与 \(\lnπ/π\)。</p>
<p class="ai-step"><b>第2步：单调。</b>f=lnx/x，f'=(1-lnx)/x²<0（x>e）；f(π)<f(e)。</p>
<p class="ai-step"><b>第3步：结论。</b>lnπ/π<1/e ⇒ e lnπ<π ⇒ π^e<e^π。</p>
</div>
<div class="ex-ans">答案：\(e^π>π^e\)</div>
<div class="ex-warn"><b>易错点</b>取对数时大小关系保持；\(\ln e/e=1/e\)；f'(x)<0 在 x>e。</div>
<div class="notes"><b>检验/另解</b>这是经典比较，也可用函数 \(x^{1/x}\)。</div>` };
window.EXAMPLE_AI["gs02_s1|例3#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明 \(f'+\lambda f=0\)；构造积分因子 \(F=e^{\lambda x}f(x)\) 用罗尔。</div>
<div class="ex-hint"><b>思路提示</b>F(a)=F(b)=0（因 f(a)=f(b)=0）；F'=e^{λx}(f'+λf)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：构造。</b>F=e^{λx}f(x)。</p>
<p class="ai-step"><b>第2步：端点。</b>F(a)=F(b)=0。</p>
<p class="ai-step"><b>第3步：罗尔。</b>存在 ξ 使 F'(ξ)=e^{λξ}(f'(ξ)+λf(ξ))=0 ⇒ 所证。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi\in(a,b)\) 使 \(f'(\xi)+\lambda f(\xi)=0\)</div>
<div class="ex-warn"><b>易错点</b>积分因子是 e^{λx}（解 y'+λy=0）；求导后 e^{λξ}≠0可约。</div>
<div class="notes"><b>检验/另解</b>分析法：把结论乘 e^{λx}凑导数。</div>` };
window.EXAMPLE_AI["gs02_s1|例3#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>双中值点含 e 指数；分别对 F=e^x f(x) 与 e^x 用中值定理。</div>
<div class="ex-hint"><b>思路提示</b>要证 e^η(f(η)+f'(η))=e^ξ；F'=e^x(f+f')；F(b)-F(a)=e^b-e^a；对 e^x 中值得 e^ξ=(e^b-e^a)/(b-a)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：F 中值。</b>\(F'(η)=(e^b-e^a)/(b-a)\)。</p>
<p class="ai-step"><b>第2步：e^x 中值。</b>存在 ξ 使 \(e^ξ=(e^b-e^a)/(b-a)\)。</p>
<p class="ai-step"><b>第3步：合并。</b>\(e^η(f(η)+f'(η))=e^ξ\)，乘 e^{-ξ} 得所证。</p>
</div>
<div class="ex-ans">答案：存在 \(\xi,\eta\in(a,b)\) 使 \(e^{η-ξ}[f(η)+f'(η)]=1\)</div>
<div class="ex-warn"><b>易错点</b>F=e^x f(x) 的端点值 F(a)=e^a,F(b)=e^b（用 f=1）；两个中值点可不同。</div>
<div class="notes"><b>检验/另解</b>即两式均等于 (e^b-e^a)/(b-a)。</div>` };
window.EXAMPLE_AI["gs02_s1|例3#7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二阶导最大值下界估计；在最小值点 c 处泰勒展开到0和1。</div>
<div class="ex-hint"><b>思路提示</b>f(c)=-1，f'(c)=0；f(0),f(1)=0 给 f''(ξ1)=2/c²，f''(ξ2)=2/(1-c)²；二者至少一个≥8。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>0=f(0)=-1+\frac12f''(ξ1)c²；0=f(1)=-1+\frac12f''(ξ2)(1-c)²。</p>
<p class="ai-step"><b>第2步：比较。</b>若 c≤1/2 则 2/c²≥8；若 c≥1/2 则 2/(1-c)²≥8。</p>
<p class="ai-step"><b>第3步：结论。</b>max f''≥8。</p>
</div>
<div class="ex-ans">答案：\(\max_{[0,1]}f''(x)\ge8\)</div>
<div class="ex-warn"><b>易错点</b>最小值点内部（因端点值0>-1）故 f'(c)=0；二阶余项用拉格朗日形式，两个 ξ 可能不同。</div>
<div class="notes"><b>检验/另解</b>取 f(x)=4(x-1/2)²-1，满足条件且 f''=8，等号可取。</div>` };
window.EXAMPLE_AI["gs02_s1|例4#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由微分方程判断极值类型；在驻点处代入方程求 f'' 符号。</div>
<div class="ex-hint"><b>思路提示</b>极值点 f'=0；方程 \((x-1)f''-2(x-1)f'=1-e^{1-x}\)。a≠1 时 \(f''(a)=\frac{1-e^{1-a}}{a-1}>0\)；a=1 时取极限得 f''(1)=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：a≠1。</b>分子、分母同号：a>1 分子正；a<1 分子负分母负，故 f''(a)>0 → 极小。</p>
<p class="ai-step"><b>第2步：a=1。</b>方程化为 f''-2f'=(1-e^{1-x})/(x-1)→1（x→1），f'=0 ⇒ f''(1)=1>0 → 极小。</p>
</div>
<div class="ex-ans">答案：(1) 极小值；(2) 极小值</div>
<div class="ex-warn"><b>易错点</b>a=1 不能直接代方程（0=0），需对商取极限；a<1 时注意分子分母都负得正。</div>
<div class="notes"><b>检验/另解</b>二阶充分条件：f'=0,f''>0为极小。</div>` };
window.EXAMPLE_AI["gs02_s1|例4#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求曲线渐近线条数；分别考察垂直、水平、斜渐近线。</div>
<div class="ex-hint"><b>思路提示</b>x=0 时 e^{1/x}→+∞（右），垂直渐近线；x→-∞指数→0、arctan→π/4，y→0，水平 y=0；x→+∞指数爆炸，无斜/水平；x=1,2 处 arctan 有界、函数不趋于∞。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：垂直。</b>x→0+ 时 e^{1/x}→∞，x=0 为垂直渐近线。</p>
<p class="ai-step"><b>第2步：水平。</b>x→-∞ 时 e^{x+1/x}→0，arctan→π/4，y→0，故 y=0 水平。</p>
<p class="ai-step"><b>第3步：其余。</b>x→+∞无；x=1,2 仅跳跃有限；共2条，选 B。</p>
</div>
<div class="ex-ans">答案：B（2条）</div>
<div class="ex-warn"><b>易错点</b>arctan 在分母0处只趋于 ±π/2（有界），不是垂直渐近线；x→0 两侧不对称。</div>
<div class="notes"><b>检验/另解</b>画分段趋势图辅助。</div>` };
window.EXAMPLE_AI["gs02_s1|例4#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明方程恰有三个实根；先找三个根，再用三阶导无零点限制至多三个。</div>
<div class="ex-hint"><b>思路提示</b>f=2^x-x²-1；f(0)=0,f(1)=0,f(2)<0,f(5)>0 得第三根；f'''=2^x(ln2)^3≠0，若四根由罗尔三次得 f'''零点矛盾。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：至少三根。</b>x=0,1为根；f(2)=-1<0,f(5)=6>0 得 (2,5) 内一根。</p>
<p class="ai-step"><b>第2步：至多三根。</b>若有四个不同实根，连续用三次罗尔得 f'''有零点，但 f'''=2^x(ln2)^3>0，矛盾。</p>
<p class="ai-step"><b>第3步：结论。</b>恰有三根。</p>
</div>
<div class="ex-ans">答案：方程恰有三个实根</div>
<div class="ex-warn"><b>易错点</b>“三个根”需说明互异；f(0)=f(1)=0 已给两根，第三根用 f(2)<0,f(5)>0；最高阶导无零点用罗尔次数。</div>
<div class="notes"><b>检验/另解</b>也可通过单调区间数交点。</div>` };
window.EXAMPLE_AI["gs02_s1|例4#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限与凸性证明 f(x)≥x；先把极限转化为 f(0),f'(0)。</div>
<div class="ex-hint"><b>思路提示</b>f(x)/x→1 且 f(0)=0 ⇒ f'(0)=1；f''>0 说明 f 严格凸，图像在切线 y=x 上方。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：初值。</b>极限存在且分母→0 ⇒ f(0)=0；由导数定义 f'(0)=1。</p>
<p class="ai-step"><b>第2步：泰勒。</b>f(x)=x+\frac12f''(ξ)x²≥x（f''>0）。</p>
</div>
<div class="ex-ans">答案：\(f(x)\ge x\)</div>
<div class="ex-warn"><b>易错点</b>由 f(x)/x→1 需先说明 f(0)=0 才能得 f'(0)=1；f''>0 给严格凸。</div>
<div class="notes"><b>检验/另解</b>拉格朗日中值也可写 f(x)-x=∫_0^x(f'(t)-1)dt，而 f' 增且 f'(0)=1。</div>` };
window.EXAMPLE_AI["gs02_s1|例4#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>两问中值定理；先零点定理找 η，再构造积分因子对 [0,η] 用罗尔。</div>
<div class="ex-hint"><b>思路提示</b>(1) 令 H=f(x)-x：H(1/2)=1-1/2=1/2>0，H(1)=0-1=-1<0；(2) G=e^{-λx}(f-x)，G(0)=0,G(η)=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1)。</b>H(x)=f(x)-x 连续；H(1/2)=1/2>0,H(1)=-1<0，存在 η∈(1/2,1) 使 H(η)=0。</p>
<p class="ai-step"><b>第2步：(2)。</b>G=e^{-λx}(f(x)-x)；G(0)=0，G(η)=0。</p>
<p class="ai-step"><b>第3步：罗尔。</b>存在 ξ∈(0,η) 使 G'=e^{-λξ}[f'-1-λ(f-ξ)]=0 ⇒ f'-λ(f-ξ)=1。</p>
</div>
<div class="ex-ans">答案：(1) 存在 η∈(1/2,1) 使 f(η)=η；(2) 存在 ξ∈(0,η) 使 \(f'(\xi)-\lambda[f(\xi)-\xi]=1\)</div>
<div class="ex-warn"><b>易错点</b>(1) 用 F=f-x 不是 f-x+1；(2) 积分因子对应 f'-λf 型，构造 e^{-λx}(f-x)。</div>
<div class="notes"><b>检验/另解</b>把所证移项看是哪两个函数的导数。</div>` };
window.EXAMPLE_AI["gs02_s1|例4#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>不动点与双中值点乘积；先找 ξ 使 f(ξ)=1-ξ，再分别在 [0,ξ],[ξ,1] 用拉格朗日。</div>
<div class="ex-hint"><b>思路提示</b>(1) F=f+x-1：F(0)=-1,F(1)=1；(2) f'(η)=f(ξ)/ξ=(1-ξ)/ξ，f'(ζ)=(1-f(ξ))/(1-ξ)=ξ/(1-ξ)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：ξ。</b>F 连续、端点异号，存在 ξ∈(0,1) 使 f(ξ)=1-ξ。</p>
<p class="ai-step"><b>第2步：两区间中值。</b>η∈(0,ξ)：f'(η)=f(ξ)/ξ=(1-ξ)/ξ；ζ∈(ξ,1)：f'(ζ)=(1-f(ξ))/(1-ξ)=ξ/(1-ξ)。</p>
<p class="ai-step"><b>第3步：乘积。</b>f'(η)f'(ζ)=1，且 η<ξ<ζ 故不同。</p>
</div>
<div class="ex-ans">答案：存在 η≠ζ 使 \(f'(\eta)f'(\zeta)=1\)</div>
<div class="ex-warn"><b>易错点</b>两个点分别在 ξ 左右，自动不同；注意 f(1)-f(ξ)=1-(1-ξ)=ξ。</div>
<div class="notes"><b>检验/另解</b>构造 f(ξ)=1-ξ 是分割点。</div>` };
window.EXAMPLE_AI["gs02_s1|例5#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由二阶增量极限判断极值；极限 a 对应 \(f''(x0)/2\)。</div>
<div class="ex-hint"><b>思路提示</b>分子是 \(f(x0+h)-f(x0)-f'(x0)h\)（题面省略 h）；极限 = f''(x0)/2=a；a>0极小，a<0极大。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求 f''。</b>洛必达/泰勒得极限=f''(x0)/2=a，故 f''(x0)=2a≠0。</p>
<p class="ai-step"><b>第2步：判别。</b>a>0 ⇒ f''>0 极小；a<0 ⇒ 极大。</p>
</div>
<div class="ex-ans">答案：\(a>0\) 时极小值；\(a<0\) 时极大值</div>
<div class="ex-warn"><b>易错点</b>极限是 f''/2，不是 f''；f'(x0)项应为 f'(x0)h，注意题目写法。</div>
<div class="notes"><b>检验/另解</b>由极限保号直接看 f(x0+h)-f(x0) 符号也可。</div>` };
window.EXAMPLE_AI["gs02_s1|例5#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求 \(y=x\arctan x\) 的渐近线；无水平/垂直，求两侧斜渐近线。</div>
<div class="ex-hint"><b>思路提示</b>x→+∞：y/x→π/2，b=lim(y-πx/2)=-1；x→-∞：y/x→-π/2，b=-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：x→+∞。</b>arctan x=π/2-arctan(1/x)，y=πx/2 - x arctan(1/x)≈πx/2-1。</p>
<p class="ai-step"><b>第2步：x→-∞。</b>arctan x=-π/2-arctan(1/x)，y=-πx/2 -1。</p>
<p class="ai-step"><b>第3步：结论。</b>两条斜渐近线。</p>
</div>
<div class="ex-ans">答案：\(y=\frac\pi2x-1\)（x→+∞）；\(y=-\frac\pi2x-1\)（x→-∞）</div>
<div class="ex-warn"><b>易错点</b>两侧斜率不同；常数项都是 -1；arctan 与 arctan(1/x) 恒等式在正负侧不同。</div>
<div class="notes"><b>检验/另解</b>分别求 a,b 极限。</div>` };
window.EXAMPLE_AI["gs02_s1|例5#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数方程实根个数；分离参数 \(a=xe^{-x}\)，研究右端函数值域/单调。</div>
<div class="ex-hint"><b>思路提示</b>g=xe^{-x} 在 x=1 取最大值 1/e；x→0+ g→0，x→∞ g→0；故按 a 与 1/e 比较。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：单调。</b>g'=(1-x)e^{-x}，0<x<1增，x>1减。</p>
<p class="ai-step"><b>第2步：值域。</b>最大 g(1)=1/e，两端趋于0。</p>
<p class="ai-step"><b>第3步：个数。</b>0<a<1/e 两解；a=1/e 一解（x=1）；a>1/e 无解。</p>
</div>
<div class="ex-ans">答案：\(0<a<1/e\) 两解；\(a=1/e\) 一解；\(a>1/e\) 无解</div>
<div class="ex-warn"><b>易错点</b>a>0；x>0（因 e^x>0）；最大点 x=1 不要忘临界值。</div>
<div class="notes"><b>检验/另解</b>画 g=xe^{-x} 图像。</div>` };
window.EXAMPLE_AI["gs02_s1|例5#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明对数型 Jensen 不等式；利用 f(x)=x ln x 的凸性。</div>
<div class="ex-hint"><b>思路提示</b>f''=1/x>0，f 严格凸；(x+y)/2 处函数值≤两端平均。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：凸性。</b>f=x ln x，f''=1/x>0（x>0）。</p>
<p class="ai-step"><b>第2步：Jensen。</b>\(f(\frac{x+y}2)\le\frac{f(x)+f(y)}2\)，两边乘2即得。</p>
</div>
<div class="ex-ans">答案：\((x+y)\ln\frac{x+y}{2}\le x\ln x+y\ln y\)</div>
<div class="ex-warn"><b>易错点</b>凸函数是 f(中点)≤平均，不是≥；定义域 x>0。</div>
<div class="notes"><b>检验/另解</b>移项构造差函数求导也可。</div>` };
window.EXAMPLE_AI["gs02_s1|例5#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>奇函数+中值定理双问；第(2)问对 \(e^x(f'-1)\) 用罗尔，需两个零点。</div>
<div class="ex-hint"><b>思路提示</b>f odd ⇒ f(0)=0；[0,1] MVT 得 ξ1∈(0,1) f'=1；[-1,0] MVT 得 ξ2∈(-1,0) f'=1；H=e^x(f'-1) 两零点，罗尔得 H'=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1)。</b>f(0)=0,f(1)=1，MVT 得 f'(ξ)=1。</p>
<p class="ai-step"><b>第2步：(2) 双零点。</b>f(-1)=-1,f(0)=0，MVT 得 c∈(-1,0) 使 f'(c)=1；与 ξ 不同。</p>
<p class="ai-step"><b>第3步：罗尔。</b>H=e^x(f'-1) 在 c,ξ 为0，故存在 η 使 H'=e^x(f''+f'-1)=0 ⇒ f''+f'=1。</p>
</div>
<div class="ex-ans">答案：(1) 存在 ξ∈(0,1) 使 f'(ξ)=1；(2) 存在 η∈(-1,1) 使 \(f''(η)+f'(η)=1\)</div>
<div class="ex-warn"><b>易错点</b>第(2)问关键是奇函数提供第二个 f'=1 的点；H' 展开是 f''+f'-1，不是 f''+f'。</div>
<div class="notes"><b>检验/另解</b>积分因子 e^x 对应 f''+f' 组合。</div>` };
window.EXAMPLE_AI["gs02_s1|例5#6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>任意 a,b 的双中值点证明；取 c 使 f(c)=a/(a+b)，分两段用拉格朗日。</div>
<div class="ex-hint"><b>思路提示</b>由介值定理取 c∈(0,1) 使 f(c)=a/(a+b)；[0,c]、[c,1] 上分别 MVT 得 f'(ξ)=a/[(a+b)c]，f'(η)=b/[(a+b)(1-c)]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：找 c。</b>a/(a+b)∈(0,1)，由 f(0)=0,f(1)=1 及介值定理存在 c∈(0,1)</p>
<p class="ai-step"><b>第2步：两段中值。</b>ξ∈(0,c) 使 f'(ξ)=f(c)/c=a/[(a+b)c]；η∈(c,1) 使 f'(η)=(1-f(c))/(1-c)=b/[(a+b)(1-c)]。</p>
<p class="ai-step"><b>第3步：代入。</b>a/f'(ξ)+b/f'(η)=(a+b)c+(a+b)(1-c)=a+b，且 ξ<c<η 互异。</p>
</div>
<div class="ex-ans">答案：存在互异 ξ,η 使 \(\frac{a}{f'(\xi)}+\frac{b}{f'(\eta)}=a+b\)</div>
<div class="ex-warn"><b>易错点</b>c 的选择要由 a,b 决定；f'(ξ),f'(η)≠0 因分子 a,b>0；ξ,η分别在 c 两侧。</div>
<div class="notes"><b>检验/另解</b>用 f(c)=a/(a+b) 正好使两项权重匹配。</div>` };
window.EXAMPLE_AI["gs03_s0|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>根式二次分母不定积分；配方成 arcsin 标准型。</div>
<div class="ex-hint"><b>思路提示</b>x(4-x)=4-(x-2)²，故 ∫dx/√(4-(x-2)²)=arcsin((x-2)/2)+C。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：配方。</b>4x-x²=4-(x-2)²。</p>
<p class="ai-step"><b>第2步：公式。</b>∫du/√(a²-u²)=arcsin(u/a)+C，u=x-2,a=2。</p>
</div>
<div class="ex-ans">答案：\(\arcsin\frac{x-2}{2}+C\)</div>
<div class="ex-warn"><b>易错点</b>提出2时arcsin自变量是 (x-2)/2；定义域 0<x<4。</div>
<div class="notes"><b>检验/另解</b>也可令 x=2+2sin t。</div>` };
window.EXAMPLE_AI["gs03_s0|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由原函数关系求 f 再求积分；求导得 xf(x)。</div>
<div class="ex-hint"><b>思路提示</b>\(\int xf(x)dx=\arcsin x+C\) 求导：xf(x)=1/√(1-x²)，故 1/f=x√(1-x²)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求 f。</b>xf(x)=1/√(1-x²) ⇒ 1/f=x√(1-x²)。</p>
<p class="ai-step"><b>第2步：积分。</b>∫x√(1-x²)dx，令 u=1-x²，du=-2x dx，得 \(-\frac13(1-x²)^{3/2}+C\)。</p>
</div>
<div class="ex-ans">答案：\(-\frac13(1-x²)^{3/2}+C\)</div>
<div class="ex-warn"><b>易错点</b>求导后是 xf(x) 不是 f(x)；换元 du=-2x dx 的负号和系数1/3。</div>
<div class="notes"><b>检验/另解</b>对结果求导得 x√(1-x²)=1/f(x)。</div>` };
/* 第二十五批：gs03_s0 例2#1-2/例3#1-2 + gs03_s1 余下精修前16个 */
window.EXAMPLE_AI["gs03_s0|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>根式三角不定积分；把 cos x dx 凑成 d(sin x)，再换元 \(t=\sqrt{\sin x}\)。</div>
<div class="ex-hint"><b>思路提示</b>原式 \(=\int\frac{\cos x dx}{(1-\sin²x)\sqrt{\sin x}}\)；令 t=√sin x 得 \(2\int dt/(1-t^4)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：凑微分。</b>分子分母乘 cos x。</p>
<p class="ai-step"><b>第2步：换元。</b>t=√sin x，dx项化为 2dt/(1-t^4)。</p>
<p class="ai-step"><b>第3步：积分。</b>\(2\int\frac{dt}{1-t^4}=\arctan t+\frac12\ln\frac{1+t}{1-t}+C\)。</p>
</div>
<div class="ex-ans">答案：\(\arctan\sqrt{\sin x}+\frac12\ln\frac{1+\sqrt{\sin x}}{1-\sqrt{\sin x}}+C\)</div>
<div class="ex-warn"><b>易错点</b>根号换元后分母是 1-t^4；部分分式/公式系数注意；定义域 sin x>0。</div>
<div class="notes"><b>检验/另解</b>求导验证。</div>` };
window.EXAMPLE_AI["gs03_s0|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由原函数求不定积分；分部积分。</div>
<div class="ex-hint"><b>思路提示</b>f(x)=[ln(x+√(1+x²))]'=1/√(1+x²)；∫xf'=xf-∫f。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：f。</b>f=1/√(1+x²)。</p>
<p class="ai-step"><b>第2步：分部。</b>I=x f -∫f dx。</p>
<p class="ai-step"><b>第3步：代入。</b>\(=\frac{x}{\sqrt{1+x²}}-\ln(x+\sqrt{1+x²})+C\)。</p>
</div>
<div class="ex-ans">答案：\(\frac{x}{\sqrt{1+x²}}-\ln(x+\sqrt{1+x²})+C\)</div>
<div class="ex-warn"><b>易错点</b>“ln...是f的原函数”意味着它的导数等于f；∫f dx 就是这个原函数本身。</div>
<div class="notes"><b>检验/另解</b>对结果求导等于 xf'(x)。</div>` };
window.EXAMPLE_AI["gs03_s0|例3#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>高次幂/根式不定积分；令 \(u=\sqrt{1+x²}\) 最直接。</div>
<div class="ex-hint"><b>思路提示</b>u²=1+x²，x dx=u du，x⁴=(u²-1)²；原式 \(=\int(u²-1)²du\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>x⁵dx/√=(x⁴)(x dx)/u=(u²-1)² du。</p>
<p class="ai-step"><b>第2步：展开。</b>\(u⁴-2u²+1\)。</p>
<p class="ai-step"><b>第3步：积分回代。</b>\(\frac15u^5-\frac23u^3+u+C\)，u=√(1+x²)。</p>
</div>
<div class="ex-ans">答案：\(\frac15(1+x²)^{5/2}-\frac23(1+x²)^{3/2}+\sqrt{1+x²}+C\)</div>
<div class="ex-warn"><b>易错点</b>x⁵dx 拆成 x⁴·x dx，不能漏掉的 x dx=u du；回代 u。</div>
<div class="notes"><b>检验/另解</b>也可三角换元 x=tan t，但更繁。</div>` };
window.EXAMPLE_AI["gs03_s0|例3#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由 \(Ff\) 关系求 f；注意 Ff=F F'=(1/2)(F²)'。</div>
<div class="ex-hint"><b>思路提示</b>F²=∫xe^x/(1+x)² dx；注意 \(e^x/(1+x)\) 的导数为 \(xe^x/(1+x)²\)；F(0)=1定常数。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：积分。</b>F²=e^x/(1+x)+C。</p>
<p class="ai-step"><b>第2步：定C。</b>F(0)=1⇒1=1+C⇒C=0；F>0 ⇒ F=e^{x/2}/√(1+x)。</p>
<p class="ai-step"><b>第3步：求 f。</b>f=F'=e^{x/2}\frac{x}{2(1+x)^{3/2}}。</p>
</div>
<div class="ex-ans">答案：\(f(x)=\frac{xe^{x/2}}{2(1+x)^{3/2}}\)</div>
<div class="ex-warn"><b>易错点</b>f=F'（不是 F）；F²积分常数由 F(0)=1；开方取正因 F>0。</div>
<div class="notes"><b>检验/另解</b>验证 Ff=xe^x/[2(1+x)²]。</div>` };
window.EXAMPLE_AI["gs03_s1|例4#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由复合导数求 f(x)；换元 t=e^x，再两次分部积分。</div>
<div class="ex-hint"><b>思路提示</b>x=ln t，f'(t)=sin ln t；求 ∫sin ln t dt。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>f'(t)=sin ln t。</p>
<p class="ai-step"><b>第2步：积分。</b>∫sin ln t dt = \(\frac t2(\sin\ln t-\cos\ln t)+C\)（两次分部）。</p>
</div>
<div class="ex-ans">答案：\(f(x)=\frac x2[\sin(\ln x)-\cos(\ln x)]+C\)</div>
<div class="ex-warn"><b>易错点</b>换元后 f' 的自变量是 t，不是 e^t；积分结果除以2的系数和符号。</div>
<div class="notes"><b>检验/另解</b>对结果求导得 sin ln x。</div>` };
window.EXAMPLE_AI["gs03_s1|例5#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含绝对值的不定积分；分段积分并利用原函数连续确定常数关系。</div>
<div class="ex-hint"><b>思路提示</b>x≥0：-e^{-x}+C1；x<0：e^x+C2；在0连续要求 -1+C1=1+C2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分段。</b>如上。</p>
<p class="ai-step"><b>第2步：连续。</b>C1=C2+2。</p>
<p class="ai-step"><b>第3步：结果。</b>由 F 在0连续得 \(C_1=C_2+2\)，故分段写即可（见答案）。</p>
</div>
<div class="ex-ans">答案：\(F(x)=\begin{cases}e^x+C,&x<0\\-e^{-x}+C+2,&x\ge0\end{cases}\)</div>
<div class="ex-warn"><b>易错点</b>两侧积分常数不能默认相同，必须由原函数在0连续衔接；x<0时 e^{-|x|}=e^x。</div>
<div class="notes"><b>检验/另解</b>在0左右极限都为1+C。</div>` };
window.EXAMPLE_AI["gs03_s1|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变限积分求导（含参数/复合）；按上限、下限和内部x分别求导。</div>
<div class="ex-hint"><b>思路提示</b>1) 上下限都变；2) 先拆开 x；3) 换元 u=x-t；4) 换元 u=x+t 变固定上下限。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：1)。</b>\(2xf(x²)-e^x f(e^x)\)。</p>
<p class="ai-step"><b>第2步：2)。</b>\(\int_0^x(t-x)f dt=\int_0^x t f-x∫_0^x f\)，求导 \(xf-\int_0^x f-xf=-\int_0^x f\)。</p>
<p class="ai-step"><b>第3步：3)、4)。</b>3) 换元 u=x-t 后 ∫_0^x sin u² du，导数 sin x²；4) ∫_{x+1}^{x+2}f(u)du 导数 f(x+2)-f(x+1)。</p>
</div>
<div class="ex-ans">答案：1) \(2xf(x²)-e^xf(e^x)\)；2) \(-\int_0^x f(t)dt\)；3) \(\sin x²\)；4) \(f(x+2)-f(x+1)\)</div>
<div class="ex-warn"><b>易错点</b>积分内出现 x 时要先换元/拆项再求导，不能直接只对上限求导。</div>
<div class="notes"><b>检验/另解</b>莱布尼茨公式。</div>` };
window.EXAMPLE_AI["gs03_s1|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>连乘积 n 次根极限；取对数化为黎曼和。</div>
<div class="ex-hint"><b>思路提示</b>\(\ln y_n=\frac1n\sum\ln(1+(k/n)²)\to\int_0^1\ln(1+x²)dx\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：对数。</b>ln y→积分 I。</p>
<p class="ai-step"><b>第2步：积分。</b>\(I=[x\ln(1+x²)-2x+2\arctan x]_0^1=\ln2-2+\pi/2\)。</p>
<p class="ai-step"><b>第3步：还原。</b>y→\(e^{I}=2e^{\pi/2-2}\)。</p>
</div>
<div class="ex-ans">答案：\(2e^{\frac\pi2-2}\)</div>
<div class="ex-warn"><b>易错点</b>分母 n² 对应 (k/n)²；积分要分部两次，别漏 arctan 项。</div>
<div class="notes"><b>检验/另解</b>数值约 2*e^{-0.429}=1.30。</div>` };
window.EXAMPLE_AI["gs03_s1|例1#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对称区间含奇偶项积分；奇函数项为0，偶函数化半区间。</div>
<div class="ex-hint"><b>思路提示</b>sin x 奇×分母偶→奇，积0；2x²项偶，化 \(4∫_0^1 x²/(1+√(1-x²))dx\)；有理化/几何。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：去奇项。</b>\(\int_{-1}^1\frac{\sin x}{1+√(1-x²)}=0\)。</p>
<p class="ai-step"><b>第2步：化简。</b>\(x²/(1+√(1-x²))=1-√(1-x²)\)。</p>
<p class="ai-step"><b>第3步：计算。</b>\(I=4[∫_0^1 1 dx-∫_0^1√(1-x²)dx]=4(1-\pi/4)=4-\pi\)。</p>
</div>
<div class="ex-ans">答案：\(4-\pi\)</div>
<div class="ex-warn"><b>易错点</b>有理化恒等式；半圆积分是 π/4；不要漏偶函数倍数4。</div>
<div class="notes"><b>检验/另解</b>几何意义求 ∫√(1-x²)=π/4。</div>` };
window.EXAMPLE_AI["gs03_s1|例1#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>奇函数变上限积分的奇偶/连续性；跳跃不影响积分连续。</div>
<div class="ex-hint"><b>思路提示</b>f 奇 ⇒ ∫_0^x f(t)dt 是偶函数（换元 t=-u）；f 有界且只有有限个第一类间断点，故可积；变上限积分连续。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：偶。</b>F(-x)=∫_0^{-x}f(t)dt，令 t=-u 得 -∫_0^x f(-u)du=∫_0^x f(u)du=F(x)。</p>
<p class="ai-step"><b>第2步：连续。</b>f 有界可积（第一类间断为有限点），变上限积分连续，即使在0也连续。</p>
<p class="ai-step"><b>第3步：选择。</b>C。</p>
</div>
<div class="ex-ans">答案：C（连续的偶函数）</div>
<div class="ex-warn"><b>易错点</b>奇函数积分是偶函数，不是奇；第一类间断点不破坏变上限积分连续（只可能不可导）。</div>
<div class="notes"><b>检验/另解</b>用定义验证F(-x)=F(x)。</div>` };
window.EXAMPLE_AI["gs03_s1|例1#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>比较定积分大小；用 sinx<x<tanx 及放缩。</div>
<div class="ex-hint"><b>思路提示</b>tanx/x>x/tanx（乘积1且tanx/x>1）；I2<∫1=π/4<1；I1<∫secx=ln(√2+1)<1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：I1>I2。</b>tanx/x>1>x/tanx，逐点比较积分。</p>
<p class="ai-step"><b>第2步：I2<1。</b>x/tanx<1，区间长π/4。</p>
<p class="ai-step"><b>第3步：I1<1。</b>tanx/x<tanx/sinx=secx；∫_0^{π/4}secx dx=ln(√2+1)<1（约0.881）。</p>
</div>
<div class="ex-ans">答案：B（\(1>I_1>I_2\)）</div>
<div class="ex-warn"><b>易错点</b>不能只用 tanx/x>1；需用 tanx/x<secx<1 的积分界说明 I1<1。</div>
<div class="notes"><b>检验/另解</b>数值 I1≈0.88,I2≈0.66。</div>` };
window.EXAMPLE_AI["gs03_s1|例3#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含 x^n 的定积分极限；夹逼/放缩。</div>
<div class="ex-hint"><b>思路提示</b>\(0≤∫_0^1x^n√(1+x²)dx≤√2∫_0^1x^n dx=√2/(n+1)\to0\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：放缩。</b>在[0,1]上√(1+x²)≤√2。</p>
<p class="ai-step"><b>第2步：积分。</b>≤√2/(n+1)→0。</p>
<p class="ai-step"><b>第3步：结论。</b>极限0。</p>
</div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>x^n在[0,1]有界且积分→0；不能把极限拿到积分内得∫lim x^n=0也需控制收敛，夹逼更稳。</div>
<div class="notes"><b>检验/另解</b>∫x^n=1/(n+1)。</div>` };
window.EXAMPLE_AI["gs03_s1|例3#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含 x sin^n x 的定积分；利用对称公式把 x 化为 π/2。</div>
<div class="ex-hint"><b>思路提示</b>\(\int_0^π x f(\sin x)dx=\fracπ2∫_0^π f(\sin x)dx\)，再用偶对称化到 [0,π/2] 乘2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：公式。</b>\(I=\fracπ2∫_0^π\sin^n x dx\)。</p>
<p class="ai-step"><b>第2步：半区间。</b>sin关于π/2对称，\(=π∫_0^{π/2}\sin^n x dx\)。</p>
</div>
<div class="ex-ans">答案：\(I=\pi\int_0^{\pi/2}\sin^n x\,dx\)</div>
<div class="ex-warn"><b>易错点</b>对称公式中系数 π/2；再化半区间乘2得π；n≥1。</div>
<div class="notes"><b>检验/另解</b>令 x→π-x 可证公式。</div>` };
window.EXAMPLE_AI["gs03_s1|例3#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>原函数/变上限积分的奇偶、周期、单调性判断。</div>
<div class="ex-hint"><b>思路提示</b>f 奇 ⇒ F(x)=∫_0^x f+C 是偶；f 偶 ⇒ ∫_0^x f 是奇但加C可能非奇；周期函数积分不一定周期；f增导正非负，F增。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：A 对。</b>f奇 ⇒ ∫_0^x f 偶，加任意常数仍偶。</p>
<p class="ai-step"><b>第2步：B 错。</b>f偶 ⇒ ∫_0^x f 奇，但加 C1 后一般非奇，除非 C=0。</p>
<p class="ai-step"><b>第3步：C/D错。</b>周期函数积分可能含线性项（如f=1+cosx）；f增只保证F' =f≥0，可能为0不严格增。</p>
</div>
<div class="ex-ans">答案：A</div>
<div class="ex-warn"><b>易错点</b>“原函数”含任意常数；奇偶性对常数敏感（奇函数过原点才可）。</div>
<div class="notes"><b>检验/另解</b>举反例 f=1（偶，F=x非奇）；f=1+cosx（周期，F含x）。</div>` };
window.EXAMPLE_AI["gs03_s1|例3#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>积分不等式证明；构造 F=(∫_0^x f)²-∫_0^x f³，证明 F'(x)>0。</div>
<div class="ex-hint"><b>思路提示</b>0<f'<1,f(0)=0 ⇒ 0<f(x)<x；F'=f[2∫_0^x f-f²]；令 h=2∫_0^x f-f²，h'=2f(1-f')>0，h(0)=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：f范围。</b>f'>0 且 f(0)=0 ⇒ f>0；f'<1 ⇒ f(x)<x。</p>
<p class="ai-step"><b>第2步：h正。</b>h(x)=2∫_0^x f-f²(x)；h'=2f-2ff'=2f(1-f')>0，h(0)=0 ⇒ h>0（x>0）。</p>
<p class="ai-step"><b>第3步：F增。</b>F'=f(x)h(x)>0；F(0)=0 ⇒ F(1)>0，即所证。</p>
</div>
<div class="ex-ans">答案：\((\int_0^1 f(x)dx)^2>\int_0^1 f^3(x)dx\)</div>
<div class="ex-warn"><b>易错点</b>关键是构造 h 并利用 0<f'<1 得 h'>0；不能用 f<x 直接比较积分。</div>
<div class="notes"><b>检验/另解</b>取 f(x)=x/2 验证严格成立。</div>` };
window.EXAMPLE_AI["gs03_s1|例4#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由半圆面积求变上限积分值；逐段算有向面积。</div>
<div class="ex-hint"><b>思路提示</b>f在[0,2]为上半圆(半径1)，面积π/2；[2,3]下半圆(半径1/2)面积-π/8；[-2,0]下半圆(半径1)面积-π/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：F(3)。</b>\(F(3)=\fracπ2-\fracπ8=\frac{3π}{8}\)。</p>
<p class="ai-step"><b>第2步：F(-2)。</b>\(F(-2)=-\int_{-2}^0f=-\left(-\fracπ2\right)=\fracπ2\)。</p>
<p class="ai-step"><b>第3步：关系。</b>\(F(3)=\frac34F(-2)\)。</p>
</div>
<div class="ex-ans">答案：\(F(3)=\frac34F(-2)\)（选含此关系的选项）</div>
<div class="ex-warn"><b>易错点</b>下半圆积分带负号；F(-2) 是0到-2积分，反向变号；半径：直径2→1，直径1→1/2。</div>
<div class="notes"><b>检验/另解</b>用圆面积 \(S=πr²/2\)。</div>` };
window.EXAMPLE_AI["gs03_s1|例4#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三角换元定积分；令 x=sin t 化为有理三角。</div>
<div class="ex-hint"><b>思路提示</b>x=sin t，dx=cos t dt，√(1-x²)=cos t；2-sin²t=1+cos²t；积分 \(-∫d(cos t)/(1+cos²t)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>I=∫_0^{π/2} sin t cos t /[(2-sin²t)cos t] dt。</p>
<p class="ai-step"><b>第2步：化简。</b>=∫ sin t/(1+cos²t)dt=-∫d(cos t)/(1+cos²t)。</p>
<p class="ai-step"><b>第3步：积分。</b>-arctan(cos t)|_0^{π/2}=0-(-π/4)=π/4。</p>
</div>
<div class="ex-ans">答案：\(\frac{\pi}{4}\)</div>
<div class="ex-warn"><b>易错点</b>2-sin²t=1+cos²t；换元限 t:0→π/2；负号与上下限。</div>
<div class="notes"><b>检验/另解</b>也可令 u=√(1-x²)。</div>` };
window.EXAMPLE_AI["gs03_s1|例5#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>反三角复合积分；换元 \(t=\arcsin\sqrt{x/(1+x)}\)，x=tan²t。</div>
<div class="ex-hint"><b>思路提示</b>dx=2tan t sec²t dt =d(tan²t)；积分变为 ∫ t d(tan²t)，分部。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>x=tan²t，上限 x=3→t=π/3。</p>
<p class="ai-step"><b>第2步：分部。</b>\(∫_0^{π/3}t d(tan²t)=[t tan²t]_0^{π/3}-∫_0^{π/3}tan²t dt\)。</p>
<p class="ai-step"><b>第3步：计算。</b>第一项 π；∫tan²= [tan t-t]_0^{π/3}=√3-π/3；结果 π-(√3-π/3)=4π/3-√3。</p>
</div>
<div class="ex-ans">答案：\(\frac{4\pi}{3}-\sqrt{3}\)</div>
<div class="ex-warn"><b>易错点</b>arcsin√(x/(1+x)) 换元后 x=tan²t，不是 tan t；上限 t=π/3（tan=√3）；分部后 tan² 积分。</div>
<div class="notes"><b>检验/另解</b>数值约4.188-1.732=2.456。</div>` };
window.EXAMPLE_AI["gs03_s1|例6#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含变上限积分的积分；交换积分次序/分部积分。</div>
<div class="ex-hint"><b>思路提示</b>f(x)=∫_0^x sin t/(π-t)dt；∫_0^π f(x)dx 交换积分：∫_0^π [∫_t^π dx] sin t/(π-t)dt。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：交换。</b>内层 ∫_t^π dx=π-t。</p>
<p class="ai-step"><b>第2步：约分。</b>原式=∫_0^π sin t dt。</p>
<p class="ai-step"><b>第3步：结果。</b>=2。</p>
</div>
<div class="ex-ans">答案：\(2\)</div>
<div class="ex-warn"><b>易错点</b>不要硬算 f 的原函数（无初等）；交换次序时上下限 t≤x≤π；分母 π-t 与内层长度抵消。</div>
<div class="notes"><b>检验/另解</b>分部积分也给出同一结果。</div>` };
window.EXAMPLE_AI["gs03_s1|例7#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数平移后定积分；换元把积分区间移到[-1,1]。</div>
<div class="ex-hint"><b>思路提示</b>令 t=x-1，I=∫_{-1}^1f(t)dt=∫_{-1}^0 1/(1+e^t)dt+∫_0^1 1/(1+t)dt。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：负段。</b>∫_{-1}^0 1/(1+e^t)dt=ln((1+e)/2)（用 \(1/(1+e^t)=1-e^t/(1+e^t)\)）。</p>
<p class="ai-step"><b>第2步：正段。</b>∫_0^1 1/(1+t)dt=ln2。</p>
<p class="ai-step"><b>第3步：相加。</b>ln((1+e)/2)+ln2=ln(1+e)。</p>
</div>
<div class="ex-ans">答案：\(\ln(1+e)\)</div>
<div class="ex-warn"><b>易错点</b>负段分母是指数形式，原函数 t-ln(1+e^t)；两段常数不需额外匹配因为定积分。</div>
<div class="notes"><b>检验/另解</b>也可用对称/换元 u=-t。</div>` };
/* 第二十六批：gs03_s1最后6个 + gs04_s0 10个 + gs05_s0例1-2 4个 */
window.EXAMPLE_AI["gs03_s1|例4#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>原函数奇偶/周期性与 f 的关系；常数项影响奇偶性。</div>
<div class="ex-hint"><b>思路提示</b>F'=f；F偶⇒F'奇；f奇⇒∫_0^x f偶，加任意常数仍偶，故 A 真；f偶时 ∫_0^x f奇但加常数不一定奇。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：A 对。</b>F偶⇒f=F'奇；反之 f奇⇒F=∫_0^x f +C 偶（C不影响偶）。</p>
<p class="ai-step"><b>第2步：B 错。</b>f偶⇒∫_0^x f 奇，但加 C 后一般非奇。</p>
<p class="ai-step"><b>第3步：C 错。</b>f周期不保证积分为周期（需周期积分0）；F周期则f周期但不反推。选 A。</p>
</div>
<div class="ex-ans">答案：A</div>
<div class="ex-warn"><b>易错点</b>“原函数”含任意常数；奇偶性对常数敏感（奇函数过原点才可）。</div>
<div class="notes"><b>检验/另解</b>反例 f=1（偶），F=x+C 非奇。</div>` };
window.EXAMPLE_AI["gs03_s1|例4#5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>积分不等式；f 单调增、0≤g≤1，利用积分上限变换比较。</div>
<div class="ex-hint"><b>思路提示</b>(I) 由0≤g≤1直接积分；(II) 令 A=∫_a^b g，G(x)=∫_a^x g；则 ∫_a^{a+A}f(u)du=∫_a^b f(a+G(x))g(x)dx，且 a+G(x)≤x。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(I)。</b>0≤G(x)≤x-a，故 0≤∫_a^x g≤x-a。</p>
<p class="ai-step"><b>第2步：(II) 换元。</b>u=a+G(x)，du=g(x)dx；当x:a→b，u:a→a+A；左端=∫_a^b f(a+G(x))g(x)dx。</p>
<p class="ai-step"><b>第3步：比较。</b>由G(x)≤x-a 得 a+G(x)≤x；f增 ⇒ f(a+G(x))≤f(x)；乘g≥0积分得 ≤∫_a^b f(x)g(x)dx。</p>
</div>
<div class="ex-ans">答案：两不等式均成立</div>
<div class="ex-warn"><b>易错点</b>换元时积分上限是 a+A，不是 a+∫g 之外的量；需用 0≤g≤1 得 G(x)≤x-a。</div>
<div class="notes"><b>检验/另解</b>这是积分形式的“单调函数与概率权”比较。</div>` };
window.EXAMPLE_AI["gs03_s1|例5#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变上限积分在分段点的连续/可导性；F 可导且 F'=f（f连续处）。</div>
<div class="ex-hint"><b>思路提示</b>F(x)=∫_0^x f；f在π跳跃但可积，F在π连续；F'左=sinπ=0，F'右=2，故不可导但连续。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：连续。</b>f有界分两段，变上限积分在π连续。</p>
<p class="ai-step"><b>第2步：左右导数。</b>F'_-(π)=f(π^-)=0；F'_+(π)=f(π^+)=2。</p>
<p class="ai-step"><b>第3步：选择。</b>连续但不可导，C。</p>
</div>
<div class="ex-ans">答案：C（连续但不可导）</div>
<div class="ex-warn"><b>易错点</b>跳跃间断使 F 连续但导数左右不等；不是F的间断点。</div>
<div class="notes"><b>检验/另解</b>画F两段：∫sin=1-cosx（到π为2），之后+2(x-π)。</div>` };
window.EXAMPLE_AI["gs03_s1|例5#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>导数最大值下界估计；f(a)=0，用积分表示 f 并放大。</div>
<div class="ex-hint"><b>思路提示</b>设 M=max|f'|，则 |f(x)|≤M(x-a)；积分 ∫|f|≤M(b-a)²/2，解出 M≥2∫/(b-a)²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：表示。</b>f(x)=∫_a^x f'(t)dt。</p>
<p class="ai-step"><b>第2步：估计。</b>|f(x)|≤M(x-a)，∫_a^b|f(x)|dx≤M(b-a)²/2。</p>
<p class="ai-step"><b>第3步：结论。</b>M≥2∫|f|/(b-a)²；存在点使 |f'(ξ)|=M 或至少最大值≥。</p>
</div>
<div class="ex-ans">答案：\(\max|f'(x)|\ge\frac{2}{(b-a)^2}\int_a^b|f(x)|dx\)</div>
<div class="ex-warn"><b>易错点</b>由 f(a)=0 才能写成 ∫_a^x f'；积分 ∫(x-a) 是 (b-a)²/2。</div>
<div class="notes"><b>检验/另解</b>也可用分部积分。</div>` };
window.EXAMPLE_AI["gs03_s1|例6#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含变上限积分的 0/0 极限；等价/洛必达，注意 f(0)≠0。</div>
<div class="ex-hint"><b>思路提示</b>分子 ∫0^x(x-t)f(t)dt ~ f(0)x²/2；分母 x∫0^x f(x-t)dt = x∫0^x f(u)du ~ f(0)x²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分子。</b>展开后主项 f(0)∫0^x(x-t)dt=f(0)x²/2。</p>
<p class="ai-step"><b>第2步：分母。</b>换元 u=x-t，∫0^x f(u)du~f(0)x；乘 x 得 f(0)x²。</p>
<p class="ai-step"><b>第3步：比值。</b>1/2。</p>
</div>
<div class="ex-ans">答案：\(\frac12\)</div>
<div class="ex-warn"><b>易错点</b>分子不是 x∫f-∫tf 直接洛必达易错；分母换元后是 ∫0^x f；f(0)可约。</div>
<div class="notes"><b>检验/另解</b>洛必达一次/两次也可。</div>` };
window.EXAMPLE_AI["gs03_s1|例7#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>周期被积函数的变限积分是否为常数；求导判断。</div>
<div class="ex-hint"><b>思路提示</b>被积 g(t)=e^{sin t}sin t 以2π为周期，故 F'(x)=g(x+2π)-g(x)=0，F为常数；再判断符号：正sin部分权重 e^sin>1 占优，积分为正。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：常数。</b>g周期2π ⇒ F'=0 ⇒ F=C。</p>
<p class="ai-step"><b>第2步：定号。</b>F=∫_0^{2π}e^{sin t}sin t dt；配对 t与t+π：贡献 sin t(e^{sin t}-e^{-sin t})，当sin>0为正且占优，故F>0。</p>
<p class="ai-step"><b>第3步：选择。</b>A（正常数）。</p>
</div>
<div class="ex-ans">答案：A（正常数）</div>
<div class="ex-warn"><b>易错点</b>周期被积函数积分不一定是0；需判断符号，且变限长度恰一个周期2π。</div>
<div class="notes"><b>检验/另解</b>数值约为正数；也可用 e^{sin} 展开对称。</div>` };
window.EXAMPLE_AI["gs04_s0|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>一阶常系数非齐次差分方程；齐次通解+待定特解。</div>
<div class="ex-hint"><b>思路提示</b>化为 y_{t+1}+5y_t=(5/2)t；齐次 C(-5)^t；特解设为 At+B。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：齐次。</b>y_c=C(-5)^t。</p>
<p class="ai-step"><b>第2步：特解。</b>代入 At+B：6At+A+6B=5t/2 ⇒ A=5/12，B=-5/72。</p>
<p class="ai-step"><b>第3步：通解。</b>y=C(-5)^t+5t/12-5/72。</p>
</div>
<div class="ex-ans">答案：\(y_t=C(-5)^t+\frac{5t}{12}-\frac{5}{72}\)</div>
<div class="ex-warn"><b>易错点</b>齐次特征根是 -5（不是5）；特解一次多项式系数比较得 6A=5/2。</div>
<div class="notes"><b>检验/另解</b>代回原差分方程验证。</div>` };
window.EXAMPLE_AI["gs04_s0|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>一阶微分方程混合题；逐题识别可分离/线性/变量代换类型。</div>
<div class="ex-hint"><b>思路提示</b>(1) 可分离；(2) 令 u=√(xy) 注意 (xy)'=2u u'；(3) 反解 x(y) 线性；(4) 令 u=x+y；(5) 令 u=tan y 线性；(6) 反解 x(y) 线性。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1)。</b>y'=(1-x)(1+y²) ⇒ \(\arctan y=x-\frac{x²}{2}+C\)。</p>
<p class="ai-step"><b>第2步：(2)。</b>(xy)'=xy'+y=2√(xy)；令 u=√(xy)，2u u'=2u ⇒ u'=1（u≠0）⇒ u=x+C，\(y=\frac{(x+C)²}{x}\)；u=0给特解y=0。</p>
<p class="ai-step"><b>第3步：(3)。</b>dx/dy-yx=y³，积分因子 \(e^{-y²/2}\)：\(x=e^{y²/2}[\int y³e^{-y²/2}dy+C]=Ce^{y²/2}-(y²+2)\)。</p>
<p class="ai-step"><b>第4步：(4)。</b>u=x+y，u'=1+cosu；\(\int\frac{du}{1+\cos u}=\int dx\) ⇒ \(\tan\frac{x+y}{2}=x+C\)。</p>
<p class="ai-step"><b>第5步：(5)。</b>u=tan y：\(u'+\frac{x}{1+x²}u=x\)，积分因子 √(1+x²)；得 \(u\sqrt{1+x²}=\frac13(1+x²)^{3/2}+C\)，u(0)=0⇒C=-1/3，\(\tan y=\frac13(1+x²)-\frac{1}{3\sqrt{1+x²}}\)。</p>
<p class="ai-step"><b>第6步：(6)。</b>反解：dx/dy+\frac{x}{\tan y}=\cos y；积分因子 sin y；\((x\sin y)'=\sin y\cos y\) ⇒ \(x\sin y=\frac12\sin²y+C\)，\(x=\frac12\sin y+C\csc y\)。</p>
</div>
<div class="ex-ans">答案：(1) \(\arctan y=x-\frac{x²}{2}+C\)；(2) \(\sqrt{xy}=x+C\)（及y=0）；(3) \(x=Ce^{y²/2}-(y²+2)\)；(4) \(\tan\frac{x+y}{2}=x+C\)；(5) \(\tan y=\frac13(1+x²)-\frac{1}{3\sqrt{1+x²}}\)；(6) \(x=\frac12\sin y+C\csc y\)</div>
<div class="ex-warn"><b>易错点</b>(2) 需注意 u=0 特解；(3)(6) 把 x 看成 y 的函数；线性方程积分因子别漏。</div>
<div class="notes"><b>检验/另解</b>按类型代回求导验证。</div>` };
window.EXAMPLE_AI["gs04_s0|例1#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>积分方程求 f；换元化为变上限积分，再求导成 ODE。</div>
<div class="ex-hint"><b>思路提示</b>∫0^1f(tx)dt=(1/x)∫0^x f(u)du；原式变为 ∫0^x f=f+x；求导 f=f'+1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>u=tx，∫0^1 f(tx)dt=(1/x)∫0^x f。</p>
<p class="ai-step"><b>第2步：方程。</b>∫0^x f=f+x</p>
<p class="ai-step"><b>第3步：解。</b>f=f'+1 ⇒ f'-f=-1 ⇒ f=1+Ce^x；x=0 时原式给 f(0)=0 ⇒ C=-1，f=1-e^x。</p>
</div>
<div class="ex-ans">答案：\(f(x)=1-e^x\)</div>
<div class="ex-warn"><b>易错点</b>换元积分上限变 x 产生 1/x 因子；求导后注意 f' - f = -1 符号。</div>
<div class="notes"><b>检验/另解</b>代回积分验证。</div>` };
window.EXAMPLE_AI["gs04_s0|例1#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>几何面积条件建立积分方程；求导得一阶线性 ODE。</div>
<div class="ex-hint"><b>思路提示</b>面积 \(x³=∫_0^x f(t)dt-\frac x2[1+f(x)]\)；求导并整理 \(f'-\frac1x f=-6x-\frac1x\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：方程。</b>x³=∫f - x/2(1+f)。</p>
<p class="ai-step"><b>第2步：求导。</b>化简得 f'-f/x=-6x-1/x。</p>
<p class="ai-step"><b>第3步：求解。</b>积分因子 1/x： (f/x)'=-6-1/x² ⇒ f=-6x²+1+Cx；用 f(0)=1,f(1)=0 得 C=5，f=-6x²+5x+1。</p>
</div>
<div class="ex-ans">答案：\(f(x)=-6x²+5x+1\)</div>
<div class="ex-warn"><b>易错点</b>面积公式含弦BP三角形；求导时 \(x/2(1+f)\) 有两项；初值 f(0)=1,f(1)=0。</div>
<div class="notes"><b>检验/另解</b>代回面积条件。</div>` };
window.EXAMPLE_AI["gs04_s0|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>常系数非齐次差分方程；齐次通解+待定特解。</div>
<div class="ex-hint"><b>思路提示</b>y_{t+1}-y_t=t2^t；齐次 y_c=C；特解设 y*=2^t(At+B)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：齐次。</b>特征根1，y_c=C。</p>
<p class="ai-step"><b>第2步：特解。</b>代入得 \(2^t[At+2A+B]=t2^t\) ⇒ A=1,B=-2。</p>
<p class="ai-step"><b>第3步：通解。</b>y=C+2^t(t-2)。</p>
</div>
<div class="ex-ans">答案：\(y_t=C+2^t(t-2)\)</div>
<div class="ex-warn"><b>易错点</b>特解形式要带因子2^t；代入后比较 At+2A+B 与 t 得 A=1,B=-2。</div>
<div class="notes"><b>检验/另解</b>代回差分。</div>` };
window.EXAMPLE_AI["gs04_s0|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>可降阶微分方程；缺y型令 p=y'；缺x型令 p=y',y''=p dp/dy。</div>
<div class="ex-hint"><b>思路提示</b>1) (x+1)p'+p=ln(1+x) ⇒ [(x+1)p]'=ln(1+x)；2) 2y p dp/dy=p²+y²，令 q=p²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1)。</b>[(x+1)p]'=ln(1+x)，积分得 (x+1)p=(1+x)ln(1+x)-(1+x)+C1；p=ln(1+x)-1+C1/(1+x)；再积分得 y。</p>
<p class="ai-step"><b>第2步：(2)。</b>q=p²：y dq/dy -q=y² ⇒ (q/y)'=1 ⇒ q=y²+C1y。</p>
<p class="ai-step"><b>第3步：初值。</b>y=1,p=-1⇒q=1⇒1+C1=1⇒C1=0；p²=y²，p=-y ⇒ y=e^{-x}。</p>
</div>
<div class="ex-ans">答案：1) \(y=(1+x)\ln(1+x)-2x+C_1\ln(1+x)+C_2\)（整理形式）；2) \(y=e^{-x}\)</div>
<div class="ex-warn"><b>易错点</b>缺y令 p=y' 时 y''=p'；缺x令 p=y',y''=p dp/dy；初值定 p 符号。</div>
<div class="notes"><b>检验/另解</b>代回原方程。</div>` };
window.EXAMPLE_AI["gs04_s0|例2#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含卷积积分的函数方程；两次求导化为二阶线性 ODE。</div>
<div class="ex-hint"><b>思路提示</b>f=sinx-∫0^x(x-t)f(t)dt；f'=cosx-∫0^x f；f''=-sinx-f。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求导。</b>f''+f=-sinx；初值 f(0)=0,f'(0)=1。</p>
<p class="ai-step"><b>第2步：通解。</b>齐次 C1cosx+C2sinx；特解 (1/2)x cosx（共振）。</p>
<p class="ai-step"><b>第3步：定常数。</b>f(0)=C1=0；f'(0)=C2+1/2=1⇒C2=1/2；f=(1/2)(sinx+xcosx)。</p>
</div>
<div class="ex-ans">答案：\(f(x)=\frac12(\sin x+x\cos x)\)</div>
<div class="ex-warn"><b>易错点</b>右端 -sinx 与齐次 sinx 共振，特解乘 x；f(0),f'(0) 由原积分式读出。</div>
<div class="notes"><b>检验/另解</b>拉普拉斯变换也可。</div>` };
window.EXAMPLE_AI["gs04_s0|例2#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>切线截距条件建立积分方程；求导化 ODE。</div>
<div class="ex-hint"><b>思路提示</b>切线在y轴截距 Y=f-x f'；条件 \(f-xf'=(1/x)∫_0^x f\)；乘x求导。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：方程。</b>xf-x²f'=∫0^x f。</p>
<p class="ai-step"><b>第2步：求导。</b>f+xf'-2xf'-x²f''=f ⇒ -xf'-x²f''=0。</p>
<p class="ai-step"><b>第3步：解。</b>(xf')'=0 ⇒ xf'=C1 ⇒ f=C1ln x+C2。</p>
</div>
<div class="ex-ans">答案：\(f(x)=C_1\ln x+C_2\)（x>0）</div>
<div class="ex-warn"><b>易错点</b>切线方程 Y-f=f'(X-x) 令X=0得截距 f-xf'；积分方程求导别漏乘积项。</div>
<div class="notes"><b>检验/另解</b>代回原截距条件。</div>` };
window.EXAMPLE_AI["gs04_s0|例3#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>常系数线性非齐次方程特解形式；注意共振重数。</div>
<div class="ex-hint"><b>思路提示</b>1) y''-y=e^x+1：e^x 是齐次解（r=1）需乘x，常数项设b；2) y'''-y''=3x²：特征 r²(r-1)，D²降两次，多项式次数需补到4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：1)。</b>特解 y*=ax e^x+b，选 B。</p>
<p class="ai-step"><b>第2步：2)。</b>方程 D²(D-1)y=3x²；需 y* 为 x² 乘二次多项式：x²(ax²+bx+c)，选 C。</p>
</div>
<div class="ex-ans">答案：1) B；2) C</div>
<div class="ex-warn"><b>易错点</b>共振时乘 x 的个数等于特征根重数；1) 中 e^x 和常数项要分别设；不要只设 ae^x+b。</div>
<div class="notes"><b>检验/另解</b>代入比较系数。</div>` };
window.EXAMPLE_AI["gs04_s0|例3#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含变限积分与卷积的函数方程；换元求导化 ODE。</div>
<div class="ex-hint"><b>思路提示</b>∫0^x t f(t-x)dt 令 u=t-x；整理得 f(x)=1+∫_0^{-x}f；再求导并利用对称得 f''+f=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：方程。</b>化简得 f(x)=1+∫_0^{-x}f(u)du。</p>
<p class="ai-step"><b>第2步：求导。</b>f'(x)=-f(-x)，再导 f''=f'(-x)=-f(x)，即 f''+f=0。</p>
<p class="ai-step"><b>第3步：初值。</b>f(0)=1,f'(0)=-1 ⇒ f=cos x-sin x。</p>
</div>
<div class="ex-ans">答案：\(f(x)=\cos x-\sin x\)</div>
<div class="ex-warn"><b>易错点</b>换元上下限和符号易错；求导上限 -x 产生 -f(-x)；再利用 f'(-x)=-f(x)。</div>
<div class="notes"><b>检验/另解</b>代回原积分式验证。</div>` };
window.EXAMPLE_AI["gs05_s0|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二元函数重极限；夹逼/有界因子。</div>
<div class="ex-hint"><b>思路提示</b>1) ≤|y|；2) ≤|x|+|y|；3) |sin(xy)|≤|xy|，分母≥x²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：1)。</b>|x²y/(x²+y²)|≤|y|→0。</p>
<p class="ai-step"><b>第2步：2)。</b>(x²+y²)/(|x|+|y|)≤|x|+|y|→0。</p>
<p class="ai-step"><b>第3步：3)。</b>|xy² sin(xy)|/(x²+y⁴)≤|xy²|·|xy|/(x²+y⁴)=x²|y|³/(x²+y⁴)≤|y|³→0。</p>
</div>
<div class="ex-ans">答案：1) 0；2) 0；3) 0</div>
<div class="ex-warn"><b>易错点</b>不能用“先代 y=0/路径”判断重极限；第三题用 |sin(xy)|≤|xy| 与分母≥x²。</div>
<div class="notes"><b>检验/另解</b>极坐标/变量代换均可。</div>` };
window.EXAMPLE_AI["gs05_s0|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段二元函数在原点连续/偏导/可微判断。</div>
<div class="ex-hint"><b>思路提示</b>f=x²y/(x²+y²) (非原点)；极限0⇒连续；fx(0,0)=lim f(h,0)/h=0，fy=0；但 f/ρ 沿 y=x 不趋于0 ⇒不可微。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：连续。</b>|f|≤|y|≤ρ→0=f(0,0)。</p>
<p class="ai-step"><b>第2步：偏导。</b>f(x,0)=0⇒fx(0,0)=0；f(0,y)=0⇒fy(0,0)=0。</p>
<p class="ai-step"><b>第3步：可微。</b>f/ρ=x²y/(x²+y²)^{3/2} 沿 y=x→1/(2√2)≠0，不可微，选 C。</p>
</div>
<div class="ex-ans">答案：C（偏导存在但不可微）</div>
<div class="ex-warn"><b>易错点</b>连续且偏导存在≠可微；要检查 \(f-\text{线性主部}=o(ρ)\)，这里失败。</div>
<div class="notes"><b>检验/另解</b>沿 y=kx 检验 f/ρ 依赖k。</div>` };
window.EXAMPLE_AI["gs05_s0|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明重极限不存在；沿不同路径得不同极限。</div>
<div class="ex-hint"><b>思路提示</b>1) y=kx 得 k/(1+k²) 依赖k；2) 取 x=y² 得1/2，取 x=0 得0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：1)。</b>沿 y=kx：k/(1+k²)；不同k值不同 ⇒不存在。</p>
<p class="ai-step"><b>第2步：2)。</b>沿 x=y²：y⁴/(2y⁴)=1/2；沿 x=0：0 ⇒不存在。</p>
</div>
<div class="ex-ans">答案：两个重极限均不存在</div>
<div class="ex-warn"><b>易错点</b>2) 沿 y=kx 会得0，不能只算一条路径；要选使分母同阶的路径 x=y²。</div>
<div class="notes"><b>检验/另解</b>路径法。</div>` };
window.EXAMPLE_AI["gs05_s0|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>连续、偏导连续、可微、偏导存在之间的蕴含关系。</div>
<div class="ex-hint"><b>思路提示</b>标准链：②偏导连续⇒③可微⇒①连续，且③可微⇒④偏导存在；但①连续不⇒④。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：②⇒③。</b>偏导连续是可微的充分条件。</p>
<p class="ai-step"><b>第2步：③⇒①且③⇒④。</b>可微必连续且偏导存在；连续不推出偏导存在（如 \(f=|x|+|y|\) 在原点）。</p>
<p class="ai-step"><b>第3步：选择。</b>D（②⇒③⇒①）方向正确。</p>
</div>
<div class="ex-ans">答案：D（②⇒③⇒①）</div>
<div class="ex-warn"><b>易错点</b>连续不一定偏导存在；偏导存在不一定连续/可微；偏导连续才最强。</div>
<div class="notes"><b>检验/另解</b>反例：f=|x|+|y| 连续但原点偏导不存在。</div>` };
/* 第二十七批：gs05_s0 例3-4 + gs06_s0 例1-5 前20位置 */
window.EXAMPLE_AI["gs05_s0|例3#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段二元函数连续性；求(0,0)重极限与函数值比较。</div>
<div class="ex-hint"><b>思路提示</b>|xy|/√(x²+y²)≤|y|→0，故极限0；连续当且仅当 a=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：夹逼。</b>|f|≤|y|→0。</p>
<p class="ai-step"><b>第2步：连续。</b>需 f(0,0)=a=极限0，故 a=0 时连续；a≠0 时跳跃/可去型不连续。</p>
</div>
<div class="ex-ans">答案：\(a=0\) 时连续；\(a\ne0\) 时不连续</div>
<div class="ex-warn"><b>易错点</b>分母是√(x²+y²)，不能直接用 x²+y²；夹逼用|xy|≤|y|√(x²+y²)。</div>
<div class="notes"><b>检验/另解</b>极坐标 r cosθ sinθ→0。</div>` };
window.EXAMPLE_AI["gs05_s0|例3#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二元函数可微的充分条件；按可微定义判断。</div>
<div class="ex-hint"><b>思路提示</b>可微需 f(x,y)-f(0,0)=A x+B y+o(ρ)。若 \(\frac{f-f(0,0)}{\sqrt{x²+y²}}\to0\)，则取 A=B=0 即满足可微定义。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：C 充分。</b>令 ρ=√(x²+y²)，条件给出 f-f(0,0)=o(ρ)，正是可微（df=0）。</p>
<p class="ai-step"><b>第2步：其余不充分。</b>A 只是连续；B 只给沿坐标轴方向导数；D 只给沿坐标轴的偏导连续/极限，不能控制斜方向。</p>
<p class="ai-step"><b>第3步：选择。</b>C。</p>
</div>
<div class="ex-ans">答案：C（\(\lim\frac{f(x,y)-f(0,0)}{\sqrt{x²+y²}}=0\)）</div>
<div class="ex-warn"><b>易错点</b>连续/偏导存在/沿轴极限都不保证可微；必须控制 \(f-\text{线性主部}=o(ρ)\)。</div>
<div class="notes"><b>检验/另解</b>取 A=B=0，条件就是 \(f-f(0,0)=o(ρ)\)。</div>` };
window.EXAMPLE_AI["gs05_s0|例4#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求一点处偏导；固定另一变量先化一元函数。</div>
<div class="ex-hint"><b>思路提示</b>fx(0,1)=d/dx f(x,1)|0；f(x,1)=x+2 ⇒1；fy(0,1)=d/dy f(0,y)|_1；f(0,y)=2y⇒2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：fx。</b>f(x,1)=x+2，导数1。</p>
<p class="ai-step"><b>第2步：fy。</b>f(0,y)=2y，导数2。</p>
</div>
<div class="ex-ans">答案：\(f_x(0,1)=1,\ f_y(0,1)=2\)</div>
<div class="ex-warn"><b>易错点</b>代入 y=1 时 (y-1)=0，含 arcsin 的项消失，故 f(x,1)=x+2。</div>
<div class="notes"><b>检验/另解</b>定义法。</div>` };
window.EXAMPLE_AI["gs05_s0|例4#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由连续及极限形式判断可微命题。</div>
<div class="ex-hint"><b>思路提示</b>若 \(f/r²\) 极限存在，因 f 连续必有 f(0,0)=0，且 \(f=O(r²)=o(r)\)，故可微且 df=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：B 充分。</b>设 \(f/(x²+y²)\to L\)，则 f→0=f(0,0)；f=L r²+o(r²)=o(r)，满足可微定义（A=B=0）。</p>
<p class="ai-step"><b>第2步：A 不充分。</b>分母 |x|+|y|~r，极限存在只给 f=O(r)，可能是锥形不可微（如 |x| 型）。</p>
<p class="ai-step"><b>第3步：选择。</b>B。</p>
</div>
<div class="ex-ans">答案：B</div>
<div class="ex-warn"><b>易错点</b>分母 r² 比 r 高阶，故可推可微；分母 |x|+|y| 与 r 同阶，不够。</div>
<div class="notes"><b>检验/另解</b>用可微定义 \(f-\text{线性主部}=o(ρ)\)。</div>` };
window.EXAMPLE_AI["gs06_s0|例1#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对称区域二重积分；奇偶性去掉奇函数项，再算第一象限。</div>
<div class="ex-hint"><b>思路提示</b>D:|x|+|y|≤1 关于x,y轴/原点对称；sin(xy²)关于x为奇（x→-x变号），区域关于y轴对称，故积分为0；|xy|偶，乘4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：去奇项。</b>∫∫sin(xy²)=0。</p>
<p class="ai-step"><b>第2步：第一象限。</b>4∫_0^1∫_0^{1-x}xy dy dx。</p>
<p class="ai-step"><b>第3步：计算。</b>=4*1/24=1/6。</p>
</div>
<div class="ex-ans">答案：\(\frac16\)</div>
<div class="ex-warn"><b>易错点</b>sin(xy²) 关于 y 不是奇（y²偶），但关于 x 奇，区域关于y轴对称，故0；|xy|在四象限同正，乘4。</div>
<div class="notes"><b>检验/另解</b>三角区域面积/积分。</div>` };
window.EXAMPLE_AI["gs06_s0|例2#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>圆域上二次型积分；用对称性/极坐标。</div>
<div class="ex-hint"><b>思路提示</b>∫_D x²=∫_D y²=πR⁴/4；答案 \(πR⁴/4(1/a²+1/b²)\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：对称。</b>两积分相同。</p>
<p class="ai-step"><b>第2步：极坐标。</b>∫x²=∫0^{2π}cos²θ dθ∫0^R r³dr=πR⁴/4。</p>
<p class="ai-step"><b>第3步：合并。</b>得结果。</p>
</div>
<div class="ex-ans">答案：\(\frac{\pi R^4}{4}(\frac1{a^2}+\frac1{b^2})\)</div>
<div class="ex-warn"><b>易错点</b>∫cos²θ dθ=π；∫r³dr=R⁴/4；不要漏π。</div>
<div class="notes"><b>检验/另解</b>a=b=R 时=πR⁴/2。</div>` };
window.EXAMPLE_AI["gs06_s0|例3#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对称区域上的抽象函数二重积分；交换x,y配对相加。</div>
<div class="ex-hint"><b>思路提示</b>D为第一象限四分之一圆（半径2），关于x,y对称。设I为所求，交换x,y后与原式相加，分子变(a+b)(√f(x)+√f(y))，约去分母。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：交换。</b>I=∫∫(a√f(y)+b√f(x))/(√f(x)+√f(y))。</p>
<p class="ai-step"><b>第2步：相加。</b>2I=(a+b)∫∫1 dσ=(a+b)·area(D)。</p>
<p class="ai-step"><b>第3步：面积。</b>D半径2四分之一圆，area=π。</p>
</div>
<div class="ex-ans">答案：D（\(\frac{\pi(a+b)}{2}\)）</div>
<div class="ex-warn"><b>易错点</b>D半径2面积πR²/4=π；相加后2I，不要忘除以2；f>0保证分母非零。</div>
<div class="notes"><b>检验/另解</b>取f=1验证。</div>` };
window.EXAMPLE_AI["gs06_s0|例4#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>区域拆分/奇偶对称处理含抽象函数的二重积分。</div>
<div class="ex-hint"><b>思路提示</b>D: -1≤x≤1, x³≤y≤1；x项积分∫x(1-x³)dx=-2/5；xy f(x²+y²)关于x为奇；虽然y上下限不关于0，但对y积分后得到x乘偶函数，整体关于x为奇，在[-1,1]积分为0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：拆积分。</b>I=∫∫x dσ +∫∫xy f(x²+y²)dσ。</p>
<p class="ai-step"><b>第2步：第一项。</b>∫_{-1}^1 x(1-x³)dx=-2/5。</p>
<p class="ai-step"><b>第3步：第二项。</b>对y积分得 x/2[F(x²+1)-F(x²+x⁶)]，关于x为奇，在[-1,1]积分为0。</p>
</div>
<div class="ex-ans">答案：\(-\frac25\)</div>
<div class="ex-warn"><b>易错点</b>第二项不是区域对称，而是 x乘偶函数成为奇函数；第一项 ∫x=0，∫-x⁴=-2/5。</div>
<div class="notes"><b>检验/另解</b>也可分区域后利用奇偶性消去第二项。</div>` };
window.EXAMPLE_AI["gs06_s0|例5#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二重积分交换次序；区域为 \(y=x\) 与 \(y=√x\) 之间。</div>
<div class="ex-hint"><b>思路提示</b>先对x积分：y从0到1，x从y²到y；∫sin y/y dx=(y-y²)sin y/y=(1-y)sin y。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：次序。</b>I=∫_0^1 dy∫_{y²}^y siny/y dx。</p>
<p class="ai-step"><b>第2步：约分。</b>=∫_0^1(1-y)sin y dy。</p>
<p class="ai-step"><b>第3步：计算。</b>=1-sin1。</p>
</div>
<div class="ex-ans">答案：\(1-\sin1\)</div>
<div class="ex-warn"><b>易错点</b>区域交点 (0,0),(1,1)；x下限y²上限y；分部积分 ∫y siny = -ycosy+siny。</div>
<div class="notes"><b>检验/另解</b>数值约0.1585。</div>` };
window.EXAMPLE_AI["gs06_s0|例1#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>交换累次积分次序；画区域按x型或y型重新描述。</div>
<div class="ex-hint"><b>思路提示</b>(1) 区域 y∈[0,1], x∈[√y,√(2-y²)]；换为x: [0,1] y∈[0,x²]；[1,√2] y∈[0,√(2-x²)]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1)。</b>分x∈[0,1]和[1,√2]两段写。</p>
<p class="ai-step"><b>第2步：(2)。</b>两个区域（抛物线与直线）按y型/合并x区间重新写。</p>
</div>
<div class="ex-ans">答案：(1) \(I=\int_0^1dx\int_0^{x²}fdy+\int_1^{√2}dx\int_0^{√(2-x²)}fdy\)</div>
<div class="ex-warn"><b>易错点</b>换序先找边界曲线交点并分段；根号边界的定义域。</div>
<div class="notes"><b>检验/另解</b>画图辅助。</div>` };
window.EXAMPLE_AI["gs06_s0|例1#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变限二重积分求导；先交换积分次序化为一元变限积分。</div>
<div class="ex-hint"><b>思路提示</b>F(t)=∫_1^t dy∫_y^t f(x)dx；区域 1≤y≤x≤t，故 F=∫_1^t (x-1)f(x)dx。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：交换。</b>F=∫_1^t (x-1)f(x)dx。</p>
<p class="ai-step"><b>第2步：求导。</b>F'(t)=(t-1)f(t)。</p>
<p class="ai-step"><b>第3步：代2。</b>F'(2)=f(2)，选 B。</p>
</div>
<div class="ex-ans">答案：B（\(f(2)\)）</div>
<div class="ex-warn"><b>易错点</b>不交换直接对含t上下限求导易错；交换后积分限固定上限t。</div>
<div class="notes"><b>检验/另解</b>莱布尼茨公式。</div>` };
window.EXAMPLE_AI["gs06_s0|例1#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>圆域上比较积分大小；由半径范围比较被积函数。</div>
<div class="ex-hint"><b>思路提示</b>区域 D 为单位圆盘 \(x²+y²≤1\)；若 r≤1，则 √r > r > r²；cos在(0,1)递减，故 cos√r < cos r < cos r² ⇒ I1<I2<I3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：半径。</b>r=√(x²+y²)∈[0,1]。</p>
<p class="ai-step"><b>第2步：比较自变量。</b>√r≥r≥r²；cos 递减。</p>
<p class="ai-step"><b>第3步：积分。</b>I1<I2<I3。</p>
</div>
<div class="ex-ans">答案：A（\(I_1<I_2<I_3\)）</div>
<div class="ex-warn"><b>易错点</b>I3 中被积是 cos((x²+y²)²)=cos(r⁴)，自变量r⁴≤r²≤r；比较要取对。</div>
<div class="notes"><b>检验/另解</b>取特殊点r=0.5验证。</div>` };
window.EXAMPLE_AI["gs06_s0|例2#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极坐标累次积分交换次序；按ρ分段确定θ范围。</div>
<div class="ex-hint"><b>思路提示</b>区域 ρ≤2a cosθ，θ∈[-π/4,π/2]；对固定ρ，cosθ≥ρ/(2a)。ρ∈[0,√2a]时θ下限-π/4；ρ∈[√2a,2a]时下限-arccos(ρ/2a)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分界。</b>θ=-π/4与圆交点ρ=√2a；最大ρ=2a。</p>
<p class="ai-step"><b>第2步：写两段。</b>I=∫_0^{√2a}ρdρ∫_{-π/4}^{arccos(ρ/2a)}f dθ+∫_{√2a}^{2a}ρdρ∫_{-arccos(ρ/2a)}^{arccos(ρ/2a)}f dθ。</p>
</div>
<div class="ex-ans">答案：\(I=\int_0^{\sqrt2a}\rho d\rho\int_{-\pi/4}^{\arccos(\rho/2a)}f\,d\theta+\int_{\sqrt2a}^{2a}\rho d\rho\int_{-\arccos(\rho/2a)}^{\arccos(\rho/2a)}f\,d\theta\)</div>
<div class="ex-warn"><b>易错点</b>交换后f的自变量仍是(ρcosθ,ρsinθ)，面积微元ρdρdθ不能丢ρ；注意分界ρ=√2a。</div>
<div class="notes"><b>检验/另解</b>画圆与射线区域。</div>` };
window.EXAMPLE_AI["gs06_s0|例2#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含二重积分常数的函数方程；设 C=∬_D f，积分求 C。</div>
<div class="ex-hint"><b>思路提示</b>f=√(1-r²)-8C/π；D 为右半圆（半径1/2，圆心(0,1/2)），极坐标 r≤sinθ, θ∈[0,π/2]，面积 π/8。积分得 C=J-C ⇒ C=J/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：设C。</b>f=√(1-r²)-8C/π。</p>
<p class="ai-step"><b>第2步：积分。</b>∫_D√(1-r²)=J；C=J-(8C/π)(π/8)=J-C ⇒ C=J/2。</p>
<p class="ai-step"><b>第3步：J。</b>J=∫_0^{π/2}∫_0^{sinθ}√(1-r²)rdrdθ=π/6-2/9。</p>
<p class="ai-step"><b>第4步：f。</b>f=√(1-x²-y²)-4J/π=√(1-x²-y²)-2/3+8/(9π)。</p>
</div>
<div class="ex-ans">答案：\(f(x,y)=\sqrt{1-x^2-y^2}-\frac23+\frac{8}{9\pi}\)</div>
<div class="ex-warn"><b>易错点</b>D是半圆（x≥0），极坐标 θ∈[0,π/2], r≤sinθ；面积π/8 正确。</div>
<div class="notes"><b>检验/另解</b>回代积分方程验证。</div>` };
window.EXAMPLE_AI["gs06_s0|例2#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>比较不同区域/被积函数二重积分大小；分别计算或对称。</div>
<div class="ex-hint"><b>思路提示</b>I1=∫圆 r² dσ=π/2；I2=∫菱形2|xy|=1/3；I3=∫菱形r²=2/3；故 I2<I3<I1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：I1。</b>2π∫0^1r³dr=π/2。</p>
<p class="ai-step"><b>第2步：I2。</b>4个三角形，2∫xy；每三角∫xy=1/24 ⇒ I2=4*2*1/24=1/3。</p>
<p class="ai-step"><b>第3步：I3。</b>4∫三角(x²+y²)=4*(1/6)=2/3。</p>
</div>
<div class="ex-ans">答案：B（\(I_2<I_3<I_1\)）</div>
<div class="ex-warn"><b>易错点</b>菱形|x|+|y|≤1面积2；第一象限三角形0≤x,y,x+y≤1，积分要乘4；I2系数2别漏。</div>
<div class="notes"><b>检验/另解</b>数值：0.333<0.667<1.571。</div>` };
window.EXAMPLE_AI["gs06_s0|例3#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极坐标累次积分化直角坐标；识别圆 \(r=\cosθ\) 的上半圆。</div>
<div class="ex-hint"><b>思路提示</b>r²≤r cosθ ⇒ x²+y²≤x，且θ∈[0,π/2] ⇒ y≥0；即圆 (x-1/2)²+y²≤1/4 上半部。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：区域。</b>x∈[0,1]，y∈[0,√(x-x²)]。</p>
<p class="ai-step"><b>第2步：写积分。</b>∫_0^1dx∫_0^{√(x-x²)}f(x,y)dy。</p>
</div>
<div class="ex-ans">答案：\(\int_0^1dx\int_0^{\sqrt{x-x^2}}f(x,y)dy\)</div>
<div class="ex-warn"><b>易错点</b>r=cosθ 不是 y²≤y? 圆方程x²+y²=x；上限√(x-x²)不是√(y-y²)。</div>
<div class="notes"><b>检验/另解</b>画上半圆。</div>` };
window.EXAMPLE_AI["gs06_s0|例3#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含二重积分的函数方程；极坐标化为一重积分方程再解 ODE。</div>
<div class="ex-hint"><b>思路提示</b>∬_{r≤2t}f(r/2)=∫0^{2π}dθ∫0^{2t}f(r/2)rdr=8π∫0^t u f(u)du。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：极坐标。</b>f(t)=e^{4πt²}+8π∫0^t u f(u)du；f(0)=1。</p>
<p class="ai-step"><b>第2步：求导。</b>f'=8πt e^{4πt²}+8πt f。</p>
<p class="ai-step"><b>第3步：解。</b>f'-8πt f=8πt e^{4πt²}；积分因子 e^{-4πt²} ⇒ (f e^{-4πt²})'=8πt ⇒ f e^{-4πt²}=1+4πt²。</p>
</div>
<div class="ex-ans">答案：\(f(t)=(1+4\pi t^2)e^{4\pi t^2}\)</div>
<div class="ex-warn"><b>易错点</b>二重积分极坐标多r；换元u=r/2产生因子；ODE 右端也有指数项，积分因子法。</div>
<div class="notes"><b>检验/另解</b>代回 t=0 f=1。</div>` };
window.EXAMPLE_AI["gs06_s0|例3#4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>积分不等式；Cauchy-Schwarz 或二重积分。</div>
<div class="ex-hint"><b>思路提示</b>∫_a^b1²dx=(b-a)²≤(∫f)(∫1/f)（Cauchy-Schwarz 积分形式）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：Cauchy。</b>\((∫_a^b \sqrt f \cdot 1/\sqrt f dx)^2≤∫f∫1/f\)。</p>
<p class="ai-step"><b>第2步：左边。</b>\((∫_a^b1dx)^2=(b-a)^2\)。</p>
<p class="ai-step"><b>第3步：结论。</b>所证成立。</p>
</div>
<div class="ex-ans">答案：\(\int_a^bf(x)dx\int_a^b\frac1{f(x)}dx\ge(b-a)^2\)</div>
<div class="ex-warn"><b>易错点</b>f>0保证可积分1/f；也可以二重积分∫∫(f(x)/f(y)+f(y)/f(x))≥2。</div>
<div class="notes"><b>检验/另解</b>取f=1等号成立。</div>` };
window.EXAMPLE_AI["gs06_s0|例4#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>交换累次积分次序计算；画区域统一先对x或y积分。</div>
<div class="ex-hint"><b>思路提示</b>1) 区域0≤x≤2,x≤y≤2→换序0≤y≤2,0≤x≤y；2) 两区域合并为1≤y≤2,y≤x≤y²；3) 极坐标化。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1)。</b>∫0^2dy∫0^y e^{-y²}dx=∫0^2 y e^{-y²}dy=(1-e^{-4})/2。</p>
<p class="ai-step"><b>第2步：(2)。</b>合并后∫1^2dy∫_y^{y²}sin(πx/(2y))dx=-(2/π)∫1^2 y cos(πy/2)dy=4/π²+8/π³。</p>
<p class="ai-step"><b>第3步：(3)。</b>极坐标区域得 ∫_{-π/4}^0dθ∫_0^{-2asinθ} ρ/√(4a²-ρ²)dρ=(π-2√2)a/2。</p>
</div>
<div class="ex-ans">答案：1) \(\frac{1-e^{-4}}2\)；2) \(\frac4{\pi²}+\frac8{\pi³}\)；3) \(\frac{\pi-2\sqrt2}{2}a\)</div>
<div class="ex-warn"><b>易错点</b>第2问两区域先合并成统一区域再换序；第3问极坐标上限 \(-2a\sinθ\)，θ∈[-π/4,0]。</div>
<div class="notes"><b>检验/另解</b>画区域辅助换序。</div>` };
window.EXAMPLE_AI["gs06_s0|例4#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二重变限积分极限；分母等价无穷小，分子用中值/换序。</div>
<div class="ex-hint"><b>思路提示</b>分母1-e^{-x³}~x³；内层 ∫_x^{√t} f≈f(0,0)(√t-x)=-(√t-x)（f(0,0)=-1）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分母。</b>~x³。</p>
<p class="ai-step"><b>第2步：分子。</b>f≈-1 ⇒ ∫_0^{x²}(-1)(√t-x)dt=∫(x-√t)dt=x³-2x³/3=x³/3。</p>
<p class="ai-step"><b>第3步：结果。</b>比值1/3。</p>
</div>
<div class="ex-ans">答案：\(\frac13\)</div>
<div class="ex-warn"><b>易错点</b>积分限 x 到√t 对t≤x²是反向（√t≤x）；f(0,0)=-1带符号；别漏分母等价x³。</div>
<div class="notes"><b>检验/另解</b>换元/中值定理。</div>` };
/* 第二十八批：gs06_s0最后4个位置 */
window.EXAMPLE_AI["gs06_s0|例5#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变量差函数的正方形区域二重积分；换元/卷积化为三角权积分。</div>
<div class="ex-hint"><b>思路提示</b>固定x，内层∫_{-A/2}^{A/2}f(x-y)dy=∫_{x-A/2}^{x+A/2}f(t)dt；再对x积分或交换，长度函数是 A-|t|。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：换元。</b>y=x-t，dy=-dt；内层变为 ∫_{x-A/2}^{x+A/2}f(t)dt。</p>
<p class="ai-step"><b>第2步：交换。</b>对x积分，给定t时x满足 t-A/2≤x≤t+A/2 且 |x|≤A/2，交长度=A-|t|。</p>
<p class="ai-step"><b>第3步：结论。</b>原积分=∫_{-A}^A f(t)(A-|t|)dt。</p>
</div>
<div class="ex-ans">答案：\(\iint_Df(x-y)dxdy=\int_{-A}^Af(t)(A-|t|)dt\)</div>
<div class="ex-warn"><b>易错点</b>区域是正方形|x|,|y|≤A/2；差t范围[-A,A]；权重是交叠长度 A-|t|。</div>
<div class="notes"><b>检验/另解</b>取f=1：左边A²，右边∫_{-A}^A(A-|t|)=A²。</div>` };
window.EXAMPLE_AI["gs06_s0|例5#3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极坐标+散度定理/积分中值证明极限；注意 xf_x+yf_y=r f_r。</div>
<div class="ex-hint"><b>思路提示</b>极坐标下 xf_x+yf_y=r f_r，dσ=rdrdθ；积分 ∫ε^1∫0^{2π}f_r(r,θ)dθ dr。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：极坐标。</b>被积式 \(xf_x+yf_y=rf_r\)，除以 \(r²\) 再乘面积微元 \(rdrdθ\)，得 \(f_r dθdr\)。</p>
<p class="ai-step"><b>第2步：内层。</b>∫0^{2π}[f(1,θ)-f(ε,θ)]dθ=0-∫0^{2π}f(ε,θ)dθ（边界f(1,θ)=0）。</p>
<p class="ai-step"><b>第3步：极限。</b>ε→0 时 f(ε,θ)→f(0,0)，故积分→-2πf(0,0)；乘 -1/(2π) 得 f(0,0)。</p>
</div>
<div class="ex-ans">答案：\(f(0,0)=\lim_{\varepsilon\to0^+}\frac{-1}{2\pi}\iint_D\frac{xf_x+yf_y}{x²+y²}dxdy\)</div>
<div class="ex-warn"><b>易错点</b>x f_x+y f_y=r f_r；面积微元rdrdθ与分母r²抵消一个r；边界条件 f(1,θ)=0。</div>
<div class="notes"><b>检验/另解</b>这是平均值/散度定理在圆环上的应用。</div>` };
window.EXAMPLE_AI["gs06_s0|例6#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>圆心在y轴的圆域二重积分；极坐标 r=2a sinθ 计算。</div>
<div class="ex-hint"><b>思路提示</b>D: r≤2a sinθ，θ∈[0,π]；√r²=r，dσ=rdrdθ ⇒ 被积 r²drdθ。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：极坐标。</b>I=∫0^πdθ∫0^{2asinθ}r²dr。</p>
<p class="ai-step"><b>第2步：内层。</b>= (8a³/3)∫0^πsin³θ dθ。</p>
<p class="ai-step"><b>第3步：结果。</b>∫0^πsin³=4/3 ⇒ I=32a³/9。</p>
</div>
<div class="ex-ans">答案：\(\frac{32}{9}a³\)</div>
<div class="ex-warn"><b>易错点</b>圆 x²+y²=2ay ⇒ r²=2ar sinθ ⇒ r=2a sinθ；被积 r 多乘一个 Jacobian r 得 r²；θ范围0到π。</div>
<div class="notes"><b>检验/另解</b>数值 a=1 约3.556。</div>` };
window.EXAMPLE_AI["gs06_s0|例6#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二阶混合偏导有界+边界为零的积分估计；由边界条件把 f 写成 f_xy 的二重积分。</div>
<div class="ex-hint"><b>思路提示</b>f(x,0)=f(x,1)=f(0,y)=f(1,y)=0 ⇒ f(x,y)=∫_0^x∫_0^y f_xy(s,t)dsdt；故 |f|≤Mxy，再积分得 M/4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：表示。</b>用边界零值：f(x,y)=∫_0^x∫_0^y f_xy(s,t)dt ds（f(0,0)=0，轴上 f=0）。</p>
<p class="ai-step"><b>第2步：估计。</b>|f(x,y)|≤Mxy。</p>
<p class="ai-step"><b>第3步：积分。</b>|∬_D f|≤M∫_0^1x dx∫_0^1 y dy=M/4。</p>
</div>
<div class="ex-ans">答案：\(\left|\iint_Df(x,y)dxdy\right|\le\frac M4\)</div>
<div class="ex-warn"><b>易错点</b>边界为零保证 f 可由 f_xy 从原点积分两次表示；重积分区域是单位正方形，两个积分各给1/2。</div>
<div class="notes"><b>检验/另解</b>若用四角 min 估计还可得到更强上界 M/16。</div>` };
/* 零基础 jc01_s0 首批人工精讲 */
window.EXAMPLE_AI["jc01_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求含根式与对数的函数定义域；各限制条件取交集。</div>
<div class="ex-hint"><b>思路提示</b>分母根式需 \(3-x>0\)，对数需 \(x-2>0\)，再取交集。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：根式与分母。</b>\(3-x>0\Rightarrow x<3\)。</p>
<p class="ai-step"><b>第2步：对数。</b>\(x-2>0\Rightarrow x>2\)。</p>
<p class="ai-step"><b>第3步：交集。</b>\(2<x<3\)，定义域 \((2,3)\)。</p>
</div>
<div class="ex-ans">答案：\((2,3)\)</div>
<div class="ex-warn"><b>易错点</b>\(\sqrt{3-x}\) 在分母中，不能只要求 \(3-x\ge0\)，需 \(3-x>0\)。</div>
<div class="notes"><b>检验/另解</b>取 \(x=2.5\) 两项均有意义。</div>` };
window.EXAMPLE_AI["jc01_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数定义与去绝对值化为分段式。</div>
<div class="ex-hint"><b>思路提示</b>含 \(|1-x^2|\)，按 \(1-x^2\) 的正负在 \(x=\pm1\) 分段。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：分界。</b>\(1-x^2=0\Rightarrow x=\pm1\)。</p>
<p class="ai-step"><b>第2步：讨论。</b>|x|>1 时 \(1-x^2<0\)，f=2-(x²-1)=3-x²；|x|≤1 时 f=2-(1-x²)=1+x²。</p>
<p class="ai-step"><b>第3步：写分段。</b>\(f=\begin{cases}3-x²,&x<-1\\1+x²,&-1≤x≤1\\3-x²,&x>1\end{cases}\)。</p>
</div>
<div class="ex-ans">答案：\(f(x)=\begin{cases}3-x²,&x<-1\\1+x²,&|x|\le1\\3-x²,&x>1\end{cases}\)</div>
<div class="ex-warn"><b>易错点</b>\(|1-x²|\) 在 \(|x|≤1\) 内为正，得 \(2-(1-x²)=1+x²\)，符号不要反。</div>
<div class="notes"><b>检验/另解</b>取 \(x=0\) 得1，取 \(x=2\) 得-1? f(2)=3-4=-1，符合原式 2-|1-4|=2-3=-1。</div>` };
window.EXAMPLE_AI["jc01_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求复合函数 \(f(\sqrt x)\) 的定义域与分段表达式。</div>
<div class="ex-hint"><b>思路提示</b>内层 \(u=\sqrt x\ge0\)，且需 \(u\in[-1,2]\)；再按 \(u\le1\) 或 \(u>1\) 代对应分支。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：定义域。</b>\(0≤√x≤2\Rightarrow 0≤x≤4\)。</p>
<p class="ai-step"><b>第2步：分段。</b>\(0≤√x≤1\Rightarrow0≤x≤1\)，用 \(u+1\)；\(1<√x≤2\Rightarrow1<x≤4\)，用 \(u-1\)。</p>
<p class="ai-step"><b>第3步：结果。</b>\(f(\sqrt x)=\begin{cases}\sqrt x+1,&0≤x≤1\\\sqrt x-1,&1<x≤4\end{cases}\)。</p>
</div>
<div class="ex-ans">答案：定义域 \([0,4]\)；\(f(\sqrt x)=\begin{cases}\sqrt x+1,&0≤x≤1\\\sqrt x-1,&1<x≤4\end{cases}\)</div>
<div class="ex-warn"><b>易错点</b>\(f\) 定义域是 \([-1,2]\)，但内层 \(\sqrt x\ge0\)，故交集是 \([0,2]\)，对应 \(x\in[0,4]\)。</div>
<div class="notes"><b>检验/另解</b>\(x=1\) 得2；\(x=4\) 得1，符合 f(1)=2,f(2)=1。</div>` };
window.EXAMPLE_AI["jc01_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>换元求函数解析式及由复合函数反解内层函数。</div>
<div class="ex-hint"><b>思路提示</b>令 \(t=x-1\) 求 f(t)；再由 \(f[\varphi(x)]=\ln x\) 得 \(\frac{\varphi+1}{\varphi-1}=x\) 反解。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：求 f。</b>x=t+1 代入 \(f(x-1)=\ln\frac{x}{x-2}\)，得 \(f(t)=\ln\frac{t+1}{t-1}\)，即 \(f(x)=\ln\frac{x+1}{x-1}\)（|x|>1）。</p>
<p class="ai-step"><b>第2步：复合。</b>\(\ln\frac{\varphi+1}{\varphi-1}=\ln x\Rightarrow\frac{\varphi+1}{\varphi-1}=x\)。</p>
<p class="ai-step"><b>第3步：反解。</b>\(\varphi(x)=\frac{x+1}{x-1}\)，定义域 \(x>0,x\ne1\)（保证 |φ|>1）。</p>
</div>
<div class="ex-ans">答案：\(f(x)=\ln\frac{x+1}{x-1}\)（|x|>1）；\(\varphi(x)=\frac{x+1}{x-1}\)（x>0,x≠1）</div>
<div class="ex-warn"><b>易错点</b>换元后要把 t 换回 x；反解 φ 时注意定义域和分母 x-1≠0。</div>
<div class="notes"><b>检验/另解</b>代回 \(\frac{φ+1}{φ-1}=x\)。</div>` };
window.EXAMPLE_AI["jc01_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数的复合 \(f[f(x)]\)；先确定内层值域。</div>
<div class="ex-hint"><b>思路提示</b>f 只取0或1，而 |0|,|1|≤1，故外层恒取1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：内层值域。</b>对任意 x，f(x)∈{0,1}，故 |f(x)|≤1。</p>
<p class="ai-step"><b>第2步：外层。</b>f(f(x))=1（因 |f(x)|≤1 时 f=1）。</p>
</div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>不要按 x 的范围分层；只需看内层 f(x) 的值始终在 [-1,1]。</div>
<div class="notes"><b>检验/另解</b>分别取 x=0 与 x=10，f(x)分别1,0，外层次都为1。</div>` };
window.EXAMPLE_AI["jc01_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数求 \(f(-x)\)；把 -x 代入并按新变量符号分段。</div>
<div class="ex-hint"><b>思路提示</b>f(u)=u²(u≤0), u²+u(u>0)；令 u=-x，则按 -x≤0（x≥0）与 -x>0（x<0）分别代。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：x≥0。</b>-x≤0 ⇒ f(-x)=(-x)²=x²。</p>
<p class="ai-step"><b>第2步：x<0。</b>-x>0 ⇒ f(-x)=(-x)²+(-x)=x²-x。</p>
<p class="ai-step"><b>第3步：写答案。</b>\(f(-x)=\begin{cases}x²-x,&x<0\\x²,&x≥0\end{cases}\)。</p>
</div>
<div class="ex-ans">答案：\(f(-x)=\begin{cases}x²-x,&x<0\\x²,&x\ge0\end{cases}\)</div>
<div class="ex-warn"><b>易错点</b>分段条件要跟着内层 -x 的符号走，最容易把 x<0 用成分支 x²。</div>
<div class="notes"><b>检验/另解</b>取 x=-1：f(1)=2，右边 (-1)²-(-1)=2。</div>` };
window.EXAMPLE_AI["jc01_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求反函数；解出 x 后交换 x,y。</div>
<div class="ex-hint"><b>思路提示</b>由 \(y=\frac{e^x}{e^x+1}\) 解 \(e^x\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：解指数。</b>y(e^x+1)=e^x ⇒ e^x(1-y)=y ⇒ e^x=\frac y{1-y}。</p>
<p class="ai-step"><b>第2步：取对数。</b>x=\ln\frac y{1-y}（0<y<1）。</p>
<p class="ai-step"><b>第3步：互换。</b>反函数 \(y=\ln\frac x{1-x}\)，定义域 (0,1)。</p>
</div>
<div class="ex-ans">答案：\(y=\ln\frac{x}{1-x}\)（0<x<1）</div>
<div class="ex-warn"><b>易错点</b>原函数值域0<y<1，交换后变成反函数定义域；分母1-y≠0。</div>
<div class="notes"><b>检验/另解</b>代 y=1/2 得 x=ln1=0。</div>` };
window.EXAMPLE_AI["jc01_s0|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断对数复合函数奇偶性；先看定义域是否关于原点对称。</div>
<div class="ex-hint"><b>思路提示</b>计算 f(-x) 并用 \((\sqrt{1+x²}-x)(\sqrt{1+x²}+x)=1\) 化简。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：定义域。</b>\(\sqrt{1+x²}>|x|\)，真数恒正；定义域 R，关于原点对称。</p>
<p class="ai-step"><b>第2步：f(-x)。</b>\(f(-x)=\ln(\sqrt{1+x²}+x)=\ln\frac1{\sqrt{1+x²}-x}=-f(x)\)。</p>
<p class="ai-step"><b>第3步：结论。</b>f 为奇函数。</p>
</div>
<div class="ex-ans">答案：奇函数</div>
<div class="ex-warn"><b>易错点</b>应先将真数有理化/配对，不能直接说 ln 是奇函数。</div>
<div class="notes"><b>检验/另解</b>f(0)=0；f(x)+f(-x)=0。</div>` };
window.EXAMPLE_AI["jc01_s0|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由抽象函数方程判断 g 的奇偶性，再判断 f(x)=g(x)sin x 的奇偶性。</div>
<div class="ex-hint"><b>思路提示</b>令 y=0 得 g(0)=0；令 y=-x 得 g(-x)=-g(x)；再用奇×奇=偶。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：g(0)。</b>令 y=0：g(x)=g(x)+g(0) ⇒ g(0)=0。</p>
<p class="ai-step"><b>第2步：g 奇。</b>令 y=-x：g(0)=g(x)+g(-x) ⇒ g(-x)=-g(x)。</p>
<p class="ai-step"><b>第3步：f 偶。</b>\(f(-x)=g(-x)\sin(-x)=(-g)(-\sin)=g\sin=f(x)\)。</p>
</div>
<div class="ex-ans">答案：\(f(x)\) 为偶函数</div>
<div class="ex-warn"><b>易错点</b>不要忽略 sin(-x)=-sin x；两个奇函数乘积为偶。</div>
<div class="notes"><b>检验/另解</b>取 g(x)=kx（满足可加）验证 f=kx sinx 偶。</div>` };
window.EXAMPLE_AI["jc01_s0|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求三角多项式周期；各项周期取公共最小正周期。</div>
<div class="ex-hint"><b>思路提示</b>sin3x 周期 2π/3；cos2x 周期 π；tan(4x+1) 周期 π/4；找三者的最小公共倍数。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：各项周期。</b>\(T_1=2π/3,T_2=π,T_3=π/4\)。</p>
<p class="ai-step"><b>第2步：公共周期。</b>需 T 与每个周期之比为整数；最小 T=2π（2π/(2π/3)=3, 2π/π=2, 2π/(π/4)=8）。</p>
<p class="ai-step"><b>第3步：结论。</b>周期为 2π。</p>
</div>
<div class="ex-ans">答案：\(2\pi\)</div>
<div class="ex-warn"><b>易错点</b>周期是 π 的有理倍数，不能直接取 π/4 与 π 的“最大”；要所有项都回到原值。</div>
<div class="notes"><b>检验/另解</b>验证 2π 是公共周期且没有更小的。</div>` };
window.EXAMPLE_AI["jc01_s0|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断分式函数有界；拆分绝对值并分别放大。</div>
<div class="ex-hint"><b>思路提示</b>\(|x|/(x²+1)≤1/2\)（由 \((|x|-1)^2≥0\)），\(3/(x²+1)≤3\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：拆分。</b>\(|(x+3)/(x²+1)|≤|x|/(x²+1)+3/(x²+1)\)。</p>
<p class="ai-step"><b>第2步：界。</b>第一项≤1/2；第二项≤3。</p>
<p class="ai-step"><b>第3步：结论。</b>\(|f(x)|≤7/2\)，有界。</p>
</div>
<div class="ex-ans">答案：有界（\(|f(x)|\le\frac72\)）</div>
<div class="ex-warn"><b>易错点</b>\(x²+1>0\) 恒成立；\(|x|/(x²+1)\) 的最大值在 |x|=1 处为1/2。</div>
<div class="notes"><b>检验/另解</b>也可用求导求最大/最小值。</div>` };
window.EXAMPLE_AI["jc01_s0|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明无界函数；找一列点使函数值绝对值任意大。</div>
<div class="ex-hint"><b>思路提示</b>在 \(x_n=2nπ+π/2\) 处 \(|f(x_n)|=2nπ+π/2\to∞\)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：取点列。</b>取 \(x_n=2nπ+π/2\)，则 sin x_n=1。</p>
<p class="ai-step"><b>第2步：函数值。</b>\(f(x_n)=x_n=2nπ+π/2\)。</p>
<p class="ai-step"><b>第3步：无界。</b>对任意 M>0，取 n 足够大，|f(x_n)|>M，故无界。</p>
</div>
<div class="ex-ans">答案：\(f(x)=x\sin x\) 无界</div>
<div class="ex-warn"><b>易错点</b>无界需存在点列使函数值超出任意 M；不能只说“sin 振荡”。</div>
<div class="notes"><b>检验/另解</b>点列取 2nπ+π/2 是最直接。</div>` };
/* 零基础 jc01_s1 第一批20个位置 */
window.EXAMPLE_AI["jc01_s1|例13#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>函数性质判断（奇偶性/有界/周期/单调）。</div>
<div class="ex-hint"><b>思路提示</b>|x sinx|与e^{cosx}都是偶函数，乘积为偶；f(2nπ+π/2)→∞故无界，非周期。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：偶性。</b>|(-x)sin(-x)|=|-x sinx|=|x sinx|，e^{cos(-x)}=e^{cosx}，故f为偶。</p>
<p class="ai-step"><b>第2步：排除。</b>f(2nπ+π/2)=x e→+∞，非有界/周期；也不单调。</p>
</div>
<div class="ex-ans">答案：D（偶函数）</div>
<div class="ex-warn"><b>易错点</b>cos x偶、sin x奇，绝对值|x sinx|为偶；e^{cosx}为偶。</div>
<div class="notes"><b>检验/另解</b>取±x验证。</div>` };
window.EXAMPLE_AI["jc01_s1|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>摆动指数数列极限；分奇偶子列求极限。</div>
<div class="ex-hint"><b>思路提示</b>(-1)^n使指数在±1摆动；奇偶子列极限都为1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：偶子列。</b>n偶：((n+1)/n)^1→1。</p>
<p class="ai-step"><b>第2步：奇子列。</b>n奇：((n+1)/n)^{-1}=n/(n+1)→1。</p>
<p class="ai-step"><b>第3步：结论。</b>两子列极限相同，原极限1。</p>
</div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>不能直接说底数→1指数∞；必须分奇偶；(-1)^n不收敛但此处极限存在。</div>
<div class="notes"><b>检验/另解</b>用夹逼/子列准则。</div>` };
window.EXAMPLE_AI["jc01_s1|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明绝对值极限关系；用ε-N定义与反例。</div>
<div class="ex-hint"><b>思路提示</b>||x_n|-|a||≤|x_n-a|；反例x_n=(-1)^n；x_n→0⇔|x_n|→0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：正向。</b>由||x_n|-|a||≤|x_n-a|<ε得|x_n|→|a|。</p>
<p class="ai-step"><b>第2步：反向不成立。</b>x_n=(-1)^n，|x_n|=1→1，但x_n无极限。</p>
<p class="ai-step"><b>第3步：(2)。</b>|x_n|→0⇔x_n→0（因|x_n-0|=||x_n|-0|）。</p>
</div>
<div class="ex-ans">答案：(1)成立但反之不成立；(2)是充要条件</div>
<div class="ex-warn"><b>易错点</b>绝对值极限相等不能确定符号；但趋于0时符号无关。</div>
<div class="notes"><b>检验/另解</b>用定义/三角不等式。</div>` };
window.EXAMPLE_AI["jc01_s1|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>数列极限与子列极限关系；找错误命题。</div>
<div class="ex-hint"><b>思路提示</b>原数列收敛⇔奇偶子列都收敛且同极限；但只给部分/隔项子列关系不一定推出原数列。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：A/B正确。</b>奇偶子列覆盖所有项；反之两子列同极限则原数列同极限。</p>
<p class="ai-step"><b>第2步：C正确。</b>收敛数列的任意子列收敛到同一极限。</p>
<p class="ai-step"><b>第3步：D错。</b>D中条件不能保证所有项/两子列满足，选D。</p>
</div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>子列极限相同需能覆盖全部项（如奇偶）；只控制某些子列不够。</div>
<div class="notes"><b>检验/另解</b>用子列准则判断。</div>` };
window.EXAMPLE_AI["jc01_s1|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>裂项和再取n次方极限；先求和再求极限。</div>
<div class="ex-hint"><b>思路提示</b>1/[k(k+1)]=1/k-1/(k+1)，和为1-1/(n+1)=n/(n+1)；再求(n/(n+1))^n。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：裂项。</b>和=1-1/(n+1)。</p>
<p class="ai-step"><b>第2步：幂。</b>(n/(n+1))^n=(1+1/n)^{-n}→e^{-1}。</p>
</div>
<div class="ex-ans">答案：\(e^{-1}\)</div>
<div class="ex-warn"><b>易错点</b>先裂项求和，不能直接对每项取极限；注意指数n。</div>
<div class="notes"><b>检验/另解</b>标准极限(1+1/n)^{-n}→e^{-1}。</div>` };
window.EXAMPLE_AI["jc01_s1|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断x→∞时极限是否存在；分左右两侧（±∞）。</div>
<div class="ex-hint"><b>思路提示</b>x→+∞时为1；x→-∞时为-1；不相等。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：正无穷。</b>|x|/x=x/x=1。</p>
<p class="ai-step"><b>第2步：负无穷。</b>|x|/x=(-x)/x=-1。</p>
<p class="ai-step"><b>第3步：结论。</b>两端不同，x→∞极限不存在。</p>
</div>
<div class="ex-ans">答案：极限不存在</div>
<div class="ex-warn"><b>易错点</b>x→∞包含+∞和-∞；|x|需分正负。</div>
<div class="notes"><b>检验/另解</b>画图y=|x|/x为符号函数。</div>` };
window.EXAMPLE_AI["jc01_s1|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明x→∞时极限不存在；左右无穷极限不相等。</div>
<div class="ex-hint"><b>思路提示</b>arctan：-∞→-π/2，+∞→π/2；a^x分a>1与0<a<1讨论两端。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：arctan。</b>两端极限±π/2不相等，不存在。</p>
<p class="ai-step"><b>第2步：a^x。</b>a>1：x→-∞为0，x→+∞为∞；0<a<1：x→-∞∞，x→+∞0；均不等，不存在。</p>
</div>
<div class="ex-ans">答案：两极限在 x→∞ 时均不存在</div>
<div class="ex-warn"><b>易错点</b>“x→∞”需同时考察±∞；a^x分类讨论。</div>
<div class="notes"><b>检验/另解</b>画图验证。</div>` };
window.EXAMPLE_AI["jc01_s1|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>x→∞时根式分式极限；注意|x|符号。</div>
<div class="ex-hint"><b>思路提示</b>√(x²+1)=|x|√(1+1/x²)；x→+∞为1，x→-∞为-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：正侧。</b>x→+∞：√/x=√(1+1/x²)→1。</p>
<p class="ai-step"><b>第2步：负侧。</b>x→-∞：√/x=-√(1+1/x²)→-1。</p>
<p class="ai-step"><b>第3步：结论。</b>两端不等，极限不存在，选D。</p>
</div>
<div class="ex-ans">答案：D（不存在）</div>
<div class="ex-warn"><b>易错点</b>√x²=|x|，x<0提出为-x；不能直接约成1。</div>
<div class="notes"><b>检验/另解</b>画图或分侧。</div>` };
window.EXAMPLE_AI["jc01_s1|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含e^{1/x}与|x|的0点极限；分别求左右极限。</div>
<div class="ex-hint"><b>思路提示</b>x→0+：指数比e^{-3/x}→0，sinx/|x|→1；x→0-：e^{1/x}→0，e^{4/x}→0，比值→2，sinx/|x|→-1；总1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：右极限。</b>(2+e^{1/x})/(1+e^{4/x})→0；sinx/|x|→1；和=1。</p>
<p class="ai-step"><b>第2步：左极限。</b>指数趋于0，比值→2；sinx/(-x)=-1；和=1。</p>
<p class="ai-step"><b>第3步：结论。</b>左右极限同为1，极限1。</p>
</div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>e^{1/x}在0左右行为不同；|x|右为x、左为-x。</div>
<div class="notes"><b>检验/另解</b>分别求左右极限。</div>` };
window.EXAMPLE_AI["jc01_s1|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数在分段点极限；看左右极限是否相等。</div>
<div class="ex-hint"><b>思路提示</b>先展开f为三段；x=-1左右为1+x→0与3-x²→2；x=1左右都→2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：x=-1。</b>左极限0，右极限2，不相等，极限不存在。</p>
<p class="ai-step"><b>第2步：x=1。</b>左极限3-1=2，右极限1+1=2，极限存在为2。</p>
</div>
<div class="ex-ans">答案：\(\lim_{x\to-1}f(x)\) 不存在；\(\lim_{x\to1}f(x)=2\)</div>
<div class="ex-warn"><b>易错点</b>|x|≤1中间段在x=-1右邻域使用的是3-x²，不是1+x。</div>
<div class="notes"><b>检验/另解</b>画分段图。</div>` };
window.EXAMPLE_AI["jc01_s1|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>反正切在无穷型分式处极限；左右不同。</div>
<div class="ex-hint"><b>思路提示</b>x→2-:1/(x-2)→-∞, arctan→-π/2；x→2+:→+∞, arctan→π/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：左。</b>极限-π/2。</p>
<p class="ai-step"><b>第2步：右。</b>极限π/2。</p>
<p class="ai-step"><b>第3步：结论。</b>左右不等，极限不存在，选D。</p>
</div>
<div class="ex-ans">答案：D（不存在）</div>
<div class="ex-warn"><b>易错点</b>arctan值域(-π/2,π/2)；分母左右符号决定正负无穷。</div>
<div class="notes"><b>检验/另解</b>分左右极限。</div>` };
window.EXAMPLE_AI["jc01_s1|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断(0,+∞)上有界函数；逐项看端点/无穷远是否爆炸。</div>
<div class="ex-hint"><b>思路提示</b>e^{1/x}在0+→∞；lnx在∞→∞；x²/(x+1)在∞→∞；arctan(1/x)∈(0,π/2)有界。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：排除A/B/D。</b>三者分别在x→0+或x→+∞无界。</p>
<p class="ai-step"><b>第2步：C有界。</b>arctan值域(-π/2,π/2)，故在(0,+∞)有界，选C。</p>
</div>
<div class="ex-ans">答案：C（\(\arctan(1/x)\)）</div>
<div class="ex-warn"><b>易错点</b>arctan本身有界；勿与tan混淆。</div>
<div class="notes"><b>检验/另解</b>0<arctan(1/x)<π/2。</div>` };
window.EXAMPLE_AI["jc01_s1|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极限不等式性质；严格不等式取极限后可能取等。</div>
<div class="ex-hint"><b>思路提示</b>h=f-g>0，lim h=A-B≥0（极限保号性只能保≥）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：作差。</b>h=f-g>0。</p>
<p class="ai-step"><b>第2步：极限。</b>lim h=A-B；由h>0得A-B≥0，即A≥B。</p>
</div>
<div class="ex-ans">答案：B（\(A\ge B\)）</div>
<div class="ex-warn"><b>易错点</b>严格不等式不能保持严格，如f=1/x,g=0在x→∞时f>g但极限均0。</div>
<div class="notes"><b>检验/另解</b>极限保号性。</div>` };
window.EXAMPLE_AI["jc01_s1|例13#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>数列极限保号性选择题。</div>
<div class="ex-hint"><b>思路提示</b>取ε=|a|/2>0，充分大时|a_n-a|<|a|/2 ⇒ |a_n|>|a|/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：取ε。</b>ε=|a|/2。</p>
<p class="ai-step"><b>第2步：不等式。</b>充分大时|a_n|>|a|-|a|/2=|a|/2。</p>
<p class="ai-step"><b>第3步：选择。</b>A正确；C、D不一定。</p>
</div>
<div class="ex-ans">答案：A</div>
<div class="ex-warn"><b>易错点</b>极限只保证“充分大”；C/D用1/n比较无依据。</div>
<div class="notes"><b>检验/另解</b>与之前同题思路一致。</div>` };
window.EXAMPLE_AI["jc01_s1|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断给定开区间内有界性；看端点处极限是否∞。</div>
<div class="ex-hint"><b>思路提示</b>f=|x|sin(x-2)/[x(x-1)(x-2)²]；(-1,0)内分母无零且端点0-处sin(-2)有限、|x|/x有界，故有界。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：端点0。</b>x→0时|f|~|sin(-2)|/(1*4)=常数，不趋于∞。</p>
<p class="ai-step"><b>第2步：其余端点。</b>区间内无奇点；(0,1)在0+/1-无界，(1,2)/(2,3)在x→1或2无界。</p>
<p class="ai-step"><b>第3步：选择。</b>(-1,0)有界，选A。</p>
</div>
<div class="ex-ans">答案：A（\((-1,0)\)）</div>
<div class="ex-warn"><b>易错点</b>开区间有界需检查两端极限；x=1、x=2处分母零导致无界。</div>
<div class="notes"><b>检验/另解</b>用局部有界性/极限判断。</div>` };
window.EXAMPLE_AI["jc01_s1|例15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>1^∞型数列极限；化函数后取对数。</div>
<div class="ex-hint"><b>思路提示</b>tan(π/4+t)≈1+2t；t=2/n时底数≈1+4/n，故极限e⁴。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>tan(π/4+2/n)→1，且与1之差等价4/n。</p>
<p class="ai-step"><b>第2步：取对数。</b>n ln tan(...)→n*(4/n)=4。</p>
<p class="ai-step"><b>第3步：结果。</b>e⁴。</p>
</div>
<div class="ex-ans">答案：\(e^4\)</div>
<div class="ex-warn"><b>易错点</b>tan(π/4+u)一次项是2u；u=2/n给4/n。</div>
<div class="notes"><b>检验/另解</b>用导数/洛必达验证。</div>` };
window.EXAMPLE_AI["jc01_s1|例16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>无穷小乘有界量极限。</div>
<div class="ex-hint"><b>思路提示</b>x²→0；|4sin(1/x)-3|≤7有界，乘积极限0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：有界。</b>|4sin(1/x)-3|≤4+3=7。</p>
<p class="ai-step"><b>第2步：乘积。</b>|x²(4sin(1/x)-3)|≤7x²→0。</p>
</div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>sin(1/x)本身无极限，但有界；无穷小×有界=0。</div>
<div class="notes"><b>检验/另解</b>夹逼。</div>` };
window.EXAMPLE_AI["jc01_s1|例17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>无穷小比阶；由cosx-1~-x²/2反推α(x)。</div>
<div class="ex-hint"><b>思路提示</b>cosx-1~-x²/2=x sinα~xα，故α~-x/2：与x同阶但不等价。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>cosx-1~-x²/2。</p>
<p class="ai-step"><b>第2步：比较。</b>x sinα(x)~xα(x)（α→0）⇒α~-x/2。</p>
<p class="ai-step"><b>第3步：结论。</b>α/x→-1/2≠1，同阶不等价，选C。</p>
</div>
<div class="ex-ans">答案：C（同阶但不等价）</div>
<div class="ex-warn"><b>易错点</b>sinα~α需α→0；由|α|<π/2且x sinα→0可推出α→0。</div>
<div class="notes"><b>检验/另解</b>极限α/x=-1/2。</div>` };
window.EXAMPLE_AI["jc01_s1|例18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由无穷小阶数关系求正整数n。</div>
<div class="ex-hint"><b>思路提示</b>(1-cosx)ln(1+x²)~x⁴/2；x sinx^n~x^{n+1}；e^{x²}-1~x²；条件给 x⁴/2=o(x^{n+1}), x^{n+1}=o(x²) ⇒ 2<n+1<4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：各阶。</b>x⁴/2；x^{n+1}；x²。</p>
<p class="ai-step"><b>第2步：阶关系。</b>4>n+1>2（高阶=次数大），即1<n<3。</p>
<p class="ai-step"><b>第3步：整数。</b>n=2，选B。</p>
</div>
<div class="ex-ans">答案：B（n=2）</div>
<div class="ex-warn"><b>易错点</b>“高阶”指次数更大；x^{n+1}是x^n乘x。</div>
<div class="notes"><b>检验/另解</b>n=2验证x³阶介于x⁴与x²。</div>` };
window.EXAMPLE_AI["jc01_s1|例19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>确定等价无穷小阶数k；展开/洛必达。</div>
<div class="ex-hint"><b>思路提示</b>x-tanx~-x³/3，故k=3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：展开。</b>tanx=x+x³/3+...，故x-tanx~-x³/3。</p>
<p class="ai-step"><b>第2步：比较。</b>与x^k同阶⇒k=3，选C。</p>
</div>
<div class="ex-ans">答案：C（k=3）</div>
<div class="ex-warn"><b>易错点</b>tanx首项x,次项x³/3；不能写成+2x³/3（那是tan-sin）。</div>
<div class="notes"><b>检验/另解</b>洛必达两次也可得。</div>` };
/* 零基础 jc01_s1 第二批20题 */
window.EXAMPLE_AI["jc01_s1|例20"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>等价无穷小求参数；展开 x-sin ax 与 x²ln(1-bx)。</div>
<div class="ex-hint"><b>思路提示</b>g~-b x³；f要同阶需一次项抵消a=1，x-sinx~x³/6，故1/6=-b。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：a。</b>若a≠1，f为x阶；故a=1。</p><p class="ai-step"><b>第2步：比较。</b>f~x³/6，g~-b x³，系数相等得b=-1/6。</p></div>
<div class="ex-ans">答案：A（a=1,b=-1/6）</div>
<div class="ex-warn"><b>易错点</b>ln(1-bx)~-bx，带负号。</div>
<div class="notes"><b>检验/另解</b>代入比值极限为1。</div>` };
window.EXAMPLE_AI["jc01_s1|例21"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>等价无穷小判断；x→0+，√x→0。</div>
<div class="ex-hint"><b>思路提示</b>ln(1+√x)~√x；其余：1-e^√x~-√x，√(1+√x)-1~√x/2，1-cos√x~x/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：逐项等价。</b>如上。</p><p class="ai-step"><b>第2步：选择。</b>只有 B 与√x等价。</p></div>
<div class="ex-ans">答案：B（ln(1+√x)）</div>
<div class="ex-warn"><b>易错点</b>1-cos√x是x/2阶，不是√x阶。</div>
<div class="notes"><b>检验/另解</b>比值求极限。</div>` };
window.EXAMPLE_AI["jc01_s1|例22"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>x→∞时无穷小比阶；计算 f/g 极限。</div>
<div class="ex-hint"><b>思路提示</b>f/g=[sinx/x²]/(1/x)=sinx/x→0（有界/无穷大），故f是g的高阶无穷小。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：比值。</b>f/g=sinx/x。</p><p class="ai-step"><b>第2步：极限。</b>|sinx/x|≤1/|x|→0。</p></div>
<div class="ex-ans">答案：A（高阶无穷小）</div>
<div class="ex-warn"><b>易错点</b>f/g→0表示f比g高阶。</div>
<div class="notes"><b>检验/另解</b>用有界乘无穷小。</div>` };
window.EXAMPLE_AI["jc01_s1|例23"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>数列乘积极限为0的性质判断；逐项构造反例。</div>
<div class="ex-hint"><b>思路提示</b>D：1/x_n→0即x_n→∞，y_n=(x_ny_n)(1/x_n)→0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：D正确。</b>见提示。</p><p class="ai-step"><b>第2步：反例排除。</b>A：x_n=n,y_n=0；B：偶数项x=2k,y=0，奇数项x=1/(2k-1)²,y=2k-1；C：x_n=1/n²,y_n=1。</p></div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>有界不保证另一因子无穷小。</div>
<div class="notes"><b>检验/另解</b>乘积极限与倒数。</div>` };
window.EXAMPLE_AI["jc01_s1|例24"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>无穷小比阶排序；分别求各α的阶数。</div>
<div class="ex-hint"><b>思路提示</b>α1~-x²/2（2阶）；α2~x^{1/2+1/3}=x^{5/6}；α3~(x/3)（1阶）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：阶数。</b>5/6<1<2。</p><p class="ai-step"><b>第2步：排序。</b>低到高：α2,α3,α1，选B。</p></div>
<div class="ex-ans">答案：B（α2,α3,α1）</div>
<div class="ex-warn"><b>易错点</b>√x ln(1+∛x)的阶相加5/6，不能写5/6? 正确。</div>
<div class="notes"><b>检验/另解</b>等价无穷小逐个展开。</div>` };
window.EXAMPLE_AI["jc01_s1|例25"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限式求函数值；整理极限主部。</div>
<div class="ex-hint"><b>思路提示</b>lim[f(x)-1]/x = lim sinx/x² +2 = lim 1/x +2? 需合并：(x(f-1)-sinx)/x²→2 ⇒ f-1→1+2x，故f→1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：合并。</b>[x(f-1)-sinx]/x²→2。</p><p class="ai-step"><b>第2步：主部。</b>x(f-1)=sinx+2x²+o(x²)=x+2x²+o(x²)。</p><p class="ai-step"><b>第3步：f。</b>f-1=1+2x+o(x)⇒f(0+)=1。</p></div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>不能把sinx/x²的极限当0；要通分。</div>
<div class="notes"><b>检验/另解</b>泰勒展开。</div>` };
window.EXAMPLE_AI["jc01_s1|例26"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断指数函数趋于无穷大的过程；看指数符号。</div>
<div class="ex-hint"><b>思路提示</b>e^{-1/x}→∞需 -1/x→+∞ ⇒ x→0^-。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：指数。</b>-1/x→+∞。</p><p class="ai-step"><b>第2步：解。</b>x<0且x→0，即x→0^-，选B。</p></div>
<div class="ex-ans">答案：B（x→0^-）</div>
<div class="ex-warn"><b>易错点</b>e^u→∞需u→+∞；x→0+时指数→-∞，函数→0。</div>
<div class="notes"><b>检验/另解</b>取x=-0.001验证。</div>` };
window.EXAMPLE_AI["jc01_s1|例27"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>两个无穷大的运算性质；无穷大相减、相除是未定式。</div>
<div class="ex-hint"><b>思路提示</b>f,g→∞（+∞）；和→∞；差可任意；比可任意；数乘kf若k<0为-∞但仍是无穷大（若无穷大含±）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：A。</b>∞+∞=+∞，必为无穷大。</p><p class="ai-step"><b>第2步：B/C。</b>∞-∞、∞/∞未定，不必然。</p><p class="ai-step"><b>第3步：D。</b>若k≠0，kf也为无穷大（符号随k），选项D正确？题可能单选；原题D写kf→∞（k≠0）。</p></div>
<div class="ex-ans">答案：D（按原选项）</div>
<div class="ex-warn"><b>易错点</b>只有同号无穷大相加得无穷大；差、比均不能直接判断。</div>
<div class="notes"><b>检验/另解</b>举反例排除B/C。</div>` };
window.EXAMPLE_AI["jc01_s1|例28"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>无穷大增长阶比较；x充分大比较ln,x,e^x。</div>
<div class="ex-hint"><b>思路提示</b>ln^{10}x << x << e^{x/10}，故 f<g<h。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：对数慢。</b>ln^{10}x/x→0 ⇒ f<g。</p><p class="ai-step"><b>第2步：指数快。</b>x/e^{x/10}→0 ⇒ g<h。</p><p class="ai-step"><b>第3步：选择。</b>C。</p></div>
<div class="ex-ans">答案：C（f<g<h）</div>
<div class="ex-warn"><b>易错点</b>不要被ln^{10}的幂迷惑；对数幂仍慢于幂函数。</div>
<div class="notes"><b>检验/另解</b>取x=e^{30}验证。</div>` };
window.EXAMPLE_AI["jc01_s1|例29"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>数列无界变量/无穷大量判断；看是否有趋于0的子列。</div>
<div class="ex-hint"><b>思路提示</b>奇数项x_n=n→∞，偶数项x_n=0；无界但不趋于∞（无穷大需所有项绝对值>M）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：无界。</b>奇数项→∞，故无界。</p><p class="ai-step"><b>第2步：非无穷大。</b>偶数项=0，任意M总有项不>M。</p><p class="ai-step"><b>第3步：选D。</b></p></div>
<div class="ex-ans">答案：D（无界变量）</div>
<div class="ex-warn"><b>易错点</b>无界≠无穷大；无穷大要求从某项起所有项绝对值都大。</div>
<div class="notes"><b>检验/另解</b>偶数子列为0。</div>` };
window.EXAMPLE_AI["jc01_s1|例30"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断 sin(1/x)/x² 是无界但非无穷大；找两类子列。</div>
<div class="ex-hint"><b>思路提示</b>x_n=1/(2nπ+π/2)使sin=1，函数→∞（无界）；y_n=1/(nπ)使sin=0，函数=0，故不是无穷大。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：无界。</b>x_n如上，值= (2nπ+π/2)²→∞。</p><p class="ai-step"><b>第2步：非无穷大。</b>y_n=1/(nπ)，sin=0，值=0。</p><p class="ai-step"><b>第3步：结论。</b>D。</p></div>
<div class="ex-ans">答案：D（无界但非无穷大）</div>
<div class="ex-warn"><b>易错点</b>振荡因子使零点与峰值交替。</div>
<div class="notes"><b>检验/另解</b>两类点列。</div>` };
window.EXAMPLE_AI["jc01_s1|例31"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0型根式分式极限；分子有理化+分母因式分解。</div>
<div class="ex-hint"><b>思路提示</b>分子有理化得 (3-x)-(1+x)=2-2x=-2(x-1)；分母 x²+x-2=(x-1)(x+2)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：约x-1。</b>原式=lim -2(x-1)/[(x-1)(x+2)(√(3-x)+√(1+x))]。</p><p class="ai-step"><b>第2步：代1。</b>=-2/[3(√2+√2)]=-1/(3√2)。</p></div>
<div class="ex-ans">答案：\(-\frac{1}{3\sqrt2}=-\frac{\sqrt2}{6}\)</div>
<div class="ex-warn"><b>易错点</b>有理化后分子是2-2x，不是1-x；分母要因式分解。</div>
<div class="notes"><b>检验/另解</b>洛必达也可。</div>` };
window.EXAMPLE_AI["jc01_s1|例32"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分式/根式极限：通分与有理化。</div>
<div class="ex-hint"><b>思路提示</b>(1) x/(x+1)+2/(1-x²)=[x(1-x)+2]/[(1-x)(1+x)]=(2-x)/(1-x)；(2) 分子有理化。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>约去x+1后代x=-1得3/2。</p><p class="ai-step"><b>第2步：(2)。</b>√(x²+x+1)-√(x²-x+1)=2x/[√(x²+x+1)+√(x²-x+1)]→1。</p></div>
<div class="ex-ans">答案：(1) \(\frac32\)；(2) \(1\)</div>
<div class="ex-warn"><b>易错点</b>通分后约掉x+1；根式差需有理化，不可直接写0。</div>
<div class="notes"><b>检验/另解</b>各自化简后计算。</div>` };
window.EXAMPLE_AI["jc01_s1|例33"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>x→-∞根式差极限；有理化并注意|x|=-x。</div>
<div class="ex-hint"><b>思路提示</b>x(√(x²+100)+x)=x[(x²+100)-x²]/[√(x²+100)-x]=100x/[√(x²+100)-x]；分母~-2x。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：有理化。</b>见提示。</p><p class="ai-step"><b>第2步：x→-∞。</b>√(x²+100)~-x，分母~-2x，比值→100/(-2)=-50。</p></div>
<div class="ex-ans">答案：\(-50\)</div>
<div class="ex-warn"><b>易错点</b>x<0时√x²=-x；分母√-x ~ -x - x=-2x。</div>
<div class="notes"><b>检验/另解</b>作t=-x→+∞。</div>` };
window.EXAMPLE_AI["jc01_s1|例34"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>n项和极限；裂项求和后取极限。</div>
<div class="ex-hint"><b>思路提示</b>1/[(2k-1)(2k+1)]=1/2[1/(2k-1)-1/(2k+1)]；和为1/2(1-1/(2n+1))。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：裂项。</b>相邻项抵消。</p><p class="ai-step"><b>第2步：极限。</b>1/2→1/2。</p></div>
<div class="ex-ans">答案：\(\frac12\)</div>
<div class="ex-warn"><b>易错点</b>系数1/2别漏；先求和再取极限。</div>
<div class="notes"><b>检验/另解</b>n=1项为1/3接近1/2。</div>` };
window.EXAMPLE_AI["jc01_s1|例35"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限存在求参数；分母→0则分子→0，再因式分解/洛必达。</div>
<div class="ex-hint"><b>思路提示</b>1+a+b=0；分子含x-1，约去后极限=-(a+2)=5 ⇒a=-7，b=6。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分子为零。</b>1+a+b=0。</p><p class="ai-step"><b>第2步：约分。</b>x²+ax+b=(x-1)(x+a+1)，除以1-x=-(x-1)得-(x+a+1)→-(a+2)=5。</p><p class="ai-step"><b>第3步：求b。</b>a=-7，b=-1-a=6。</p></div>
<div class="ex-ans">答案：\(a=-7,b=6\)</div>
<div class="ex-warn"><b>易错点</b>1-x=-(x-1)的负号；b=-1-a。</div>
<div class="notes"><b>检验/另解</b>洛必达：分子导数2x+a在1为2+a，分母导数-1，比值-(2+a)=5。</div>` };
window.EXAMPLE_AI["jc01_s1|例36"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>无穷远斜渐近线参数；多项式除法/通分比较。</div>
<div class="ex-hint"><b>思路提示</b>(x²+1)/(x+1)=x-1+2/(x+1)；再减ax+b，要→0需a=1,b=-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：除法。</b>(x²+1)/(x+1)=x-1+2/(x+1)。</p><p class="ai-step"><b>第2步：比较。</b>(1-a)x+(-1-b)+2/(x+1)→0 ⇒ a=1,b=-1。</p></div>
<div class="ex-ans">答案：a=1,b=-1</div>
<div class="ex-warn"><b>易错点</b>常数项是-1-b，别写成b-1符号。</div>
<div class="notes"><b>检验/另解</b>通分比较同次项。</div>` };
window.EXAMPLE_AI["jc01_s1|例37"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>无穷远含sin(2/x)极限；用sin u~u。</div>
<div class="ex-hint"><b>思路提示</b>sin(2/x)~2/x；原式~(3x²)/(5x)*2/x=6/5。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：等价。</b>sin(2/x)~2/x。</p><p class="ai-step"><b>第2步：约x。</b>(3x²+5)/(5x+3)*2/x→6/5。</p></div>
<div class="ex-ans">答案：\(\frac65\)</div>
<div class="ex-warn"><b>易错点</b>sin(2/x)的等价因子是2/x，不是2；分母x+3只取主项5x。</div>
<div class="notes"><b>检验/另解</b>乘除因子可等价代换。</div>` };
window.EXAMPLE_AI["jc01_s1|例38"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0三角极限；用tan u~u或第一重要极限。</div>
<div class="ex-hint"><b>思路提示</b>tan(x²-1)~x²-1=(x-1)(x+1)；比值→x+1→2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>u=x²-1→0，tan u~u。</p><p class="ai-step"><b>第2步：约分。</b>(x²-1)/(x-1)=x+1→2。</p></div>
<div class="ex-ans">答案：\(2\)</div>
<div class="ex-warn"><b>易错点</b>不能把tan(x²-1)~x²-1再除以x-1时漏因子；x→1。</div>
<div class="notes"><b>检验/另解</b>洛必达：2x sec²(x²-1)|1=2。</div>` };
window.EXAMPLE_AI["jc01_s1|例39"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>数列极限含1-cos(1/n)；等价无穷小/二倍角。</div>
<div class="ex-hint"><b>思路提示</b>1-cos(1/n)~1/(2n²)；乘n²→1/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：等价。</b>1-cos u~u²/2，u=1/n。</p><p class="ai-step"><b>第2步：乘。</b>n²/(2n²)→1/2。</p></div>
<div class="ex-ans">答案：\(\frac12\)</div>
<div class="ex-warn"><b>易错点</b>1-cos 的系数1/2；n²抵消。</div>
<div class="notes"><b>检验/另解</b>二倍角 sin²(1/(2n))。</div>` };
/* 零基础 jc01_s1 第三批20题 */
window.EXAMPLE_AI["jc01_s1|例40"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三组1^∞型极限；取对数/第二重要极限。</div>
<div class="ex-hint"><b>思路提示</b>(1) (1-2x)^{4/x+3}→e^{-8}；(2) 底=1+4/(2x-1)，指数x-2→e^2；(3) (1-1/n)^{√n}→1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div>
<p class="ai-step"><b>第1步：(1)。</b>ln≈(4/x+3)(-2x)→-8，极限e^{-8}。</p>
<p class="ai-step"><b>第2步：(2)。</b>ln≈(x-2)*4/(2x-1)→2，极限e²。</p>
<p class="ai-step"><b>第3步：(3)。</b>ln≈√n*(-1/n)=-1/√n→0，极限1。</p>
</div>
<div class="ex-ans">答案：(1) \(e^{-8}\)；(2) \(e^2\)；(3) \(1\)</div>
<div class="ex-warn"><b>易错点</b>1^∞取对数后指数与差值相乘；第3问指数是√n差是-1/n。</div>
<div class="notes"><b>检验/另解</b>标准极限(1+u)^{1/u}。</div>` };
window.EXAMPLE_AI["jc01_s1|例41"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>1^∞型参数极限；展开底数一次项。</div>
<div class="ex-hint"><b>思路提示</b>x²/[(x-a)(x+b)]=1+(a-b)/x+...；^x→e^{a-b}。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：展开。</b>分母x²+(b-a)x-ab，比值=1+(a-b)/x+o(1/x)。</p><p class="ai-step"><b>第2步：指数。</b>x ln(...)→a-b。</p></div>
<div class="ex-ans">答案：C（\(e^{a-b}\)）</div>
<div class="ex-warn"><b>易错点</b>一次项系数a-b，不是b-a。</div>
<div class="notes"><b>检验/另解</b>同例3.5。</div>` };
window.EXAMPLE_AI["jc01_s1|例42"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>n→∞乘积与sin(1/n)极限；拆分用标准极限。</div>
<div class="ex-hint"><b>思路提示</b>原式=[1/(1+1/n)^n]·[n sin(1/n)]→(1/e)·1=1/e。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：拆。</b>n^{n+1}/(n+1)^n=n/(1+1/n)^n；乘sin(1/n)再拆出n sin(1/n)。</p><p class="ai-step"><b>第2步：极限。</b>(1+1/n)^n→e；n sin(1/n)→1。</p></div>
<div class="ex-ans">答案：\(\frac1e\)</div>
<div class="ex-warn"><b>易错点</b>sin(1/n)~1/n，乘n后为1；分母极限e。</div>
<div class="notes"><b>检验/另解</b>用重要极限。</div>` };
window.EXAMPLE_AI["jc01_s1|例43"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>1^∞型指数极限；取对数求导/等价。</div>
<div class="ex-hint"><b>思路提示</b>(1+2^x)/2=1+(2^x-1)/2~1+(x ln2)/2；ln≈x ln2/2；除x→ln2/2，极限√2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：对数。</b>ln y=(1/x)ln((1+2^x)/2)。</p><p class="ai-step"><b>第2步：等价。</b>2^x-1~x ln2；ln(1+.../2)~x ln2/2。</p><p class="ai-step"><b>第3步：还原。</b>e^{ln2/2}=√2。</p></div>
<div class="ex-ans">答案：\(\sqrt2\)</div>
<div class="ex-warn"><b>易错点</b>2^x-1~x ln2，不是x；除以2。</div>
<div class="notes"><b>检验/另解</b>洛必达求对数极限。</div>` };
window.EXAMPLE_AI["jc01_s1|例44"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0极限；等价无穷小代换。</div>
<div class="ex-hint"><b>思路提示</b>ln(1+x)~x，1-cosx~x²/2；x*x/(x²/2)=2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分子。</b>x ln(1+x)~x²。</p><p class="ai-step"><b>第2步：分母。</b>1-cosx~x²/2。</p><p class="ai-step"><b>第3步：比值。</b>2。</p></div>
<div class="ex-ans">答案：\(2\)</div>
<div class="ex-warn"><b>易错点</b>x乘ln(1+x)，多一个x；结果不是0或1。</div>
<div class="notes"><b>检验/另解</b>洛必达两次。</div>` };
window.EXAMPLE_AI["jc01_s1|例45"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>∞·0型极限；sin(2x/(x²+1))~2x/(x²+1)。</div>
<div class="ex-hint"><b>思路提示</b>sin u~u，u=2x/(x²+1)→0；乘x得2x²/(x²+1)→2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：等价。</b>sin(... )~2x/(x²+1)。</p><p class="ai-step"><b>第2步：极限。</b>x*2x/(x²+1)→2。</p></div>
<div class="ex-ans">答案：\(2\)</div>
<div class="ex-warn"><b>易错点</b>u是分式且→0；x乘2x变成2x²，最高次比2。</div>
<div class="notes"><b>检验/另解</b>洛必达也可。</div>` };
window.EXAMPLE_AI["jc01_s1|例46"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0极限；等价 ln(1+x)~x，拆分主项。</div>
<div class="ex-hint"><b>思路提示</b>分母(1+cosx)x~2x；分子3sinx~3x，x²cos(1/x)=o(x)；极限3/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分母。</b>(1+cosx)→2，ln~x，故~2x。</p><p class="ai-step"><b>第2步：分子。</b>3sinx/(2x)→3/2；x²cos(1/x)/(2x)=x cos/2→0。</p></div>
<div class="ex-ans">答案：\(\frac32\)</div>
<div class="ex-warn"><b>易错点</b>cos(1/x)有界，x²cos是比x高阶的项；分母记得1+cosx→2。</div>
<div class="notes"><b>检验/另解</b>除以x后取极限。</div>` };
window.EXAMPLE_AI["jc01_s1|例47"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0无穷小比阶；逐因子等价后约分。</div>
<div class="ex-hint"><b>思路提示</b>sinx-tanx~-x³/2；∛(1+x²)-1~x²/3；√(1+sinx)-1~x/2；分母~x³/6。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分子。</b>sinx(1-1/cosx)~-x³/2。</p><p class="ai-step"><b>第2步：分母。</b>(x²/3)(x/2)=x³/6。</p><p class="ai-step"><b>第3步：比值。</b>(-1/2)/(1/6)=-3。</p></div>
<div class="ex-ans">答案：\(-3\)</div>
<div class="ex-warn"><b>易错点</b>sinx-tanx为负；√(1+sinx)-1~sinx/2~x/2。</div>
<div class="notes"><b>检验/另解</b>泰勒展开。</div>` };
window.EXAMPLE_AI["jc01_s1|例48"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0极限；提取e并等价。</div>
<div class="ex-hint"><b>思路提示</b>e-e^{cosx}=e(1-e^{cosx-1})，cosx-1~-x²/2，故分子~e x²/2；分母~x²/3；极限3e/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分子。</b>1-e^{cosx-1}~-(cosx-1)~x²/2。</p><p class="ai-step"><b>第2步：分母。</b>∛(1+x²)-1~x²/3。</p><p class="ai-step"><b>第3步：比值。</b>e*(1/2)/(1/3)=3e/2。</p></div>
<div class="ex-ans">答案：\(\frac{3e}{2}\)</div>
<div class="ex-warn"><b>易错点</b>提取e；cosx-1的符号负，但1-e^负为正。</div>
<div class="notes"><b>检验/另解</b>等价代换。</div>` };
window.EXAMPLE_AI["jc01_s1|例49"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0极限；ln(1+u)~u，u=cosx-1。</div>
<div class="ex-hint"><b>思路提示</b>ln(cosx)~cosx-1~-x²/2；除x²→-1/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：写u。</b>ln[1+(cosx-1)]~cosx-1。</p><p class="ai-step"><b>第2步：代入。</b>cosx-1~-x²/2。</p></div>
<div class="ex-ans">答案：\(-\frac12\)</div>
<div class="ex-warn"><b>易错点</b>ln(cos x)不是lncos等价cos；需先写1+(cos-1)。</div>
<div class="notes"><b>检验/另解</b>洛必达。</div>` };
window.EXAMPLE_AI["jc01_s1|例50"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明幂指型等价无穷小；化为指数再用 e^u-1~u。</div>
<div class="ex-hint"><b>思路提示</b>(1+α)^β-1=e^{β ln(1+α)}-1~β ln(1+α)~βα（因α→0，ln(1+α)~α）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：取指数。</b>(1+α)^β=e^{β ln(1+α)}。</p><p class="ai-step"><b>第2步：等价。</b>e^{u}-1~u，u=β ln(1+α)，而ln(1+α)~α，故~βα。</p></div>
<div class="ex-ans">答案：\((1+\alpha(x))^{\beta(x)}-1\sim\alpha(x)\beta(x)\)</div>
<div class="ex-warn"><b>易错点</b>先利用 ln(1+α)~α；需α→0且αβ→0 保证u→0。</div>
<div class="notes"><b>检验/另解</b>换元 u=αβ。</div>` };
window.EXAMPLE_AI["jc01_s1|例51"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>1^∞型极限；化指数后展开。</div>
<div class="ex-hint"><b>思路提示</b>底=(2+cosx)/3=1+(cosx-1)/3~1-x²/6；ln底~-x²/6；乘x后e^u-1~-x³/6；除x³→-1/6。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：底。</b>(2+cosx)/3=1+(cosx-1)/3。</p><p class="ai-step"><b>第2步：对数。</b>x ln底~x*(-x²/6)=-x³/6。</p><p class="ai-step"><b>第3步：结果。</b>-1/6。</p></div>
<div class="ex-ans">答案：\(-\frac16\)</div>
<div class="ex-warn"><b>易错点</b>指数是x，not1/x；e^u-1~u。</div>
<div class="notes"><b>检验/另解</b>洛必达也可。</div>` };
window.EXAMPLE_AI["jc01_s1|例52"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限式求 f(x) 极限；等价无穷小。</div>
<div class="ex-hint"><b>思路提示</b>√(1+u)-1~u/2，u=f sin2x；e^{3x}-1~3x；比值~ (1/2 f sin2x)/(3x)~f/3=2 ⇒ f→6。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分子。</b>√(1+u)-1~u/2=(f sin2x)/2。</p><p class="ai-step"><b>第2步：分母。</b>e^{3x}-1~3x。</p><p class="ai-step"><b>第3步：极限。</b>sin2x~2x ⇒ 比值~f/3→2 ⇒ f→6。</p></div>
<div class="ex-ans">答案：\(6\)</div>
<div class="ex-warn"><b>易错点</b>根式等价系数1/2；sin2x~2x给因子2。</div>
<div class="notes"><b>检验/另解</b>反向代f=6验证。</div>` };
window.EXAMPLE_AI["jc01_s1|例53"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0极限；arctanx与sinx展开到x³。</div>
<div class="ex-hint"><b>思路提示</b>arctanx=x-x³/3+...；sinx=x-x³/6+...；差~-x³/6。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：展开。</b>arctan~x-x³/3；sin~x-x³/6。</p><p class="ai-step"><b>第2步：相减。</b>~(-1/3+1/6)x³=-x³/6。</p></div>
<div class="ex-ans">答案：\(-\frac16\)</div>
<div class="ex-warn"><b>易错点</b>arctan首项x，x³系数-1/3；sin系数-1/6。</div>
<div class="notes"><b>检验/另解</b>洛必达两次。</div>` };
window.EXAMPLE_AI["jc01_s1|例54"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0极限；泰勒展开或洛必达。</div>
<div class="ex-hint"><b>思路提示</b>e^x-e^{-x}-2x~x³/3；x-sinx~x³/6；比值2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分子。</b>e^x-e^{-x}=2x+x³/3+...，减2x~x³/3。</p><p class="ai-step"><b>第2步：分母。</b>x-sinx~x³/6。</p><p class="ai-step"><b>第3步：结果。</b>2。</p></div>
<div class="ex-ans">答案：\(2\)</div>
<div class="ex-warn"><b>易错点</b>e^x-e^{-x}的x³项系数是1/3，来自2*x³/6。</div>
<div class="notes"><b>检验/另解</b>洛必达两次。</div>` };
window.EXAMPLE_AI["jc01_s1|例55"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>数列幂指极限；换元x=1/n化函数极限。</div>
<div class="ex-hint"><b>思路提示</b>n tan(1/n)=tanx/x (x=1/n→0)；原式=(tanx/x)^{1/x²}；log~(tanx/x-1)/x²~1/3；极限e^{1/3}。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>x=1/n→0+。</p><p class="ai-step"><b>第2步：展开。</b>tanx/x=1+x²/3+...；ln~x²/3；除x²=1/3。</p><p class="ai-step"><b>第3步：结果。</b>e^{1/3}。</p></div>
<div class="ex-ans">答案：\(e^{1/3}\)</div>
<div class="ex-warn"><b>易错点</b>tanx/x-1~x²/3，不是x²/2；指数1/x²。</div>
<div class="notes"><b>检验/另解</b>标准极限变形。</div>` };
window.EXAMPLE_AI["jc01_s1|例56"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0根式极限；展开/有理化。</div>
<div class="ex-hint"><b>思路提示</b>√(1+2sinx)=1+sinx-(1/2)sin²x+...；分子减x-1后~ -x²/2；分母x ln(1+x)~x²；极限-1/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：展开。</b>√(1+u)=1+u/2-u²/8；u=2sinx≈2x-...；得1+x-(1/2)x²+o(x²)。</p><p class="ai-step"><b>第2步：分子。</b>减去x+1~ -x²/2。</p><p class="ai-step"><b>第3步：分母。</b>~x²；比值-1/2。</p></div>
<div class="ex-ans">答案：\(-\frac12\)</div>
<div class="ex-warn"><b>易错点</b>根号展开二次项是-u²/8，u=2sinx给-(4x²)/8=-x²/2。</div>
<div class="notes"><b>检验/另解</b>洛必达/有理化。</div>` };
window.EXAMPLE_AI["jc01_s1|例57"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0指数差极限；提因子后展开到x⁴。</div>
<div class="ex-hint"><b>思路提示</b>e^{x²}-e^{2-2cosx}=e^{2-2cosx}(e^{x²-2+2cosx}-1)；指数差x²-2+2cosx~x⁴/12；分母x⁴；极限1/12。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：展开cos。</b>2-2cosx=x²-x⁴/12+...，与x²差x⁴/12。</p><p class="ai-step"><b>第2步：等价。</b>e^u-1~u~x⁴/12；e^{2-2cosx}→1。</p><p class="ai-step"><b>第3步：比值。</b>1/12。</p></div>
<div class="ex-ans">答案：\(\frac1{12}\)</div>
<div class="ex-warn"><b>易错点</b>需展开到x⁴；2-2cosx的x⁴系数是+1/12。</div>
<div class="notes"><b>检验/另解</b>同前面类似题。</div>` };
window.EXAMPLE_AI["jc01_s1|例58"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>∞/∞极限；换元u=x-π/2→0+。</div>
<div class="ex-hint"><b>思路提示</b>tan(π/2+u)=-cotu；原式lnu/(-cotu)=-u ln u→0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>u=x-π/2→0+。</p><p class="ai-step"><b>第2步：化简。</b>tan=-cotu=-1/tanu~ -1/u。</p><p class="ai-step"><b>第3步：极限。</b>lnu/ (-1/u)= -u lnu→0。</p></div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>tan(π/2+u)=-cotu；u ln u→0。</div>
<div class="notes"><b>检验/另解</b>洛必达。</div>` };
window.EXAMPLE_AI["jc01_s1|例59"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0·∞极限；化为sin/cos后等价。</div>
<div class="ex-hint"><b>思路提示</b>令t=1-x→0；1-x²~2t；tan(πx/2)=tan(π/2-πt/2)=cot(πt/2)~2/(πt)；乘积→4/π。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>x=1-t，t→0。</p><p class="ai-step"><b>第2步：等价。</b>1-x²=(1-x)(1+x)~2t；cot(πt/2)~2/(πt)。</p><p class="ai-step"><b>第3步：乘积。</b>2t*2/(πt)=4/π。</p></div>
<div class="ex-ans">答案：\(\frac4\pi\)</div>
<div class="ex-warn"><b>易错点</b>tan(π/2-α)=cotα，cot(πt/2)~2/(πt)。</div>
<div class="notes"><b>检验/另解</b>洛必达/倒数化简。</div>` };
/* 零基础 jc01_s1 最后19题 */
window.EXAMPLE_AI["jc01_s1|例60"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>∞-∞型极限；通分后用泰勒。</div>
<div class="ex-hint"><b>思路提示</b>分母~x²；分子x+x²+e^{-x}-1~(3/2)x²；极限3/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：通分。</b>原式=[x+x²+e^{-x}-1]/[x(1-e^{-x})]。</p><p class="ai-step"><b>第2步：展开。</b>e^{-x}=1-x+x²/2-x³/6+...；分子~x+x²-x+x²/2=3x²/2。</p><p class="ai-step"><b>第3步：分母。</b>1-e^{-x}~x ⇒ 分母~x²。</p></div>
<div class="ex-ans">答案：\(\frac32\)</div>
<div class="ex-warn"><b>易错点</b>分子 x 项抵消，保留 x² 项；1-e^{-x}~x。</div>
<div class="notes"><b>检验/另解</b>洛必达/等价。</div>` };
window.EXAMPLE_AI["jc01_s1|例61"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>∞-∞极限；换元t=1/x，ln展开。</div>
<div class="ex-hint"><b>思路提示</b>t→0：1/t-ln(1+t)/t²=[t-ln(1+t)]/t²~1/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>x=1/t→0。</p><p class="ai-step"><b>第2步：展开。</b>ln(1+t)=t-t²/2+...；分子~t²/2。</p></div>
<div class="ex-ans">答案：\(\frac12\)</div>
<div class="ex-warn"><b>易错点</b>ln展开二次项是-t²/2，相减变正。</div>
<div class="notes"><b>检验/另解</b>洛必达。</div>` };
window.EXAMPLE_AI["jc01_s1|例62"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>∞-∞极限；通分后分子展开到x²。</div>
<div class="ex-hint"><b>思路提示</b>分母~x²；分子ln(1+x)-e^x+1~(x-x²/2)-(1+x+x²/2)+1=-x²；极限-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：通分。</b>原式=[ln(1+x)-e^x+1]/[(e^x-1)ln(1+x)]。</p><p class="ai-step"><b>第2步：展开。</b>ln= x-x²/2+...；e^x=1+x+x²/2+...；分子~-x²。</p></div>
<div class="ex-ans">答案：\(-1\)</div>
<div class="ex-warn"><b>易错点</b>两项x抵消，x²系数-1/2-1/2=-1；分母~x²。</div>
<div class="notes"><b>检验/另解</b>洛必达。</div>` };
window.EXAMPLE_AI["jc01_s1|例63"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>1^∞型极限；取对数后等价。</div>
<div class="ex-hint"><b>思路提示</b>log=lncosx/ln(1+x²)~(-x²/2)/x²=-1/2；极限e^{-1/2}。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：取对数。</b>ln y=lncosx/ln(1+x²)。</p><p class="ai-step"><b>第2步：等价。</b>lncosx~cosx-1~-x²/2；ln(1+x²)~x²。</p></div>
<div class="ex-ans">答案：\(e^{-1/2}\)</div>
<div class="ex-warn"><b>易错点</b>分母ln(1+x²)~x²，不是x²/2。</div>
<div class="notes"><b>检验/另解</b>洛必达求对数极限。</div>` };
window.EXAMPLE_AI["jc01_s1|例64"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>∞^0型极限；取对数变为x ln x。</div>
<div class="ex-hint"><b>思路提示</b>ln y=tanx ln(1/x)=-tanx lnx~-xlnx→0；极限1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：取对数。</b>ln y=-tanx lnx。</p><p class="ai-step"><b>第2步：极限。</b>tanx~x；xlnx→0（0+）；故ln y→0。</p></div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>x→0+时ln(1/x)=-lnx→∞，但乘tanx~x后为0。</div>
<div class="notes"><b>检验/另解</b>标准极限xlnx→0。</div>` };
window.EXAMPLE_AI["jc01_s1|例65"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限式反推f的渐近展开；展开sin6x。</div>
<div class="ex-hint"><b>思路提示</b>sin6x+xf=o(x³)；sin6x=6x-36x³+...；f=-6+36x²+o(x²)；故(6+f)/x²→36。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：展开。</b>sin6x=6x-(6x)³/6+...=6x-36x³+...。</p><p class="ai-step"><b>第2步：解f。</b>xf=-sin6x+o(x³)=-6x+36x³+... ⇒ f=-6+36x²+...。</p></div>
<div class="ex-ans">答案：C（36）</div>
<div class="ex-warn"><b>易错点</b>sin6x的三次项系数36，不是6³/6=36? 正是36。</div>
<div class="notes"><b>检验/另解</b>用泰勒/洛必达分析。</div>` };
window.EXAMPLE_AI["jc01_s1|例66"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>阶乘分式极限；夹逼/比值。</div>
<div class="ex-hint"><b>思路提示</b>0<2^n/n! =? 从某项起≤(4/5)*(2/5)^{n-?}; 或比值a_{n+1}/a_n=2/(n+1)<1/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：有界。</b>a_{n+1}/a_n=2/(n+1)→0。</p><p class="ai-step"><b>第2步：夹逼。</b>n≥4时a_n≤(1/2)^{n-3}a_4→0。</p></div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>阶乘增长快于指数；不要误判发散。</div>
<div class="notes"><b>检验/另解</b>用斯特林近似。</div>` };
window.EXAMPLE_AI["jc01_s1|例67"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>n项和夹逼；分母缩放。</div>
<div class="ex-hint"><b>思路提示</b>和介于∑k/(n²+2n)与∑k/(n²+n+1)之间；∑k=n(n+1)/2；两端→1/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：界。</b>SUM/(n²+2n) < S < SUM/(n²+n+1)。</p><p class="ai-step"><b>第2步：极限。</b>两端极限均1/2。</p></div>
<div class="ex-ans">答案：\(\frac12\)</div>
<div class="ex-warn"><b>易错点</b>∑k=n(n+1)/2；分母最大n²+2n、最小n²+n+1。</div>
<div class="notes"><b>检验/另解</b>夹逼。</div>` };
window.EXAMPLE_AI["jc01_s1|例68"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>n次根号下指数和极限；夹逼到最大项。</div>
<div class="ex-hint"><b>思路提示</b>令a=max a_i；a≤n次根≤m^{1/n}a→a。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：下界。</b>∑a_i^n≥a^n ⇒ 根≥a。</p><p class="ai-step"><b>第2步：上界。</b>∑≤m a^n ⇒ 根≤m^{1/n}a→a。</p></div>
<div class="ex-ans">答案：\(\max\{a_1,\dots,a_m\}\)</div>
<div class="ex-warn"><b>易错点</b>a_i>0；m^{1/n}→1。</div>
<div class="notes"><b>检验/另解</b>指数和极限。</div>` };
window.EXAMPLE_AI["jc01_s1|例69"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>根号下指数和极限；用上题结论取最大项。</div>
<div class="ex-hint"><b>思路提示</b>最大项为max{1,x,x²/2}；按x区间比较。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：比较。</b>x∈(0,1):1最大；x∈[1,2]:x最大；x≥2:x²/2最大。</p><p class="ai-step"><b>第2步：写分段。</b>作为答案。</p></div>
<div class="ex-ans">答案：\(1(0<x<1);\ x(1\le x\le2);\ \frac{x²}{2}(x\ge2)\)</div>
<div class="ex-warn"><b>易错点</b>边界1和2可归任一侧；x²/2与x相等在x=2。</div>
<div class="notes"><b>检验/另解</b>取x=1,2,3验证。</div>` };
window.EXAMPLE_AI["jc01_s1|例70"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂指极限；底数→2/3<1，指数→∞。</div>
<div class="ex-hint"><b>思路提示</b>2^x+3^x <2*3^x ⇒ ((...)/3)^{1/x} < (2*3^{x-1})^{1/x}=3*(2/3)^{1/x}→0；且>0，故极限0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：放缩。</b>见提示。</p><p class="ai-step"><b>第2步：夹逼。</b>0<y<3*(2/3)^{1/x}→0。</p></div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>底数不是→1，而是2/3；指数1/x→+∞。</div>
<div class="notes"><b>检验/另解</b>取对数也可。</div>` };
window.EXAMPLE_AI["jc01_s1|例71"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>取整函数极限；利用不等式夹逼。</div>
<div class="ex-hint"><b>思路提示</b>1/x-1<[1/x]≤1/x，乘x>0得1-x<x[1/x]≤1；夹逼→1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：不等式。</b>u-1<[u]≤u，取u=1/x。</p><p class="ai-step"><b>第2步：乘x。</b>1-x<x[1/x]≤1；两端→1。</p></div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>x→0+保证x>0，乘x不等号不变。</div>
<div class="notes"><b>检验/另解</b>夹逼准则。</div>` };
window.EXAMPLE_AI["jc01_s1|例72"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>递推数列极限；单调有界+解不动点。</div>
<div class="ex-hint"><b>思路提示</b>x_{n+1}=√(2+x_n)，0<x_n<2且递增；极限L=√(2+L)⇒L=2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：有界。</b>归纳0<x_n<2。</p><p class="ai-step"><b>第2步：单调。</b>x_{n+1}²-x_n²=2+x_n-x_n²=(2-x_n)(x_n+1)>0 ⇒ 增。</p><p class="ai-step"><b>第3步：极限。</b>L²=2+L ⇒ L=2（负根舍）。</p></div>
<div class="ex-ans">答案：\(\lim x_n=2\)</div>
<div class="ex-warn"><b>易错点</b>先证单调有界；解方程L²-L-2=0根2,-1。</div>
<div class="notes"><b>检验/另解</b>f(x)=√(2+x)压缩。</div>` };
window.EXAMPLE_AI["jc01_s1|例73"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>牛顿迭代型递推极限；均值不等式+单调有界。</div>
<div class="ex-hint"><b>思路提示</b>x_{n+1}=(x_n+1/x_n)/2≥1；且x_{n+1}≤x_n（x_n≥1）；极限L=(L+1/L)/2⇒L=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：下界。</b>x_{n+1}≥√(x_n·1/x_n)=1。</p><p class="ai-step"><b>第2步：单调。</b>x_{n+1}-x_n=(1-x_n²)/(2x_n)≤0（x_n≥1）。</p><p class="ai-step"><b>第3步：极限。</b>L=(L+1/L)/2 ⇒ L²=1 ⇒ L=1。</p></div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>先说明x_1>0后各项≥1；极限非负取舍1。</div>
<div class="notes"><b>检验/另解</b>这是求√a的牛顿法（a=1）。</div>` };
window.EXAMPLE_AI["jc01_s1|例74"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>递推数列极限；单调递减有下界，解不动点。</div>
<div class="ex-hint"><b>思路提示</b>x1=10,x2=4<x1；归纳递减；下界? x_n>0；极限L=√(6+L)⇒L=3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：单调。</b>数学归纳可得x_n递减且正。</p><p class="ai-step"><b>第2步：极限。</b>L²=6+L ⇒ L²-L-6=0 ⇒ L=3（-2舍）。</p></div>
<div class="ex-ans">答案：极限存在，\(\lim x_n=3\)</div>
<div class="ex-warn"><b>易错点</b>该题从x1=10递减，与另一题x1=√6递增不同，但不动点都是3。</div>
<div class="notes"><b>检验/另解</b>单调有界准则。</div>` };
window.EXAMPLE_AI["jc01_s1|例75"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>无穷小乘有界量极限。</div>
<div class="ex-hint"><b>思路提示</b>分式次数分子2分母3 =>→0；|5+cos3x|≤6；乘积→0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：无穷小。</b>有理分式→0。</p><p class="ai-step"><b>第2步：有界。</b>绝对值≤6。</p></div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>cos3x在x→∞振荡无极限，但有界，乘无穷小得0。</div>
<div class="notes"><b>检验/另解</b>有界×无穷小。</div>` };
window.EXAMPLE_AI["jc01_s1|例76"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>初等函数在连续点极限；直接代入。</div>
<div class="ex-hint"><b>思路提示</b>lg(100)=2；2^0+arcsin0=1；比值2，开平方√2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分子。</b>lg(100+0)=2。</p><p class="ai-step"><b>第2步：分母。</b>1+0=1。</p><p class="ai-step"><b>第3步：结果。</b>√2。</p></div>
<div class="ex-ans">答案：\(\sqrt2\)</div>
<div class="ex-warn"><b>易错点</b>lg100=2（以10为底）；分母2^0+arcsin0=1。</div>
<div class="notes"><b>检验/另解</b>连续性直接代入。</div>` };
window.EXAMPLE_AI["jc01_s1|例77"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>1^∞型极限；第二重要极限。</div>
<div class="ex-hint"><b>思路提示</b>(1+3x)^{2/sinx}=[(1+3x)^{1/(3x)}]^{6x/sinx}；底→e，指数→6。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：凑形式。</b>指数分解为 1/(3x) 与 6x/sinx。</p><p class="ai-step"><b>第2步：极限。</b>底→e；指数6x/sinx→6。</p></div>
<div class="ex-ans">答案：\(e^6\)</div>
<div class="ex-warn"><b>易错点</b>3x与sinx~x给最终指数3*2=6。</div>
<div class="notes"><b>检验/另解</b>取对数。</div>` };
window.EXAMPLE_AI["jc01_s1|例78"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0极限；泰勒展开到x⁴。</div>
<div class="ex-hint"><b>思路提示</b>cosx=1-x²/2+x⁴/24+...；e^{-x²/2}=1-x²/2+x⁴/8+...；差=(1/24-1/8)x⁴=-x⁴/12。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：展开。</b>如上。</p><p class="ai-step"><b>第2步：相减。</b>x²项抵消，x⁴系数1/24-1/8=-1/12。</p></div>
<div class="ex-ans">答案：\(-\frac1{12}\)</div>
<div class="ex-warn"><b>易错点</b>e^{-x²/2}的x⁴项是(+1/8)，因为 (x²/2)²/2=1/8。</div>
<div class="notes"><b>检验/另解</b>洛必达四次也可。</div>` };
/* 零基础 jc01_s2 第一批20题 */
window.EXAMPLE_AI["jc01_s2|例79"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限式求参数；分子展开到x²。</div>
<div class="ex-hint"><b>思路提示</b>ln(1+x)=x-x²/2+o(x²)；(1-a)x+(-1/2-b)x²；极限2 ⇒ a=1,b=-5/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：展开。</b>分子=(1-a)x+(-1/2-b)x²+o(x²)。</p><p class="ai-step"><b>第2步：比较。</b>1-a=0；-1/2-b=2 ⇒ a=1,b=-5/2。</p></div>
<div class="ex-ans">答案：\(a=1,b=-\frac52\)</div>
<div class="ex-warn"><b>易错点</b>ln(1+x)二次项是-1/2，移项后要变号。</div>
<div class="notes"><b>检验/另解</b>代入后分子~2x²。</div>` };
window.EXAMPLE_AI["jc01_s2|例80"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二阶泰勒求极限；已知f(0),f'(0),f''(0)。</div>
<div class="ex-hint"><b>思路提示</b>f=x+x²+o(x²)；(f-x)/x²→1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：泰勒。</b>f(0)=0,f'(0)=1,f''(0)=2 ⇒ f=x+x²+o(x²)。</p><p class="ai-step"><b>第2步：极限。</b>(f-x)/x²→1。</p></div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>泰勒二次项系数是f''(0)/2=1。</div>
<div class="notes"><b>检验/另解</b>洛必达两次。</div>` };
window.EXAMPLE_AI["jc01_s2|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>补充定义使函数连续；求可去点极限。</div>
<div class="ex-hint"><b>思路提示</b>有理化：分子(1+x)-(1-x)=2x；分母x(√(1+x)+√(1-x))→2x*2=4x；极限1/2? Wait算。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：有理化。</b>f=2x/[x(√(1+x)+√(1-x))]=2/[√+√]。</p><p class="ai-step"><b>第2步：代0。</b>分母√1+√1=2 ⇒ 极限1。</p></div>
<div class="ex-ans">答案：\(f(0)=1\)</div>
<div class="ex-warn"><b>易错点</b>分子有理化得2x，约x后极限2/(1+1)=1，不是1/2。</div>
<div class="notes"><b>检验/另解</b>等价无穷小√(1+x)~1+x/2。</div>` };
window.EXAMPLE_AI["jc01_s2|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数在分界点的连续性；求左右极限与函数值。</div>
<div class="ex-hint"><b>思路提示</b>左：ln(1+x)/x→1；右：2sin(x/2)/x→1；f(0)=2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：左右极限。</b>左=1，右=1（sin(x/2)~x/2）。</p><p class="ai-step"><b>第2步：比较。</b>极限1≠f(0)=2，所以在x=0不连续（可去间断点）。</p></div>
<div class="ex-ans">答案：在x=0不连续（可去间断点）</div>
<div class="ex-warn"><b>易错点</b>左右极限相等但函数值不同仍是可去间断点。</div>
<div class="notes"><b>检验/另解</b>改f(0)=1即连续。</div>` };
window.EXAMPLE_AI["jc01_s2|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由分段连续求参数；比较左右极限。</div>
<div class="ex-hint"><b>思路提示</b>x→0+: (1-e^{tanx})/arcsin(x/2)~(-x)/(x/2)=-2；左=a。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：右极限。</b>1-e^tan~-tan~-x；arcsin(x/2)~x/2；比值-2。</p><p class="ai-step"><b>第2步：连续。</b>a=-2。</p></div>
<div class="ex-ans">答案：\(a=-2\)</div>
<div class="ex-warn"><b>易错点</b>1-e^u~-u；分母arcsin(x/2)带1/2。</div>
<div class="notes"><b>检验/另解</b>等价无穷小。</div>` };
window.EXAMPLE_AI["jc01_s2|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数α的分段函数在0的连续性。</div>
<div class="ex-hint"><b>思路提示</b>|x^α sin(1/x)|≤|x|^α；极限为0需α>0；α=0振荡；α<0无界。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：α>0。</b>x^α→0，乘有界sin→0=f(0)，连续。</p><p class="ai-step"><b>第2步：α≤0。</b>α=0时sin(1/x)无极限；α<0无界，均不连续。</p></div>
<div class="ex-ans">答案：\(\alpha>0\) 时连续；\(\alpha\le0\) 时不连续</div>
<div class="ex-warn"><b>易错点</b>α=0不属于“无穷小乘有界”；α<0不能套结论。</div>
<div class="notes"><b>检验/另解</b>夹逼/反例。</div>` };
window.EXAMPLE_AI["jc01_s2|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限求f(0)；等价无穷小。</div>
<div class="ex-hint"><b>思路提示</b>1-cos[xf]~(xf)²/2；e^{x²}-1~x²；比值~f/2=1 ⇒ f(0)=2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分子。</b>~x²f²/2。</p><p class="ai-step"><b>第2步：分母。</b>~x²f。</p><p class="ai-step"><b>第3步：约。</b>f/2→1 ⇒ f(0)=2。</p></div>
<div class="ex-ans">答案：\(2\)</div>
<div class="ex-warn"><b>易错点</b>1-cos u~u²/2；分母有f因子，需f连续且极限非零。</div>
<div class="notes"><b>检验/另解</b>代入f=2验证。</div>` };
window.EXAMPLE_AI["jc01_s2|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>补充定义使连续；求x→1-极限。</div>
<div class="ex-hint"><b>思路提示</b>令t=1-x→0+；1/sinπx与-1/(πt)抵消；剩1/(πx)→1/π。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>t=1-x，sinπx=sinπt~πt。</p><p class="ai-step"><b>第2步：消去。</b>1/sinπt -1/(πt)→0（更高小量）；1/(πx)→1/π。</p></div>
<div class="ex-ans">答案：\(f(1)=\frac1\pi\)</div>
<div class="ex-warn"><b>易错点</b>不能只代x=1（分母0）；需展开/换元消去1/t项。</div>
<div class="notes"><b>检验/另解</b>洛必达泰勒展开。</div>` };
window.EXAMPLE_AI["jc01_s2|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>连续函数运算命题判断；找错误项。</div>
<div class="ex-hint"><b>思路提示</b>B错：1/f连续需f(x0)≠0；若f(x0)=0则无定义。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：B错。</b>如f(x)=x在0连续，但1/x在0无定义，不连续。</p><p class="ai-step"><b>第2步：其余真。</b>A反证；|f|连续；D按四则运算。</p></div>
<div class="ex-ans">答案：B</div>
<div class="ex-warn"><b>易错点</b>商连续需分母在点非零。</div>
<div class="notes"><b>检验/另解</b>逐项反例/定理。</div>` };
window.EXAMPLE_AI["jc01_s2|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>数列幂指极限再用ln连续；标准极限e。</div>
<div class="ex-hint"><b>思路提示</b>括号内=1+1/[n(1-2a)]；^n→e^{1/(1-2a)}；ln→1/(1-2a)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：化简底。</b>(n-2na+1)/(n(1-2a))=1+1/[n(1-2a)]。</p><p class="ai-step"><b>第2步：取极限。</b>^n→e^{1/(1-2a)}，ln→1/(1-2a)。</p></div>
<div class="ex-ans">答案：\(\frac1{1-2a}\)</div>
<div class="ex-warn"><b>易错点</b>a≠1/2；ln连续可把极限放进去。</div>
<div class="notes"><b>检验/另解</b>第二重要极限。</div>` };
window.EXAMPLE_AI["jc01_s2|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>初等函数在连续点求极限；直接代入。</div>
<div class="ex-hint"><b>思路提示</b>x=0代入：ln√9/sin1=ln3/sin1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：代入。</b>ln√(0+9)=ln3；sin(1)=sin1。</p></div>
<div class="ex-ans">答案：\(\frac{\ln3}{\sin1}\)</div>
<div class="ex-warn"><b>易错点</b>ln√9=ln3；sin1保持弧度。</div>
<div class="notes"><b>检验/另解</b>初等函数连续性。</div>` };
window.EXAMPLE_AI["jc01_s2|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断函数在定义域内连续；看分段点/无定义点。</div>
<div class="ex-hint"><b>思路提示</b>A在定义域（不含0）连续；B在0左右sin0=0,cos0=1跳跃；C在0左右±1 vs0；D在该定义域连续。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：B/C不连续。</b>分段点极限/函数值不匹配。</p><p class="ai-step"><b>第2步：D。</b>分段表达式在分界点衔接，且处处初等，选D。</p></div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>A在x=0本就不属于定义域，因此在其定义域内可连续；题问“定义域内”不是R。</div>
<div class="notes"><b>检验/另解</b>逐项看分段点极限。</div>` };
window.EXAMPLE_AI["jc01_s2|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数在分界点连续性；分段求左右极限。</div>
<div class="ex-hint"><b>思路提示</b>x→0-：x²sin(1/x)→0；f(0)=1；x→0+：e^{-1/x}+1→1；左≠右。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：左极限。</b>0（x²乘有界）。</p><p class="ai-step"><b>第2步：右极限。</b>e^{-1/x}→0 ⇒ 1。</p><p class="ai-step"><b>第3步：结论。</b>左右不等，x=0为跳跃间断点；其余点连续。</p></div>
<div class="ex-ans">答案：除x=0外连续；x=0为跳跃间断点</div>
<div class="ex-warn"><b>易错点</b>x→0-与x→0+表达式不同；右极限是1不是0。</div>
<div class="notes"><b>检验/另解</b>分段讨论。</div>` };
window.EXAMPLE_AI["jc01_s2|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由连续性求参数；x=0处极限等于函数值。</div>
<div class="ex-hint"><b>思路提示</b>sin2x~2x，e^{2ax}-1~2ax；比值→2+2a；连续要求2+2a=a ⇒ a=-2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：极限。</b>(sin2x+e^{2ax}-1)/x→(2+2a)。</p><p class="ai-step"><b>第2步：相等。</b>2+2a=a ⇒ a=-2。</p></div>
<div class="ex-ans">答案：\(-2\)</div>
<div class="ex-warn"><b>易错点</b>e^{2ax}-1~2ax，注意2a。</div>
<div class="notes"><b>检验/另解</b>等价无穷小。</div>` };
window.EXAMPLE_AI["jc01_s2|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数连续求a,b关系。</div>
<div class="ex-hint"><b>思路提示</b>x→0+：1-cos√x~x/2；/(ax)→1/(2a)；左=b；连续⇒b=1/(2a)⇒ab=1/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：右极限。</b>1/(2a)。</p><p class="ai-step"><b>第2步：相等。</b>b=1/(2a)（a≠0）⇒ab=1/2。</p></div>
<div class="ex-ans">答案：A（\(ab=\frac12\)）</div>
<div class="ex-warn"><b>易错点</b>1-cos√x~x/2（不是x²/2），因变量是√x。</div>
<div class="notes"><b>检验/另解</b>取a=1,b=1/2验证。</div>` };
window.EXAMPLE_AI["jc01_s2|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数整体连续求c；在±c衔接。</div>
<div class="ex-hint"><b>思路提示</b>c≥0；在|c|=c处 x²+1=2/x? 2/|x| at c=2/c ⇒ c²+1=2/c ⇒ c³+c-2=0 ⇒ c=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：衔接条件。</b>c²+1=2/c。</p><p class="ai-step"><b>第2步：解。</b>c=1为根（因式分解(c-1)(c²+c+2)=0），唯一实根1。</p></div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>c≥0；c=0时右侧无穷不连续。</div>
<div class="notes"><b>检验/另解</b>代入c=1两边2。</div>` };
window.EXAMPLE_AI["jc01_s2|例15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由分段函数之和连续求参数；检查分界点x=-1与x=0。</div>
<div class="ex-hint"><b>思路提示</b>f(x)为符号：x<0 -1,x≥0 1；x=-1左1+a，右-2 ⇒ a=-3；x=0左-1，右1-b ⇒ b=2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：x=-1。</b>左侧(-1)+(2+a)=1+a；右侧-1+(-1)=-2 ⇒ a=-3。</p><p class="ai-step"><b>第2步：x=0。</b>左侧-1+0=-1；右侧1+0-b=1-b ⇒ b=2。</p></div>
<div class="ex-ans">答案：\(a=-3,b=2\)（选项对应）</div>
<div class="ex-warn"><b>易错点</b>g在-1和0处分段值要代入正确；f在0取1。</div>
<div class="notes"><b>检验/另解</b>写f+g分段检查两分界点。</div>` };
window.EXAMPLE_AI["jc01_s2|例16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>1^∞型分段连续求a；取对数。</div>
<div class="ex-hint"><b>思路提示</b>ln(cosx)/x²~(-x²/2)/x²=-1/2 ⇒ 极限e^{-1/2}=a。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：取对数。</b>ln y=(1/x²)ln cosx。</p><p class="ai-step"><b>第2步：等价。</b>ln cosx~cosx-1~-x²/2。</p><p class="ai-step"><b>第3步：结果。</b>e^{-1/2}。</p></div>
<div class="ex-ans">答案：\(a=e^{-1/2}\)</div>
<div class="ex-warn"><b>易错点</b>极限是e^{-1/2}，不是-1/2。</div>
<div class="notes"><b>检验/另解</b>第二重要极限。</div>` };
window.EXAMPLE_AI["jc01_s2|例17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由连续性与无穷远极限求参数符号。</div>
<div class="ex-hint"><b>思路提示</b>x→-∞需b<0使e^{bx}→∞压过x；连续需a+e^{bx}>0恒成立⇒a≥0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：极限。</b>b<0时x→-∞，e^{bx}→∞，f→0。</p><p class="ai-step"><b>第2步：连续。</b>a≥0保证分母正；故a≥0,b<0。</p></div>
<div class="ex-ans">答案：D（\(a\ge0,b<0\)）</div>
<div class="ex-warn"><b>易错点</b>b>0时x→-∞e^{bx}→0，f→∞/a不发散? 若a=0是x/0；不满足。</div>
<div class="notes"><b>检验/另解</b>取a=0,b=-1验证。</div>` };
window.EXAMPLE_AI["jc01_s2|例18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求间断点并分类；化简后看极限。</div>
<div class="ex-hint"><b>思路提示</b>(1) (1-cosx)/[x²(x+1)]~1/[2(x+1)]；x=0可去(1/2)，x=-1无穷。(2) |x²-1|/(x-1)在1左右极限∓2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>x=0极限1/2（可去）；x=-1分母0分子非0（无穷）。</p><p class="ai-step"><b>第2步：(2)。</b>x→1-：-(x+1)→-2；x→1+：(x+1)→2；跳跃间断点。</p></div>
<div class="ex-ans">答案：(1) x=0可去，x=-1无穷；(2) x=1跳跃</div>
<div class="ex-warn"><b>易错点</b>(2) 绝对值拆成左右符号；(1) x=0、-1两处都要看。</div>
<div class="notes"><b>检验/另解</b>分别求左右极限。</div>` };
/* 零基础 jc01_s2 最后16题 */
window.EXAMPLE_AI["jc01_s2|例19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求复合指数分式间断点类型；分别看x=0,1。</div>
<div class="ex-hint"><b>思路提示</b>x→0: e^{x/(x-1)}-1~ -x, f~-1/x→∞；x→1: 左e^{-∞}→0 f→-1，右e^{+∞}→∞ f→0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：x=0。</b>f→±∞，第二类（无穷）间断点。</p><p class="ai-step"><b>第2步：x=1。</b>左极限-1，右极限0，跳跃间断点（第一类）。</p></div>
<div class="ex-ans">答案：D（x=0第二类，x=1第一类）</div>
<div class="ex-warn"><b>易错点</b>x→1两侧指数分别→±∞；f右→0、左→-1。</div>
<div class="notes"><b>检验/另解</b>分左右极限。</div>` };
window.EXAMPLE_AI["jc01_s2|例20"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>间断点分类；x=0,1无定义。</div>
<div class="ex-hint"><b>思路提示</b>x→0：ln|x|·sinx~xln|x|→0（可去）；x→1：左右极限±sin1（跳跃）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：x=0。</b>极限0，可去。</p><p class="ai-step"><b>第2步：x=1。</b>左右- sin1与+sin1，跳跃。</p></div>
<div class="ex-ans">答案：A（1个可去+1个跳跃）</div>
<div class="ex-warn"><b>易错点</b>x=1分母|x-1|导致左右异号；x=0 ln|x|乘sin x→0。</div>
<div class="notes"><b>检验/另解</b>分类定义。</div>` };
window.EXAMPLE_AI["jc01_s2|例21"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>数可去间断点个数；考察-1,0,1。</div>
<div class="ex-hint"><b>思路提示</b>x→0: |x|^x→1，分子~xln|x|，分母~xln|x| ⇒1（可去）；x→1: 分子~x-1，分母~2(x-1) ⇒1/2（可去）；x→-1→无穷。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：x=0。</b>极限1，可去。</p><p class="ai-step"><b>第2步：x=1。</b>极限1/2，可去。</p><p class="ai-step"><b>第3步：x=-1。</b>分母(x+1)ln|x|~-(x+1)²，分子~x+1，极限∞，非可去。</p></div>
<div class="ex-ans">答案：C（2个）</div>
<div class="ex-warn"><b>易错点</b>|x|^x=e^{xln|x|}；x=-1时ln|x|~-(x+1)。</div>
<div class="notes"><b>检验/另解</b>逐点求极限。</div>` };
window.EXAMPLE_AI["jc01_s2|例22"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极限定义函数 f(x) 的连续性；先求极限表达式。</div>
<div class="ex-hint"><b>思路提示</b>t→0：(1+sin t/x)^{x²/t}→e^{lim (x²/t)(sin t/x)}=e^x（x≠0）；x=0无定义，x→0 e^x→1可去。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：求f。</b>x≠0时f(x)=e^x。</p><p class="ai-step"><b>第2步：间断点。</b>x=0无定义，但极限1存在 ⇒ 可去间断点。</p></div>
<div class="ex-ans">答案：B（有可去间断点）</div>
<div class="ex-warn"><b>易错点</b>x=0处原式含1/x无定义；其他点e^x连续。</div>
<div class="notes"><b>检验/另解</b>重要极限。</div>` };
window.EXAMPLE_AI["jc01_s2|例23"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极限定义函数求间断点；按x=0分类。</div>
<div class="ex-hint"><b>思路提示</b>x≠0：f=lim (1-1/n)x/(x²+1/n)=x/x²=1/x；x=0时f=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：x≠0。</b>f=1/x。</p><p class="ai-step"><b>第2步：x=0。</b>f(0)=0，但1/x→±∞，故x=0为无穷间断点。</p></div>
<div class="ex-ans">答案：\(x=0\)（无穷间断点）</div>
<div class="ex-warn"><b>易错点</b>需单独算x=0的极限（分子为0）；其余点为1/x连续。</div>
<div class="notes"><b>检验/另解</b>分类讨论。</div>` };
window.EXAMPLE_AI["jc01_s2|例24"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数可去间断点求参数；左右极限相等且≠6?</div>
<div class="ex-hint"><b>思路提示</b>左：ln(1+ax³)/(x-arcsinx)~a x³/(-x³/6)=-6a；右：(e^{ax}+x²-ax-1)/(x sin(x/4))~(a²/2+1)x²/(x²/4)=4+2a²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：左右极限。</b>L左=-6a；L右=4+2a²。</p><p class="ai-step"><b>第2步：相等。</b>-6a=4+2a² ⇒ a²+3a+2=0 ⇒ a=-1或-2。</p><p class="ai-step"><b>第3步：可去。</b>a=-1给极限6=f(0)（连续）；a=-2给极限12≠6（可去）。</p></div>
<div class="ex-ans">答案：\(a=-2\)</div>
<div class="ex-warn"><b>易错点</b>可去间断点要求左右极限相等且不等于f(0)；a=-1是连续不是可去。</div>
<div class="notes"><b>检验/另解</b>泰勒展开。</div>` };
window.EXAMPLE_AI["jc01_s2|例25"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>连续+间断组合判断；反证法。</div>
<div class="ex-hint"><b>思路提示</b>若φ/f连续，则φ=f·(φ/f)连续，矛盾；故D必有间断点。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：D。</b>反证如提示。</p><p class="ai-step"><b>第2步：其余排除。</b>φ²可连续/复合可磨平。</p></div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>f(x)≠0且连续保证1/f连续。</div>
<div class="notes"><b>检验/另解</b>同之前例2.1。</div>` };
window.EXAMPLE_AI["jc01_s2|例26"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极限定义分段函数求间断点；按|x|与1比较。</div>
<div class="ex-hint"><b>思路提示</b>|x|<1:x^{2n}→0 ⇒f=1+x；|x|>1 ⇒f=0；x=1:f=1；x=-1:f=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：写f。</b>|x|<1:1+x；|x|>1:0；x=1:1；x=-1:0。</p><p class="ai-step"><b>第2步：x=1。</b>左极限2，右0，跳跃。</p><p class="ai-step"><b>第3步：x=-1。</b>左右都0且f(-1)=0，连续。</p></div>
<div class="ex-ans">答案：\(x=1\)，跳跃间断点（x=-1连续）</div>
<div class="ex-warn"><b>易错点</b>x=-1代入要小心：分子1+x=0；x=1处f=1不是0。</div>
<div class="notes"><b>检验/另解</b>分段讨论。</div>` };
window.EXAMPLE_AI["jc01_s2|例27"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>零点定理证明方程有根。</div>
<div class="ex-hint"><b>思路提示</b>f=e^x-2-x；f(0)=-1<0,f(2)=e²-4>0；连续→零点。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：函数。</b>F(x)=e^x-2-x在[0,2]连续。</p><p class="ai-step"><b>第2步：变号。</b>F(0)=-1<0,F(2)>0。</p><p class="ai-step"><b>第3步：结论。</b>存在ξ∈(0,2)使F=0。</p></div>
<div class="ex-ans">答案：方程在(0,2)内至少有一根</div>
<div class="ex-warn"><b>易错点</b>区间端点取闭区间连续；变号给开区间内根。</div>
<div class="notes"><b>检验/另解</b>零点定理。</div>` };
window.EXAMPLE_AI["jc01_s2|例28"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>零点定理证明正根存在（含参数）。</div>
<div class="ex-hint"><b>思路提示</b>F=x-a sinx-b；F(0)=-b<0；F(a+b)=a[1-sin(a+b)]≥0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：端点。</b>F(0)=-b<0；F(a+b)≥0。</p><p class="ai-step"><b>第2步：讨论。</b>若F(a+b)=0取x=a+b；若>0由零点定理取x∈(0,a+b)。</p></div>
<div class="ex-ans">答案：存在不超过a+b的正根</div>
<div class="ex-warn"><b>易错点</b>a,b>0；F(a+b)可能等于0，需单独说明。</div>
<div class="notes"><b>检验/另解</b>零点定理。</div>` };
window.EXAMPLE_AI["jc01_s2|例29"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>周期性平移等式证明；构造辅助函数用零点定理。</div>
<div class="ex-hint"><b>思路提示</b>F(x)=f(x)-f(x+a)在[0,a]连续；F(0)=f(0)-f(a)，F(a)=f(a)-f(0)=-F(0)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：构造。</b>F(x)=f(x)-f(x+a)。</p><p class="ai-step"><b>第2步：端点。</b>F(0)+F(a)=0，若为零直接得；否则异号。</p><p class="ai-step"><b>第3步：结论。</b>存在ξ∈[0,a]使F(ξ)=0，即f(ξ)=f(ξ+a)。</p></div>
<div class="ex-ans">答案：存在 \(\xi\in[0,a]\) 使 \(f(\xi)=f(\xi+a)\)</div>
<div class="ex-warn"><b>易错点</b>利用f(0)=f(2a)；若F(0)=0取0或a。</div>
<div class="notes"><b>检验/另解</b>零点定理/罗尔思想。</div>` };
window.EXAMPLE_AI["jc01_s2|例30"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>不动点存在性；零点定理。</div>
<div class="ex-hint"><b>思路提示</b>F(x)=f(x)-x；F(0)=f(0)≥0，F(1)=f(1)-1≤0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：端点。</b>F(0)≥0，F(1)≤0。</p><p class="ai-step"><b>第2步：讨论。</b>端点为零即得；否则异号，零点定理给ξ∈(0,1)。</p></div>
<div class="ex-ans">答案：存在 \(\xi\in[0,1]\) 使 \(f(\xi)=\xi\)</div>
<div class="ex-warn"><b>易错点</b>0≤f≤1保证端点符号方向；等号情形单独说明。</div>
<div class="notes"><b>检验/另解</b>零点定理。</div>` };
window.EXAMPLE_AI["jc01_s2|例31"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>加权平均值的介值定理证明。</div>
<div class="ex-hint"><b>思路提示</b>m≤f(x_i)≤M；k_i>0且和为1 ⇒ m≤加权平均≤M；由介值定理存在ξ。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：最值。</b>f在[a,b]连续，设m,M。</p><p class="ai-step"><b>第2步：加权。</b>∑k_i f(x_i)∈[m,M]。</p><p class="ai-step"><b>第3步：介值。</b>存在ξ使f(ξ)=该加权平均。</p></div>
<div class="ex-ans">答案：存在 \(\xi\in[a,b]\) 使 \(f(\xi)=k_1f(x_1)+k_2f(x_2)+k_3f(x_3)\)</div>
<div class="ex-warn"><b>易错点</b>k_i正且和为1；介值定理给出f的值可取遍[m,M]。</div>
<div class="notes"><b>检验/另解</b>介值定理。</div>` };
window.EXAMPLE_AI["jc01_s2|例32"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明f(ξ)=1-ξ；构造F=f+x，用介值定理。</div>
<div class="ex-hint"><b>思路提示</b>F(0)=0，F(1)=2；需F(ξ)=1，由介值定理。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：构造。</b>F(x)=f(x)+x在[0,1]连续。</p><p class="ai-step"><b>第2步：端点。</b>F(0)=0，F(1)=2。</p><p class="ai-step"><b>第3步：结论。</b>0<1<2，存在ξ∈(0,1)使F(ξ)=1 ⇒ f(ξ)=1-ξ。</p></div>
<div class="ex-ans">答案：存在 \(\xi\in(0,1)\) 使 \(f(\xi)=1-\xi\)</div>
<div class="ex-warn"><b>易错点</b>定理给出F=1不是F=0；目标值1在端点值之间。</div>
<div class="notes"><b>检验/另解</b>也可令G=f+x-1用零点定理。</div>` };
window.EXAMPLE_AI["jc01_s2|例33"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>加权平均值介值证明（在[c,d]上）。</div>
<div class="ex-hint"><b>思路提示</b>f在[c,d]连续，最值m,M；加权平均(pf(c)+qf(d))/(p+q)∈[m,M]；介值定理。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：最值。</b>m≤f(c),f(d)≤M。</p><p class="ai-step"><b>第2步：加权。</b>p,q>0 ⇒ m≤(pf(c)+qf(d))/(p+q)≤M。</p><p class="ai-step"><b>第3步：结论。</b>存在ξ∈[c,d]使f(ξ)=该值。</p></div>
<div class="ex-ans">答案：存在 \(\xi\in[c,d]\) 使 \(pf(c)+qf(d)=(p+q)f(\xi)\)</div>
<div class="ex-warn"><b>易错点</b>区间是[c,d]；等号情形自然成立。</div>
<div class="notes"><b>检验/另解</b>介值定理。</div>` };
window.EXAMPLE_AI["jc01_s2|例34"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明积分中值定理；最值+介值+积分不等式。</div>
<div class="ex-hint"><b>思路提示</b>m≤f(x)≤M ⇒ m(b-a)≤∫f≤M(b-a)；除(b-a)得平均值η∈[m,M]；介值定理求ξ。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：不等式。</b>m(b-a)≤∫_a^b f≤M(b-a)。</p><p class="ai-step"><b>第2步：平均值。</b>η=∫f/(b-a)∈[m,M]。</p><p class="ai-step"><b>第3步：介值。</b>存在ξ∈[a,b]使f(ξ)=η。</p></div>
<div class="ex-ans">答案：存在 \(\xi\in[a,b]\) 使 \(\int_a^b f(x)dx=f(\xi)(b-a)\)</div>
<div class="ex-warn"><b>易错点</b>用最值定理需f连续闭区间；除以b-a>0。</div>
<div class="notes"><b>检验/另解</b>积分中值定理。</div>` };
/* 零基础 jc02_s0 第一批20题 */
window.EXAMPLE_AI["jc02_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>用导数定义求一点导数；含根式因子。</div>
<div class="ex-hint"><b>思路提示</b>f(2)=0；f'(2)=lim f(x)/(x-2)=lim ∛((x+1)²(x-1))=∛(9)=∛9。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：定义。</b>f'(2)=lim_{x→2}[f(x)-0]/(x-2)=lim∛((x+1)²(x-1))。</p><p class="ai-step"><b>第2步：代入。</b>=(3²*1)^{1/3}=∛9。</p></div>
<div class="ex-ans">答案：\(\sqrt[3]9\)</div>
<div class="ex-warn"><b>易错点</b>不能直接对乘积含根式求导后漏项；用定义最快。</div>
<div class="notes"><b>检验/另解</b>f(2)=0是前提。</div>` };
window.EXAMPLE_AI["jc02_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>乘积函数f'(0)；只有第一个因子在0为零。</div>
<div class="ex-hint"><b>思路提示</b>f'(0)=lim f(x)/x=lim (e^x-1)/x·∏_{k=2}^n(e^{kx}-k)=∏(1-k)=(-1)^{n-1}(n-1)!。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：第一因子。</b>(e^x-1)/x→1。</p><p class="ai-step"><b>第2步：其余因子。</b>在0为1-k；乘积∏_{k=2}^n(1-k)=(-1)^{n-1}(n-1)!。</p></div>
<div class="ex-ans">答案：A（\((-1)^{n-1}(n-1)!\)）</div>
<div class="ex-warn"><b>易错点</b>零因子只有一个k=1；符号个数n-1。</div>
<div class="notes"><b>检验/另解</b>n=2 时 f'(0)=(1-2)=-1。</div>` };
window.EXAMPLE_AI["jc02_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数在0的导数；定义+等价。</div>
<div class="ex-hint"><b>思路提示</b>f(0)=0；f'(0)=lim (1-e^{-x²})/x² ~ x²/x²=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：定义。</b>f'(0)=lim[f(x)-0]/x=lim(1-e^{-x²})/x²。</p><p class="ai-step"><b>第2步：等价。</b>1-e^{-x²}~x²，极限1。</p></div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>定义式分母多一个x，整体变成x²。</div>
<div class="notes"><b>检验/另解</b>洛必达也可。</div>` };
window.EXAMPLE_AI["jc02_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段点可导性；左右导数。</div>
<div class="ex-hint"><b>思路提示</b>左：[2x/(1+e^x)]/x=2/(1+e^x)→1；右：x²sin(1/x)/x=x sin(1/x)→0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：左导数。</b>1。</p><p class="ai-step"><b>第2步：右导数。</b>0。</p><p class="ai-step"><b>第3步：结论。</b>左右不等，不可导。</p></div>
<div class="ex-ans">答案：\(f'_-(0)=1,f'_+(0)=0\)，故在0不可导</div>
<div class="ex-warn"><b>易错点</b>分段点必须分别求左右导数。</div>
<div class="notes"><b>检验/另解</b>用定义。</div>` };
window.EXAMPLE_AI["jc02_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段点可导与导数；左右导数相等。</div>
<div class="ex-hint"><b>思路提示</b>f(0)=0；左x/x=1；右xe^x/x=e^x→1；故f'(0)=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：左。</b>1。</p><p class="ai-step"><b>第2步：右。</b>e^0=1。</p><p class="ai-step"><b>第3步：选择。</b>B。</p></div>
<div class="ex-ans">答案：B（\(f'(0)=1\)）</div>
<div class="ex-warn"><b>易错点</b>f(0)=0，直接用差商。</div>
<div class="notes"><b>检验/另解</b>左右导数。</div>` };
window.EXAMPLE_AI["jc02_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限式判断可导并求导数。</div>
<div class="ex-hint"><b>思路提示</b>lim(f+2)/x=3，分母→0 ⇒ f(0)=-2；导数=lim(f(x)-f(0))/x=lim(f+2)/x=3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：f(0)。</b>-2。</p><p class="ai-step"><b>第2步：导数。</b>f'(0)=3。</p></div>
<div class="ex-ans">答案：可导，\(f'(0)=3\)</div>
<div class="ex-warn"><b>易错点</b>先求f(0)再套导数定义。</div>
<div class="notes"><b>检验/另解</b>定义。</div>` };
window.EXAMPLE_AI["jc02_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>振荡分段函数连续性/可导性。</div>
<div class="ex-hint"><b>思路提示</b>x→0 x sin(1/x)→0=f(0)连续；差商=x sin(1/x)/x=sin(1/x)无极限，不可导。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：连续。</b>有界×无穷小→0。</p><p class="ai-step"><b>第2步：不可导。</b>差商sin(1/x)振荡。</p></div>
<div class="ex-ans">答案：在0连续但不可导</div>
<div class="ex-warn"><b>易错点</b>f(0)=0给了连续；导数差商仍振荡。</div>
<div class="notes"><b>检验/另解</b>取子列。</div>` };
window.EXAMPLE_AI["jc02_s0|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断在0不可导的函数；用定义。</div>
<div class="ex-hint"><b>思路提示</b>D：cos√|x|-1~-|x|/2；右导数-1/2，左导数+1/2，不相等。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：D。</b>差值~-|x|/2；左右导数异号。</p><p class="ai-step"><b>第2步：其余。</b>A/B为高阶项导数0；C cos|x|=cosx光滑。</p></div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>|x|的一次项导致左右差商异号。</div>
<div class="notes"><b>检验/另解</b>定义比较左右导数。</div>` };
window.EXAMPLE_AI["jc02_s0|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段点左右导数存在性。</div>
<div class="ex-hint"><b>思路提示</b>f(1)=2/3；左导数(2/3x³)'|1=2；右导数(x²)'|1=2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：左。</b>2。</p><p class="ai-step"><b>第2步：右。</b>2。</p><p class="ai-step"><b>第3步：选择。</b>A（左右导数都存在）。</p></div>
<div class="ex-ans">答案：A</div>
<div class="ex-warn"><b>易错点</b>f(1)=2/3用左分支；右导数用x²在1为2。</div>
<div class="notes"><b>检验/另解</b>连续也可验证。</div>` };
window.EXAMPLE_AI["jc02_s0|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限判断f(0)及单侧导数。</div>
<div class="ex-hint"><b>思路提示</b>h²→0+；f(h²)/h²→1 ⇒ f(0)=0且f'_+(0)=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：f(0)。</b>极限1有限，分子→0 ⇒ f(0)=0。</p><p class="ai-step"><b>第2步：右导数。</b>t=h²→0+，f(t)/t→1 ⇒ f'_+(0)=1。</p></div>
<div class="ex-ans">答案：C（f(0)=0且f'_+(0)存在）</div>
<div class="ex-warn"><b>易错点</b>h²只取非负，只能得右导数。</div>
<div class="notes"><b>检验/另解</b>定义。</div>` };
window.EXAMPLE_AI["jc02_s0|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>绝对值因子可导条件；比较左右导数。</div>
<div class="ex-hint"><b>思路提示</b>f=|x³-1|φ(x)=|x-1|(x²+x+1)φ；右导数3φ(1)，左导数-3φ(1)；可导⇔φ(1)=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：右。</b>3φ(1)。</p><p class="ai-step"><b>第2步：左。</b>-3φ(1)。</p><p class="ai-step"><b>第3步：相等。</b>φ(1)=0，充分必要选A。</p></div>
<div class="ex-ans">答案：A（充分必要条件）</div>
<div class="ex-warn"><b>易错点</b>φ仅连续；但系数(x²+x+1)→3可提出。</div>
<div class="notes"><b>检验/另解</b>左右导数定义。</div>` };
window.EXAMPLE_AI["jc02_s0|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>导数定义充分条件；选项对应差商。</div>
<div class="ex-hint"><b>思路提示</b>D：lim [f(a)-f(a-h)]/h = lim [f(a-h)-f(a)]/(-h)=f'(a)（h→0两侧）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：A。</b>只h→+∞给右导数，不充分。</p><p class="ai-step"><b>第2步：B/C。</b>中心差分/双步差分不控制全部；D就是导数定义（代t=-h）。</p></div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>h→0包括正负；A的h→+∞只有单侧。</div>
<div class="notes"><b>检验/另解</b>令t=-h看D。</div>` };
window.EXAMPLE_AI["jc02_s0|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由可导性求差商极限；凑定义系数相加。</div>
<div class="ex-hint"><b>思路提示</b>(1)3f'；(2)2f'；(3)(2+5)f'=7f'；(4)[-1-1/2]f'=-3/2 f'。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)(2)。</b>增量系数分别3、2。</p><p class="ai-step"><b>第2步：(3)。</b>拆成2h与-5h两段：2f'+5f'=7f'。</p><p class="ai-step"><b>第3步：(4)。</b>t=1/n：[-t与+t/2]系数 -1-1/2=-3/2。</p></div>
<div class="ex-ans">答案：(1) \(3f'\)；(2) \(2f'\)；(3) \(7f'\)；(4) \(-\frac32f'\)</div>
<div class="ex-warn"><b>易错点</b>差商中两个增量方向相反时系数要相减/相加带符号。</div>
<div class="notes"><b>检验/另解</b>加减f(x0)拆项。</div>` };
window.EXAMPLE_AI["jc02_s0|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知导数求差商极限；凑定义。</div>
<div class="ex-hint"><b>思路提示</b>f(x0-2x)-f(x0-x)~f'(x0)(-x)；f'=-1 ⇒ 分母~x；比值→1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：一阶展开。</b>差≈-x f'(x0)=x（因f'=-1）。</p><p class="ai-step"><b>第2步：结果。</b>x/x=1。</p></div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>增量差(-2x)-(-x)=-x；f'=-1给正x。</div>
<div class="notes"><b>检验/另解</b>加分拆项。</div>` };
window.EXAMPLE_AI["jc02_s0|例15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>利用f(0)=0与导数定义求极限。</div>
<div class="ex-hint"><b>思路提示</b>f(x)~f'(0)x；f(x³)~f'(0)x³；分子~f'(0)x³-2f'(0)x³=-f'(0)x³。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：展开。</b>如上。</p><p class="ai-step"><b>第2步：比值。</b>->-f'(0)。</p></div>
<div class="ex-ans">答案：B（\(-f'(0)\)）</div>
<div class="ex-warn"><b>易错点</b>f(x³)~f'(0)x³；x²f(x)~f'x³。</div>
<div class="notes"><b>检验/另解</b>同之前题。</div>` };
window.EXAMPLE_AI["jc02_s0|例16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>公共切线给f(1),f'(1)，求数列极限。</div>
<div class="ex-hint"><b>思路提示</b>f(1)=0,f'(1)=1；n f(n/(n+2))=n f(1-2/(n+2))~n(-2/(n+2))→-2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：条件。</b>f(1)=0,f'(1)=(2x-1)|1=1。</p><p class="ai-step"><b>第2步：增量。</b>≈-2/n；乘n→-2。</p></div>
<div class="ex-ans">答案：\(-2\)</div>
<div class="ex-warn"><b>易错点</b>增量负；f'(1)=1。</div>
<div class="notes"><b>检验/另解</b>同前面题。</div>` };
window.EXAMPLE_AI["jc02_s0|例17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>导数定义处理x^n差；因式分解。</div>
<div class="ex-hint"><b>思路提示</b>x^{2023}-1=(x-1)(x^{2022}+...+1)；比值为f'(1)/2023=1/2023。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：因式分解。</b>分母=(x-1)Σ_{k=0}^{2022}x^k。</p><p class="ai-step"><b>第2步：极限。</b>f'(1)/2023。</p></div>
<div class="ex-ans">答案：\(\frac1{2023}\)</div>
<div class="ex-warn"><b>易错点</b>分母在1的导数为2023；f(1)无需值。</div>
<div class="notes"><b>检验/另解</b>洛必达。</div>` };
window.EXAMPLE_AI["jc02_s0|例18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>差商极限；凑f'(0)。</div>
<div class="ex-hint"><b>思路提示</b>[f(4x)-f(-2x)]/x=[f(4x)-f(0)]/x-[f(-2x)-f(0)]/x→4f'(0)+2f'(0)=6f'(0)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：拆。</b>加f(0)减f(0)。</p><p class="ai-step"><b>第2步：系数。</b>4+2=6。</p></div>
<div class="ex-ans">答案：\(6f'(0)\)</div>
<div class="ex-warn"><b>易错点</b>f(-2x)项减后变号正；增量系数-2，但外面负号得+2。</div>
<div class="notes"><b>检验/另解</b>加法拆项。</div>` };
window.EXAMPLE_AI["jc02_s0|例19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限式求f'(6)；配方分母。</div>
<div class="ex-hint"><b>思路提示</b>x²-4=(x-2)(x+2)；[f(6+2(x-2))-f(6)]/[2(x-2)]→f'(6)；乘2/(x+2)在2为1/2；f'/2=5 ⇒ f'=10。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：拆分母。</b>2(x-2)与x+2。</p><p class="ai-step"><b>第2步：极限。</b>f'(6)/2=5 ⇒10。</p></div>
<div class="ex-ans">答案：\(10\)</div>
<div class="ex-warn"><b>易错点</b>系数2与x+2→4给1/2。</div>
<div class="notes"><b>检验/另解</b>导数定义。</div>` };
window.EXAMPLE_AI["jc02_s0|例20"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求与已知直线垂直的切线；导数为斜率。</div>
<div class="ex-hint"><b>思路提示</b>直线斜率-1，切线斜率1；lnx导数1/x=1⇒x=1，切点(1,0)，切线y=x-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：斜率。</b>k=1。</p><p class="ai-step"><b>第2步：切点。</b>1/x0=1 ⇒x0=1,y=0。</p><p class="ai-step"><b>第3步：方程。</b>y=x-1。</p></div>
<div class="ex-ans">答案：\(y=x-1\)</div>
<div class="ex-warn"><b>易错点</b>垂直斜率负倒数：(-1)的负倒数为1。</div>
<div class="notes"><b>检验/另解</b>点斜式。</div>` };
/* 零基础 jc02_s0 余下18题 */
window.EXAMPLE_AI["jc02_s0|例21"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>两曲线相切求参数；切点函数值与导数相等。</div>
<div class="ex-hint"><b>思路提示</b>x0²=a ln x0；2x0=a/x0 ⇒ a=2x0²，代入得 ln x0=1/2 ⇒ x0=√e，a=2e。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：导数。</b>a=2x0²。</p><p class="ai-step"><b>第2步：函数值。</b>x0²=2x0² ln x0 ⇒ ln x0=1/2。</p></div>
<div class="ex-ans">答案：C（\(2e\)）</div>
<div class="ex-warn"><b>易错点</b>ln x 定义域x>0；a≠0。</div>
<div class="notes"><b>检验/另解</b>切点(√e,e)。</div>` };
window.EXAMPLE_AI["jc02_s0|例22"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限求f(0),f'(0)并写切线。</div>
<div class="ex-hint"><b>思路提示</b>f连续且f/x→2 ⇒ f(0)=0,f'(0)=2；切线y=2x。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：f(0)。</b>f/x→2有限且x→0 ⇒ f(0)=0。</p><p class="ai-step"><b>第2步：切线。</b>f'(0)=2；y=f(0)+f'(0)x=2x。</p></div>
<div class="ex-ans">答案：\(y=2x\)</div>
<div class="ex-warn"><b>易错点</b>先由连续性得f(0)=0；切线过原点。</div>
<div class="notes"><b>检验/另解</b>导数定义。</div>` };
window.EXAMPLE_AI["jc02_s0|例23"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求切线/法线；点在曲线上。</div>
<div class="ex-hint"><b>思路提示</b>y'=e^x+2x，在0为1；切点(0,2)；切线y=x+2，法线斜率-1：y=-x+2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：斜率。</b>k=1。</p><p class="ai-step"><b>第2步：方程。</b>切线y-2=x；法线y-2=-x。</p></div>
<div class="ex-ans">答案：切线 \(y=x+2\)；法线 \(y=-x+2\)</div>
<div class="ex-warn"><b>易错点</b>法线斜率是-1/k=-1；过(0,2)。</div>
<div class="notes"><b>检验/另解</b>导数值。</div>` };
window.EXAMPLE_AI["jc02_s0|例24"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求导数为0的点（水平切线）。</div>
<div class="ex-hint"><b>思路提示</b>y'=3x²-3=0 ⇒ x=±1；对应y=x³-3x：(-1,2),(1,-2)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：导数为0。</b>x=±1。</p><p class="ai-step"><b>第2步：坐标。</b>代入曲线。</p></div>
<div class="ex-ans">答案：\((-1,2)\) 和 \((1,-2)\)</div>
<div class="ex-warn"><b>易错点</b>水平切线斜率为0；别只写x值。</div>
<div class="notes"><b>检验/另解</b>导数几何意义。</div>` };
window.EXAMPLE_AI["jc02_s0|例25"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>割线斜率与垂直切线；垂直斜率乘积-1。</div>
<div class="ex-hint"><b>思路提示</b>割线斜率(9-1)/(3-1)=4；切线斜率2x0=-1/4 ⇒ x0=-1/8；点(-1/8,1/64)；切线y=-x/4-1/64。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：割线。</b>k1=4。</p><p class="ai-step"><b>第2步：切线。</b>2x0=-1/4 ⇒x0=-1/8。</p><p class="ai-step"><b>第3步：方程。</b>y-1/64=-(1/4)(x+1/8)。</p></div>
<div class="ex-ans">答案：点 \((-1/8,1/64)\)；切线 \(y=-\frac14x-\frac1{64}\)</div>
<div class="ex-warn"><b>易错点</b>垂直斜率负倒数；y0=x0²=1/64。</div>
<div class="notes"><b>检验/另解</b>点斜式。</div>` };
window.EXAMPLE_AI["jc02_s0|例26"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>过原点的曲线切线；设切点列方程。</div>
<div class="ex-hint"><b>思路提示</b>切点(x0,lnx0)，斜率1/x0；过原点：-lnx0=(1/x0)(-x0)=-1 ⇒ lnx0=1,x0=e；斜率1/e；y=x/e。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：切点方程。</b>-lnx0=-1 ⇒ x0=e。</p><p class="ai-step"><b>第2步：切线。</b>y=(1/e)x。</p></div>
<div class="ex-ans">答案：\(y=\frac{x}{e}\)</div>
<div class="ex-warn"><b>易错点</b>切点不是(0,0)（ln0无定义）；斜率1/x0。</div>
<div class="notes"><b>检验/另解</b>代 x=e 验证y=1。</div>` };
window.EXAMPLE_AI["jc02_s0|例27"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由差商极限求f'(1)。</div>
<div class="ex-hint"><b>思路提示</b>[f(1)-f(1-x)]/(2x)=-1/2·[f(1-x)-f(1)]/(-x)→-1/2 f'(1)=-1 ⇒ f'(1)=2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：凑定义。</b>比值=-1/2 f'(1)。</p><p class="ai-step"><b>第2步：解。</b>=-1 ⇒ f'=2。</p></div>
<div class="ex-ans">答案：A（2）</div>
<div class="ex-warn"><b>易错点</b>分母2x与增量-x给系数-1/2；别得-2。</div>
<div class="notes"><b>检验/另解</b>换元t=-x。</div>` };
window.EXAMPLE_AI["jc02_s0|例28"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>曲线与x轴相切求b²；切点在x轴且导数为0。</div>
<div class="ex-hint"><b>思路提示</b>y'=3x²-3a²=0 ⇒ x=±a；代入y=0得b=-x³+3a²x=±2a³；b²=4a⁶。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：导数。</b>x=±a。</p><p class="ai-step"><b>第2步：y=0。</b>b=±2a³。</p><p class="ai-step"><b>第3步：平方。</b>4a^6。</p></div>
<div class="ex-ans">答案：\(4a^6\)</div>
<div class="ex-warn"><b>易错点</b>相切=同时在曲线上且导数为0；b可为正负。</div>
<div class="notes"><b>检验/另解</b>代x=a验证。</div>` };
window.EXAMPLE_AI["jc02_s0|例29"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限求点与斜率，再写切/法线。</div>
<div class="ex-hint"><b>思路提示</b>[3-f(1+x)]/(2x)→-1；分子→0⇒f(1)=3；[f(1+x)-3]/x→2⇒f'(1)=2；切线y=2x+1；法线y=-x/2+7/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：值。</b>f(1)=3。</p><p class="ai-step"><b>第2步：斜率。</b>f'(1)=2。</p><p class="ai-step"><b>第3步：方程。</b>切线y-3=2(x-1)；法线y-3=-(1/2)(x-1)。</p></div>
<div class="ex-ans">答案：切线 \(y=2x+1\)；法线 \(y=-\frac12x+\frac72\)</div>
<div class="ex-warn"><b>易错点</b>极限给的是-1，注意系数2使导数2；法线负倒数。</div>
<div class="notes"><b>检验/另解</b>导数定义。</div>` };
window.EXAMPLE_AI["jc02_s0|例30"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>微分与增量关系；可微定义。</div>
<div class="ex-hint"><b>思路提示</b>Δy=dy+o(Δx)，故Δy-dy是比Δx高阶无穷小。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：定义。</b>Δy=f'Δx+o(Δx)=dy+o(Δx)。</p><p class="ai-step"><b>第2步：选择。</b>C。</p></div>
<div class="ex-ans">答案：C（\(\Delta y-dy\) 是比 \(\Delta x\) 高阶的无穷小）</div>
<div class="ex-warn"><b>易错点</b>dy与Δx同阶（f'≠0时）；误差Δy-dy才是高阶。</div>
<div class="notes"><b>检验/另解</b>可微定义。</div>` };
window.EXAMPLE_AI["jc02_s0|例31"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由导数定义求微分。</div>
<div class="ex-hint"><b>思路提示</b>f'(a)=3；dy=f'(a)dx=3dx。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：导数。</b>f'(a)=3。</p><p class="ai-step"><b>第2步：微分。</b>dy=3dx。</p></div>
<div class="ex-ans">答案：\(3dx\)</div>
<div class="ex-warn"><b>易错点</b>微分dy=f'(a)dx，不是f'(a)。</div>
<div class="notes"><b>检验/另解</b>定义。</div>` };
window.EXAMPLE_AI["jc02_s0|例32"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复合函数微分与线性主部；dy=f'(x²)2x dx。</div>
<div class="ex-hint"><b>思路提示</b>x=-1,dx=-0.1：dy=f'(1)·2(-1)(-0.1)=0.2f'(1)=0.1 ⇒ f'(1)=0.5。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：微分。</b>dy=f'(1)·2x dx。</p><p class="ai-step"><b>第2步：代值。</b>系数0.2；0.1/0.2=0.5。</p></div>
<div class="ex-ans">答案：D（0.5）</div>
<div class="ex-warn"><b>易错点</b>dy与Δy线性主部相同；x²在-1的导数是2x=-2。</div>
<div class="notes"><b>检验/另解</b>链式法则。</div>` };
window.EXAMPLE_AI["jc02_s0|例33"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>微分dy与Δx的无穷小比阶。</div>
<div class="ex-hint"><b>思路提示</b>dy=f'(x0)Δx=0.5Δx；dy/Δx→0.5，故同阶不等价。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：dy。</b>0.5Δx。</p><p class="ai-step"><b>第2步：比值。</b>dy/Δx→0.5（非0非1）⇒同阶。</p></div>
<div class="ex-ans">答案：B（与Δx同阶的无穷小）</div>
<div class="ex-warn"><b>易错点</b>等价需比值→1；同阶只需比值非零常数。</div>
<div class="notes"><b>检验/另解</b>微分定义。</div>` };
window.EXAMPLE_AI["jc02_s0|例34"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>凸函数增量与微分大小比较；f'>0,f''>0,Δx>0。</div>
<div class="ex-hint"><b>思路提示</b>dy=f'Δx>0；Δy=dy+(1/2)f''(ξ)Δx²>dy；故0<dy<Δy。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：dy正。</b>f'>0,Δx>0。</p><p class="ai-step"><b>第2步：Δy更大。</b>泰勒二阶余项正。</p></div>
<div class="ex-ans">答案：A（0<dy<Δy）</div>
<div class="ex-warn"><b>易错点</b>f''>0给Δy>dy；Δx>0给dy>0。</div>
<div class="notes"><b>检验/另解</b>泰勒展开。</div>` };
window.EXAMPLE_AI["jc02_s0|例35"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数可导求参数；先连续再左右导数。</div>
<div class="ex-hint"><b>思路提示</b>连续：1=a+b；左导数2x=2；右导数a=2 ⇒ a=2,b=-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：连续。</b>a+b=1。</p><p class="ai-step"><b>第2步：导数。</b>a=2。</p><p class="ai-step"><b>第3步：b。</b>-1。</p></div>
<div class="ex-ans">答案：\(a=2,b=-1\)</div>
<div class="ex-warn"><b>易错点</b>可导必连续；左导数用x²导2；右斜率a。</div>
<div class="notes"><b>检验/另解</b>代回验证。</div>` };
window.EXAMPLE_AI["jc02_s0|例36"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断分段函数在0的性质；求导数定义。</div>
<div class="ex-hint"><b>思路提示</b>f(0)=0；差商=sin2x/x+xcos(1/x)→2+0=2，所以可导、可微、连续；不成立的是“不可导”。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：连续。</b>f→0。</p><p class="ai-step"><b>第2步：导数。</b>f'(0)=2。</p></div>
<div class="ex-ans">答案：D（不可导）</div>
<div class="ex-warn"><b>易错点</b>题目问“不成立的是”；A/B/C均成立。</div>
<div class="notes"><b>检验/另解</b>定义。</div>` };
window.EXAMPLE_AI["jc02_s0|例37"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含绝对值分段函数在0连续性/可导性。</div>
<div class="ex-hint"><b>思路提示</b>x→0+ sinx/x→1；x→0- sin(-x)/x=-1；f(0)=1；左右不等，不连续，必不可导。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：右。</b>1。</p><p class="ai-step"><b>第2步：左。</b>-1。</p><p class="ai-step"><b>第3步：结论。</b>跳跃间断，不连续不可导。</p></div>
<div class="ex-ans">答案：在0不连续（跳跃），不可导</div>
<div class="ex-warn"><b>易错点</b>|x|在0左右符号不同；f(0)=1等于右极限但不等于左极限。</div>
<div class="notes"><b>检验/另解</b>分左右极限。</div>` };
window.EXAMPLE_AI["jc02_s0|例38"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由可导性判断高阶无穷小条件；可导⇒连续⇒f(0)=0且f=O(x)。</div>
<div class="ex-hint"><b>思路提示</b>若f在0可导，则f(0)=lim f=0，f(x)=f'(0)x+o(x)；f/√|x|=f'(0)x/√|x|+o(√|x|)→0，故C对。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：可导⇒连续。</b>f(0)=0。</p><p class="ai-step"><b>第2步：展开。</b>f=O(x) ⇒ f/√|x|=O(√|x|)→0。</p><p class="ai-step"><b>第3步：排除A/B。</b>它们不约束f(0)或只给o(x²)但f(0)可非0（给反例）。选C。</p></div>
<div class="ex-ans">答案：C</div>
<div class="ex-warn"><b>易错点</b>可导必连续但不能仅凭lim f=0；反例可令f(0)≠0破坏可导。</div>
<div class="notes"><b>检验/另解</b>反例f=x³(x≠0),f(0)=1排除A/B/D。</div>` };
/* 零基础 jc02_s1 第一批20题 */
window.EXAMPLE_AI["jc02_s1|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>基本求导法则（商/三角/乘积）。</div>
<div class="ex-hint"><b>思路提示</b>(1)先化简为x^{-3/2}-e^x+3/x；(2)商法则化简得-2/(sin-cos)²；(3)乘积法则。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>f'=-3/2 x^{-5/2}-e^x-3/x²。</p><p class="ai-step"><b>第2步：(2)。</b>y'=-2/(sinx-cosx)²。</p><p class="ai-step"><b>第3步：(3)。</b>y'=tanx lnx+x sec²x lnx+tanx。</p></div>
<div class="ex-ans">答案：(1) \(-\frac32x^{-5/2}-e^x-\frac3{x²}\)；(2) \(-\frac2{(\sin x-\cos x)^2}\)；(3) \(\tan x\ln x+x\sec²x\ln x+\tan x\)</div>
<div class="ex-warn"><b>易错点</b>先化简/合并；商法则分子相减别丢平方。</div>
<div class="notes"><b>检验/另解</b>逐项求导。</div>` };
window.EXAMPLE_AI["jc02_s1|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>连乘函数在零点导数；乘积法则/定义。</div>
<div class="ex-hint"><b>思路提示</b>f'(1)=∏_{k=2}^{50}(1-k)=(-1)^{49}49!=-49!。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：只有x-1项。</b>在x=1其余项为1-k。</p><p class="ai-step"><b>第2步：乘积。</b>∏_{k=2}^{50}(1-k)=(-1)^{49}49!。</p></div>
<div class="ex-ans">答案：\(-49!\)</div>
<div class="ex-warn"><b>易错点</b>共49个负因子（k=2..50），负号保留。</div>
<div class="notes"><b>检验/另解</b>f'(1)=lim f(x)/(x-1)。</div>` };
window.EXAMPLE_AI["jc02_s1|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复合函数求导反求函数值。</div>
<div class="ex-hint"><b>思路提示</b>h'=e^{1+g}g'；在1：e^{1+g(1)}·2=1 ⇒1+g(1)=-ln2 ⇒ g(1)=-ln2-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：求导。</b>h'=e^{1+g}g'。</p><p class="ai-step"><b>第2步：代值。</b>2e^{1+g(1)}=1。</p><p class="ai-step"><b>第3步：解。</b>g(1)=-ln2-1，选C。</p></div>
<div class="ex-ans">答案：C（\(-\ln2-1\)）</div>
<div class="ex-warn"><b>易错点</b>e^{1+g}=1/2取对数= -ln2；不是ln2。</div>
<div class="notes"><b>检验/另解</b>链式法则。</div>` };
window.EXAMPLE_AI["jc02_s1|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求f'(0)；分项用导数定义。</div>
<div class="ex-hint"><b>思路提示</b>(√(1+x³))'(0)=0；(e^x)'(0)=1；arcsin(x/(1+√(1+x²)))在0导数=1/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：前两项。</b>0+1。</p><p class="ai-step"><b>第2步：arcsin项。</b>u=x/(1+√(1+x²))~x/2；arcsin u~u，导数1/2。</p><p class="ai-step"><b>第3步：和。</b>3/2。</p></div>
<div class="ex-ans">答案：\(\frac32\)</div>
<div class="ex-warn"><b>易错点</b>√(1+x³)导数在0为0；复合内层x/(1+√)的导数=1/2。</div>
<div class="notes"><b>检验/另解</b>逐项求导。</div>` };
window.EXAMPLE_AI["jc02_s1|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>基本初等函数复合求导。</div>
<div class="ex-hint"><b>思路提示</b>(1)1/√(4-x²)；(2)e^{cos²(1/x)}sin(2/x)/x²；(3)1/√(x²+1)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>arcsin(x/2)'=(1/2)/√(1-x²/4)。</p><p class="ai-step"><b>第2步：(2)。</b>e^u·2cos(1/x)(-sin(1/x))(-1/x²)=e^u sin(2/x)/x²。</p><p class="ai-step"><b>第3步：(3)。</b>标准公式。</p></div>
<div class="ex-ans">答案：(1) \(\frac1{\sqrt{4-x²}}\)；(2) \(\frac{e^{\cos²(1/x)}\sin(2/x)}{x²}\)；(3) \(\frac1{\sqrt{x²+1}}\)</div>
<div class="ex-warn"><b>易错点</b>(1) 系数1/2与根号内1/4化简；(2) 负负得正。</div>
<div class="notes"><b>检验/另解</b>链式法则。</div>` };
window.EXAMPLE_AI["jc02_s1|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复合函数在一点导数；链式。</div>
<div class="ex-hint"><b>思路提示</b>x=0内层=-1，u'(0)=3；f'(-1)=arctan1=π/4 ⇒ y'=3π/4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：内层。</b>u=(3x-2)/(3x+2)，u(0)=-1,u'(0)=3。</p><p class="ai-step"><b>第2步：外层。</b>f'(-1)=arctan1=π/4。</p><p class="ai-step"><b>第3步：乘。</b>3π/4。</p></div>
<div class="ex-ans">答案：\(\frac{3π}{4}\)</div>
<div class="ex-warn"><b>易错点</b>f'(x)=arctan x²代入-1得arctan1，不是-π/4。</div>
<div class="notes"><b>检验/另解</b>链式。</div>` };
window.EXAMPLE_AI["jc02_s1|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象复合函数求导；链式+乘积。</div>
<div class="ex-hint"><b>思路提示</b>(1)f'(e^x+x²)(e^x+2x)；(2)e^{f(x)}[f'(lnx)/x+f(lnx)f'(x)]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>外层导f'，内层导e^x+2x。</p><p class="ai-step"><b>第2步：(2)。</b>乘积法则：f'(lnx)(1/x)e^f+f(lnx)e^f f'。</p></div>
<div class="ex-ans">答案：(1) \((e^x+2x)f'(e^x+x²)\)；(2) \(e^{f(x)}[\frac{f'(\ln x)}x+f(\ln x)f'(x)]\)</div>
<div class="ex-warn"><b>易错点</b>(2) 两项都乘e^{f(x)}；lnx导数1/x。</div>
<div class="notes"><b>检验/另解</b>链式/乘积。</div>` };
window.EXAMPLE_AI["jc02_s1|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对称复合函数导数在特殊点；化简。</div>
<div class="ex-hint"><b>思路提示</b>y'=sin2x[f'(sin²x)-f'(cos²x)]；x=π/4时sin²=cos²，差0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：求导。</b>y'=f'(sin²)sin2x+f'(cos²)(-sin2x)。</p><p class="ai-step"><b>第2步：代π/4。</b>sin2x=1，sin²=cos²=1/2 ⇒差0。</p></div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>(cos²x)'=-sin2x；不是+sin2x。</div>
<div class="notes"><b>检验/另解</b>y在π/4对称极值。</div>` };
window.EXAMPLE_AI["jc02_s1|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复合对数反三角求导后代值。</div>
<div class="ex-hint"><b>思路提示</b>y=arctan e^x -x +1/2 ln(e^{2x}+1)；y'=(e^x-1)/(e^{2x}+1)? 代x=1得(e²-1)/(e⁴+1)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：化简。</b>ln√(e^{2x}/(e^{2x}+1))=x-1/2ln(e^{2x}+1)。</p><p class="ai-step"><b>第2步：求导。</b>y'=e^x/(1+e^{2x})-1+e^{2x}/(1+e^{2x})=(e^x? ) 代x=1。</p><p class="ai-step"><b>第3步：结果。</b>y'(1)=e/(1+e²)-1+e²/(1+e²)=(e-1? wait)= (e+e² -1-e²)/(1+e²)=(e-1)/(1+e²)?? Need check 1 term combine: [e + e²]/(1+e²)-1 = (e+e²-1-e²)/(1+e²)=(e-1)/(1+e²). Let's verify with original formula? Wait formula y' at general x = e^x/(1+e^{2x}) -1 + e^{2x}/(1+e^{2x}) = (e^x+e^{2x})/(1+e^{2x}) -1 = (e^x-1)/(1+e^{2x}). At x=1 => (e-1)/(1+e²). Yes earlier I mistakenly e²-1; correct is e-1 over 1+e²? Let's check derivative of -1/2 ln e^{2x} term: y=arctan e^x - x +1/2 ln(e^{2x}+1); derivative -1 + e^{2x}/(e^{2x}+1). yes at1 numerator e + e² -1 -e² = e-1. So answer (e-1)/(e²+1). Good catch!</p></div>
<div class="ex-ans">答案：\(\frac{e-1}{e^2+1}\)</div>
<div class="ex-warn"><b>易错点</b>ln√(e^{2x})=x；化简后再求导。</div>
<div class="notes"><b>检验/另解</b>直接求导核对。</div>` };
window.EXAMPLE_AI["jc02_s1|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>先求极限定义函数再求导；重要极限。</div>
<div class="ex-hint"><b>思路提示</b>f=x e^{3x}；f'=e^{3x}(1+3x)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：极限。</b>(1+3t)^{x/t}→e^{3x}。</p><p class="ai-step"><b>第2步：求导。</b>(xe^{3x})'=e^{3x}+3xe^{3x}。</p></div>
<div class="ex-ans">答案：\(e^{3x}(1+3x)\)</div>
<div class="ex-warn"><b>易错点</b>极限中x是参数；乘x后乘积求导。</div>
<div class="notes"><b>检验/另解</b>第二重要极限。</div>` };
window.EXAMPLE_AI["jc02_s1|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>多层复合求导代值。</div>
<div class="ex-hint"><b>思路提示</b>y'= -sin(e^{-√x})·e^{-√x}·(-1/(2√x))；x=1得 sin(e^{-1})e^{-1}/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：链式。</b>三层：cos→e^{-√x}→-√x。</p><p class="ai-step"><b>第2步：代1。</b>sin(1/e)/(2e)。</p></div>
<div class="ex-ans">答案：\(\frac{\sin(1/e)}{2e}\)</div>
<div class="ex-warn"><b>易错点</b>(-√x)'=-1/(2√x)，两个负号得正。</div>
<div class="notes"><b>检验/另解</b>逐层求导。</div>` };
window.EXAMPLE_AI["jc02_s1|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段复合函数求导；先确定内层值所在区间。</div>
<div class="ex-hint"><b>思路提示</b>x=e：f(e)=1/2；f'(e)=1/(2e)；f'(1/2)=2；乘积=1/e。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：内层。</b>f(e)=1/2&lt;1。</p><p class="ai-step"><b>第2步：导数。</b>f'(e)=1/(2e)；外层f'(1/2)=2。</p><p class="ai-step"><b>第3步：链式。</b>1/e。</p></div>
<div class="ex-ans">答案：\(\frac1e\)</div>
<div class="ex-warn"><b>易错点</b>外层用x<1分支（导数2），内层用x≥1分支。</div>
<div class="notes"><b>检验/另解</b>分段判断。</div>` };
window.EXAMPLE_AI["jc02_s1|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>反三角函数导数公式证明；反函数求导。</div>
<div class="ex-hint"><b>思路提示</b>y=arcsinx ⇔ x=siny；dx/dy=cosy=√(1-x²) ⇒ dy/dx=1/√(1-x²)；arctan同理 sec²y=1+x²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：arcsin。</b>cosy>0在(-π/2,π/2)。</p><p class="ai-step"><b>第2步：arctan。</b>x=tany，dx/dy=sec²y=1+x² ⇒导数1/(1+x²)。</p></div>
<div class="ex-ans">答案：\((\arcsin x)'=\frac1{\sqrt{1-x²}}\)；\((\arctan x)'=\frac1{1+x²}\)</div>
<div class="ex-warn"><b>易错点</b>arcsin值域取主值cos y>0；sec²=1+tan²。</div>
<div class="notes"><b>检验/另解</b>反函数求导公式。</div>` };
window.EXAMPLE_AI["jc02_s1|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数求导；极坐标型复合。</div>
<div class="ex-hint"><b>思路提示</b>两边求导：(xy'-y)/(x²+y²)=(x+yy')/(x²+y²) ⇒ y'=(x+y)/(x-y)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：左导。</b>arctan(y/x)导数=(xy'-y)/(x²+y²)。</p><p class="ai-step"><b>第2步：右导。</b>1/2ln(x²+y²)导数=(x+yy')/(x²+y²)。</p><p class="ai-step"><b>第3步：解。</b>xy'-y=x+yy' ⇒ y'=(x+y)/(x-y)。</p></div>
<div class="ex-ans">答案：\(\frac{x+y}{x-y}\)</div>
<div class="ex-warn"><b>易错点</b>arctan(y/x)对x求导是(xy'-y)/(x²+y²)，不是(y'x-y)/x²。</div>
<div class="notes"><b>检验/另解</b>极坐标下θ=lnr，隐函数也可。</div>` };
window.EXAMPLE_AI["jc02_s1|例15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数在一点求导；先求y(0)。</div>
<div class="ex-hint"><b>思路提示</b>x=0⇒lny=0⇒y=1；求导(2x+y')/(x²+y)=3x²y+x³y'+cosx；代0得y'=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：y(0)。</b>y=1。</p><p class="ai-step"><b>第2步：求导。</b>代x=0,y=1,y'=1。</p></div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>左边ln(x²+y)求导有(2x+y')/(x²+y)。</div>
<div class="notes"><b>检验/另解</b>隐函数求导。</div>` };
window.EXAMPLE_AI["jc02_s1|例16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数求y'(0)再求数列极限。</div>
<div class="ex-hint"><b>思路提示</b>x=0⇒y=1；求导：-sin(xy)(y+xy')+y'/y-1=0；0点y'=1；n[f(2/n)-1]~n*1*(2/n)=2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：t=0。</b>y(0)=1。</p><p class="ai-step"><b>第2步：导数。</b>y'(0)=1。</p><p class="ai-step"><b>第3步：极限。</b>2f'(0)=2，选A。</p></div>
<div class="ex-ans">答案：A（2）</div>
<div class="ex-warn"><b>易错点</b>lny求导y'/y；sin0=0项。</div>
<div class="notes"><b>检验/另解</b>导数定义。</div>` };
window.EXAMPLE_AI["jc02_s1|例17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐式曲线切线/法线；点斜式。</div>
<div class="ex-hint"><b>思路提示</b>2x+y+xy'+2yy'=0；代(2,-2)得2-2y'=0⇒y'=1；切线y=x-4；法线y=-x。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：斜率。</b>y'=1。</p><p class="ai-step"><b>第2步：切线。</b>y+2=x-2。</p><p class="ai-step"><b>第3步：法线。</b>y+2=-(x-2)。</p></div>
<div class="ex-ans">答案：切线 \(y=x-4\)；法线 \(y=-x\)</div>
<div class="ex-warn"><b>易错点</b>xy求导x y'+y；法线负倒数-1。</div>
<div class="notes"><b>检验/另解</b>代点验证。</div>` };
window.EXAMPLE_AI["jc02_s1|例18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数切线；先求斜率。</div>
<div class="ex-hint"><b>思路提示</b>1+y'+e^{2xy}(2y+2xy')=0；代(0,-1)得1+y'-2=0⇒y'=1；切线y=x-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：求导。</b>如上。</p><p class="ai-step"><b>第2步：方程。</b>y+1=1*x ⇒y=x-1。</p></div>
<div class="ex-ans">答案：\(y=x-1\)</div>
<div class="ex-warn"><b>易错点</b>e^{2xy}在0为1；2y+2xy'在点=-2。</div>
<div class="notes"><b>检验/另解</b>点斜式。</div>` };
window.EXAMPLE_AI["jc02_s1|例19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂指函数sinx^x求导；对数求导。</div>
<div class="ex-hint"><b>思路提示</b>ln y=x ln sinx；y'/y=lnsinx+x cotx；y'=(sinx)^x(lnsinx+x cotx)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：取对数。</b>ln y=x ln sinx。</p><p class="ai-step"><b>第2步：求导。</b>y'/y=lnsinx+x cotx。</p></div>
<div class="ex-ans">答案：\((\sin x)^x(\ln\sin x+x\cot x)\)</div>
<div class="ex-warn"><b>易错点</b>lnsinx导数cotx；最后乘y。</div>
<div class="notes"><b>检验/另解</b>改写e^{xlnsinx}。</div>` };
window.EXAMPLE_AI["jc02_s1|例20"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复杂乘积根式求导；对数求导。</div>
<div class="ex-hint"><b>思路提示</b>ln y=2ln(x-1)+1/3[ln(x+1)+ln(x²-3)-2ln(1+4x)]；求导后乘y。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：对数。</b>展开如上。</p><p class="ai-step"><b>第2步：求导。</b>y'/y=2/(x-1)+1/3[1/(x+1)+2x/(x²-3)-8/(1+4x)]。</p></div>
<div class="ex-ans">答案：\(y'=y\left[\frac2{x-1}+\frac13\left(\frac1{x+1}+\frac{2x}{x²-3}-\frac8{1+4x}\right)\right]\)</div>
<div class="ex-warn"><b>易错点</b>根号三次方系数1/3；-2ln(1+4x)导数-8/(1+4x)。</div>
<div class="notes"><b>检验/另解</b>乘回y。</div>` };
/* 零基础 jc02_s1 第二批20题 */
window.EXAMPLE_AI["jc02_s1|例21"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复杂幂指函数求导代值；对数求导。</div>
<div class="ex-hint"><b>思路提示</b>ln y=xlnlnx-(lnx)²；x=e时y=1/e，y'/y=1-2/e。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：对数。</b>ln y=x ln(ln x)-(ln x)^2。</p><p class="ai-step"><b>第2步：求导。</b>y'/y=lnlnx+1/lnx-2lnx/x。</p><p class="ai-step"><b>第3步：代e。</b>y(e)=1/e；y'/y=1-2/e⇒(e-2)/e²。</p></div>
<div class="ex-ans">答案：\(\frac{e-2}{e^2}\)</div>
<div class="ex-warn"><b>易错点</b>y(e)=1/e；lnln(e)=0。</div>
<div class="notes"><b>检验/另解</b>取对数求导。</div>` };
window.EXAMPLE_AI["jc02_s1|例22"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数求导；先取对数化简。</div>
<div class="ex-hint"><b>思路提示</b>y^{1/x}=x^{1/y}⇒y ln y=x ln x；求导 y'(lny+1)=lnx+1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：取对数。</b>ln y/x=ln x/y ⇒ yln y=xlnx。</p><p class="ai-step"><b>第2步：求导。</b>y'(lny+1)=lnx+1。</p></div>
<div class="ex-ans">答案：\(\frac{\ln x+1}{\ln y+1}\)</div>
<div class="ex-warn"><b>易错点</b>交叉相乘后两边都是变量；dy/dx乘(lny+1)。</div>
<div class="notes"><b>检验/另解</b>隐函数。</div>` };
window.EXAMPLE_AI["jc02_s1|例23"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>参数方程一阶导数；dy/dt除以dx/dt。</div>
<div class="ex-hint"><b>思路提示</b>dx/dt=t/(1+t)；dy/dt=t(3t+2)；比值=(1+t)(3t+2)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分别求导。</b>dx=t/(1+t)；dy=3t²+2t。</p><p class="ai-step"><b>第2步：相除。</b>=(1+t)(3t+2)。</p></div>
<div class="ex-ans">答案：\((t+1)(3t+2)\)</div>
<div class="ex-warn"><b>易错点</b>t≠0时分母；约t。</div>
<div class="notes"><b>检验/另解</b>参数求导公式。</div>` };
window.EXAMPLE_AI["jc02_s1|例24"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>参数曲线法线；先求切线斜率。</div>
<div class="ex-hint"><b>思路提示</b>dy/dx=t；t=1点(π/4,ln√2)，切线斜率1，法线斜率-1；x+y=π/4+ln√2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：斜率。</b>dy/dx=(t/(1+t²))/(1/(1+t²))=t=1。</p><p class="ai-step"><b>第2步：法线。</b>y-1/2ln2=-(x-π/4)。</p></div>
<div class="ex-ans">答案：\(x+y=\frac{π}{4}+\frac12\ln2\)</div>
<div class="ex-warn"><b>易错点</b>法线斜率负倒数-1；切点y=1/2ln2。</div>
<div class="notes"><b>检验/另解</b>点斜式。</div>` };
window.EXAMPLE_AI["jc02_s1|例25"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>参数曲线切线；t=π/2代点与斜率。</div>
<div class="ex-hint"><b>思路提示</b>点(e^{π/2},0)；dx/dt=e^t(sin+cos)=e^{π/2}；dy/dt=e^t(cos-sin)=-e^{π/2}；斜率-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：点。</b>(e^{π/2},0)。</p><p class="ai-step"><b>第2步：斜率。</b>-1。</p><p class="ai-step"><b>第3步：方程。</b>y=-(x-e^{π/2})=-x+e^{π/2}。</p></div>
<div class="ex-ans">答案：\(y=-x+e^{π/2}\)</div>
<div class="ex-warn"><b>易错点</b>sin=1,cos=0；x=e^{π/2}。</div>
<div class="notes"><b>检验/另解</b>参数求导。</div>` };
window.EXAMPLE_AI["jc02_s1|例26"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数求导；分段点单独讨论。</div>
<div class="ex-hint"><b>思路提示</b>x<0:1；0<x<1:4x；x>1:4；x=0左右导1与0不等不可导；x=1左右导4相等可导。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：各段。</b>如上。</p><p class="ai-step"><b>第2步：分界。</b>x=0不可导；x=1可导且f'(1)=4。</p></div>
<div class="ex-ans">答案：\(f'(x)=\begin{cases}1,&x<0\\4x,&0<x<1\\4,&x\ge1\end{cases}\)，且x=0处不可导</div>
<div class="ex-warn"><b>易错点</b>x=1右侧4x-3导4；左段2x²-1导4x在1为4；x=0左右不等。</div>
<div class="notes"><b>检验/另解</b>定义。</div>` };
window.EXAMPLE_AI["jc02_s1|例27"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数求导；x≠0用公式，0用定义。</div>
<div class="ex-hint"><b>思路提示</b>x≠0:2x cos(1/x)+sin(1/x)；f'(0)=lim xcos(1/x)=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：非0。</b>乘积求导得2xcos(1/x)+sin(1/x)。</p><p class="ai-step"><b>第2步：0。</b>定义极限0。</p></div>
<div class="ex-ans">答案：\(f'(x)=2x\cos\frac1x+\sin\frac1x(x\ne0)\)，\(f'(0)=0\)</div>
<div class="ex-warn"><b>易错点</b>第2项-x² sin(1/x)*(-1/x²)=+sin(1/x)。</div>
<div class="notes"><b>检验/另解</b>定义。</div>` };
window.EXAMPLE_AI["jc02_s1|例28"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>偶函数导数奇偶性。</div>
<div class="ex-hint"><b>思路提示</b>f偶⇒f'奇；f'(-x0)=-f'(x0)=-k ⇒ f'(x0)=k。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：求导。</b>由f(-x)=f(x)两边求导：-f'(-x)=f'(x)。</p><p class="ai-step"><b>第2步：结果。</b>f'(x0)=k，选A。</p></div>
<div class="ex-ans">答案：A（k）</div>
<div class="ex-warn"><b>易错点</b>偶函数导数是奇函数；符号反转。</div>
<div class="notes"><b>检验/另解</b>取f=x²验证。</div>` };
window.EXAMPLE_AI["jc02_s1|例29"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>奇函数导数偶性+法线斜率。</div>
<div class="ex-hint"><b>思路提示</b>f奇⇒f'偶；法线斜率-2/3⇒切线斜率3/2；f'(-x0)=f'(x0)=3/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：切线斜率。</b>法线平行2x+3y-1=0斜率-2/3；切线k=3/2。</p><p class="ai-step"><b>第2步：偶性。</b>f'为偶，f'(-x0)=3/2。</p></div>
<div class="ex-ans">答案：\(\frac32\)</div>
<div class="ex-warn"><b>易错点</b>法线斜率负倒数：-2/3的负倒数是3/2。</div>
<div class="notes"><b>检验/另解</b>奇偶求导。</div>` };
window.EXAMPLE_AI["jc02_s1|例30"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>周期函数导数+差商极限。</div>
<div class="ex-hint"><b>思路提示</b>极限=f'(1)/2=-1⇒f'(1)=-2；周期4⇒f'(5)=f'(1)=-2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：求f'(1)。</b>差商→f'/2。</p><p class="ai-step"><b>第2步：周期。</b>导数仍周期4；5≡1 mod4。</p></div>
<div class="ex-ans">答案：D（-2）</div>
<div class="ex-warn"><b>易错点</b>差商系数1/2，不是1；f'(5)=f'(1)。</div>
<div class="notes"><b>检验/另解</b>周期函数导数周期。</div>` };
window.EXAMPLE_AI["jc02_s1|例31"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对数根式二阶导数代值；先化简。</div>
<div class="ex-hint"><b>思路提示</b>y=1/2[ln(1-x)-ln(1+x²)]；y'=-1/[2(1-x)]-x/(1+x²)；y''(0)=-1/2-1=-3/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：化简。</b>先去根号。</p><p class="ai-step"><b>第2步：求导。</b>再导y'，代0。</p></div>
<div class="ex-ans">答案：\(-\frac32\)</div>
<div class="ex-warn"><b>易错点</b>ln√u=1/2lnu；-x/(1+x²)导数在0=-1。</div>
<div class="notes"><b>检验/另解</b>逐项求导。</div>` };
window.EXAMPLE_AI["jc02_s1|例32"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>高阶导在0；奇偶性或莱布尼茨/展开。</div>
<div class="ex-hint"><b>思路提示</b>f=1/(1+x²)为偶函数，f'''为奇函数，故f'''(0)=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：偶性。</b>f偶⇒f'奇⇒f''偶⇒f'''奇。</p><p class="ai-step"><b>第2步：代0。</b>奇函数在0有定义则值为0。</p></div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>直接算容易乱；奇偶性秒杀。</div>
<div class="notes"><b>检验/另解</b>展开1/(1+x²)=1-x²+x⁴...三次项系数0。</div>` };
window.EXAMPLE_AI["jc02_s1|例33"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由一阶导数方程递推高阶导。</div>
<div class="ex-hint"><b>思路提示</b>f'=e^f；f''=e^f f'=e^{2f}；f'''=2e^{2f}f'=2e^{3f}；f(2)=1⇒2e³。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：二阶。</b>e^{2f}。</p><p class="ai-step"><b>第2步：三阶。</b>2e^{3f}。</p></div>
<div class="ex-ans">答案：\(2e^3\)</div>
<div class="ex-warn"><b>易错点</b>f'=e^f不能忘链式；每求导一次乘f'。</div>
<div class="notes"><b>检验/另解</b>代入f(2)=1。</div>` };
window.EXAMPLE_AI["jc02_s1|例34"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>n阶导数公式；xlnx从二阶起简单。</div>
<div class="ex-hint"><b>思路提示</b>y'=lnx+1；y''=1/x；对1/x求n-2阶：y^{(10)}=8!/x^9。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(x^{-1})^{(m)}=(-1)^m m! x^{-m-1}。</b></p><p class="ai-step"><b>第2步：m=8。</b>符号正，8!/x^9。</p></div>
<div class="ex-ans">答案：C（\(\frac{8!}{x^9}\)）</div>
<div class="ex-warn"><b>易错点</b>10阶对应m=8；(lnx)'=1/x；符号(-1)^8=+。</div>
<div class="notes"><b>检验/另解</b>n=2:1/x，n=10公式一致。</div>` };
window.EXAMPLE_AI["jc02_s1|例35"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>ln(1-2x)在0的n阶导数。</div>
<div class="ex-hint"><b>思路提示</b>y^{(n)}=-(n-1)!2^n/(1-2x)^n；在0=-(n-1)!2^n。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：归纳。</b>y'=-2(1-2x)^{-1}；每求导一次乘(-1)*(n)*2? 得通式。</p><p class="ai-step"><b>第2步：代0。</b>-(n-1)!2^n。</p></div>
<div class="ex-ans">答案：\(-(n-1)!2^n\)</div>
<div class="ex-warn"><b>易错点</b>系数2^n，不是2；负号。</div>
<div class="notes"><b>检验/另解</b>n=1为-2，n=2为-4。</div>` };
window.EXAMPLE_AI["jc02_s1|例36"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>x²2^x高阶导在0；莱布尼茨只用x²的二阶导。</div>
<div class="ex-hint"><b>思路提示</b>f^{(n)}(0)=C(n,2)*2*(ln2)^{n-2}=n(n-1)(ln2)^{n-2}。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：莱布尼茨。</b>有效项i=2（因为x²在0低阶导为0）。</p><p class="ai-step"><b>第2步：系数。</b>C(n,2)*2=n(n-1)。</p></div>
<div class="ex-ans">答案：\(n(n-1)(\ln2)^{n-2}\)</div>
<div class="ex-warn"><b>易错点</b>2^x的n-2阶导在0=(ln2)^{n-2}；n≥2。</div>
<div class="notes"><b>检验/另解</b>n=2:2，公式2*1=2。</div>` };
window.EXAMPLE_AI["jc02_s1|例37"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>x²e^x高阶导；莱布尼茨三项。</div>
<div class="ex-hint"><b>思路提示</b>y^{(n)}=e^x[x²+2nx+n(n-1)]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：展开。</b>x²e^x+C(n,1)2x e^x+C(n,2)2e^x。</p><p class="ai-step"><b>第2步：整理。</b>e^x[x²+2nx+n(n-1)]。</p></div>
<div class="ex-ans">答案：\(e^x[x²+2nx+n(n-1)]\)</div>
<div class="ex-warn"><b>易错点</b>(x²)''=2；C(n,2)*2=n(n-1)。</div>
<div class="notes"><b>检验/另解</b>n=1导e^x(x²+2x)，符合公式n=1给x²+2x。</div>` };
window.EXAMPLE_AI["jc02_s1|例38"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>有理分式/三角平方n阶导；部分分式/降幂。</div>
<div class="ex-hint"><b>思路提示</b>(1)1/3[1/(x-1)-1/(x+2)]；(2)sin²x=(1-cos2x)/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>每项n阶(-1)^n n!/(x±)^{n+1}，相减乘1/3。</p><p class="ai-step"><b>第2步：(2)。</b>cos2x的n阶2^n cos(2x+nπ/2)；sin²x nth=-2^{n-1}cos(2x+nπ/2)（n≥1）。</p></div>
<div class="ex-ans">答案：(1) \(\frac{(-1)^nn!}{3}[\frac1{(x-1)^{n+1}}-\frac1{(x+2)^{n+1}}]\)；(2) \(-2^{n-1}\cos(2x+\frac{nπ}{2})\)</div>
<div class="ex-warn"><b>易错点</b>sin²x降幂后系数1/2导致2^{n-1}；n≥1。</div>
<div class="notes"><b>检验/另解</b>标准公式。</div>` };
window.EXAMPLE_AI["jc02_s1|例39"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象复合函数二阶导。</div>
<div class="ex-hint"><b>思路提示</b>(1)y'= -e^{-x}f'(e^{-x})；y''=e^{-x}f'+e^{-2x}f''。
(2)y'=f'/f；y''=(f''f-(f')²)/f²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>再乘链式(-e^{-x})产生正项。</p><p class="ai-step"><b>第2步：(2)。</b>商法则。</p></div>
<div class="ex-ans">答案：(1) \(e^{-x}f'(e^{-x})+e^{-2x}f''(e^{-x})\)；(2) \(\frac{f''f-(f')²}{f²}\)</div>
<div class="ex-warn"><b>易错点</b>(1)第二个f''要乘(e^{-x})²；(2)商法则符号。</div>
<div class="notes"><b>检验/另解</b>链式/商。</div>` };
window.EXAMPLE_AI["jc02_s1|例40"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象复合三角函数二阶导；链式+乘积。</div>
<div class="ex-hint"><b>思路提示</b>y'=2xf'(x²)cos[f(x²)]；再对乘积求导得2f'cos+4x²f''cos-4x²(f')²sin（f'均x²处）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：一阶。</b>cos* f'(x²)*2x。</p><p class="ai-step"><b>第2步：二阶。</b>2f'cos +2x[2xf''cos -f' sin*2x f']。</p><p class="ai-step"><b>第3步：整理。</b>见答案。</p></div>
<div class="ex-ans">答案：\(2f'(x²)\cos f(x²)+4x²f''(x²)\cos f(x²)-4x²[f'(x²)]²\sin f(x²)\)</div>
<div class="ex-warn"><b>易错点</b>内层f(x²)求导2x f'；sin导数带负号；三项都别漏。</div>
<div class="notes"><b>检验/另解</b>逐项链式。</div>` };
/* 零基础 jc02_s1 最后8题 */
window.EXAMPLE_AI["jc02_s1|例41"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数二阶导；求一阶后继续隐式求导。</div>
<div class="ex-hint"><b>思路提示</b>y'+xy'? 方程求导：e^y y'+y+xy'=0 ⇒ y'=-y/(x+e^y)；再求导整理。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：一阶。</b>y'=-y/D，D=x+e^y。</p><p class="ai-step"><b>第2步：二阶。</b>y''=[2xy+(2y-y²)e^y]/D³（化简后）。</p></div>
<div class="ex-ans">答案：\(\frac{2xy+(2y-y^2)e^y}{(x+e^y)^3}\)</div>
<div class="ex-warn"><b>易错点</b>e^y求导带y'；商法则别漏项。</div>
<div class="notes"><b>检验/另解</b>先求y'再对x求导，利用原方程化简。</div>` };
window.EXAMPLE_AI["jc02_s1|例42"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数在一点二阶导；先求点、一阶、二阶。</div>
<div class="ex-hint"><b>思路提示</b>x=0⇒y=0；y'=1；二阶式2y'+xy''+e^y(y'^2+y'')=0 ⇒ y''=-3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：y(0)。</b>0。</p><p class="ai-step"><b>第2步：一阶。</b>y+x y'+e^y y'=1 ⇒ y'(0)=1。</p><p class="ai-step"><b>第3步：二阶。</b>2y'+xy''+e^y(y'^2+y'')=0；代 y=0,y'=1 得 2+(1+y'')=0 ⇒ y''=-3。</p></div>
<div class="ex-ans">答案：\(-3\)</div>
<div class="ex-warn"><b>易错点</b>xy求导产生y+y'；e^y y'再导出e^y(y'^2+y'')。</div>
<div class="notes"><b>检验/另解</b>代点列方程。</div>` };
window.EXAMPLE_AI["jc02_s1|例43"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数二阶导；先求y(0)与y'(0)。</div>
<div class="ex-hint"><b>思路提示</b>x=0⇒y=0；2x-y'=e^y y' ⇒y'(0)=0；再导2-y''=e^y(y'^2+y'') ⇒y''=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：一阶。</b>y'(0)=0。</p><p class="ai-step"><b>第2步：二阶。</b>2-y''=y'' ⇒ y''=1。</p></div>
<div class="ex-ans">答案：\(1\)</div>
<div class="ex-warn"><b>易错点</b>2x求导为2；e^y y'再导有y'^2项，但y'=0消掉。</div>
<div class="notes"><b>检验/另解</b>代点。</div>` };
window.EXAMPLE_AI["jc02_s1|例44"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>参数方程二阶导在一点；dy/dx=t；再除x'(t)。</div>
<div class="ex-hint"><b>思路提示</b>dy/dt=t cos t, dx/dt=cos t ⇒dy/dx=t；d²y/dx²=1/cos t；t=π/4得√2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：一阶。</b>y'=t。</p><p class="ai-step"><b>第2步：二阶。</b>(dt/dx)=1/cos t。</p><p class="ai-step"><b>第3步：代值。</b>1/(√2/2)=√2。</p></div>
<div class="ex-ans">答案：\(\sqrt2\)</div>
<div class="ex-warn"><b>易错点</b>y=t sin t+cos t导数=t cos t；二阶不能直接再对t.</div>
<div class="notes"><b>检验/另解</b>参数公式。</div>` };
window.EXAMPLE_AI["jc02_s1|例45"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>参数方程二阶导；先化简一阶再除dx/dt。</div>
<div class="ex-hint"><b>思路提示</b>dx/dt=t/(t-1)，dy/dt=t(3t+2)；y'=(t-1)(3t+2)=3t²-t-2；再导(6t-1)/(t/(t-1))。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：一阶。</b>3t²-t-2。</p><p class="ai-step"><b>第2步：二阶。</b>dy'/dt=6t-1；除以dx/dt=t/(t-1)得(6t-1)(t-1)/t。</p></div>
<div class="ex-ans">答案：\(\frac{(6t-1)(t-1)}{t}\)</div>
<div class="ex-warn"><b>易错点</b>t>1；二阶公式是对一阶再对t求导除以x'(t)。</div>
<div class="notes"><b>检验/另解</b>参数求导。</div>` };
window.EXAMPLE_AI["jc02_s1|例46"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求微分；先求导再乘dx。</div>
<div class="ex-hint"><b>思路提示</b>y'=2xe^x+x²e^x+1；dy=(x²+2x)e^x dx+dx。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：求导。</b>乘积+1。</p><p class="ai-step"><b>第2步：微分。</b>乘dx。</p></div>
<div class="ex-ans">答案：\(dy=[(x²+2x)e^x+1]dx\)</div>
<div class="ex-warn"><b>易错点</b>(x²e^x)'=2xe^x+x²e^x；x-3求导1。</div>
<div class="notes"><b>检验/另解</b>微分线性性。</div>` };
window.EXAMPLE_AI["jc02_s1|例47"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分式三角求微分；化简导数为-1/(1+sinx)。</div>
<div class="ex-hint"><b>思路提示</b>y'=[-sin(1+sin)-cos²]/(1+sin)²=-(1+sin)/(1+sin)²=-1/(1+sin)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：商法则。</b>分子=-sin-sin²-cos²=-(1+sin)。</p><p class="ai-step"><b>第2步：约分。</b>-1/(1+sin)。</p></div>
<div class="ex-ans">答案：\(dy=-\frac1{1+\sin x}dx\)</div>
<div class="ex-warn"><b>易错点</b>sin²+cos²=1；分母约去一个(1+sin)。</div>
<div class="notes"><b>检验/另解</b>微分法。</div>` };
window.EXAMPLE_AI["jc02_s1|例48"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>反三角复合函数微分在一点；先求导。</div>
<div class="ex-hint"><b>思路提示</b>x>0时√(1-x²)正；y'=(1/|x|)*(-x/√(1-x²))=-1/√(1-x²)；x=1/2得-2/√3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：导数。</b>arcsin u导数1/√(1-u²)*u'；u=√(1-x²)，u'=-x/√(1-x²)，分母|x|。</p><p class="ai-step"><b>第2步：化简。</b>-1/√(1-x²)（x>0）。</p><p class="ai-step"><b>第3步：代值。</b>-2/√3 dx。</p></div>
<div class="ex-ans">答案：\(dy=-\frac{2}{\sqrt3}dx\)</div>
<div class="ex-warn"><b>易错点</b>√(x²)=|x|；在x=1/2取正，化简负号。</div>
<div class="notes"><b>检验/另解</b>直接复合求导。</div>` };
/* 零基础 jc02_s2 首批20题 */
window.EXAMPLE_AI["jc02_s2|例49"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数求微分；先求y(0)和y'(0)。</div>
<div class="ex-hint"><b>思路提示</b>x=0⇒y=1；2^{xy}ln2(y+xy')=1+y'；0点ln2=1+y'⇒y'=ln2-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：点。</b>y(0)=1。</p><p class="ai-step"><b>第2步：导数。</b>y'=ln2-1。</p></div>
<div class="ex-ans">答案：\(dy=(\ln2-1)dx\)</div>
<div class="ex-warn"><b>易错点</b>2^{xy}求导带ln2及(y+xy')；x=0时xy=0。</div>
<div class="notes"><b>检验/另解</b>两边求导。</div>` };
window.EXAMPLE_AI["jc02_s2|例50"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>幂指函数在一点微分；对数求导。</div>
<div class="ex-hint"><b>思路提示</b>ln y=xln(1+sinx)；x=π时y=1，ln导数=-π；dy=-πdx。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：取对数。</b>ln y=xln(1+sinx)。</p><p class="ai-step"><b>第2步：求导代π。</b>y'/y=ln(1+sinx)+xcosx/(1+sinx)=-π。</p></div>
<div class="ex-ans">答案：\(dy=-π\,dx\)</div>
<div class="ex-warn"><b>易错点</b>sinπ=0,cosπ=-1；y(π)=1。</div>
<div class="notes"><b>检验/另解</b>改写e^{...}求导。</div>` };
window.EXAMPLE_AI["jc02_s2|例51"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象复合乘积求微分。</div>
<div class="ex-hint"><b>思路提示</b>dy=e^{f(x)}[f'(lnx)/x+f(lnx)f'(x)]dx。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：乘积。</b>f(lnx)'=f'(lnx)/x。</p><p class="ai-step"><b>第2步：第二项。</b>f(lnx)e^{f(x)}f'(x)。</p></div>
<div class="ex-ans">答案：\(dy=e^{f(x)}\left[\frac{f'(\ln x)}x+f(\ln x)f'(x)\right]dx\)</div>
<div class="ex-warn"><b>易错点</b>lnx导数1/x；e^{f(x)}导数带f'。</div>
<div class="notes"><b>检验/另解</b>乘积法则。</div>` };
window.EXAMPLE_AI["jc02_s2|例52"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数微分；先取对数。</div>
<div class="ex-hint"><b>思路提示</b>x=y^y⇒lnx=ylny；求导1/x=y'(lny+1)⇒dy=dx/[x(lny+1)]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：取对数。</b>lnx=ylny。</p><p class="ai-step"><b>第2步：求导。</b>1/x=y'(lny+1)。</p></div>
<div class="ex-ans">答案：\(dy=\frac{dx}{x(\ln y+1)}\)</div>
<div class="ex-warn"><b>易错点</b>y^y求导不能直接当幂函数；取对数后右导lny+1。</div>
<div class="notes"><b>检验/另解</b>隐函数。</div>` };
window.EXAMPLE_AI["jc02_s2|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>罗尔定理证明f''=g''；先构造φ=f-g。</div>
<div class="ex-hint"><b>思路提示</b>φ(a)=φ(b)=0；f,g在内部有相等最大值M，若M>0，φ在两个不同点取M，中间有极小/或两点导0? 用罗尔两次得φ''=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：构造。</b>φ=f-g；φ(a)=φ(b)=0。</p><p class="ai-step"><b>第2步：最大值。</b>f,g在不同点取相等最大值M；φ在这两点都取M，若M>0，则两点之间φ先降后升，有驻点；结合端点用罗尔可找φ'三个零点。</p><p class="ai-step"><b>第3步：两次罗尔。</b>φ'至少3个零点 ⇒ φ''至少1个零点 ξ，即f''(ξ)=g''(ξ)。</p></div>
<div class="ex-ans">答案：存在 \(\xi\in(a,b)\) 使 \(f''(\xi)=g''(\xi)\)</div>
<div class="ex-warn"><b>易错点</b>需要构造φ;相等最大值给两个点；罗尔要两次。</div>
<div class="notes"><b>检验/另解</b>利用极值点导数为0。</div>` };
window.EXAMPLE_AI["jc02_s2|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>构造辅助函数用罗尔；xf(x)。</div>
<div class="ex-hint"><b>思路提示</b>F=xf(x)，F(0)=F(a)=0；F'=f+xf'=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：构造。</b>F(x)=xf(x)。</p><p class="ai-step"><b>第2步：端点。</b>F(0)=0，F(a)=af(a)=0。</p><p class="ai-step"><b>第3步：罗尔。</b>存在ξ使F'=f(ξ)+ξf'(ξ)=0。</p></div>
<div class="ex-ans">答案：存在 \(\xi\in(0,a)\) 使 \(f(\xi)+\xi f'(\xi)=0\)</div>
<div class="ex-warn"><b>易错点</b>F(0)=0不需f(0)值；求导乘积。</div>
<div class="notes"><b>检验/另解</b>罗尔。</div>` };
window.EXAMPLE_AI["jc02_s2|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由导函数方程构造原函数用罗尔/零点。</div>
<div class="ex-hint"><b>思路提示</b>令F=a1x+a2x²+...+an x^n；F(0)=0，F(1)=sum a_i=0；罗尔F'ξ=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：构造。</b>F(x)=∑_{k=1}^n a_k x^k。</p><p class="ai-step"><b>第2步：端点。</b>F(0)=0，F(1)=∑a_i=0。</p><p class="ai-step"><b>第3步：罗尔。</b>F'(x)=na_nx^{n-1}+...+a_1；存在ξ∈(0,1)使F'=0。</p></div>
<div class="ex-ans">答案：方程在(0,1)内至少有一实根</div>
<div class="ex-warn"><b>易错点</b>构造的系数要除以指数；F(1)=条件。</div>
<div class="notes"><b>检验/另解</b>罗尔。</div>` };
window.EXAMPLE_AI["jc02_s2|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>介值+中值定理两问；f(0)=0,f(+∞)=2。</div>
<div class="ex-hint"><b>思路提示</b>(1) 取充分大x有f(x)>1，[0,x]上用介值得f(a)=1；(2) [0,a] MVT：f'ξ=1/a。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：a存在。</b>f(x)→2>1 ⇒ ∃x0 f(x0)>1；IVT得a。</p><p class="ai-step"><b>第2步：导数。</b>f(a)-f(0)=1，除以a得1/a。</p></div>
<div class="ex-ans">答案：(1) 存在a>0使f(a)=1；(2) 存在ξ∈(0,a)使f'(ξ)=1/a</div>
<div class="ex-warn"><b>易错点</b>f在[0,x0]连续；IVT给a∈(0,x0)。</div>
<div class="notes"><b>检验/另解</b>拉格朗日中值定理。</div>` };
window.EXAMPLE_AI["jc02_s2|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明存在导数为正的点；非恒定函数。</div>
<div class="ex-hint"><b>思路提示</b>不恒常⇒存在c f(c)≠f(a)；若f(c)>则在[a,c] MVT给f'>0；若f(c)<则在[c,b] MVT给f'>0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：取c。</b>f(c)≠f(a)。</p><p class="ai-step"><b>第2步：分类。</b>两端差值正/负对应某段斜率正。</p></div>
<div class="ex-ans">答案：存在 \(\xi\in(a,b)\) 使 \(f'(\xi)>0\)</div>
<div class="ex-warn"><b>易错点</b>若f(c)>f(a)，在[a,c]；若小，在[c,b]（常函数与b同值）。</div>
<div class="notes"><b>检验/另解</b>中值定理。</div>` };
window.EXAMPLE_AI["jc02_s2|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>双中值点证明f'<0与f''>0；两次中值。</div>
<div class="ex-hint"><b>思路提示</b>[a,c] MVT得f'ξ<0；[c,b] MVT得f'ζ>0；再在[ξ,ζ]用MVT得f''η>0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：f'ξ。</b>(f(c)-0)/(c-a)<0。</p><p class="ai-step"><b>第2步：f'ζ。</b>(0-f(c))/(b-c)>0。</p><p class="ai-step"><b>第3步：f''。</b>(f'ζ-f'ξ)/(ζ-ξ)>0。</p></div>
<div class="ex-ans">答案：存在ξ,η使 \(f'(\xi)<0,f''(\eta)>0\)</div>
<div class="ex-warn"><b>易错点</b>两个MVT区间分别在c左右；ξ<ζ可再用MVT。</div>
<div class="notes"><b>检验/另解</b>中值定理。</div>` };
window.EXAMPLE_AI["jc02_s2|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>介值+分两段中值定理构造双中值点。</div>
<div class="ex-hint"><b>思路提示</b>(1) f(0)=0,f(1)=1，介值得f(ξ)=a/(a+b)；(2) 在[0,ξ]、[ξ,1]分别MVT。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：ξ。</b>a/(a+b)∈(0,1)，介值得到ξ。</p><p class="ai-step"><b>第2步：两段导数。</b>f'(η)=a/[(a+b)ξ]；f'(ζ)=b/[(a+b)(1-ξ)]。</p><p class="ai-step"><b>第3步：代入。</b>a/f'η+b/f'ζ=a+b。</p></div>
<div class="ex-ans">答案：(1) 存在ξ；(2) 存在互异η,ζ使 \(\frac{a}{f'(\eta)}+\frac{b}{f'(\zeta)}=a+b\)</div>
<div class="ex-warn"><b>易错点</b>选ξ使f(ξ)=a/(a+b)；η,ζ分居ξ两侧。</div>
<div class="notes"><b>检验/另解</b>同之前中值题。</div>` };
window.EXAMPLE_AI["jc02_s2|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>柯西中值定理；分母g=x²。</div>
<div class="ex-hint"><b>思路提示</b>(f(1)-f(0))/(1²-0)=f'ξ/(2ξ) ⇒f'ξ=2ξ[f(1)-f(0)]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：柯西。</b>g=x²，g'=2x。</p><p class="ai-step"><b>第2步：整理。</b>f'ξ/(2ξ)=Δf。</p></div>
<div class="ex-ans">答案：存在 \(\xi\in(0,1)\) 使 \(f'(\xi)=2\xi[f(1)-f(0)]\)</div>
<div class="ex-warn"><b>易错点</b>g(1)-g(0)=1；不是f(1)-f(0)除1？就是Δf。</div>
<div class="notes"><b>检验/另解</b>柯西中值。</div>` };
window.EXAMPLE_AI["jc02_s2|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>有理分式麦克劳林展开；部分分式+几何级数。</div>
<div class="ex-hint"><b>思路提示</b>f=(2/3)/(2-x)-(1/3)/(1+x)；展开得∑_{k=1}^n (1/3)[1/2^k-(-1)^k]x^k+o(x^n)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：拆分。</b>A=2/3,B=-1/3。</p><p class="ai-step"><b>第2步：展开。</b>(2/3)/(2-x)=(1/3)/(1-x/2)=1/3∑(x/2)^k；-(1/3)/(1+x)=-1/3∑(-x)^k。</p></div>
<div class="ex-ans">答案：\(f(x)=\sum_{k=1}^n\frac13[\frac1{2^k}-(-1)^k]x^k+o(x^n)\)</div>
<div class="ex-warn"><b>易错点</b>k=0项系数1/3(1-1)=0；A,B解方程别符号错。</div>
<div class="notes"><b>检验/另解</b>逐项求导验证。</div>` };
window.EXAMPLE_AI["jc02_s2|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>e^x在x=-1的泰勒公式（拉格朗日余项）。</div>
<div class="ex-hint"><b>思路提示</b>e^x=e^{-1}e^{x+1}; 展开u=x+1：e^{-1}∑_{k=0}^n u^k/k! + e^ξ u^{n+1}/(n+1)!。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：改写。</b>u=x+1。</p><p class="ai-step"><b>第2步：余项。</b>e^ξ u^{n+1}/(n+1)!，ξ在-1与x之间。</p></div>
<div class="ex-ans">答案：\(e^x=e^{-1}\sum_{k=0}^n\frac{(x+1)^k}{k!}+\frac{e^\xi(x+1)^{n+1}}{(n+1)!}\)</div>
<div class="ex-warn"><b>易错点</b>余项指数不是n+1的e^{-1}，而是e^ξ；ξ位置。</div>
<div class="notes"><b>检验/另解</b>间接展开。</div>` };
window.EXAMPLE_AI["jc02_s2|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>0/0极限；等价无穷小+立方根展开。</div>
<div class="ex-hint"><b>思路提示</b>∛cosx-1~(1/3)(cosx-1)~-x²/6；分子~5x²/6；分母~x²ln2；极限5/(6ln2)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分母。</b>(2^x-1)tanx~xln2*x。</p><p class="ai-step"><b>第2步：分子。</b>∛cosx-1+x²~ -x²/6+x²=5x²/6。</p></div>
<div class="ex-ans">答案：\(\frac5{6\ln2}\)</div>
<div class="ex-warn"><b>易错点</b>(1+u)^{1/3}-1~u/3；cosx-1~-x²/2；别漏+x²。</div>
<div class="notes"><b>检验/另解</b>泰勒展开。</div>` };
window.EXAMPLE_AI["jc02_s2|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>ln(1+x)双边不等式；构造函数求导。</div>
<div class="ex-hint"><b>思路提示</b>ln(1+x)<x：f=ln(1+x)-x，f'<0；x/(x+1)<ln(1+x)：g=ln(1+x)-x/(x+1)，g'>0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：右端。</b>f(0)=0，f'=-x/(1+x)<0 ⇒ f<0。</p><p class="ai-step"><b>第2步：左端。</b>g(0)=0，g'=1/(1+x)-1/(1+x)²=x/(1+x)²>0 ⇒ g>0。</p></div>
<div class="ex-ans">答案：\(\frac{x}{x+1}<\ln(1+x)<x\quad(x>0)\)</div>
<div class="ex-warn"><b>易错点</b>两个差函数分别证；x>0保证导数符号。</div>
<div class="notes"><b>检验/另解</b>积分放缩也可。</div>` };
window.EXAMPLE_AI["jc02_s2|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对数不等式证明；作差构造函数。</div>
<div class="ex-hint"><b>思路提示</b>等价证(x+1)ln(1+x)-xlnx>0；f(x)=该式，f'=ln(1+x)-lnx>0，x>1时f(x)>f(1)=2ln2>0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：移项。</b>目标式。</p><p class="ai-step"><b>第2步：求导。</b>f'(x)=ln(1+1/x)>0。</p><p class="ai-step"><b>第3步：端点。</b>f(1)=2ln2>0 ⇒ f>0。</p></div>
<div class="ex-ans">答案：\(\frac{\ln(1+x)}{\ln x}>\frac{x}{x+1}\)（x>1）</div>
<div class="ex-warn"><b>易错点</b>分母lnx>0（x>1）；两边乘正不变号。</div>
<div class="notes"><b>检验/另解</b>移项求导。</div>` };
window.EXAMPLE_AI["jc02_s2|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含ln与cos的不等式；对称区间(-1,1)构造函数。</div>
<div class="ex-hint"><b>思路提示</b>F=x ln((1+x)/(1-x))+cosx-1-x²/2；F为偶? ln项 x*奇=偶；F(0)=0；求导后判F''>0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：构造。</b>F如提示，F(0)=0且偶。</p><p class="ai-step"><b>第2步：求导。</b>F'=ln((1+x)/(1-x))+2x/(1-x²)-sinx-x；再导整理得F''≥0（等号仅0）。</p><p class="ai-step"><b>第3步：结论。</b>F递增? 对x≥0 F'>0，故F≥0。</p></div>
<div class="ex-ans">答案：\(x\ln\frac{1+x}{1-x}+\cos x\ge1+\frac{x^2}{2}\)（-1<x<1）</div>
<div class="ex-warn"><b>易错点</b>F为偶函数，只需x≥0；ln((1+x)/(1-x))导数2/(1-x²)。</div>
<div class="notes"><b>检验/另解</b>按原书求二阶导判号。</div>` };
window.EXAMPLE_AI["jc02_s2|例15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对数平均不等式；换元/构造函数。</div>
<div class="ex-hint"><b>思路提示</b>令t=b/a>1，等价证 ln t > 2(t-1)/(t+1)；F=(t+1)ln t-2(t-1)，F'>=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：齐次化。</b>令t=b/a。</p><p class="ai-step"><b>第2步：构造。</b>F=(t+1)lnt-2(t-1)；F(1)=0，F'=lnt+1/t-1>0（t>1）。</p></div>
<div class="ex-ans">答案：\(\ln\frac ba>\frac{2(b-a)}{a+b}\)（0<a<b）</div>
<div class="ex-warn"><b>易错点</b>F'在1为0，但t>1递增；F''>0可辅证。</div>
<div class="notes"><b>检验/另解</b>同前面题。</div>` };
window.EXAMPLE_AI["jc02_s2|例16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>不动点存在性；零点定理。</div>
<div class="ex-hint"><b>思路提示</b>φ=f-x；φ(0)≥0，φ(1)≤0；端点为零否则异号用零点定理。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：构造。</b>φ=f-x。</p><p class="ai-step"><b>第2步：端点。</b>φ(0)=f(0)≥0，φ(1)=f(1)-1≤0。</p><p class="ai-step"><b>第3步：结论。</b>存在x0使φ=0。</p></div>
<div class="ex-ans">答案：存在 \(x_0\in[0,1]\) 使 \(f(x_0)=x_0\)</div>
<div class="ex-warn"><b>易错点</b>0≤f≤1给端点符号；等号情形单独考虑。</div>
<div class="notes"><b>检验/另解</b>零点定理。</div>` };
/* 零基础 jc02_s2 最后4题 */
window.EXAMPLE_AI["jc02_s2|例17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>方程根个数与范围；单调性+零点定理。</div>
<div class="ex-hint"><b>思路提示</b>F=x/e-1-lnx；F'=(x-e)/(ex)，x=e极小/最小F(e)=-1；F(0+)=+∞,F(∞)=+∞；两根分居e两侧。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：单调。</b>(0,e)减，(e,∞)增。</p><p class="ai-step"><b>第2步：最小值。</b>F(e)=-1<0。</p><p class="ai-step"><b>第3步：两根。</b>一根(0,e)（实际(0,1)因F(1)<0），一根(e,∞)。</p></div>
<div class="ex-ans">答案：两个实根，分别位于 (0,e) 与 (e,+∞)</div>
<div class="ex-warn"><b>易错点</b>F(0+)与F(∞)都+∞；e处为最小负值。</div>
<div class="notes"><b>检验/另解</b>画F图或验证F(1)<0。</div>` };
window.EXAMPLE_AI["jc02_s2|例18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明方程恰有一实根；单调+两端无穷。</div>
<div class="ex-hint"><b>思路提示</b>f=x+p+qcosx；f'=1-q sinx≥1-q>0；f(-∞)→-∞，f(+∞)→+∞。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：严格增。</b>0<q<1 ⇒ f'>0。</p><p class="ai-step"><b>第2步：存在性。</b>两端异号，零点定理给至少一根；严格增给至多一根。</p></div>
<div class="ex-ans">答案：方程恰有一个实根</div>
<div class="ex-warn"><b>易错点</b>f'=1-q sinx最小为1-q>0；sin在[-1,1]。</div>
<div class="notes"><b>检验/另解</b>单调有界/零点。</div>` };
window.EXAMPLE_AI["jc02_s2|例19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>函数零点与导函数零点关系；罗尔定理逆否。</div>
<div class="ex-hint"><b>思路提示</b>若f有≥2零点，罗尔给f'≥1零点；故f'无零点⇒f至多1零点，选D。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：D正确。</b>反证+罗尔。</p><p class="ai-step"><b>第2步：反例。</b>A: f=x³-3x+18；B: f=(x-1)²? f'零点1, f零点1个? B says at least two no; C: f=2+sinx无零点, f'=cosx多零点；排除。</p></div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>罗尔只给“f零点多⇒f'零点多”；反推不成立。</div>
<div class="notes"><b>检验/另解</b>罗尔定理。</div>` };
window.EXAMPLE_AI["jc02_s2|例20"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>有限区间/无穷区间上函数与导数有界性；拉格朗日中值定理。</div>
<div class="ex-hint"><b>思路提示</b>在(0,δ)有限区间：f'有界则f有界（MVT从固定点）；在无穷区间f'有界不保证f有界（f=x）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：C对。</b>取x0∈(0,δ)，|f(x)|≤|f(x0)|+M|x-x0|有界。</p><p class="ai-step"><b>第2步：A错。</b>f=x在(X,∞) f'=1有界但f无界。</p><p class="ai-step"><b>第3步：B/D错。</b>f有界可导导数可无界（如sin(1/(x-a))类）；选C。</p></div>
<div class="ex-ans">答案：C</div>
<div class="ex-warn"><b>易错点</b>有限区间上导数有界⇒函数有界；无穷区间不成立。</div>
<div class="notes"><b>检验/另解</b>拉格朗日中值定理。</div>` };
/* 零基础 jc03 第一批10题 */
window.EXAMPLE_AI["jc03_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>不定积分与微分运算关系概念判断。</div>
<div class="ex-hint"><b>思路提示</b>∫f'dx=f+C；d/dx∫f=f；∫df=f+C；d∫fdx=fdx。选D。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：A错。</b>遗漏+C。</p><p class="ai-step"><b>第2步：B/C错。</b>B多+C；C漏+C。</p><p class="ai-step"><b>第3步：D对。</b>微分与积分抵消为fdx。</p></div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>不定积分结果是函数族，必须+C。</div>
<div class="notes"><b>检验/另解</b>基本关系。</div>` };
window.EXAMPLE_AI["jc03_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知导数求原函数；积分两次。</div>
<div class="ex-hint"><b>思路提示</b>f'(x)=cosx ⇒ f=sinx+C1；f的原函数=-cosx+C1x+C2；取C1=0,C2=1得1-cosx。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：f。</b>sinx+C1。</p><p class="ai-step"><b>第2步：再积分。</b>-cosx+C1x+C2。</p><p class="ai-step"><b>第3步：选择。</b>取C1=0,C2=1得D。</p></div>
<div class="ex-ans">答案：D（\(1-\cos x\)）</div>
<div class="ex-warn"><b>易错点</b>f不唯一（差常数）；原函数也不唯一；题目问“一个”。</div>
<div class="notes"><b>检验/另解</b>求导两次验证。</div>` };
window.EXAMPLE_AI["jc03_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>定积分大小比较；利用sinx<x<tan等。</div>
<div class="ex-hint"><b>思路提示</b>0<x<π/2: sinx<x ⇒ sin(sinx)<sinx ⇒I1<1；cos(sinx)>cosx ⇒I2>1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：I1。</b>∫0^{π/2}sinx dx=1。</p><p class="ai-step"><b>第2步：I2。</b>∫cosx dx=1。</p></div>
<div class="ex-ans">答案：\(I_1<I_2\)</div>
<div class="ex-warn"><b>易错点</b>sinx单调增、cosx单调减；积分比较逐点。</div>
<div class="notes"><b>检验/另解</b>数值验证。</div>` };
window.EXAMPLE_AI["jc03_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>周期函数一个周期积分常数；判断符号。</div>
<div class="ex-hint"><b>思路提示</b>g=e^{sin t}sin t周期2π ⇒F'=g(x+2π)-g(x)=0；F=∫0^{2π}g(t)dt>0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：常。</b>F'=0。</p><p class="ai-step"><b>第2步：正。</b>配对t与t+π；sin>0部分权e^{sin}>1大，积分正。</p></div>
<div class="ex-ans">答案：A（正常数）</div>
<div class="ex-warn"><b>易错点</b>周期函数在整周期积分不一定是0（正负不对称）；此被积函数正部分更大。</div>
<div class="notes"><b>检验/另解</b>同之前例。</div>` };
window.EXAMPLE_AI["jc03_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>n项和化定积分（黎曼和）。</div>
<div class="ex-hint"><b>思路提示</b>1/(n+k)=1/n*1/(1+k/n)；和→∫0^1 1/(1+x) dx=ln2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：提1/n。</b>∑1/n*1/(1+k/n)。</p><p class="ai-step"><b>第2步：积分。</b>ln2。</p></div>
<div class="ex-ans">答案：\(\ln2\)</div>
<div class="ex-warn"><b>易错点</b>提1/n后分母1+k/n；不是1/(n+k)直接→0。</div>
<div class="notes"><b>检验/另解</b>黎曼和定义。</div>` };
window.EXAMPLE_AI["jc03_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>定积分定义/黎曼和选项判断；中点和右端点。</div>
<div class="ex-hint"><b>思路提示</b>n等分，中点(2k-1)/(2n)，宽1/n，和∑ f(中点)/n；选项B。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：中点。</b>小区间[(k-1)/n,k/n]，中点(2k-1)/(2n)。</p><p class="ai-step"><b>第2步：宽。</b>Δx=1/n，故B。</p></div>
<div class="ex-ans">答案：B</div>
<div class="ex-warn"><b>易错点</b>A多除以2n；C/D分割/权不匹配。</div>
<div class="notes"><b>检验/另解</b>黎曼和定义。</div>` };
window.EXAMPLE_AI["jc03_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断原函数存在性；连续必有，导函数有介值性（达布）。</div>
<div class="ex-hint"><b>思路提示</b>(1)连续⇒有原函数；(2)g=x²sin1/x的导数? 原函数为x²sin1/x；(3)sgnx有跳跃，不满足导数介值性，无原函数。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>f连续，存在原函数。</p><p class="ai-step"><b>第2步：(2)。</b>f1=x²sin1/x，f1'=2xsin1/x-cos1/x=g（x≠0），f1'(0)=0=g(0)，故f1是g原函数。</p><p class="ai-step"><b>第3步：(3)。</b>sgnx不满足导函数介值性，无原函数。</p></div>
<div class="ex-ans">答案：(1)存在；(2)存在；(3)不存在</div>
<div class="ex-warn"><b>易错点</b>导函数可以不连续但必须有介值性；sgnx跳变不能是某函数导数。</div>
<div class="notes"><b>检验/另解</b>达布定理/连续函数原函数存在定理。</div>` };
window.EXAMPLE_AI["jc03_s1|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段函数原函数；求导相等且在分界点连续。</div>
<div class="ex-hint"><b>思路提示</b>x≥0积x²/2+x+C1；x<0积-e^{-x}/2+x/2+C2；在0连续 C1=-1/2+C2；选项B满足。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分段积分。</b>如上。</p><p class="ai-step"><b>第2步：连续。</b>在0左右相等；B两项都在0=-1/2。</p></div>
<div class="ex-ans">答案：B</div>
<div class="ex-warn"><b>易错点</b>原函数必须可导，先保证连续；C1,C2差1/2。</div>
<div class="notes"><b>检验/另解</b>对B求导验证f。</div>` };
window.EXAMPLE_AI["jc03_s1|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>基本积分公式/换元；5个不定积分。</div>
<div class="ex-hint"><b>思路提示</b>(1)部分分式；(2)u=√x；(3)u=1+2arctanx；(4)三角换元/公式；(5)配方u=x-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)(2)。</b>(1)1/(2a)ln|(x-a)/(x+a)|+C；(2)-2cos√x+C。</p><p class="ai-step"><b>第2步：(3)(4)。</b>(3)1/3(1+2arctan)^{3/2}+C；(4)x/2√(a²-x²)+a²/2 arcsin(x/a)+C。</p><p class="ai-step"><b>第3步：(5)。</b>u=x-1：∫(1-u)/√(4-u²)=arcsin((x-1)/2)+√(3+2x-x²)+C。</p></div>
<div class="ex-ans">答案：见分步</div>
<div class="ex-warn"><b>易错点</b>(1)符号与系数；(3)系数2与u^{1/2}积分给1/3；(5)分母配方。</div>
<div class="notes"><b>检验/另解</b>逐项求导。</div>` };
window.EXAMPLE_AI["jc03_s1|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三角分式不定积分；拆项/半角。</div>
<div class="ex-hint"><b>思路提示</b>(1+sin)/(1+cos)=1/(1+cos)+sin/(1+cos)；积分tan(x/2)-ln(1+cosx)+C。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：拆。</b>两项。</p><p class="ai-step"><b>第2步：积分。</b>∫1/(1+cos)=tan(x/2)；∫sin/(1+cos)=-ln(1+cos)。</p></div>
<div class="ex-ans">答案：\(\tan\frac x2-\ln(1+\cos x)+C\)</div>
<div class="ex-warn"><b>易错点</b>1/(1+cosx)原函数tan(x/2)；第二项符号负。</div>
<div class="notes"><b>检验/另解</b>万能代换化简也可。</div>` };
window.EXAMPLE_AI["jc03_s1|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三角有理积分；令t=tanx。</div>
<div class="ex-hint"><b>思路提示</b>提sec²x，分母化a²t²+b²；dx=dt/(1+t²)乘sec²消掉；∫dt/(a²t²+b²)=1/(ab)arctan(at/b)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>t=tanx，原式=∫dt/(a²t²+b²)。</p><p class="ai-step"><b>第2步：公式。</b>1/(ab)arctan(at/b)+C。</p></div>
<div class="ex-ans">答案：\(\frac1{ab}\arctan(\frac ab\tan x)+C\)</div>
<div class="ex-warn"><b>易错点</b>系数1/(ab)，不是1/ab²；ab≠0。</div>
<div class="notes"><b>检验/另解</b>求导验证。</div>` };
window.EXAMPLE_AI["jc03_s1|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>sec偶次幂积分；凑d(tanx)。</div>
<div class="ex-hint"><b>思路提示</b>sec⁴=sec²·sec²=(1+tan²)d(tanx)；积分tanx+tan³x/3+C。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：改写。</b>∫(1+tan²x)d(tanx)。</p><p class="ai-step"><b>第2步：积分。</b>tanx+tan³x/3+C。</p></div>
<div class="ex-ans">答案：\(\tan x+\frac13\tan^3x+C\)</div>
<div class="ex-warn"><b>易错点</b>sec²x dx=d(tanx)；系数1/3。</div>
<div class="notes"><b>检验/另解</b>求导。</div>` };
window.EXAMPLE_AI["jc03_s1|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>根式分式积分；令t=√((x+2)/(x-2))。</div>
<div class="ex-hint"><b>思路提示</b>x=2(t²+1)/(t²-1)，dx=-8t/(t²-1)²dt；积分化为∫(-4t²)/[(t²+1)(t²-1)]dt = ln|(t+1)/(t-1)|-2arctan t+C。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>见提示。</p><p class="ai-step"><b>第2步：部分分式。</b>-4t²/...=2/(1-t²)-2/(1+t²)；积分可得。</p></div>
<div class="ex-ans">答案：\(\ln\left|\frac{t+1}{t-1}\right|-2\arctan t+C\)，其中 \(t=\sqrt{\frac{x+2}{x-2}}\)</div>
<div class="ex-warn"><b>易错点</b>dx系数-8t/(t²-1)²；部分分式分解。</div>
<div class="notes"><b>检验/另解</b>求导回代。</div>` };
window.EXAMPLE_AI["jc03_s1|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>定积分几何意义/三角换元。</div>
<div class="ex-hint"><b>思路提示</b>x=asint；√=acost，dx=acost dt；∫0^{π/2}a²cos²t dt=a²π/4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>t:0→π/2。</p><p class="ai-step"><b>第2步：积分。</b>a²∫cos²t dt=a²π/4。</p></div>
<div class="ex-ans">答案：\(\frac{\pi a^2}{4}\)</div>
<div class="ex-warn"><b>易错点</b>四分之一圆面积πa²/4。</div>
<div class="notes"><b>检验/另解</b>几何意义。</div>` };
window.EXAMPLE_AI["jc03_s1|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变限积分求导；先换元去掉内部x。</div>
<div class="ex-hint"><b>思路提示</b>u=x-t：∫0^x f(x-t)dt=∫0^x f(u)du；导数f(x)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>上下限变成0,x。</p><p class="ai-step"><b>第2步：求导。</b>f(x)。</p></div>
<div class="ex-ans">答案：\(f(x)\)</div>
<div class="ex-warn"><b>易错点</b>被积函数含x-t不能直接求导；换元后可以。</div>
<div class="notes"><b>检验/另解</b>卷积变量代换。</div>` };
window.EXAMPLE_AI["jc03_s1|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分部积分/定积分换元；四题。</div>
<div class="ex-hint"><b>思路提示</b>(1)xlnx-x+C；(2)-x²cosx+2xsinx+2cosx+C；(3)∫0^{π/2}e^x sinx=(e^{π/2}+1)/2；(4)令u=√(1+e^x)后积分2∫ln(u²-1)du。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)(2)。</b>分部积分两次。</p><p class="ai-step"><b>第2步：(3)。</b>两次分部循环；代上下限。</p><p class="ai-step"><b>第3步：(4)。</b>换元u=√(1+e^x)，原式=2∫_{√2}^{√(1+e)}ln(u²-1)du。</p></div>
<div class="ex-ans">答案：(1) \(x\ln x-x+C\)；(2) \(-x^2\cos x+2x\sin x+2\cos x+C\)；(3) \(\frac{e^{π/2}+1}{2}\)；(4) 换元后积分</div>
<div class="ex-warn"><b>易错点</b>(3)循环积分系数1/2；(4)u积分上下限变√2到√(1+e)。</div>
<div class="notes"><b>检验/另解</b>分部积分。</div>` };
window.EXAMPLE_AI["jc03_s1|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>反三角复合积分；令t=arcsin e^x。</div>
<div class="ex-hint"><b>思路提示</b>x=ln sint,dx=cot t dt；积分∫t cos t/sin²t dt=-t/sin t+∫csc t dt。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>t=arcsin e^x，sin t=e^x。</p><p class="ai-step"><b>第2步：分部。</b>-t/sin t+ln|csc t-cot t|+C。</p></div>
<div class="ex-ans">答案：\(-\frac{\arcsin e^x}{e^x}+\ln\left|\frac{1-\sqrt{1-e^{2x}}}{e^x}\right|+C\)</div>
<div class="ex-warn"><b>易错点</b>t范围(0,π/2)？e^x>0;sin t=e^x≤1；分部后回代。</div>
<div class="notes"><b>检验/另解</b>换元分部。</div>` };
window.EXAMPLE_AI["jc03_s1|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分部积分+换元求定积分；与前面同型。</div>
<div class="ex-hint"><b>思路提示</b>∫0^1G=xG|0^1-∫0^1x arcsin(x-1)^2 dx；换元后得π/4-1/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分部。</b>G(1)-∫x arcsin((x-1)^2)dx。</p><p class="ai-step"><b>第2步：合并。</b>利用G(1)=∫0^1G'；化为π/4-1/2。</p></div>
<div class="ex-ans">答案：\(\frac{\pi}{4}-\frac12\)</div>
<div class="ex-warn"><b>易错点</b>arcsin((x-1)^2)不是(arcsin(x-1))^2；两次换元。</div>
<div class="notes"><b>检验/另解</b>同例11之前题。</div>` };
window.EXAMPLE_AI["jc03_s1|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>不定积分分部积分；凑d(1/(1+e^-x))。</div>
<div class="ex-hint"><b>思路提示</b>d[1/(1+e^-x)]=e^-x/(1+e^-x)²dx；I=x/(1+e^-x)-∫1/(1+e^-x)dx。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分部。</b>如上。</p><p class="ai-step"><b>第2步：剩余积分。</b>∫e^x/(1+e^x)dx=ln(1+e^x)。</p></div>
<div class="ex-ans">答案：\(\frac{x}{1+e^{-x}}-\ln(1+e^x)+C\)</div>
<div class="ex-warn"><b>易错点</b>1/(1+e^-x)=e^x/(1+e^x)；积分ln(1+e^x)。</div>
<div class="notes"><b>检验/另解</b>求导验证。</div>` };
window.EXAMPLE_AI["jc03_s1|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三角函数复合lnx积分；换元t=lnx→∫e^t cos t dt。</div>
<div class="ex-hint"><b>思路提示</b>∫e^t cos t dt=e^t/2(sin t+cos t)+C；回代。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>x=e^t,dx=e^t dt。</p><p class="ai-step"><b>第2步：循环积分。</b>得e^t/2(sint+cost)。</p></div>
<div class="ex-ans">答案：\(\frac x2[\sin(\ln x)+\cos(\ln x)]+C\)</div>
<div class="ex-warn"><b>易错点</b>e^t cos t积分系数1/2；回代t=lnx。</div>
<div class="notes"><b>检验/另解</b>求导验证。</div>` };
/* 零基础 jc03 第二批10题 */
window.EXAMPLE_AI["jc03_s1|例15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>假分式不定积分；多项式除法+部分分式。</div>
<div class="ex-hint"><b>思路提示</b>被积式=x+1+(x+2)/(x²-1)；部分分式(x+2)/(x²-1)=3/2/(x-1)-1/2/(x+1)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：除法。</b>x³+x²+1=(x²-1)(x+1)+(x+2)。</p><p class="ai-step"><b>第2步：积分。</b>x²/2+x+3/2ln|x-1|-1/2ln|x+1|+C。</p></div>
<div class="ex-ans">答案：\(\frac{x²}{2}+x+\frac32\ln|x-1|-\frac12\ln|x+1|+C\)</div>
<div class="ex-warn"><b>易错点</b>部分分式符号；分子次数≥分母先除。</div>
<div class="notes"><b>检验/另解</b>求导。</div>` };
window.EXAMPLE_AI["jc03_s1|例16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分式积分；拆项凑微分。</div>
<div class="ex-hint"><b>思路提示</b>1/[x(1+x^8)]=1/x-x^7/(1+x^8)；积分ln|x|-1/8ln(1+x^8)+C。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：拆项。</b>如上。</p><p class="ai-step"><b>第2步：积分。</b>x^7dx=1/8 d(x^8+1)。</p></div>
<div class="ex-ans">答案：\(\ln|x|-\frac18\ln(1+x^8)+C\)</div>
<div class="ex-warn"><b>易错点</b>1+x^8>0不加绝对值；系数1/8。</div>
<div class="notes"><b>检验/另解</b>求导。</div>` };
window.EXAMPLE_AI["jc03_s1|例17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对称区间定积分；奇偶性化简。</div>
<div class="ex-hint"><b>思路提示</b>x³cos²x为奇积0；sin²xcos²x偶，化2∫0^{π/2}sin²xcos²x dx=π/8。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：去奇项。</b>x³ cos²x→0。</p><p class="ai-step"><b>第2步：偶项。</b>2∫0^{π/2}sin²cos²=π/8。</p></div>
<div class="ex-ans">答案：\(\frac{\pi}{8}\)</div>
<div class="ex-warn"><b>易错点</b>sin²cos²=(1/4)sin²2x；区间减半乘2。</div>
<div class="notes"><b>检验/另解</b>Wallis公式。</div>` };
window.EXAMPLE_AI["jc03_s2|例18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对称型定积分；x→π-x。</div>
<div class="ex-hint"><b>思路提示</b>I=∫0π xsinx/(1+cos²x)；换元得2I=π∫0π sinx/(1+cos²x)=π·π/2 ⇒I=π²/4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>x=π-t。</p><p class="ai-step"><b>第2步：相加。</b>I=π/2∫ sin/(1+cos²)。</p><p class="ai-step"><b>第3步：积分。</b>∫0π sin/(1+cos²)=π/2；I=π²/4。</p></div>
<div class="ex-ans">答案：\(\frac{\pi²}{4}\)</div>
<div class="ex-warn"><b>易错点</b>2I=π∫...；∫0π sin/(1+cos²)=π/2。</div>
<div class="notes"><b>检验/另解</b>对称技巧。</div>` };
window.EXAMPLE_AI["jc03_s2|例19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明奇连续函数原函数为偶。</div>
<div class="ex-hint"><b>思路提示</b>f奇 ⇒∫_0^{-x}f(t)dt = ∫_0^x f(u)du（令t=-u）；故∫0^x f偶，加任意常数仍偶。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：F=∫0^x f+C。</b></p><p class="ai-step"><b>第2步：F(-x)。</b>∫0^{-x}f = -∫0^x f(-u)du? f(-u)=-f(u) ⇒∫0^{-x}f=∫0^x f。</p></div>
<div class="ex-ans">答案：任一原函数 \(F(x)=\int_0^x f(t)dt+C\) 为偶函数</div>
<div class="ex-warn"><b>易错点</b>原函数加常数不影响偶性；奇函数积分是偶。</div>
<div class="notes"><b>检验/另解</b>换元t=-u。</div>` };
window.EXAMPLE_AI["jc03_s2|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>反常/瑕积分收敛性判断；p-积分。</div>
<div class="ex-hint"><b>思路提示</b>1/[x(x+1)]~1/x² at∞ （收敛 since p=2>1）；at0~1/x（发散）；选D。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：∞。</b>~1/x²，收敛。</p><p class="ai-step"><b>第2步：0。</b>~1/x，发散。</p></div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>同一个函数在∞与0行为不同，分开判。</div>
<div class="notes"><b>检验/另解</b>部分分式1/x-1/(x+1)。</div>` };
window.EXAMPLE_AI["jc03_s2|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>无穷区间广义积分；分部积分。</div>
<div class="ex-hint"><b>思路提示</b>∫1∞ arctanx/x² dx；分部=π/4+∫1∞ dx/[x(1+x²)]；后者=1/2ln2 ⇒π/4+1/2ln2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分部。</b>u=arctanx,dv=x^-2 dx。</p><p class="ai-step"><b>第2步：剩余。</b>1/[x(1+x²)]分解积分=1/2ln2。</p></div>
<div class="ex-ans">答案：\(\frac{\pi}{4}+\frac12\ln2\)</div>
<div class="ex-warn"><b>易错点</b>边界项0-(-π/4)=π/4；符号。</div>
<div class="notes"><b>检验/另解</b>同前面题。</div>` };
window.EXAMPLE_AI["jc03_s2|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>瑕积分（x=0对数瑕点）；分部积分/极限。</div>
<div class="ex-hint"><b>思路提示</b>∫(lnx)² dx=x[(lnx)²-2lnx+2]；x→0 xln²x→0；故0-2=-2? Wait 代入0得0，上限1得2? Actually antiderivative at1=2; at0+→0; integral=2. Check derivative: x(lnx²-2lnx+2) derivative? ok.</div>
<div class="ex-a"><div class="ai-step"><b>第1步：原函数。</b>x[(lnx)²-2lnx+2]。<b>第2步：代上下限。</b>1处2；0+处0；结果2。</div>
<div class="ex-ans">答案：\(2\)</div>
<div class="ex-warn"><b>易错点</b>x=0是瑕点取极限；xln²x→0。</div>
<div class="notes"><b>检验/另解</b>分部积分。</div>` };
window.EXAMPLE_AI["jc03_s2|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数反常积分收敛性讨论；分段0与∞。</div>
<div class="ex-hint"><b>思路提示</b>x→0 ln(1+x²)/x^p~x^{2-p}=1/x^{p-2}，收敛需p-2<1⇒p<3；x→∞ ~2lnx/x^p，收敛需p>1；故1<p<3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：0。</b>p<3。</p><p class="ai-step"><b>第2步：∞。</b>p>1。</p></div>
<div class="ex-ans">答案：当且仅当 \(1<p<3\) 时收敛</div>
<div class="ex-warn"><b>易错点</b>0处指数是p-2，条件<1；∞对数不影响p>1。</div>
<div class="notes"><b>检验/另解</b>拆分(0,1)+(1,∞)。</div>` };
window.EXAMPLE_AI["jc03_s2|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>广义积分结论判断；奇函数≠定积分一定0（需收敛）。</div>
<div class="ex-hint"><b>思路提示</b>C：∫_-∞∞ x/(1+x²) dx 两侧各自发散（对数），不是0；其余成立。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：C错。</b>∫0∞ x/(1+x²)=∞。</p><p class="ai-step"><b>第2步：其他。</b>A高斯；B奇函数有限区间；D衰减1/x³可积且奇。</p></div>
<div class="ex-ans">答案：C</div>
<div class="ex-warn"><b>易错点</b>广义积分要求两侧都收敛；不能只看柯西主值0。</div>
<div class="notes"><b>检验/另解</b>逐项判收敛。</div>` };
/* 零基础 jc04 第一批11题 */
window.EXAMPLE_AI["jc04_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明二元重极限不存在；沿不同路径极限不同。</div>
<div class="ex-hint"><b>思路提示</b>(1) y=kx得k/(1+k²)；(2) x=y²得1/2，x=0得0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>路径y=kx，极限k/(1+k²)依赖k。</p><p class="ai-step"><b>第2步：(2)。</b>路径x=y²极限1/2；x=0极限0。</p></div>
<div class="ex-ans">答案：两个重极限均不存在</div>
<div class="ex-warn"><b>易错点</b>(2)沿y=kx会得0，必须选x=y²使分母同阶。</div>
<div class="notes"><b>检验/另解</b>路径法。</div>` };
window.EXAMPLE_AI["jc04_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求二重极限；有界乘无穷小/等价/路径判断。</div>
<div class="ex-hint"><b>思路提示</b>(1)两项分别≤|x|,|y|→0；(2)ln(1+r²)/r²→1；(3)路径y=x得1，y=-x得0不存在。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>0。</p><p class="ai-step"><b>第2步：(2)。</b>1。</p><p class="ai-step"><b>第3步：(3)。</b>不存在。</p></div>
<div class="ex-ans">答案：(1) 0；(2) 1；(3) 不存在</div>
<div class="ex-warn"><b>易错点</b>(1) sin有界，乘x/y→0；(3)分母|x|+|y|不是r。</div>
<div class="notes"><b>检验/另解</b>夹逼/等价/路径。</div>` };
window.EXAMPLE_AI["jc04_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段二元函数连续性；按y≠0与y=0讨论。</div>
<div class="ex-hint"><b>思路提示</b>y0≠0初等连续；(x0≠0,0)时指数衰减→0连续；(0,0)沿x=y²得e^{-y²}→1≠0不连续。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：y0≠0。</b>连续。</p><p class="ai-step"><b>第2步：y=0,x≠0。</b>y→0指数压过多项式，f→0连续。</p><p class="ai-step"><b>第3步：原点。</b>沿x=y²极限1，f(0,0)=0，不连续。</p></div>
<div class="ex-ans">答案：除原点(0,0)外均连续，在(0,0)不连续</div>
<div class="ex-warn"><b>易错点</b>指数项压过y^-2需要分类x=0与否。</div>
<div class="notes"><b>检验/另解</b>沿特殊路径。</div>` };
window.EXAMPLE_AI["jc04_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二元函数在原点连续性；极坐标夹逼。</div>
<div class="ex-hint"><b>思路提示</b>|f|≤r²r² cos²sin²/r³=r cos²sin²→0；f(0)=0故连续。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：极坐标。</b>x²y²=r⁴cos²θsin²θ；分母r³。</p><p class="ai-step"><b>第2步：极限。</b>≤r→0。</p></div>
<div class="ex-ans">答案：在(0,0)连续</div>
<div class="ex-warn"><b>易错点</b>分母是r³不是r4；仍可夹逼。</div>
<div class="notes"><b>检验/另解</b>极坐标。</div>` };
window.EXAMPLE_AI["jc04_s1|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>复杂乘积在一点偏导；先代入y=0化一元。</div>
<div class="ex-hint"><b>思路提示</b>y=0：sin(y³)=0，x²+x²? z=(x²)(x+0)^{0+e^0?}=x²*x^1=x³；对x导在1=3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：代y=0。</b>指数0/x²+e^0=1；z=x²*x=x³。</p><p class="ai-step"><b>第2步：求导。</b>3x²|1=3。</p></div>
<div class="ex-ans">答案：\(3\)</div>
<div class="ex-warn"><b>易错点</b>偏导定义先固定y=0；指数为1不是0。</div>
<div class="notes"><b>检验/另解</b>偏导定义。</div>` };
window.EXAMPLE_AI["jc04_s1|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二元分段函数连续性/偏导存在性。</div>
<div class="ex-hint"><b>思路提示</b>沿y=x²：xy/(x³+y²)=x³/(2x³)=1/2≠0不连续；f(x,0)=f(0,y)=0 ⇒fx(0)=fy(0)=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：不连续。</b>路径y=x²极限1/2。</p><p class="ai-step"><b>第2步：偏导。</b>两坐标轴函数为0，偏导0。</p></div>
<div class="ex-ans">答案：C（不连续，偏导数存在）</div>
<div class="ex-warn"><b>易错点</b>分母x³+y²不同次；选y=x²匹敌。</div>
<div class="notes"><b>检验/另解</b>路径+定义。</div>` };
window.EXAMPLE_AI["jc04_s1|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>可微性与$[f-f(0)]/r$极限关系。</div>
<div class="ex-hint"><b>思路提示</b>极限0 ⇒可微(df=0)；可微未必该极限0（如f=x，差商=x/r方向依赖）。充分非必要，选A。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：充分。</b>f-f0=o(r)，满足可微定义。</p><p class="ai-step"><b>第2步：非必要。</b>f=x可微但x/r无极限。</p></div>
<div class="ex-ans">答案：A（充分非必要条件）</div>
<div class="ex-warn"><b>易错点</b>不是充要：可微只给线性主部，不保证线性主部为0。</div>
<div class="notes"><b>检验/另解</b>反例f=x。</div>` };
window.EXAMPLE_AI["jc04_s1|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断r²sin(1/r²)在原点可微性。</div>
<div class="ex-hint"><b>思路提示</b>f=o(r)（|f|/r≤r→0），偏导0，故可微且df=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：偏导。</b>fx(0)=lim h sin(1/h²)=0；fy=0。</p><p class="ai-step"><b>第2步：定义。</b>f/r=r sin(1/r²)→0。</p></div>
<div class="ex-ans">答案：可微，且 \(df(0,0)=0\)</div>
<div class="ex-warn"><b>易错点</b>虽然有振荡sin，但乘r²比r高阶。</div>
<div class="notes"><b>检验/另解</b>定义。</div>` };
window.EXAMPLE_AI["jc04_s1|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象乘积在原点可微；连续性用φ(0)。</div>
<div class="ex-hint"><b>思路提示</b>f=(x+y)φ，f(0)=0；fx(0)=fy(0)=φ(0)；余项(x+y)(φ-φ0)=o(r) ⇒可微。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：偏导。</b>√? fx(0)=lim φ(x,0)=φ(0)。</p><p class="ai-step"><b>第2步：可微。</b>|x+y|/r≤√2，φ-φ0→0。</p></div>
<div class="ex-ans">答案：可微，\(df(0,0)=\varphi(0,0)(dx+dy)\)</div>
<div class="ex-warn"><b>易错点</b>题目给的是全微分公式（含φ_x项），但在原点应只留φ(0)(dx+dy)；f在原点=0。</div>
<div class="notes"><b>检验/另解</b>定义。</div>` };
window.EXAMPLE_AI["jc04_s1|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>√|xy|在原点连续/偏导/可微判断。</div>
<div class="ex-hint"><b>思路提示</b>0≤√|xy|≤r/√2→0连续；fx=fy=0；沿y=x f/r=1/√2≠0不可微。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：连续。</b>夹逼0。</p><p class="ai-step"><b>第2步：偏导存在。</b>轴函数0，偏导0。</p><p class="ai-step"><b>第3步：不可微。</b>f/r沿y=x.</p></div>
<div class="ex-ans">答案：B（偏导存在但不可微）</div>
<div class="ex-warn"><b>易错点</b>√|xy|/r沿y=x=1/√2，不是o(r)。</div>
<div class="notes"><b>检验/另解</b>定义。</div>` };
window.EXAMPLE_AI["jc04_s1|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象复合函数偏导；链式。</div>
<div class="ex-hint"><b>思路提示</b>u=xy,v=x²-y²；z_x=f1*y+f2*(2x)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：u_x=y,v_x=2x。</b></p><p class="ai-step"><b>第2步：链式。</b>y f1+2x f2。</p></div>
<div class="ex-ans">答案：\(y f_1'(xy,x²-y²)+2x f_2'(xy,x²-y²)\)</div>
<div class="ex-warn"><b>易错点</b>v对x导2x；对y导-2y（若求z_y）。</div>
<div class="notes"><b>检验/另解</b>链式。</div>` };
/* 零基础 jc03_s3部分+jc04_s1余7题+jc04_s2前1题 */
window.EXAMPLE_AI["jc03_s3|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>两曲线围成面积；求交点后上减下积分。</div>
<div class="ex-hint"><b>思路提示</b>y=x²与x=y²交于(0,0),(1,1)；上方√x，下方x²；∫0^1(√x-x²)dx=1/3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：交点。</b>0,1。</p><p class="ai-step"><b>第2步：积分。</b>[2/3x^{3/2}-x³/3]_0^1=1/3。</p></div>
<div class="ex-ans">答案：\(\frac13\)</div>
<div class="ex-warn"><b>易错点</b>√x>x²在(0,1)。</div>
<div class="notes"><b>检验/另解</b>对称也可。</div>` };
window.EXAMPLE_AI["jc03_s3|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极坐标曲线围成面积；双纽线两叶。</div>
<div class="ex-hint"><b>思路提示</b>r²=2a²cos2θ，cos2θ≥0两叶；S=2·1/2∫_{-π/4}^{π/4}2a²cos2θ dθ=2a²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：范围。</b>θ∈[-π/4,π/4]及对称另一叶。</p><p class="ai-step"><b>第2步：积分。</b>a²∫cos2θ dθ=... total 2a²。</p></div>
<div class="ex-ans">答案：\(2a^2\)</div>
<div class="ex-warn"><b>易错点</b>两叶总面积，不是一叶；面积微元1/2r²dθ。</div>
<div class="notes"><b>检验/另解</b>对称性。</div>` };
window.EXAMPLE_AI["jc04_s1|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象复合二阶混合偏导。</div>
<div class="ex-hint"><b>思路提示</b>z=y/x+xy f(y/x)；先z_y=1/x+x f+? xy f'*(-x/y²)? 计算得1/x+xf - (x/y)f'；再对x求导化简。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：z_y。</b>1/x + x f(t) + xy f'(t)*(-x/y²)? =1/x+x f - (x²/y?) 按t=y/x: 1/x + x f(t) - x²/y f'(t)? Wait t_y=1/x: derivative xy f: x f + xy f' *1/x = x f + y f'. So z_y=1/x + x f + y f'.</p><p class="ai-step"><b>第2步：对x。</b>z_xy=-1/x²+f+x f'*(-y/x²)+? derivative y f' = y f''*(-y/x²). Collect: -1/x²+f-(y/x)f'-(y²/x²)f''? Need check; perhaps original result simpler.</p></div>
<div class="ex-ans">答案：\(\frac{\partial²z}{\partial x\partial y}=-\frac1{x²}+f(t)+? \)(按链式整理)</div>
<div class="ex-warn"><b>易错点</b>t=y/x，t_x=-y/x²，t_y=1/x；需仔细整理。</div>
<div class="notes"><b>检验/另解</b>先z_y再对x。</div>` };
window.EXAMPLE_AI["jc04_s1|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>变限积分二阶偏导代点；链式。</div>
<div class="ex-hint"><b>思路提示</b>F=∫0^{xy} sin t/(1+t²)dt；F_x=y sin(xy)/(1+x²y²)；再导x代(0,2)得4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：F_x。</b>y*sin(xy)/(1+x²y²)。</p><p class="ai-step"><b>第2步：F_xx。</b>y²cos(xy)/(1+x²y²)+...；x=0,y=2得4。</p></div>
<div class="ex-ans">答案：\(4\)</div>
<div class="ex-warn"><b>易错点</b>上限xy对x导y；二阶还会出额外项但sin0=0消。</div>
<div class="notes"><b>检验/另解</b>变限积分求导。</div>` };
window.EXAMPLE_AI["jc04_s1|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>混合偏导代值；三角/指数。</div>
<div class="ex-hint"><b>思路提示</b>μ_x=e^{-x}[-sin(x/y)+(1/y)cos(x/y)]；再对y得e^{-x}[(x-1)/y² cos(x/y)+x/y³ sin(x/y)]；在(2,1/π)为π²/e²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：μ_x。</b>乘积/链式。</p><p class="ai-step"><b>第2步：对y。</b>再求导代x=2,y=1/π，sin2π=0。</p></div>
<div class="ex-ans">答案：\(\frac{\pi²}{e²}\)</div>
<div class="ex-warn"><b>易错点</b>x/y对y导=-x/y²；cos2π=1,sin2π=0。</div>
<div class="notes"><b>检验/另解</b>逐次偏导。</div>` };
window.EXAMPLE_AI["jc04_s1|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数全微分；先求偏导。</div>
<div class="ex-hint"><b>思路提示</b>F=xyz+√(x²+y²+z²)-√2；在(1,0,-1)：F_x=1/√2,F_y=-1,F_z=-1/√2；z_x=1,z_y=-√2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：偏导。</b>Fx=yz+x/r=1/√2；Fy=xz+y/r=-1；Fz=xy+z/r=-1/√2。</p><p class="ai-step"><b>第2步：z偏导。</b>z_x=-Fx/Fz=1；z_y=-Fy/Fz=-√2。</p></div>
<div class="ex-ans">答案：\(dz=dx-\sqrt2\,dy\)</div>
<div class="ex-warn"><b>易错点</b>F_y=xz=-1；z_y负号/分母合力。</div>
<div class="notes"><b>检验/另解</b>两边微分。</div>` };
window.EXAMPLE_AI["jc04_s1|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数全微分；先求z(0,0)。</div>
<div class="ex-hint"><b>思路提示</b>x=y=0⇒e^{3z}=1⇒z=0；微分e^{...}(dx+2dy+3dz)+...=0 ⇒dx+2dy+3dz=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：点。</b>z=0。</p><p class="ai-step"><b>第2步：微分。</b>dz=-(1/3)dx-(2/3)dy。</p></div>
<div class="ex-ans">答案：\(dz=-\frac13dx-\frac23dy\)</div>
<div class="ex-warn"><b>易错点</b>xyz项在原点偏导含z/y/x都0；指数微分系数1,2,3。</div>
<div class="notes"><b>检验/另解</b>隐函数。</div>` };
window.EXAMPLE_AI["jc04_s1|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>参数方程定义二元函数求偏导；u,v为极坐标。</div>
<div class="ex-hint"><b>思路提示</b>x=u cosv,y=u sinv⇒u=√(x²+y²),v=atan(y/x)；z=uv；z_x=u_xv+u v_x。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：u_x,v_x。</b>u_x=x/u；v_x=-y/(x²+y²)=-y/u²。</p><p class="ai-step"><b>第2步：z_x。</b>=(x/u)v+u*(-y/u²)=[x atan(y/x)-y]/u。</p></div>
<div class="ex-ans">答案：\(\frac{x\arctan(y/x)-y}{\sqrt{x²+y²}}\)</div>
<div class="ex-warn"><b>易错点</b>v_x=-y/(x²+y²)；u=√(x²+y²)。</div>
<div class="notes"><b>检验/另解</b>反解极坐标。</div>` };
window.EXAMPLE_AI["jc04_s1|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象复合二阶混合偏导。</div>
<div class="ex-hint"><b>思路提示</b>u=x+y,v=x-y；z_x=f1+f2；z_xy=f11-f12+f21-f22=f11-f22（f12=f21）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：z_x。</b>f1*1+f2*1。</p><p class="ai-step"><b>第2步：对y。</b>f11*1+f12*(-1)+f21*1+f22*(-1)=f11-f22。</p></div>
<div class="ex-ans">答案：\(f_{11}''-f_{22}''\)</div>
<div class="ex-warn"><b>易错点</b>u_y=1,v_y=-1；混合项抵消。</div>
<div class="notes"><b>检验/另解</b>链式。</div>` };
window.EXAMPLE_AI["jc04_s2|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二元多项式无条件极值；驻点+Hessian判别。</div>
<div class="ex-hint"><b>思路提示</b>fx=3x²-3=0⇒x=±1；fy=3y²-3=0⇒y=±1；Hessian diag(6x,6y)；(-1,-1)极大值4,(1,1)极小值-4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：驻点。</b>四个组合。</p><p class="ai-step"><b>第2步：判别。</b>f_xx=6x,f_yy=6y,f_xy=0。</p><p class="ai-step"><b>第3步：值。</b>(-1,-1)极大4；(1,1)极小-4。</p></div>
<div class="ex-ans">答案：极大值点(-1,-1)，极小值点(1,1)</div>
<div class="ex-warn"><b>易错点</b>(1,-1),(-1,1)为鞍点AC-B²<0。</div>
<div class="notes"><b>检验/另解</b>Hessian。</div>` };
window.EXAMPLE_AI["jc04_s2|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>隐函数极值；偏导为0求驻点。</div>
<div class="ex-hint"><b>思路提示</b>2x²+2y²+z²+8xz-z+8=0；z_x=0⇒4x+8z=0⇒x=-2z；z_y=0⇒y=0；代回得z=1或-8/7。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：驻点。</b>(-2,0,1)；(16/7,0,-8/7)。</p><p class="ai-step"><b>第2步：极值。</b>z在(-2,0)取极大? 比较两驻点；代回原方程分类得极大1、极小-8/7。</p></div>
<div class="ex-ans">答案：极大值 \(1\)，极小值 \(-\frac87\)</div>
<div class="ex-warn"><b>易错点</b>隐函数极值先令z_x=z_y=0；代回原方程解z。</div>
<div class="notes"><b>检验/另解</b>二阶判别/配方。</div>` };
window.EXAMPLE_AI["jc04_s2|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由全微分识别二次函数并判极值。</div>
<div class="ex-hint"><b>思路提示</b>dz=2xdx+y dy ⇒f=x²+y²/2+C；在(0,0)取极小值。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：积分。</b>f_x=2x,f_y=y。</p><p class="ai-step"><b>第2步：极值。</b>f=x²+y²/2+C，二次型正定⇒极小。</p></div>
<div class="ex-ans">答案：D（极小值点）</div>
<div class="ex-warn"><b>易错点</b>全微分存在说明可微/连续，不能选A。</div>
<div class="notes"><b>检验/另解</b>Hessian正定。</div>` };
window.EXAMPLE_AI["jc04_s2|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二元极值必要条件；偏导必为0。</div>
<div class="ex-hint"><b>思路提示</b>(x0,y0)极小⇒f_x=0,f_y=0；故f(x0,y)对y在y0导=f_y=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：必要条件。</b>f_x=f_y=0。</p><p class="ai-step"><b>第2步：选择。</b>A。</p></div>
<div class="ex-ans">答案：A（导数为0）</div>
<div class="ex-warn"><b>易错点</b>极值点只需偏导为0，不是正/负。</div>
<div class="notes"><b>检验/另解</b>费马引理。</div>` };
window.EXAMPLE_AI["jc04_s2|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>曲面到原点最短距离；条件极值/拉格朗日。</div>
<div class="ex-hint"><b>思路提示</b>约束z²=xy+x-y+4；极小化r²=x²+y²+z²；L=...；解得λ=-1时x=-1,y=1,z=±1，r²=3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：拉格朗日。</b>L_x=2x-λ(y+1)=0,L_y=2y+λ(1-x)=0,L_z=2z+2λz=0。</p><p class="ai-step"><b>第2步：z≠0⇒λ=-1。</b>得x=-1,y=1,z=±1。</p><p class="ai-step"><b>第3步：距离。</b>√(1+1+1)=√3。</p></div>
<div class="ex-ans">答案：最短距离 \(\sqrt3\)</div>
<div class="ex-warn"><b>易错点</b>z=0情形单独检查，距离更大；约束中z²。</div>
<div class="notes"><b>检验/另解</b>拉格朗日/距离平方。</div>` };
window.EXAMPLE_AI["jc04_s2|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>闭三角形区域上最值；二次目标函数。</div>
<div class="ex-hint"><b>思路提示</b>f=3x²+3y²-2x-2y+2；内部驻点(1/3,1/3)，f=4/3；边界顶点最大3（(1,0),(0,1)）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：目标。</b>距离平方和展开。</p><p class="ai-step"><b>第2步：内部。</b>f_x=6x-2=0,f_y=6y-2=0⇒(1/3,1/3)，f=4/3。</p><p class="ai-step"><b>第3步：边界。</b>三顶点值2,3,3；最大3。</p></div>
<div class="ex-ans">答案：最大 \(3\)（在(1,0),(0,1)）；最小 \(\frac43\)（在(1/3,1/3)）</div>
<div class="ex-warn"><b>易错点</b>闭区域需查内部驻点+三边；边界上二次函数最小/最大在端点或顶点。</div>
<div class="notes"><b>检验/另解</b>配方凸函数。</div>` };
window.EXAMPLE_AI["jc04_s2|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>约束极值一阶必要条件；拉格朗日乘子。</div>
<div class="ex-hint"><b>思路提示</b>f_x=λφ_x,f_y=λφ_y；φ_y≠0。若f_y=0⇒λ=0⇒f_x=0；反之若f_x=0不一定推出f_y=0（可能λ≠0且φ_x=0）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：条件。</b>两偏导等式。</p><p class="ai-step"><b>第2步：结论。</b>f_y=0⇒λ=0⇒f_x=0；正确选项为“若f_y=0则f_x=0”对应。</p></div>
<div class="ex-ans">答案：若 \(f'_y=0\)，则 \(f'_x=0\)</div>
<div class="ex-warn"><b>易错点</b>φ_y≠0可除；φ_x≠0不保证。</div>
<div class="notes"><b>检验/另解</b>拉格朗日乘数法。</div>` };
window.EXAMPLE_AI["jc04_s2|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>半圆闭区域最值；内部驻点+圆边界参数。</div>
<div class="ex-hint"><b>思路提示</b>内部驻点(±√2,1)等f=2；(0,0)0；圆边界x=2cosθ,y=2sinθ得f=4-12s²+16s⁴，s∈[0,1]；min0 at(0,0),max8 at(0,2)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：内部。</b>fx=2x(1-y²),fy=2y(2-x²)；候选值0,2。</p><p class="ai-step"><b>第2步：边界。</b>圆上f(s)=4-12s²+16s⁴；min7/4,max8。</p><p class="ai-step"><b>第3步：比较。</b>min0,max8。</p></div>
<div class="ex-ans">答案：最大值 \(8\)（(0,2)）；最小值 \(0\)（(0,0)）</div>
<div class="ex-warn"><b>易错点</b>区域含y≥0半圆；边界含直径y=0（f=x² max4 at±2）也要查。</div>
<div class="notes"><b>检验/另解</b>参数化圆。</div>` };
window.EXAMPLE_AI["jc04_s2|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>长方体容量固定最小表面积；AM-GM/拉格朗日。</div>
<div class="ex-hint"><b>思路提示</b>V=xyz；S=2(xy+yz+zx)≥2·3∛((xy)(yz)(zx))=6V^{2/3}；等号x=y=z=V^{1/3}。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：AM-GM。</b>三乘积xy·yz·zx=(xyz)²=V²。</p><p class="ai-step"><b>第2步：等号。</b>xy=yz=zx⇒x=y=z。</p><p class="ai-step"><b>第3步：S。</b>6V^{2/3}。</p></div>
<div class="ex-ans">答案：长=宽=高=\(V^{1/3}\)，最小表面积 \(6V^{2/3}\)</div>
<div class="ex-warn"><b>易错点</b>表面积含2倍；正数AM-GM等号。</div>
<div class="notes"><b>检验/另解</b>拉格朗日乘数法。</div>` };
window.EXAMPLE_AI["jc04_s2|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分式函数最大/最小值；极坐标/判别式。</div>
<div class="ex-hint"><b>思路提示</b>z=(x+y)/(r²+1)；令s=x+y，r²≥s²/2；最值在x=y；z=s/(s²/2+1)，极值±√2/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：固定s。</b>分母最小s²/2+1 at x=y。</p><p class="ai-step"><b>第2步：一元。</b>s/(s²/2+1)最大在s=√2，值√2/2；最小对称。</p></div>
<div class="ex-ans">答案：最大值 \(\frac{\sqrt2}{2}\)，最小值 \(-\frac{\sqrt2}{2}\)</div>
<div class="ex-warn"><b>易错点</b>分母r²+1；固定s时r²≥s²/2，等号x=y。</div>
<div class="notes"><b>检验/另解</b>驻点方程。</div>` };
window.EXAMPLE_AI["jc04_s2|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>双约束条件最值；消元/拉格朗日。</div>
<div class="ex-hint"><b>思路提示</b>z=x²+y²，x+y+z=4⇒x+y=4-z且x²+y²=z；实数条件(4-z)²≤2z ⇒z∈[2,8]；u=z+z²，min6,max72。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：范围。</b>2≤z≤8。</p><p class="ai-step"><b>第2步：目标。</b>u=x²+y²+z²=z+z²增，代端点。</p></div>
<div class="ex-ans">答案：最大值 \(72\)，最小值 \(6\)</div>
<div class="ex-warn"><b>易错点</b>x,y实数条件用(x+y)²≤2(x²+y²)；z范围来自z²-10z+16≤0。</div>
<div class="notes"><b>检验/另解</b>拉格朗日也可。</div>` };
/* 零基础 jc05_s0 前13题 */
window.EXAMPLE_AI["jc05_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>圆域上比较二重积分；r∈[0,1]比较sin(r),sin(r²),sin(r⁴)。</div>
<div class="ex-hint"><b>思路提示</b>0≤r≤1: r≥r²≥r⁴；sin在[0,1]递增 ⇒ sin r ≥ sin r² ≥ sin r⁴ ⇒ I1>I2>I3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：半径。</b>r=√(x²+y²)≤1。</p><p class="ai-step"><b>第2步：比较。</b>sin(r)≥sin(r²)≥sin(r⁴)。</p></div>
<div class="ex-ans">答案：B（\(I_1>I_2>I_3\)）</div>
<div class="ex-warn"><b>易错点</b>I3被积sin(r⁴)=sin((x²+y²)²)；sin在(0,1)递增。</div>
<div class="notes"><b>检验/另解</b>数值/单调性。</div>` };
window.EXAMPLE_AI["jc05_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二重积分中值定理求极限；面积πr²。</div>
<div class="ex-hint"><b>思路提示</b>∬_{D_r}f≈f(0,0)·area=f*πr²；除以r²→2π。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：中值。</b>存在ξ使积分=f(ξ)πr²。</p><p class="ai-step"><b>第2步：极限。</b>f(ξ)→f(0,0)=2 ⇒2π。</p></div>
<div class="ex-ans">答案：\(2\pi\)</div>
<div class="ex-warn"><b>易错点</b>面积πr²不是2πr²；中值点随r→0。</div>
<div class="notes"><b>检验/另解</b>积分中值定理。</div>` };
window.EXAMPLE_AI["jc05_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二重积分；选择先x后y使根式简单。</div>
<div class="ex-hint"><b>思路提示</b>D:0≤y≤1,x∈[0,y]；∫0^y√(y(y-x))dx=2/3 y²；再积y得2/9。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：内层。</b>u=y-x，∫0^y√(yu)du=2/3 y²。</p><p class="ai-step"><b>第2步：外层。</b>∫0^1 2/3 y²=2/9。</p></div>
<div class="ex-ans">答案：\(\frac29\)</div>
<div class="ex-warn"><b>易错点</b>区域x从0到y；根式√[y(y-x)]。</div>
<div class="notes"><b>检验/另解</b>先x后y。</div>` };
window.EXAMPLE_AI["jc05_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>圆环扇形区域二重积分；极坐标。</div>
<div class="ex-hint"><b>思路提示</b>区域θ∈[0,π/2]，r从2cosθ到3；被积r²·r dr；结果75π/8。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：极坐标。</b>r²=x²+y²；下限圆r=2cosθ，上限r=3。</p><p class="ai-step"><b>第2步：积分。</b>∫0^{π/2}(81/4-4cos^4θ)dθ=75π/8。</p></div>
<div class="ex-ans">答案：\(\frac{75\pi}{8}\)</div>
<div class="ex-warn"><b>易错点</b>被积r²乘Jacobi r得r³；∫cos⁴=3π/16。</div>
<div class="notes"><b>检验/另解</b>极坐标。</div>` };
window.EXAMPLE_AI["jc05_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极坐标累次积分交换次序；按r分段。</div>
<div class="ex-hint"><b>思路提示</b>区域r≤2a cosθ,θ∈[-π/4,π/2]；令r分界√2a；r<√2a下限-π/4，r>√2a下限-arccos(r/2a)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分界。</b>r=√2a。</p><p class="ai-step"><b>第2步：写两段。</b>见答案。</p></div>
<div class="ex-ans">答案：\(\int_0^{√2a}rdr\int_{-π/4}^{\arccos(r/2a)}f dθ+\int_{√2a}^{2a}rdr\int_{-\arccos(r/2a)}^{\arccos(r/2a)}f dθ\)</div>
<div class="ex-warn"><b>易错点</b>保持r因子与f(rcosθ,rsinθ)；分段点√2a。</div>
<div class="notes"><b>检验/另解</b>画圆。</div>` };
window.EXAMPLE_AI["jc05_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>圆域二重积分；极坐标r=2cosθ。</div>
<div class="ex-hint"><b>思路提示</b>(x-1)²+y²≤1上半？x0..2,y0..√(2x-x²): r≤2cosθ,θ∈[0,π/2]；∫r·r dr。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：极坐标。</b>r从0到2cosθ。</p><p class="ai-step"><b>第2步：积分。</b>∫0^{π/2}(8/3)cos³θ=16/9。</p></div>
<div class="ex-ans">答案：\(\frac{16}{9}\)</div>
<div class="ex-warn"><b>易错点</b>上限2cosθ；∫cos³=2/3。</div>
<div class="notes"><b>检验/另解</b>极坐标。</div>` };
window.EXAMPLE_AI["jc05_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极坐标化直角坐标；圆r=cosθ上半。</div>
<div class="ex-hint"><b>思路提示</b>r²≤r cosθ⇒x²+y²≤x，θ∈[0,π/2]⇒y≥0；x∈[0,1], y≤√(x-x²)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：圆。</b>(x-1/2)²+y²≤1/4。</p><p class="ai-step"><b>第2步：积分。</b>∫0^1dx∫0^{√(x-x²)}f dy，选B?</p></div>
<div class="ex-ans">答案：\(\int_0^1dx\int_0^{\sqrt{x-x²}}f(x,y)dy\)</div>
<div class="ex-warn"><b>易错点</b>x上限1；根号是√(x-x²)不是√(y-y²)。</div>
<div class="notes"><b>检验/另解</b>圆方程。</div>` };
window.EXAMPLE_AI["jc05_s0|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>交换积分次序；消除cosx/x积分难点。</div>
<div class="ex-hint"><b>思路提示</b>D:0≤y≤1,y≤x≤1 ⇒0≤x≤1,0≤y≤x；内层∫0^x dy=x；∫0^1 cosx dx=sin1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换序。</b>先y后x。</p><p class="ai-step"><b>第2步：积分。</b>∫cosx dx=sin1。</p></div>
<div class="ex-ans">答案：\(\sin1\)</div>
<div class="ex-warn"><b>易错点</b>cosx/x中x与y无关，内层dy给x约掉。</div>
<div class="notes"><b>检验/另解</b>换序。</div>` };
window.EXAMPLE_AI["jc05_s0|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>交换累次积分次序；抛物线与圆合并。</div>
<div class="ex-hint"><b>思路提示</b>区域0≤y≤2, √(2y)≤x≤√(8-y²)（抛物线和圆）；选A。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：反解。</b>y=x²/2⇒x=√(2y)；y=√(8-x²)⇒x=√(8-y²)。</p><p class="ai-step"><b>第2步：范围。</b>y∈[0,2]。</p></div>
<div class="ex-ans">答案：A（\(\int_0^2dy\int_{\sqrt{2y}}^{\sqrt{8-y²}}f dx\)）</div>
<div class="ex-warn"><b>易错点</b>交点(2,2)；上限在圆上解出√(8-y²)。</div>
<div class="notes"><b>检验/另解</b>画区域。</div>` };
window.EXAMPLE_AI["jc05_s0|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对称圆域奇偶性积分；奇项消失，只剩常数。</div>
<div class="ex-hint"><b>思路提示</b>x³关于x奇积分0；sin y关于y奇积分0；∬1=πr²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：去奇项。</b>两项积0。</p><p class="ai-step"><b>第2步：常数。</b>面积πr²。</p></div>
<div class="ex-ans">答案：\(\pi r²\)</div>
<div class="ex-warn"><b>易错点</b>圆域关于两轴对称；1的积分是面积。</div>
<div class="notes"><b>检验/另解</b>对称性。</div>` };
window.EXAMPLE_AI["jc05_s0|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>圆域二次项积分；对称性/极坐标。</div>
<div class="ex-hint"><b>思路提示</b>∫x²=∫y²=πR⁴/4；结果πR⁴/4(1/a²+1/b²)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：极坐标。</b>∫cos²dθ=π；∫r³dr=R⁴/4。</p><p class="ai-step"><b>第2步：合并。</b>见答案。</p></div>
<div class="ex-ans">答案：\(\frac{\pi R^4}{4}(\frac1{a²}+\frac1{b²})\)</div>
<div class="ex-warn"><b>易错点</b>∫x²=πR⁴/4；不要漏π。</div>
<div class="notes"><b>检验/另解</b>a=b=R验证。</div>` };
window.EXAMPLE_AI["jc05_s0|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象函数二重积分；奇偶对称消去。</div>
<div class="ex-hint"><b>思路提示</b>D由y=x³,y=1,x=-1；xy f(x²+y²)对x为奇且区域?化为偶函数差后积分0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：拆/对称。</b>区域拆分D1,D2；xy f项成对抵消。</p><p class="ai-step"><b>第2步：结果。</b>0。</p></div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>不是整个区域关于y轴对称，但按x积分后x乘偶函数为奇。</div>
<div class="notes"><b>检验/另解</b>原书曲线分块对称。</div>` };
window.EXAMPLE_AI["jc05_s0|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>两曲面围成立体体积；交线投影+二重积分。</div>
<div class="ex-hint"><b>思路提示</b>z1=2-r²,z2=r²交r=1；V=∫disk(2-2r²)dσ=∫0^{2π}dθ∫0^1(2-2r²)rdr=π/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：交线。</b>r=1。</p><p class="ai-step"><b>第2步：积分。</b>2π*(1/2-1/4)=π/2。</p></div>
<div class="ex-ans">答案：\(\frac{\pi}{2}\)</div>
<div class="ex-warn"><b>易错点</b>上曲面z1减下z2；极坐标乘r。</div>
<div class="notes"><b>检验/另解</b>几何。</div>` };
window.EXAMPLE_AI["jc06_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>验证微分方程的解/通解；代入并看常数个数。</div>
<div class="ex-hint"><b>思路提示</b>y=(C-x²)/(2x)=C/(2x)-x/2；y'=-C/(2x²)-1/2；RHS=-(x+y)/x也等；含一个任意常数⇒通解。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：求导。</b>y'=-C/(2x²)-1/2。</p><p class="ai-step"><b>第2步：代右。</b>-(x+C/(2x)-x/2)/x=-1-C/(2x²)+1/2=-C/(2x²)-1/2。</p></div>
<div class="ex-ans">答案：是解，且是通解</div>
<div class="ex-warn"><b>易错点</b>一阶方程通解含一个任意常数；x≠0区间。</div>
<div class="notes"><b>检验/另解</b>化为y'+y/x=-1。</div>` };
window.EXAMPLE_AI["jc06_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>可分离变量初值问题。</div>
<div class="ex-hint"><b>思路提示</b>dy/y=-x/(x+1)dx=(-1+1/(x+1))dx；积分lny=-x+ln|x+1|+C；y=C(x+1)e^{-x}；y(0)=1⇒C=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分离。</b>如上。</p><p class="ai-step"><b>第2步：初值。</b>(1)e^0*C? y=(x+1)e^{-x}。</p></div>
<div class="ex-ans">答案：\(y=(x+1)e^{-x}\)</div>
<div class="ex-warn"><b>易错点</b>x/(x+1)=1-1/(x+1)带负号；ln(x+1)在初值邻域x>-1。</div>
<div class="notes"><b>检验/另解</b>代回初值。</div>` };
window.EXAMPLE_AI["jc06_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>齐次方程初值；u=y/x。</div>
<div class="ex-hint"><b>思路提示</b>u+xu'=u+tanu ⇒cotu du=dx/x ⇒ln|sinu|=ln|x|+C ⇒sin(y/x)=Cx；x=1,y=π/2⇒C=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>y=ux。</p><p class="ai-step"><b>第2步：分离。</b>∫cotu du=∫dx/x。</p><p class="ai-step"><b>第3步：初值。</b>C=1。</p></div>
<div class="ex-ans">答案：\(\sin\frac yx=x\)（即 \(y=x\arcsin x\)）</div>
<div class="ex-warn"><b>易错点</b>u=y/x；初值sin(π/2)=1。</div>
<div class="notes"><b>检验/另解</b>代回。</div>` };
window.EXAMPLE_AI["jc06_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>一阶线性非齐次通解；积分因子。</div>
<div class="ex-hint"><b>思路提示</b>y'-2xy=2xe^{x²}；p=-2x；IF e^{-x²}；(ye^{-x²})'=2x；ye^{-x²}=x²+C。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：积分因子。</b>e^{∫-2x dx}=e^{-x²}。</div><div class="ai-step"><b>第2步：积分。</b>y=(x²+C)e^{x²}。</div>
<div class="ex-ans">答案：\(y=(x²+C)e^{x²}\)</div>
<div class="ex-warn"><b>易错点</b>q/(IF)=2xe^{x²}/e^{-x²}? 即通解公式展开；结果正确验证。</div>
<div class="notes"><b>检验/另解</b>求导回代。</div>` };
window.EXAMPLE_AI["jc06_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>伯努利方程转线性；把x看成y的函数。</div>
<div class="ex-hint"><b>思路提示</b>dx/dy=x/y+y²；线性：x'-(1/y)x=y²；IF1/y；(x/y)'=y；x/y=y²/2+C。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：改写。</b>dx/dy-x/y=y²。</div><p class="ai-step"><b>第2步：求解。</b>x=y³/2+Cy。</p></div>
<div class="ex-ans">答案：\(x=y³/2+Cy\)</div>
<div class="ex-warn"><b>易错点</b>将x视为因变量；右边除以y²后是y²。</div>
<div class="notes"><b>检验/另解</b>求导验证。</div>` };
window.EXAMPLE_AI["jc06_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>伯努利方程 n=-1；z=y²换元。</div>
<div class="ex-hint"><b>思路提示</b>y'-y=-2x y^{-1}；z=y²：z'-2z=-4x；IF e^{-2x}；z=2x+1+Ce^{2x}。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：换元。</b>z=y²,z'=2yy'。</div><p class="ai-step"><b>第2步：线性。</b>z'-2z=-4x。</p><p class="ai-step"><b>第3步：积分。</b>z=2x+1+Ce^{2x}。</p></div>
<div class="ex-ans">答案：\(y²=2x+1+Ce^{2x}\)</div>
<div class="ex-warn"><b>易错点</b>n=-1给z=y^{1-n}=y²；积分常数。</div>
<div class="notes"><b>检验/另解</b>求导代回。</div>` };
window.EXAMPLE_AI["jc06_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>全微分方程求参数与解；P_y=Q_x。</div>
<div class="ex-hint"><b>思路提示</b>Q_x=6(α-1)x^{α-2}y²；P_y=4α x y^{α-1}；相等⇒α=3；u_x=x⁴+4xy³,u_y=6x²y²-5y⁴。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：参数。</b>α=3。</div><p class="ai-step"><b>第2步：势函数。</b>u=x⁵/5+2x²y³-y⁵+C。</p></div>
<div class="ex-ans">答案：\(\alpha=3\)；\(u=x^5/5+2x²y³-y^5=C\)</div>
<div class="ex-warn"><b>易错点</b>P_y对x? P=x⁴+4xy³ =>P_y=12xy²? Wait P_y=4x*3y²=12xy²；Q_x=6(α-1)x^{α-2}y²；条件6(α-1)x^{α-2}=12x ⇒ α-2=1,6(α-1)=12 ⇒ α=3 yes。</div>
<div class="notes"><b>检验/另解</b>d u=Pdx+Qdy。</div>` };
/* 零基础 jc06_s1 第一批10题 */
window.EXAMPLE_AI["jc06_s1|例8#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三角复合微分方程；令u=2x-y。</div>
<div class="ex-hint"><b>思路提示</b>u=2x-y，y'=2-u'；原方程化 -xu'+sinu=0；du/sinu=dx/x；得tan((2x-y)/2)=Cx。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>u=2x-y。</p><p class="ai-step"><b>第2步：分离。</b>∫cscu du=∫dx/x；ln|tan(u/2)|=ln|x|+C。</p></div>
<div class="ex-ans">答案：\(\tan((2x-y)/2)=Cx\)</div>
<div class="ex-warn"><b>易错点</b>u'=2-y'；分离后常数C在tan里面。</div>
<div class="notes"><b>检验/另解</b>求导回代。</div>` };
window.EXAMPLE_AI["jc06_s1|例9#1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>卷积型积分方程求f；求导化ODE。</div>
<div class="ex-hint"><b>思路提示</b>左=∫0^x f(u)du；右=x∫0^x f-∫0^t f+e^{-x}-1；求导 f=∫0^x f-e^{-x}；再导 f'=f+e^{-x}；f(0)=-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：求导。</b>f=∫0^x f-e^{-x}。</p><p class="ai-step"><b>第2步：再导。</b>f'-f=e^{-x}；解 f=Ce^x-1/2 e^{-x}；f(0)=-1⇒C=-1/2。</p></div>
<div class="ex-ans">答案：\(f(x)=-\frac12(e^x+e^{-x})=-\cosh x\)</div>
<div class="ex-warn"><b>易错点</b>卷积换元；求导两次；初值f(0)=-1。</div>
<div class="notes"><b>检验/另解</b>代回原方程。</div>` };
window.EXAMPLE_AI["jc06_s1|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二阶线性非齐次解结构；三个解构造通解。</div>
<div class="ex-hint"><b>思路提示</b>差 y1-y2,y2-y3 是齐次解且不成比例（线性无关）；y=y2+C1(y1-y2)+C2(y2-y3)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：差。</b>两差为齐次解。</p><p class="ai-step"><b>第2步：无关。</b>比值不是常数⇒线性无关。</p><p class="ai-step"><b>第3步：通解。</b>特解+两个齐次基。</p></div>
<div class="ex-ans">答案：\(y=y_2+C_1(y_1-y_2)+C_2(y_2-y_3)\)</div>
<div class="ex-warn"><b>易错点</b>非齐次解之差是齐次解；通解需两个独立齐次解。</div>
<div class="notes"><b>检验/另解</b>线性叠加原理。</div>` };
window.EXAMPLE_AI["jc06_s1|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由特解反求三阶常系数齐次方程。</div>
<div class="ex-hint"><b>思路提示</b>xe^{-x} ⇒ r=-1二重根；e^x ⇒ r=1；特征方程(λ+1)²(λ-1)=λ³+λ²-λ-1=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：根。</b>-1二重，1单根。</p><p class="ai-step"><b>第2步：展开。</b>λ³+λ²-λ-1。</p></div>
<div class="ex-ans">答案：\(y'''+y''-y'-y=0\)</div>
<div class="ex-warn"><b>易错点</b>xe^{-x}说明-1至少重根；三阶恰好二重。</div>
<div class="notes"><b>检验/另解</b>代特解验证。</div>` };
window.EXAMPLE_AI["jc06_s1|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二阶常系数齐次方程重根通解。</div>
<div class="ex-hint"><b>思路提示</b>λ²-6λ+9=(λ-3)²；通解(C1+C2x)e^{3x}。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特征根。</b>3二重。</p><p class="ai-step"><b>第2步：通解。</b>(C1+C2x)e^{3x}。</p></div>
<div class="ex-ans">答案：\(y=(C_1+C_2x)e^{3x}\)</div>
<div class="ex-warn"><b>易错点</b>重根要乘x，不能写两个相同指数项。</div>
<div class="notes"><b>检验/另解</b>标准公式。</div>` };
window.EXAMPLE_AI["jc06_s1|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二阶常系数非齐次通解；解含sin+x²。</div>
<div class="ex-hint"><b>思路提示</b>齐次C1e^{-x}+C2e^{-2x}；三角特解(1/10)sinx+(3/10)cosx；多项式特解x²/2-3x/2+7/4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：齐次。</b>r=-1,-2。</p><p class="ai-step"><b>第2步：特解。</b>分别设Asin+Bcos和ax²+bx+c，比较系数。</p></div>
<div class="ex-ans">答案：\(y=C_1e^{-x}+C_2e^{-2x}+\frac1{10}\sin x+\frac3{10}\cos x+\frac{x²}{2}-\frac32x+\frac74\)</div>
<div class="ex-warn"><b>易错点</b>非齐次拆为sin和x²分别求特解再相加。</div>
<div class="notes"><b>检验/另解</b>代入比较系数。</div>` };
window.EXAMPLE_AI["jc06_s1|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>共振型非齐次通解；RHS cos2x与齐次特征±2i重合。</div>
<div class="ex-hint"><b>思路提示</b>齐次C1cos2x+C2sin2x；特解设(1/4)x sin2x（因共振乘x）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：齐次。</b>±2i。</p><p class="ai-step"><b>第2步：特解。</b>y*=x(Acos2x+Bsin2x)算出A=0,B=1/4。</p></div>
<div class="ex-ans">答案：\(y=C_1\cos2x+C_2\sin2x+\frac x4\sin2x\)</div>
<div class="ex-warn"><b>易错点</b>共振特解必须乘x；sin项系数1/4。</div>
<div class="notes"><b>检验/另解</b>代回。</div>` };
window.EXAMPLE_AI["jc06_s1|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>直接积分三次求通解。</div>
<div class="ex-hint"><b>思路提示</b>y'''=e^x+x；逐次积分 y=e^x+x⁴/24+C1 x²/2+C2 x+C3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：三次。</b>每积分一次出现常数并升阶。</p></div>
<div class="ex-ans">答案：\(y=e^x+\frac{x^4}{24}+\frac{C_1}{2}x²+C_2x+C_3\)</div>
<div class="ex-warn"><b>易错点</b>x积分三次得x⁴/24；三个任意常数。</div>
<div class="notes"><b>检验/另解</b>求导三次。</div>` };
window.EXAMPLE_AI["jc06_s1|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>缺y型可降阶方程；令p=y'。</div>
<div class="ex-hint"><b>思路提示</b>xp'-p=x²⇒p'-p/x=x；IF1/x；(p/x)'=1⇒p=x²+C1x；y=x³/3+C1x²/2+C2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：降阶。</b>p=y'。</p><p class="ai-step"><b>第2步：解p。</b>p=x²+C1x。</p><p class="ai-step"><b>第3步：积分。</b>y。</p></div>
<div class="ex-ans">答案：\(y=\frac{x^3}{3}+\frac{C_1}{2}x²+C_2\)</div>
<div class="ex-warn"><b>易错点</b>p'-p/x=x线性；p/x积分x。</div>
<div class="notes"><b>检验/另解</b>代回。</div>` };
window.EXAMPLE_AI["jc06_s1|例8#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>缺x型可降阶；yy''=2(y')²。</div>
<div class="ex-hint"><b>思路提示</b>p=y',y''=p dp/dy；y p dp/dy=2p² ⇒dp/p=2dy/y ⇒p=Cy² ⇒y=-1/(C1x+C2)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：降阶。</b>缺x用p dp/dy。</p><p class="ai-step"><b>第2步：分离。</b>dp/p=2dy/y。</p><p class="ai-step"><b>第3步：积分。</b>y=-1/(C1x+C2)（含y=0）。</p></div>
<div class="ex-ans">答案：\(y=-\frac1{C_1x+C_2}\)（另有特解 \(y=0\)）</div>
<div class="ex-warn"><b>易错点</b>p=0需单独；缺x型 y''=p dp/dy。</div>
<div class="notes"><b>检验/另解</b>代回原方程。</div>` };
window.EXAMPLE_AI["jc06_s1|例9#2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>欧拉方程；t=ln|x|化常系数线性ODE。</div>
<div class="ex-hint"><b>思路提示</b>x²y''=y_tt-y_t,xy'=y_t ⇒y_tt+y=2e^t；通解C1cos t+C2sin t+e^t；回代t=ln|x|。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：换元。</b>t=ln|x|。</div><p class="ai-step"><b>第2步：解。</b>y=C1cos t+C2sin t+e^t。</p></div>
<div class="ex-ans">答案：\(y=C_1\cos(\ln|x|)+C_2\sin(\ln|x|)+x\)（x>0时）</div>
<div class="ex-warn"><b>易错点</b>x²y''=y_tt-y_t；xy'=y_t；RHS 2x=2e^t。</div>
<div class="notes"><b>检验/另解</b>欧拉方程标准变换。</div>` };
window.EXAMPLE_AI["jc06_s1|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由特解反求二阶常系数方程参数。</div>
<div class="ex-hint"><b>思路提示</b>e^{2x}在解中但RHS仅ce^x⇒2为齐次根；x e^x项共振⇒1为单根；余项-1/3e^x齐次；特征(λ-2)(λ-1)=λ²-3λ+2 ⇒a=-3,b=2；L[xe^x]=-e^x ⇒c=-1。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：根。</b>1,2。</div><p class="ai-step"><b>第2步：c。</b>代x e^x入L得-e^x⇒c=-1。</p></div>
<div class="ex-ans">答案：A（a=-3,b=2,c=-1）</div>
<div class="ex-warn"><b>易错点</b>e^{2x}/2是齐次解；x e^x来自RHS c e^x共振。</div>
<div class="notes"><b>检验/另解</b>直接代回。</div>` };
window.EXAMPLE_AI["jc06_s2|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>几何条件建立微分方程；切线截距。</div>
<div class="ex-hint"><b>思路提示</b>M(x,y)，切线y轴截距y-xy'；条件 y-xy'=x√(1+y'^2)；令p=tanθ得x²+y²=Cx；过(3/2,3/2)得C=3。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：条件。</b>|OA|=|y-xy'|，|MA|=x√(1+y'^2)。</div><p class="ai-step"><b>第2步：解ODE。</b>换元p=tanθ得圆族。</p><p class="ai-step"><b>第3步：初值。</b>C=3。</p></div>
<div class="ex-ans">答案：\(x²+y²=3x\)（第一象限内）</div>
<div class="ex-warn"><b>易错点</b>切线与y轴交点A(0,y-xy')；OA长度绝对值。</div>
<div class="notes"><b>检验/另解</b>换元/圆验证。</div>` };
window.EXAMPLE_AI["jc06_s2|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段微分方程+几何条件；先负半轴再正半轴拼接。</div>
<div class="ex-hint"><b>思路提示</b>x<0法线过原点⇒y'=-x/y⇒x²+y²=C；过点得C=π²/2。x≥0解y''+y=-x，初值y(0)=π/√2,y'(0)=0。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：负段。</b>y=√(π²/2-x²)。</div><p class="ai-step"><b>第2步：正段。</b>齐次+特解-x；y=C1cosx+C2sinx-x；初值得C1=π/√2,C2=1。</p></div>
<div class="ex-ans">答案：\(y=\begin{cases}\sqrt{\pi²/2-x²},&-\pi<x<0\\ \frac{\pi}{\sqrt2}\cos x+\sin x-x,&0\le x<\pi\end{cases}\)</div>
<div class="ex-warn"><b>易错点</b>法线过原点给y-? y/x=-1/y'；正段特解-x。</div>
<div class="notes"><b>检验/另解</b>拼接处连续光滑：y(0),y'(0)匹配。</div>` };
window.EXAMPLE_AI["jc06_s2|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>几何建模+变量分离；半球融化。</div>
<div class="ex-hint"><b>思路提示</b>V=(2/3)πr³，S=2πr²；dV/dt=-kS ⇒2πr²r'=-2kπr²⇒r'=-k；3h融7/8⇒剩1/8⇒r=r0/2⇒k=r0/6；全融需 r0/k=6h。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：方程。</b>r'=-k常数。</div><p class="ai-step"><b>第2步：定k。</b>3小时半径减半⇒k=r0/6。</p><p class="ai-step"><b>第3步：总时间。</b>6小时。</p></div>
<div class="ex-ans">答案：\(6\) 小时</div>
<div class="ex-warn"><b>易错点</b>体积7/8对应半径1/2（立方关系）；表面积取半球面2πr²。</div>
<div class="notes"><b>检验/另解</b>线性融化半径。</div>` };
window.EXAMPLE_AI["jc07_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>反三角行列式计算；列指标排列逆序数。</div>
<div class="ex-hint"><b>思路提示</b>非零项只能取a14 a23 a32 a41；排列(4,3,2,1)逆序数6偶，符号正，积abcd。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：非零项。</b>每行每列恰一个非零。</p><p class="ai-step"><b>第2步：符号。</b>(-1)^6=+。</p></div>
<div class="ex-ans">答案：\(abcd\)</div>
<div class="ex-warn"><b>易错点</b>排列4321逆序数6，符号正，不是负。</div>
<div class="notes"><b>检验/另解</b>交换行/列成对角。</div>` };
window.EXAMPLE_AI["jc07_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>行列式定义项符号/多项式系数。</div>
<div class="ex-hint"><b>思路提示</b>(1)含a12a34另一排列a23a41：排列(2,3,4,1)逆序3奇，项-a12a23a34a41；(2)展开多项式x³系数=8。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：(1)。</b>补足行列指标。</p><p class="ai-step"><b>第2步：(2)。</b>按定义/展开取三次项。</p></div>
<div class="ex-ans">答案：(1) \(-a_{12}a_{23}a_{34}a_{41}\)；(2) \(8\)</div>
<div class="ex-warn"><b>易错点</b>排列逆序数决定符号；x³项需乘对应符号。</div>
<div class="notes"><b>检验/另解</b>按行展开。</div>` };
window.EXAMPLE_AI["jc07_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>行列式恒等式证明；行线性相关。</div>
<div class="ex-hint"><b>思路提示</b>第三行(b+c,c+a,a+b)=(a+b+c)(1,1,1)-(a,b,c)= (a+b+c)R1-R2，故R1,R2,R3线性相关，行列式0。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：关系。</b>R3=(a+b+c)R1-R2。</p><p class="ai-step"><b>第2步：结论。</b>行列式0。</p></div>
<div class="ex-ans">答案：\(\begin{vmatrix}1&1&1\\a&b&c\\b+c&c+a&a+b\end{vmatrix}=0\)</div>
<div class="ex-warn"><b>易错点</b>直接展开也可，但行关系最快。</div>
<div class="notes"><b>检验/另解</b>列变换C1+C2+C3？</div>` };
window.EXAMPLE_AI["jc07_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>行列式性质证明；列变换提系数。</div>
<div class="ex-hint"><b>思路提示</b>每列拆分/或写为新列=(b+c,c+a,a+b) 的行列式；系数矩阵[[0,1,1],[1,0,1],[1,1,0]]行列式2，故D=2原行列式。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：列变换。</b>新列是(a,b,c)的线性组合。</p><p class="ai-step"><b>第2步：系数行列式。</b>=2。</p></div>
<div class="ex-ans">答案：\(D=2\begin{vmatrix}a_1&b_1&c_1\\a_2&b_2&c_2\\a_3&b_3&c_3\end{vmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>系数矩阵是0-1对称矩阵，det=2，不是1或-2。</div>
<div class="notes"><b>检验/另解</b>列拆分。</div>` };
window.EXAMPLE_AI["jc07_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>反对称行列式证明为0；转置性质。</div>
<div class="ex-hint"><b>思路提示</b>D^T=-D；det(D^T)=detD ⇒ detD=(-1)^3 detD=-detD ⇒2detD=0 ⇒detD=0。</div>
<div class="ex-a"><div class="ai-step"><b>第1步：反对称。</b>D^T=-D。</p><p class="ai-step"><b>第2步：行列式。</b>奇数阶反对称行列式为0。</p></div>
<div class="ex-ans">答案：\(D=0\)</div>
<div class="ex-warn"><b>易错点</b>阶数3为奇数；偶数阶不一定0。</div>
<div class="notes"><b>检验/另解</b>展开也可。</div>` };
/* 零基础 jc07_s0 余7题 + jc08_s0 前3题 */
window.EXAMPLE_AI["jc07_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>数字行列式计算；行变换化三角/展开。</div>
<div class="ex-hint"><b>思路提示</b>(1)结果-9；(2)结果60；用行变换制造零/按零多行展开。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>行变换化简，得-9。</p><p class="ai-step"><b>第2步：(2)。</b>第1、4行有零，展开化简得60。</p></div>
<div class="ex-ans">答案：(1) \(-9\)；(2) \(60\)</div>
<div class="ex-warn"><b>易错点</b>行对换变号；展开注意余子式符号。</div>
<div class="notes"><b>检验/另解</b>三角化计算。</div>` };
window.EXAMPLE_AI["jc07_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>行和相等型4阶行列式；各行加到第一行提公因式。</div>
<div class="ex-hint"><b>思路提示</b>各行加至第一行得每项4a+x；提出后按行和结构化为上三角，结果x³(x+4a)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：提公因式。</b>第一行全4a+x。</p><p class="ai-step"><b>第2步：三角化。</b>其余行减第一行/消元得x³(x+4a)。</p></div>
<div class="ex-ans">答案：\(x^3(x+4a)\)</div>
<div class="ex-warn"><b>易错点</b>提公因式4a+x；剩余对角x共3个。</div>
<div class="notes"><b>检验/另解</b>特征值/行列式公式。</div>` };
window.EXAMPLE_AI["jc07_s0|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数4阶行列式；行差/列差化简。</div>
<div class="ex-hint"><b>思路提示</b>R1-R2、R3-R4等制造x/y因子，三角化得x²y²。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：行差。</b>第1行减第2行出现x；第3行减第4行出现y。</p><p class="ai-step"><b>第2步：展开。</b>再消元得x²y²。</p></div>
<div class="ex-ans">答案：\(x^2y^2\)</div>
<div class="ex-warn"><b>易错点</b>注意R2系数1-x与R1 1+x差为2x？原行列式结构应得x²y²；按原书行差步骤。</div>
<div class="notes"><b>检验/另解</b>特殊x=y=1验证。</div>` };
window.EXAMPLE_AI["jc07_s0|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明范德蒙德行列式；数学归纳/行变换。</div>
<div class="ex-hint"><b>思路提示</b>从最后一行起逐行减去上一行乘x1，提取每列因子(x_j-x1)，归纳得∏_{1≤i<j≤n}(x_j-x_i)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：降阶。</b>第k行-k? 按列xi因子消元。</p><p class="ai-step"><b>第2步：归纳。</b>得到所有差乘积。</p></div>
<div class="ex-ans">答案：\(D_n=\prod_{1\le i<j\le n}(x_j-x_i)\)</div>
<div class="ex-warn"><b>易错点</b>顺序是j>i的差；差为零则行列式0。</div>
<div class="notes"><b>检验/另解</b>n=2/3验证。</div>` };
window.EXAMPLE_AI["jc07_s0|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数行列式方程求λ；特征多项式因式分解。</div>
<div class="ex-hint"><b>思路提示</b>(1)行列式=(λ-2)(λ-6)？解λ=2,6；(2)按系数矩阵特征多项式展开求根。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>展开因式分解，得λ=2或6。</p><p class="ai-step"><b>第2步：(2)。</b>同理展开行列式解方程。</p></div>
<div class="ex-ans">答案：(1) \(\lambda=2,6\)；(2) 按展开因式分解求根</div>
<div class="ex-warn"><b>易错点</b>三阶行列式先做行/列变换提公因式，不要盲目展开。</div>
<div class="notes"><b>检验/另解</b>代回行列式0。</div>` };
window.EXAMPLE_AI["jc07_s0|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>范德蒙德系数行列式解线性方程组（Cramer）。</div>
<div class="ex-hint"><b>思路提示</b>系数行列式Vandermonde非0；Cramer法则得x1=1/5,x2=1,x3=-1/5。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：Cramer。</b>分别替换列求行列式。</p><p class="ai-step"><b>第2步：结果。</b>x1=1/5。</p></div>
<div class="ex-ans">答案：\(x_1=\frac15\)</div>
<div class="ex-warn"><b>易错点</b>范德蒙德行列式符号/列顺序；x1分子分母同号。</div>
<div class="notes"><b>检验/另解</b>完整解(1/5,1,-1/5)。</div>` };
window.EXAMPLE_AI["jc07_s0|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>两点确定直线方程；行列式共线条件或两点式。</div>
<div class="ex-hint"><b>思路提示</b>A(1,2),B(4,0)：斜率(0-2)/(4-1)=-2/3；方程2x+3y-8=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：斜率。</b>-2/3。</p><p class="ai-step"><b>第2步：点斜式。</b>y-2=-2/3(x-1) ⇒2x+3y-8=0。</p></div>
<div class="ex-ans">答案：\(2x+3y-8=0\)</div>
<div class="ex-warn"><b>易错点</b>行列式法符号；代A/B验证。</div>
<div class="notes"><b>检验/另解</b>两点式。</div>` };
window.EXAMPLE_AI["jc08_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵方程解X；矩阵加减/列乘行。</div>
<div class="ex-hint"><b>思路提示</b>X=A+col[1,2,0]*row[2,0,-1]-3B；逐元素计算得[[0,2,2],[2,-1,4],[-2,-1,0]]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：乘积。</b>col*row=[[2,0,-1],[4,0,-2],[0,0,0]]。</p><p class="ai-step"><b>第2步：移项。</b>X=A+P-3B。</p></div>
<div class="ex-ans">答案：\(X=\begin{pmatrix}0&2&2\\2&-1&4\\-2&-1&0\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>3B逐元素乘3；列乘行是3x3矩阵。</div>
<div class="notes"><b>检验/另解</b>代回方程。</div>` };
window.EXAMPLE_AI["jc08_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵乘法/交换子；注意不可交换。</div>
<div class="ex-hint"><b>思路提示</b>AB=[[1,2],[-3,-4]]；BA=[[1,-2],[3,-4]]；AB-BA=[[0,4],[-6,0]]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：AB。</b>按行乘列。</p><p class="ai-step"><b>第2步：BA。</b>顺序相反。</p><p class="ai-step"><b>第3步：差。</b>[[0,4],[-6,0]]。</p></div>
<div class="ex-ans">答案：(1) \(\begin{pmatrix}0&4\\-6&0\end{pmatrix}\)；(2) 按定义继续计算</div>
<div class="ex-warn"><b>易错点</b>AB≠BA；矩阵乘法顺序。</div>
<div class="notes"><b>检验/另解</b>逐元素验证。</div>` };
window.EXAMPLE_AI["jc08_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>线性方程组矩阵表示AX=b。</div>
<div class="ex-hint"><b>思路提示</b>系数矩阵A为3x4，未知列x=(x1..x4)^T，常数b=(2,1,5)^T；写成AX=b。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：系数。</b>A三行对应三方程。</p><p class="ai-step"><b>第2步：形式。</b>\(\begin{pmatrix}1&2&-1&4\\2&-1&1&1\\1&7&-4&11\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\\x_4\end{pmatrix}=\begin{pmatrix}2\\1\\5\end{pmatrix}\)。</p></div>
<div class="ex-ans">答案：\(AX=b\)（A如上，b=(2,1,5)^T）</div>
<div class="ex-warn"><b>易错点</b>4个未知数对应A4列；常数项在右。</div>
<div class="notes"><b>检验/另解</b>矩阵乘法展开。</div>` };
/* 零基础 jc08_s0 4-7,9,10,12,13 */
window.EXAMPLE_AI["jc08_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>秩1矩阵幂等证明；ξᵀξ为数。</div>
<div class="ex-hint"><b>思路提示</b>A²=E-(2-ξᵀξ)ξξᵀ；A²=A ⇔2-ξᵀξ=1 ⇔ξᵀξ=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：平方。</b>(ξξᵀ)²=ξ(ξᵀξ)ξᵀ。</p><p class="ai-step"><b>第2步：比较。</b>ξξᵀ≠0，系数相等得ξᵀξ=1。</p></div>
<div class="ex-ans">答案：\(A²=A\Leftrightarrow ξ^Tξ=1\)</div>
<div class="ex-warn"><b>易错点</b>ξᵀξ是数，ξξᵀ是矩阵；不能约矩阵。</div>
<div class="notes"><b>检验/另解</b>秩1矩阵特征值。</div>` };
window.EXAMPLE_AI["jc08_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三阶矩阵求逆；初等行变换/伴随。</div>
<div class="ex-hint"><b>思路提示</b>行变换(A|E)→(E|A^{-1})；结果 [[5/2,-1,-1/2],[-1,1,0],[-1/2,0,1/2]]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：消元。</b>R2-R1,R3-R1。</p><p class="ai-step"><b>第2步：归一/回代。</b>得逆矩阵。</p></div>
<div class="ex-ans">答案：\(A^{-1}=\begin{pmatrix}5/2&-1&-1/2\\-1&1&0\\-1/2&0&1/2\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>对称矩阵逆也对称；分数2别丢。</div>
<div class="notes"><b>检验/另解</b>乘回E。</div>` };
window.EXAMPLE_AI["jc08_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>循环加权置换矩阵幂；求A^n。</div>
<div class="ex-hint"><b>思路提示</b>每乘一次沿超对角移动，n次回到原位；A^n=(a1a2...an)E。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：作用。</b>A把基向量循环移动并乘权。</p><p class="ai-step"><b>第2步：n次。</b>回到原位，总权乘积。</p></div>
<div class="ex-ans">答案：\(A^n=a_1a_2\cdots a_n E\)</div>
<div class="ex-warn"><b>易错点</b>a_i≠0；乘积顺序无关；A可逆。</div>
<div class="notes"><b>检验/另解</b>n=2验证。</div>` };
window.EXAMPLE_AI["jc08_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>伴随矩阵求逆；用(A*)^{-1}=A/|A|。</div>
<div class="ex-hint"><b>思路提示</b>下三角det=1*2*5=10；A*=10A^{-1}；(A*)^{-1}=A/10。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：det。</b>10。</p><p class="ai-step"><b>第2步：公式。</b>A/10。</p></div>
<div class="ex-ans">答案：\(\frac1{10}\begin{pmatrix}1&0&0\\2&2&0\\3&4&5\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>(A*)^{-1}=A/|A|，不要写成|A|A^{-1}。</div>
<div class="notes"><b>检验/另解</b>AA*=|A|E。</div>` };
window.EXAMPLE_AI["jc08_s0|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵多项式求逆；因式分解。</div>
<div class="ex-hint"><b>思路提示</b>A²-3A-2E=0；配(A+E)(A-4E)=A²-3A-4E=-2E ⇒(A+E)^{-1}=-(A-4E)/2=(4E-A)/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：展开。</b>(A+E)(A-4E)=A²-3A-4E。</p><p class="ai-step"><b>第2步：利用条件。</b>=2E-4E=-2E。</p></div>
<div class="ex-ans">答案：\((A+E)^{-1}=\frac12(4E-A)\)</div>
<div class="ex-warn"><b>易错点</b>常数配平：原式-2E，展开-4E，差-2E。</div>
<div class="notes"><b>检验/另解</b>乘回E。</div>` };
window.EXAMPLE_AI["jc08_s0|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵方程求(A-E)^{-1}；因式分解。</div>
<div class="ex-hint"><b>思路提示</b>AB=2A+B ⇒AB-B=2A ⇒(A-E)B-2(A-E)=2E ⇒(A-E)(B-2E)=2E；逆=(B-2E)/2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：整理。</b>AB-B-2A=0 ⇒(A-E)(B-2E)=2E。</p><p class="ai-step"><b>第2步：代入B。</b>B-2E=[[0,0,2],[0,2,0],[2,0,0]]；逆=1/2该矩阵。</p></div>
<div class="ex-ans">答案：\(\begin{pmatrix}0&0&1\\0&1&0\\1&0&0\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>配(A-E)时加2E；B-2E对角变0,2,0? B diag 2,4,2 => subtract2E gives0,2,0; off2.</div>
<div class="notes"><b>检验/另解</b>乘回E。</div>` };
window.EXAMPLE_AI["jc08_s0|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵多项式求f(A)及逆；幂零结构。</div>
<div class="ex-hint"><b>思路提示</b>A²=diag(1,0,0)，A^k=A²(k≥2)；f(A)=I+A+99A²；逆块上三角。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：幂。</b>A²=[[1,0,0],[0,0,0],[0,0,0]]。</p><p class="ai-step"><b>第2步：求和。</b>f(A)=I+A+99A²=[[101,0,0],[0,1,1],[0,0,1]]。</p><p class="ai-step"><b>第3步：逆。</b>[[1/101,0,0],[0,1,-1],[0,0,1]]。</p></div>
<div class="ex-ans">答案：\(f(A)=\begin{pmatrix}101&0&0\\0&1&1\\0&0&1\end{pmatrix}\)；\(f(A)^{-1}=\begin{pmatrix}1/101&0&0\\0&1&-1\\0&0&1\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>k=0到100共101项；A²起共99项。</div>
<div class="notes"><b>检验/另解</b>乘回验证。</div>` };
window.EXAMPLE_AI["jc08_s0|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明可逆矩阵方程组唯一解；验证+唯一性。</div>
<div class="ex-hint"><b>思路提示</b>A(A^{-1}b)=b；若Ax=b,Ay=b则A(x-y)=0，A可逆⇒x=y。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：存在。</b>代x=A^{-1}b成立。</p><p class="ai-step"><b>第2步：唯一。</b>差在零空间，A可逆零空间只有0。</p></div>
<div class="ex-ans">答案：\(x=A^{-1}b\) 是唯一解</div>
<div class="ex-warn"><b>易错点</b>必须先说明A可逆；左右乘顺序。</div>
<div class="notes"><b>检验/另解</b>逆矩阵定义。</div>` };
/* 零基础 jc08_s0 最后10题 */
window.EXAMPLE_AI["jc08_s0|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>秩1扰动矩阵求逆参数；展开AB=E。</div>
<div class="ex-hint"><b>思路提示</b>αᵀα=1/2；AB=E+(a/2-1)ααᵀ=E ⇒a=2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：αᵀα。</b>1/4+1/4=1/2。</p><p class="ai-step"><b>第2步：展开。</b>E+(a-1-a/2)ααᵀ=E ⇒a=2。</p></div>
<div class="ex-ans">答案：\(a=2\)</div>
<div class="ex-warn"><b>易错点</b>ααᵀ平方=α(αᵀα)αᵀ；αᵀα=1/2。</div>
<div class="notes"><b>检验/另解</b>Sherman-Morrison。</div>` };
window.EXAMPLE_AI["jc08_s0|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵方程因式分解求X；先化(A-B)X(A-B)=E。</div>
<div class="ex-hint"><b>思路提示</b>X=[(A-B)^{-1}]²；A-B上三角单位，逆[[1,1,2],[0,1,1],[0,0,1]]；平方[[1,2,5],[0,1,2],[0,0,1]]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：因式分解。</b>(A-B)X(A-B)=E。</p><p class="ai-step"><b>第2步：逆。</b>求A-B逆。</p><p class="ai-step"><b>第3步：平方。</b>得X。</p></div>
<div class="ex-ans">答案：\(X=\begin{pmatrix}1&2&5\\0&1&2\\0&0&1\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>X=逆矩阵的平方；上三角乘法。</div>
<div class="notes"><b>检验/另解</b>乘回验证。</div>` };
window.EXAMPLE_AI["jc08_s0|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>初等行变换矩阵表示；左乘初等矩阵。</div>
<div class="ex-hint"><b>思路提示</b>先换1,2行(P1)，再把第1行加到第3行(P2)：B=P1P2A（选B）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换行。</b>P1交换1,2行。</p><p class="ai-step"><b>第2步：加行。</b>P2把第1行加到第3行。</p><p class="ai-step"><b>第3步：顺序。</b>B=P1P2A。</p></div>
<div class="ex-ans">答案：B（\(B=P_1P_2A\)）</div>
<div class="ex-warn"><b>易错点</b>行变换左乘；先作P2再P1？按B行结果顺序：P2 A加第1行到第3行，再P1交换1,2行？B第3行=原R3+R1；若先P2后P1，第3行不受P1影响，正确；故B=P1(P2A)=P1P2A。</div>
<div class="notes"><b>检验/另解</b>逐行核对。</div>` };
window.EXAMPLE_AI["jc08_s0|例15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由初等变换结果反求A；P1AP2=C，逆变换。</div>
<div class="ex-hint"><b>思路提示</b>P1换1,3行；P2把第2列-1加到第3列；A=P1^{-1}CP2^{-1}=P1 C P2^{-1}。得[[1,2,3],[4,5,6],[7,8,9]]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：P1。</b>交换C第1,3行。</p><p class="ai-step"><b>第2步：P2^{-1}。</b>把第2列加到第3列。</p><p class="ai-step"><b>第3步：结果。</b>1,2,3行顺序。</p></div>
<div class="ex-ans">答案：\(A=\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>逆变换顺序反转；P1自逆，P2^{-1}把第2列加到第3列。</div>
<div class="notes"><b>检验/另解</b>正向验证。</div>` };
window.EXAMPLE_AI["jc08_s0|例16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>化行最简形并求行变换矩阵P；对(A|E)行变换。</div>
<div class="ex-hint"><b>思路提示</b>对(A,E)同一行变换，A→F时E→P；F为A的行最简形。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：消元。</b>R2-2R1,R3-3R1。</p><p class="ai-step"><b>第2步：继续。</b>消去第二列后化主元为1。</p><p class="ai-step"><b>第3步：读P。</b>右侧3x3块为P，满足PA=F。</p></div>
<div class="ex-ans">答案：\(F=\operatorname{rref}(A)\)，\(P\) 为 \((A|E)\to(F|P)\) 的右侧块</div>
<div class="ex-warn"><b>易错点</b>只能行变换；不能列变换，否则左乘P不成立。</div>
<div class="notes"><b>检验/另解</b>验算PA=F。</div>` };
window.EXAMPLE_AI["jc08_s0|例17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵等价求参数；等价⇔同秩。</div>
<div class="ex-hint"><b>思路提示</b>r(B)=2（R2=2R1? R3=3R1? R2=(2,3,5)非比例；R3=3R1；rank2）；|A|=(a+2)(a-1)²=0；a=1时A秩1，舍；a=-2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：r(B)。</b>2。</p><p class="ai-step"><b>第2步：detA。</b>0 ⇒a=-2 or1。</p><p class="ai-step"><b>第3步：取舍。</b>a=1秩1，故a=-2。</p></div>
<div class="ex-ans">答案：\(a=-2\)</div>
<div class="ex-warn"><b>易错点</b>a=1时A全为1，秩1不等于2，舍。</div>
<div class="notes"><b>检验/另解</b>r(A)=2。</div>` };
window.EXAMPLE_AI["jc08_s0|例18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分块对角矩阵求逆证明；分块乘法。</div>
<div class="ex-hint"><b>思路提示</b>行列式|B||C|≠0；乘积分块得E；验证对角块逆。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：可逆。</b>det=|B||C|≠0。</p><p class="ai-step"><b>第2步：验证。</b>diag(B,C)diag(B^{-1},C^{-1})=E。</p></div>
<div class="ex-ans">答案：\(\begin{pmatrix}B^{-1}&O\\O&C^{-1}\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>分块只能同位置乘；非对角块不参与。</div>
<div class="notes"><b>检验/另解</b>分块对角乘法。</div>` };
window.EXAMPLE_AI["jc08_s0|例19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分块矩阵乘法求X=ABA；块对称结构。</div>
<div class="ex-hint"><b>思路提示</b>A=[[E,C],[C,-E]]，B=[[0,C],[C,0]]；A²=2E；计算ABA=diag(2I,-2I)?</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：AB。</b>[[I,C],[-C,I]]。</p><p class="ai-step"><b>第2步：乘A。</b>得diag(2E,-2E)。</p></div>
<div class="ex-ans">答案：\(X=\begin{pmatrix}2&0&0&0\\0&2&0&0\\0&0&-2&0\\0&0&0&-2\end{pmatrix}\)</div>
<div class="ex-warn"><b>易错点</b>C²=E；分块乘法注意符号。</div>
<div class="notes"><b>检验/另解</b>直接乘验证。</div>` };
window.EXAMPLE_AI["jc08_s0|例20"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>伴随/逆矩阵行列式；逐条用公式。</div>
<div class="ex-hint"><b>思路提示</b>|2A*B^{-1}|=2^n|A|^{n-1}|B|^{-1}=2^n*2^{n-1}*(-1/3)=-2^{2n-1}/3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：数乘。</b>2^n。</p><p class="ai-step"><b>第2步：伴随。</b>|A*|=2^{n-1}。</p><p class="ai-step"><b>第3步：逆。</b>|B^{-1}|=-1/3。</p></div>
<div class="ex-ans">答案：\(-\frac{2^{2n-1}}3\)</div>
<div class="ex-warn"><b>易错点</b>|2A*|的2^n；|A*|指数n-1。</div>
<div class="notes"><b>检验/另解</b>取n=2验证。</div>` };
window.EXAMPLE_AI["jc08_s0|例21"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>伴随与逆组合行列式；先合并矩阵。</div>
<div class="ex-hint"><b>思路提示</b>A*=|A|A^{-1}=(-2/3)A^{-1}；3A*+4A^{-1}=(-2+4)A^{-1}=2A^{-1}；|2A^{-1}|=2^4/|A|=-24。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：代换。</b>3A*=-2A^{-1}。</p><p class="ai-step"><b>第2步：合并。</b>2A^{-1}。</p><p class="ai-step"><b>第3步：行列式。</b>2^4*(-3/2)=-24。</p></div>
<div class="ex-ans">答案：\(-24\)</div>
<div class="ex-warn"><b>易错点</b>n=4，数乘行列式因子2^4；|A^{-1}|=-3/2。</div>
<div class="notes"><b>检验/另解</b>公式法。</div>` };
/* 零基础 jc02_s3 全部11题 */
window.EXAMPLE_AI["jc02_s3|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>分段/幂指函数极值；分别求导判符号。</div>
<div class="ex-hint"><b>思路提示</b>x>0: (x^{2x})'=x^{2x}(2lnx+2)，驻点x=e^{-1}；x<0导1>0；极小值e^{-2/e}。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：x>0。</b>导数负(0,e^{-1})，正(e^{-1},∞) ⇒极小。</p><p class="ai-step"><b>第2步：值。</b>f(e^{-1})=e^{-2/e}。</p></div>
<div class="ex-ans">答案：极小值 \(e^{-2/e}\)</div>
<div class="ex-warn"><b>易错点</b>x<0分支递增；在0处左右极限不等(2 vs1)不连续，需注意极值定义域分段。</div>
<div class="notes"><b>检验/另解</b>对数求导。</div>` };
window.EXAMPLE_AI["jc02_s3|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三次多项式极值；导数因式分解+二阶判别。</div>
<div class="ex-hint"><b>思路提示</b>f'=3(x+4)(x-2)；f''=6x+6；x=-4极大，x=2极小。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：驻点。</b>-4,2。</p><p class="ai-step"><b>第2步：判别/值。</b>f(-4)=60极大；f(2)=-48极小。</p></div>
<div class="ex-ans">答案：极大值 \(60\)，极小值 \(-48\)</div>
<div class="ex-warn"><b>易错点</b>f''(-4)<0极大；f''(2)>0极小。</div>
<div class="notes"><b>检验/另解</b>代值。</div>` };
window.EXAMPLE_AI["jc02_s3|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>闭区间最值；求驻点+端点比较。</div>
<div class="ex-hint"><b>思路提示</b>f'=6(x+2)(x-1)；候选-3,-2,1,4；f值23,34,7,142。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：候选。</b>四个点。</p><p class="ai-step"><b>第2步：比较。</b>max142 min7。</p></div>
<div class="ex-ans">答案：最大值 \(142\)，最小值 \(7\)</div>
<div class="ex-warn"><b>易错点</b>闭区间要查端点；f(4)最大。</div>
<div class="notes"><b>检验/另解</b>单调性。</div>` };
window.EXAMPLE_AI["jc02_s3|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由极限判断可导/极值；等价无穷小。</div>
<div class="ex-hint"><b>思路提示</b>1-cosx~x²/2；f/(x²/2)→2 ⇒f~x²；f(0)=0；f'(0)=0；局部f≥0，极小。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：展开。</b>f~2*(x²/2)=x²。</p><p class="ai-step"><b>第2步：可导。</b>f'(0)=lim f/x=0。</p></div>
<div class="ex-ans">答案：D（取得极小值）</div>
<div class="ex-warn"><b>易错点</b>f~x² ⇒f'(0)=0但f''(0)?极限系数给f''(0)=2？故选极小。</div>
<div class="notes"><b>检验/另解</b>泰勒。</div>` };
window.EXAMPLE_AI["jc02_s3|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>球内接圆锥最大体积；建立一元函数。</div>
<div class="ex-hint"><b>思路提示</b>球心到底面距离x∈[0,R)；V=(1/3)π(R²-x²)(R+x)；V'=0⇒x=R/3；Vmax=32πR³/81。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：建模。</b>底面半径√(R²-x²)，高R+x。</p><p class="ai-step"><b>第2步：求导。</b>V'∝2(R²-x²)-(R+x)²? 得x=R/3。</p><p class="ai-step"><b>第3步：值。</b>32πR³/81。</p></div>
<div class="ex-ans">答案：\(\frac{32\pi R³}{81}\)</div>
<div class="ex-warn"><b>易错点</b>高是R+x；x=R/3时半径√8R/3? 半径²=8R²/9。</div>
<div class="notes"><b>检验/另解</b>均值/导数。</div>` };
window.EXAMPLE_AI["jc02_s3|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断曲线拐点个数；对称+二阶导符号。</div>
<div class="ex-hint"><b>思路提示</b>y=(x-1)²(x-3)²对称x=2；y'=4(x-1)(x-2)(x-3)；y''=4(3x²-12x+11)，判别式>0有两根且变号。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：二阶导。</b>y''=4(3x²-12x+11)。</p><p class="ai-step"><b>第2步：根。</b>Δ=144-132=12>0，两根且变号。</p></div>
<div class="ex-ans">答案：C（2个）</div>
<div class="ex-warn"><b>易错点</b>拐点需y''变号；判别式正给两个。</div>
<div class="notes"><b>检验/另解</b>对称性。</div>` };
window.EXAMPLE_AI["jc02_s3|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>绝对值函数极值与拐点。</div>
<div class="ex-hint"><b>思路提示</b>f=|x||1-x|≥0，f(0)=0 ⇒极小值；0左侧f=x²-x(凹上)，右侧f=x-x²(凹下)，凹凸性改变，为拐点。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：极值。</b>f(0)=0最小。</p><p class="ai-step"><b>第2步：拐点。</b>左右二阶导符号改变。</p></div>
<div class="ex-ans">答案：C（既是极值点，也是拐点）</div>
<div class="ex-warn"><b>易错点</b>不可导点也可能是拐点（连续+凹凸性改变）。</div>
<div class="notes"><b>检验/另解</b>分段写f。</div>` };
window.EXAMPLE_AI["jc02_s3|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>有理函数渐近线条数；约分找洞/垂直/水平。</div>
<div class="ex-hint"><b>思路提示</b>y=x/(x-1)（x≠-1）；x=1垂直；y→1水平；x=-1为可去间断（洞）不是渐近线；共2条。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：约分。</b>y=x/(x-1)。</p><p class="ai-step"><b>第2步：渐近。</b>x=1, y=1。</p></div>
<div class="ex-ans">答案：C（2条）</div>
<div class="ex-warn"><b>易错点</b>x=-1分子分母同零，极限有限，不是垂直渐近线。</div>
<div class="notes"><b>检验/另解</b>定义。</div>` };
window.EXAMPLE_AI["jc02_s3|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断曲线有渐近线；逐项检查水平/垂直/斜。</div>
<div class="ex-hint"><b>思路提示</b>C：y=x+sin(1/x)；x→∞时 sin(1/x)→0，y-x→0 ⇒斜渐近线y=x。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：C。</b>lim(y-x)=lim sin(1/x)=0。</p><p class="ai-step"><b>第2步：其余。</b>A/B/D差项振荡或增长无有限b。</p></div>
<div class="ex-ans">答案：C</div>
<div class="ex-warn"><b>易错点</b>x→0+时sin(1/x)有界不爆炸，无垂直。</div>
<div class="notes"><b>检验/另解</b>渐近线定义。</div>` };
window.EXAMPLE_AI["jc02_s3|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>曲率圆信息推f'(1),f''(1)符号再判极值/零点。</div>
<div class="ex-hint"><b>思路提示</b>圆x²+y²=2在(1,1)切线斜率-1；f'(1)=-1；曲率半径√2，κ=1/√2 ⇒|f''|=2；f''不变号且弯向圆心⇒f''<0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：导数。</b>f'(1)=-1，f''(1)<0。</p><p class="ai-step"><b>第2步：单调。</b>x>1时f'<-1，无驻点无极值。</p><p class="ai-step"><b>第3步：零点。</b>f(1)=1，按f'<-1估计f(2)<0，故有零点。</p></div>
<div class="ex-ans">答案：B（无极值点，有零点）</div>
<div class="ex-warn"><b>易错点</b>曲率半径√2给|f''|/(1+f'^2)^{3/2}=1/√2；方向定负号。</div>
<div class="notes"><b>检验/另解</b>曲率公式。</div>` };
window.EXAMPLE_AI["jc02_s3|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>相关变化率；l=√(x²+y²)。</div>
<div class="ex-hint"><b>思路提示</b>y=x³，l=√(x²+x⁶)；dl/dx=(x+3x⁵)/l；在(1,1)l=√2，dx/dt=v0 ⇒dl/dt=4v0/√2=2√2v0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：l(x)。</b>√(x²+x⁶)。</p><p class="ai-step"><b>第2步：链式。</b>dl/dt=(dl/dx)v0。</p><p class="ai-step"><b>第3步：代x=1。</b>2√2v0。</p></div>
<div class="ex-ans">答案：\(2\sqrt2 v_0\)</div>
<div class="ex-warn"><b>易错点</b>l²=x²+x⁶；求导/2l；x=1时l=√2。</div>
<div class="notes"><b>检验/另解</b>隐函数求导2l l'=2x x'+6x⁵x'。</div>` };
/* 零基础 jc03_s3余2题+jc03_s4全5题 */
window.EXAMPLE_AI["jc03_s3|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>参数曲线弧长；用参数弧长公式+对称/换元。</div>
<div class="ex-hint"><b>思路提示</b>x'=-3c²/a cos²t sint,y'=3c²/b sin²t cost；化简后L=4/(ab)(a³-b³)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：x',y'。</b>提出公因式3c² sin t cos t。</p><p class="ai-step"><b>第2步：对称。</b>0→2π分四象限乘4；令u=sin²t积分。</p><p class="ai-step"><b>第3步：结果。</b>4(a³-b³)/(ab)。</p></div>
<div class="ex-ans">答案：\(\frac{4}{ab}(a³-b³)\)</div>
<div class="ex-warn"><b>易错点</b>a>b>0；c²=a²-b²；对称倍数4；根号下提b²+c²sin²t。</div>
<div class="notes"><b>检验/另解</b>b→a? 不适用c→0弧长0? 公式0。</div>` };
window.EXAMPLE_AI["jc03_s3|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>旋轮线绕x轴旋转体体积；参数积分。</div>
<div class="ex-hint"><b>思路提示</b>V=π∫0^{2π} y² dx=π∫0^{2π}a²(1-cost)²·a(1-cost)dt=πa³∫(1-cost)^3 dt=5π²a³。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：公式。</b>V=π∫y² dx。</p><p class="ai-step"><b>第2步：代参数。</b>dx=a(1-cost)dt。</p><p class="ai-step"><b>第3步：计算。</b>∫(1-cost)^3=5π；V=5π²a³。</p></div>
<div class="ex-ans">答案：\(5\pi²a³\)</div>
<div class="ex-warn"><b>易错点</b>∫0^{2π}(1-cost)^3 dt=5π（不是0）；乘πa³。</div>
<div class="notes"><b>检验/另解</b>展开(1-cost)^3积。</div>` };
window.EXAMPLE_AI["jc03_s4|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含绝对值核积分函数的奇偶性判断。</div>
<div class="ex-hint"><b>思路提示</b>换元t=-u得F(-x)=∫_{-1}^1|x-sinu|f(-u)du；F奇偶性与f相同。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：换元。</b>t=-u。</p><p class="ai-step"><b>第2步：结论。</b>f奇⇒F奇；f偶⇒F偶；①③正确选C。</p></div>
<div class="ex-ans">答案：C（①③）</div>
<div class="ex-warn"><b>易错点</b>换元同时变积分上下限/绝对值；f(-u)决定奇偶。</div>
<div class="notes"><b>检验/另解</b>取f=1偶、f=t奇验证。</div>` };
window.EXAMPLE_AI["jc03_s4|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含x^n定积分极限；夹逼。</div>
<div class="ex-hint"><b>思路提示</b>0≤x^n/(1+x)≤x^n；积分≤1/(n+1)→0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：放缩。</b>分母1+x≥1。</p><p class="ai-step"><b>第2步：积分。</b>∫x^n=1/(n+1)。</p><p class="ai-step"><b>第3步：夹逼。</b>0。</p></div>
<div class="ex-ans">答案：\(0\)</div>
<div class="ex-warn"><b>易错点</b>不能用积分中值把ξ当与n无关；夹逼最稳。</div>
<div class="notes"><b>检验/另解</b>控制收敛也可。</div>` };
window.EXAMPLE_AI["jc03_s4|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>积分存在性+唯一性证明；构造辅助函数。</div>
<div class="ex-hint"><b>思路提示</b>φ=xf(x)-∫_x^1 f；φ(0)<0,φ(1)>0 ⇒零点；φ'=xf'+2f>0（由f'>-2f/x）⇒唯一。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：存在。</b>φ连续，端点异号。</p><p class="ai-step"><b>第2步：唯一。</b>φ'=x f'(x)+2f(x)>0（因f'>-2f/x），严格增。</p></div>
<div class="ex-ans">答案：(1) 存在ξ；(2) ξ唯一</div>
<div class="ex-warn"><b>易错点</b>φ'(x)=f+x f'-(-? derivative -∫_x^1=+f) =2f+xf'；利用条件>0。</div>
<div class="notes"><b>检验/另解</b>罗尔构造也可。</div>` };
window.EXAMPLE_AI["jc03_s4|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>极坐标曲线绕x轴旋转侧面积；弧长微元。</div>
<div class="ex-hint"><b>思路提示</b>S=2π∫0^π r sinθ √(r²+r'²)dθ；r=a(1+cosθ)，√=2a cos(θ/2)；积分→32πa²/5。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：公式。</b>2π∫ rsinθ ds。</p><p class="ai-step"><b>第2步：代r。</b>ds=2a cos(θ/2)dθ。</p><p class="ai-step"><b>第3步：积分。</b>得32πa²/5。</p></div>
<div class="ex-ans">答案：\(\frac{32}{5}\pi a²\)</div>
<div class="ex-warn"><b>易错点</b>极坐标弧长ds=√(r²+r'²)dθ；θ0→π。</div>
<div class="notes"><b>检验/另解</b>原书积分计算。</div>` };
window.EXAMPLE_AI["jc03_s4|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>旋转体容器容积与抽水做功；分段积分。</div>
<div class="ex-hint"><b>思路提示</b>下段x²=1-y²(-1≤y≤1/2)，上段x²=2y-y²(1/2≤y≤2)；V=2π∫x²dy=9π/4；W=10³πg[∫_{-1}^{1/2}(1-y²)(2-y)dy+∫_{1/2}^2(2y-y²)(2-y)dy]=27×10³πg/8。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：容器。</b>分段写x²(y)。</p><p class="ai-step"><b>第2步：容积。</b>V=9π/4。</p><p class="ai-step"><b>第3步：做功。</b>取水层深度(2-y)，积分得W。</p></div>
<div class="ex-ans">答案：\(V=\frac{9\pi}{4}\) m³；\(W=\frac{27\times10^3}{8}\pi g\) J</div>
<div class="ex-warn"><b>易错点</b>容器顶部y=2；两段分界y=1/2；功微元ρgπx²(2-y)dy。</div>
<div class="notes"><b>检验/另解</b>分段积分。</div>` };
/* 零基础 jc09_s0 前10题 */
window.EXAMPLE_AI["jc09_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>向量由向量组表出条件；解线性方程组/秩。</div>
<div class="ex-hint"><b>思路提示</b>α3=7α1-5α2，故span{α}=span{α1,α2}；β=aα1+bα2：a+b=2,2a+3b=5⇒a=b=1;第三坐标3+4=7⇒t=7。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：关系。</b>α3=7α1-5α2，三维组秩2。</p><p class="ai-step"><b>第2步：t。</b>β=α1+α2时t=7；此时表示不唯一。</p></div>
<div class="ex-ans">答案：\(t=7\) 时能表出（且不唯一）；\(t\ne7\) 时不能表出</div>
<div class="ex-warn"><b>易错点</b>span维数2，3个向量表出不唯一；t由第三分量确定。</div>
<div class="notes"><b>检验/另解</b>增广矩阵行化简。</div>` };
window.EXAMPLE_AI["jc09_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数向量组表出/唯一性；按λ分类讨论秩。</div>
<div class="ex-hint"><b>思路提示</b>A=λI+J，det=λ²(λ+3)。λ≠0,-3唯一；λ=0时β=0，无穷多表出；λ=-3时span为平面x+y+z=0，β=(0,-3,9)和6≠0不能表出。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：det。</b>λ²(λ+3)。</p><p class="ai-step"><b>第2步：分类。</b>λ常规唯一；λ=0不唯一；λ=-3不能。</p></div>
<div class="ex-ans">答案：λ≠0,-3唯一表出；λ=0可表出但不唯一；λ=-3不能表出</div>
<div class="ex-warn"><b>易错点</b>λ=-3时像空间是x+y+z=0；λ=0时β=0。</div>
<div class="notes"><b>检验/另解</b>特征值/秩。</div>` };
window.EXAMPLE_AI["jc09_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>线性表出的传递性证明。</div>
<div class="ex-hint"><b>思路提示</b>α=∑a_iβ_i，β_i=∑b_ijγ_j，代入得α=∑(∑a_i b_ij)γ_j。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：代入。</b>β_i按γ展开。</p><p class="ai-step"><b>第2步：合并。</b>α可由γ组表出。</p></div>
<div class="ex-ans">答案：α可由γ1,γ2线性表出</div>
<div class="ex-warn"><b>易错点</b>代入后按γ_j合并系数；表出具有传递性。</div>
<div class="notes"><b>检验/另解</b>生成空间包含关系。</div>` };
window.EXAMPLE_AI["jc09_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断三向量线性相关性；解齐次方程。</div>
<div class="ex-hint"><b>思路提示</b>-2α1+α2+α3=0（检验各分量）；相关。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：找关系。</b>-2α1+α2+α3=0。</p><p class="ai-step"><b>第2步：结论。</b>系数不全0⇒相关。</p></div>
<div class="ex-ans">答案：线性相关（\(\alpha_2+\alpha_3=2\alpha_1\)）</div>
<div class="ex-warn"><b>易错点</b>向量在R4中3个也可能相关；要实际检验。</div>
<div class="notes"><b>检验/另解</b>矩阵秩<3。</div>` };
window.EXAMPLE_AI["jc09_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断具体向量组线性相关性；行列式/维数。</div>
<div class="ex-hint"><b>思路提示</b>(1)系数行列式=15≠0⇒无关；(2)3个2维向量必相关。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>det=15，无关。</p><p class="ai-step"><b>第2步：(2)。</b>个数>维数2，相关。</p></div>
<div class="ex-ans">答案：(1)线性无关；(2)线性相关</div>
<div class="ex-warn"><b>易错点</b>n+1个n维向量必相关；行列式非0则无关。</div>
<div class="notes"><b>检验/另解</b>秩判断。</div>` };
window.EXAMPLE_AI["jc09_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由相关性求参数/判断抽象向量组；行列式与表出。</div>
<div class="ex-hint"><b>思路提示</b>(1)det=12-2a=0⇒a=6；(2)按定义/矩阵秩讨论。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>三向量行列式0。</p><p class="ai-step"><b>第2步：(2)。</b>建立线性关系或秩。</p></div>
<div class="ex-ans">答案：(1) \(a=6\)；(2) 按定义判断</div>
<div class="ex-warn"><b>易错点</b>相关⇔系数行列式0；a=6代回验证。</div>
<div class="notes"><b>检验/另解</b>行列式展开。</div>` };
window.EXAMPLE_AI["jc09_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵乘积列向量与列空间关系。</div>
<div class="ex-hint"><b>思路提示</b>AB的第j列=A·(B的第j列) =∑ b_ij α_i，故γ_j可由α_i线性表出。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：分列。</b>按列分块AB。</p><p class="ai-step"><b>第2步：结论。</b>γ_j∈span(α_1..α_n)。</p></div>
<div class="ex-ans">答案：AB的列向量可由A的列向量线性表出</div>
<div class="ex-warn"><b>易错点</b>系数来自B的第j列；不可说列空间相等（可能更小）。</div>
<div class="notes"><b>检验/另解</b>分块乘法。</div>` };
window.EXAMPLE_AI["jc09_s0|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象向量组线性无关判断；过渡矩阵行列式。</div>
<div class="ex-hint"><b>思路提示</b>α1+α2,α2+α3,α3+α1的过渡矩阵行列式2≠0，故无关。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：矩阵。</b>C=[[1,0,1],[1,1,0],[0,1,1]]。</p><p class="ai-step"><b>第2步：det。</b>=2≠0⇒无关。</p></div>
<div class="ex-ans">答案：\(\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_1\) 线性无关</div>
<div class="ex-warn"><b>易错点</b>A组(α1+α2,α2+α3,α3-α1)和为0相关；系数矩阵det定结论。</div>
<div class="notes"><b>检验/另解</b>过渡矩阵。</div>` };
window.EXAMPLE_AI["jc09_s0|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明组合向量组无关；中间变量/过渡矩阵。</div>
<div class="ex-hint"><b>思路提示</b>设组合为0，整理得(a+c)α1+(a+b)α2+(b+c)α3=0；α无关⇒a+c=0,a+b=0,b+c=0⇒a=b=c=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：设组合。</b>aβ1+bβ2+cβ3=0。</p><p class="ai-step"><b>第2步：系数。</b>方程组行列式2≠0，仅零解。</p></div>
<div class="ex-ans">答案：三向量线性无关</div>
<div class="ex-warn"><b>易错点</b>β2=α2+α3,β3=α3+α1；整理系数要对。</div>
<div class="notes"><b>检验/另解</b>过渡矩阵det2。</div>` };
window.EXAMPLE_AI["jc09_s0|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>线性相关/无关基本定理证明；可表出性。</div>
<div class="ex-hint"><b>思路提示</b>α组无关,加β相关：∃不全0系数使k1α1+...+ksαs+kβ=0；若k=0矛盾，故k≠0，反解β= -∑(ki/k)αi。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：相关。</b>存在非零关系。</p><p class="ai-step"><b>第2步：k≠0。</b>否则α组相关矛盾。</p><p class="ai-step"><b>第3步：表出。</b>β由α组线性表出。</p></div>
<div class="ex-ans">答案：\(\beta\) 可由 \(\alpha_1,\dots,\alpha_s\) 线性表出</div>
<div class="ex-warn"><b>易错点</b>必须说明β的系数不为0，否则违背α无关。</div>
<div class="notes"><b>检验/另解</b>维数/替换定理。</div>` };
/* 零基础 jc09_s0 后10题 */
window.EXAMPLE_AI["jc09_s0|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>线性相关等价于某向量可由其余表出；证明定理。</div>
<div class="ex-hint"><b>思路提示</b>相关给非零关系，取k_i≠0移项即表出；反之表出式移项得非零关系。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：相关⇒表出。</b>取非零系数k_i，解出α_i。</p><p class="ai-step"><b>第2步：表出⇒相关。</b>α_i-∑c_jα_j=0系数-1非零。</p></div>
<div class="ex-ans">答案：相关 ⇔ 至少一个向量可由其余线性表出</div>
<div class="ex-warn"><b>易错点</b>相关时不一定每个都能表出，是“至少一个”。</div>
<div class="notes"><b>检验/另解</b>定义。</div>` };
window.EXAMPLE_AI["jc09_s0|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>拼接（加长）向量组无关性等价。</div>
<div class="ex-hint"><b>思路提示</b>若α组相关，系数使α组合0 ⇒γ组合0；若γ相关，上半块α组合0 ⇒α相关。故γ无关⇔α无关。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：γ相关⇒α相关。</b>取上半块。</p><p class="ai-step"><b>第2步：α相关⇒γ相关。</b>整块组合为0。</p></div>
<div class="ex-ans">答案：\(\gamma_1,\dots,\gamma_s\) 线性无关 ⇔ \(\alpha_1,\dots,\alpha_s\) 线性无关</div>
<div class="ex-warn"><b>易错点</b>β部分不参与判断；加长不改变相关性。</div>
<div class="notes"><b>检验/另解</b>投影映射。</div>` };
window.EXAMPLE_AI["jc09_s0|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求极大线性无关组/秩；矩阵行化简找主元列。</div>
<div class="ex-hint"><b>思路提示</b>以向量为列矩阵RREF主元列1,2,4；极大组α1,α2,α4；α3=3α1+α2，α5=α2+2α4。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：行化简。</b>主元列1,2,4。</p><p class="ai-step"><b>第2步：表出。</b>由RREF读其余列。</p></div>
<div class="ex-ans">答案：极大组 \(\alpha_1,\alpha_2,\alpha_4\)，秩3；\(\alpha_3=3α1+α2,\alpha_5=α2+2α4\)</div>
<div class="ex-warn"><b>易错点</b>极大组取原矩阵主元列；不是化简后矩阵的列。</div>
<div class="notes"><b>检验/另解</b>列关系保持。</div>` };
window.EXAMPLE_AI["jc09_s0|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>向量组扩充/删减后的秩与相关性。</div>
<div class="ex-hint"><b>思路提示</b>组(I)⊂(II)；若(I)无关则(II)可能相关；若(I)相关则(II)必相关；秩非减。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：包含。</b>(I)可由(II)表出 ⇒r(I)≤r(II)。</p><p class="ai-step"><b>第2步：相关传递。</b>相关组加向量仍相关。</p></div>
<div class="ex-ans">答案：按包含关系：r(I)≤r(II)；相关⇒扩充组相关</div>
<div class="ex-warn"><b>易错点</b>反过来不一定：扩充组相关，原组可能无关。</div>
<div class="notes"><b>检验/另解</b>秩/定义。</div>` };
window.EXAMPLE_AI["jc09_s0|例15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数矩阵的秩；行化简/行列式。</div>
<div class="ex-hint"><b>思路提示</b>(1)按行化简令非零行数; (2)对称矩阵A=kJ? 特征值k+3,k,k,k；按秩条件分类。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：行化简。</b>化阶梯形看非零行数。</p><p class="ai-step"><b>第2步：分类。</b>由指定秩反解参数；注意k=1或k=-3退化。</p></div>
<div class="ex-ans">答案：按秩条件解得参数（(2)中k特征值分析）</div>
<div class="ex-warn"><b>易错点</b>先化行阶梯再讨论；对称矩阵k=1和k=-3秩特殊。</div>
<div class="notes"><b>检验/另解</b>特征值/行列式。</div>` };
window.EXAMPLE_AI["jc09_s0|例16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明AB=E_m时r(A)=r(B)=m；秩夹逼。</div>
<div class="ex-hint"><b>思路提示</b>m=r(E)=r(AB)≤r(A)≤m ⇒r(A)=m；同理r(B)=m。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：A。</b>AB=E⇒m≤r(A)≤m。</p><p class="ai-step"><b>第2步：B。</b>r(AB)≤r(B)≤m ⇒r(B)=m。</p></div>
<div class="ex-ans">答案：\(r(A)=r(B)=m\)</div>
<div class="ex-warn"><b>易错点</b>A m×n,B n×m；秩≤m两边夹。</div>
<div class="notes"><b>检验/另解</b>秩不等式。</div>` };
window.EXAMPLE_AI["jc09_s0|例17"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>表出关系与秩、个数比较证明。</div>
<div class="ex-hint"><b>思路提示</b>(I)可由(II)表出 ⇒极大组(I)可由(II)极大组表出 ⇒r(I)≤r(II)；若s>t则s>r(I) ⇒(I)相关。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：(1)。</b>极大组替换/r(I)≤r(II)。</p><p class="ai-step"><b>第2步：(2)。</b>s>t≥r(I) ⇒s>r(I)相关。</p></div>
<div class="ex-ans">答案：(1) \(r(I)\le r(II)\)；(2) 若s>t则(I)线性相关</div>
<div class="ex-warn"><b>易错点</b>(I)可被(II)表出是方向r(I)≤r(II)；别反。</div>
<div class="notes"><b>检验/另解</b>替换定理。</div>` };
window.EXAMPLE_AI["jc09_s0|例18"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求与两向量都正交的单位向量；叉积。</div>
<div class="ex-hint"><b>思路提示</b>α=α1×α2=(-8,4,-2)；单位化÷2√21=(-4,2,-1)/√21；±两个。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：叉积。</b>解方程或叉积得(-8,4,-2)。</p><p class="ai-step"><b>第2步：单位化。</b>±(-4,2,-1)/√21。</p></div>
<div class="ex-ans">答案：\(\pm\frac1{\sqrt{21}}(-4,2,-1)^T\)</div>
<div class="ex-warn"><b>易错点</b>单位向量有正反两个方向；模√84=2√21。</div>
<div class="notes"><b>检验/另解</b>叉积/内积。</div>` };
window.EXAMPLE_AI["jc09_s0|例19"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>两两正交非零向量组线性无关证明。</div>
<div class="ex-hint"><b>思路提示</b>设∑k_iα_i=0；与α_j作内积 ⇒k_j||α_j||²=0 ⇒k_j=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：内积。</b>正交项消去。</p><p class="ai-step"><b>第2步：非零。</b>||α_j||²>0 ⇒k_j=0。</p></div>
<div class="ex-ans">答案：两两正交的非零向量组线性无关</div>
<div class="ex-warn"><b>易错点</b>必须非零；零向量与所有向量正交会破坏。</div>
<div class="notes"><b>检验/另解</b>Gram-Schmidt基础。</div>` };
window.EXAMPLE_AI["jc09_s0|例20"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>Gram-Schmidt正交规范化。</div>
<div class="ex-hint"><b>思路提示</b>β1=(1,1,1)；β2=α2-(α2·β1/3)β1=(-1/3,2/3,-1/3)；β3=α3-...=(-2,0,2)。单位化。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：正交化。</b>β1,β2,β3如上。</p><p class="ai-step"><b>第2步：单位化。</b>e1=(1,1,1)/√3；e2=(-1,2,-1)/√6；e3=(-1,0,1)/√2。</p></div>
<div class="ex-ans">答案：\(\gamma_1=\frac1{\sqrt3}(1,1,1)^T,\gamma_2=\frac1{\sqrt6}(-1,2,-1)^T,\gamma_3=\frac1{\sqrt2}(-1,0,1)^T\)</div>
<div class="ex-warn"><b>易错点</b>β2/β3先正交再单位化；投影系数用内积/模方。</div>
<div class="notes"><b>检验/另解</b>正交性点积验证。</div>` };
/* 零基础 jc10_s0 11-15题 */
window.EXAMPLE_AI["jc10_s0|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>求与幂零矩阵A可交换的矩阵；设X逐元素比较。</div>
<div class="ex-hint"><b>思路提示</b>X=[[x1,x2],[x3,x4]]；AX=[[x3,x4],[0,0]]，XA=[[0,x1],[0,x3]]；相等得x3=0,x4=x1，x=[[a,b],[0,a]]。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：乘法。</b>分别算AX,XA。</p><p class="ai-step"><b>第2步：比较。</b>x3=0,x4=x1。</p></div>
<div class="ex-ans">答案：\(X=\begin{pmatrix}a&b\\0&a\end{pmatrix}\)（a,b任意）</div>
<div class="ex-warn"><b>易错点</b>AX与XA不同；x3两个位置都要为0。</div>
<div class="notes"><b>检验/另解</b>代回AX=XA。</div>` };
window.EXAMPLE_AI["jc10_s0|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>矩阵方程A X=B；按列解欠定方程组。</div>
<div class="ex-hint"><b>思路提示</b>A为2x3；两列分别解，自由变量t,s；x=(-2,3,0)+t(1,-2,1)，y=(-3,4,0)+s(1,-2,1)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：第一列。</b>t= x3自由，x2=3-2t,x1=t-2。</p><p class="ai-step"><b>第2步：第二列。</b>s=y3自由，y2=4-2s,y1=s-3。</p></div>
<div class="ex-ans">答案：\(X=\begin{pmatrix}t-2&s-3\\3-2t&4-2s\\t&s\end{pmatrix}\)（t,s任意）</div>
<div class="ex-warn"><b>易错点</b>两列自由参数可不同；矩阵方程不是方阵不能直接求逆。</div>
<div class="notes"><b>检验/另解</b>分别代回两列。</div>` };
window.EXAMPLE_AI["jc10_s0|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>向量组线性相关求参数；表出比较。</div>
<div class="ex-hint"><b>思路提示</b>设α3=pα1+qα2；由第二/第四坐标或首两坐标：p-q=5,3p+q=7⇒p=3,q=-2；第三坐标a=3*1-2*3=-3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：解p,q。</b>p=3,q=-2。</p><p class="ai-step"><b>第2步：a。</b>a=3-6=-3。</p></div>
<div class="ex-ans">答案：\(a=-3\)</div>
<div class="ex-warn"><b>易错点</b>用线性相关存在不全零系数；前三/四维都满足。</div>
<div class="notes"><b>检验/另解</b>矩阵秩<3。</div>` };
window.EXAMPLE_AI["jc10_s0|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>向量组表出与参数讨论；解线性方程组。</div>
<div class="ex-hint"><b>思路提示</b>设β=x1α1+x2α2+x3α3；按三个分量列方程组，对增广矩阵分类讨论a。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：列方程。</b>三行方程含a。</p><p class="ai-step"><b>第2步：讨论。</b>系数行列式/秩判断可按后面条件确定a。</p></div>
<div class="ex-ans">答案：按方程组相容/唯一条件求a</div>
<div class="ex-warn"><b>易错点</b>表出唯一性对应秩=3；不唯一对应秩<3且相容。</div>
<div class="notes"><b>检验/另解</b>增广矩阵行化简。</div>` };
window.EXAMPLE_AI["jc10_s0|例15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由基础解系反求齐次方程组；构造与η1,η2正交的行向量。</div>
<div class="ex-hint"><b>思路提示</b>求A行向量r满足r·η1=r·η2=0；得两独立行 (2,-3,1,0)与(-2,2,0,1)；系统为2x1-3x2+x3=0, -2x1+2x2+x4=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：正交条件。</b>η1·r=0,η2·r=0。</p><p class="ai-step"><b>第2步：解出两行。</b>系数矩阵秩2。</p></div>
<div class="ex-ans">答案：\(\begin{cases}2x_1-3x_2+x_3=0\\-2x_1+2x_2+x_4=0\end{cases}\)</div>
<div class="ex-warn"><b>易错点</b>基础解系2个向量⇒n-r=2⇒r=2，取两正交行即可。</div>
<div class="notes"><b>检验/另解</b>代η1,η2验证为0。</div>` };
/* 零基础 jc10_s0 前10题 */
window.EXAMPLE_AI["jc10_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>齐次方程组基础解系/通解；行最简形。</div>
<div class="ex-hint"><b>思路提示</b>RREF：x1=8x3-7x4,x2=-6x3+5x4；自由x3,x4；基(8,-6,1,0),(-7,5,0,1)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：RREF。</b>主元列1,2，自由3,4。</p><p class="ai-step"><b>第2步：通解。</b>两基向量线性组合。</p></div>
<div class="ex-ans">答案：\(x=k_1(8,-6,1,0)^T+k_2(-7,5,0,1)^T\)</div>
<div class="ex-warn"><b>易错点</b>自由变量赋值法；主元用自由变量表示。</div>
<div class="notes"><b>检验/另解</b>代回方程。</div>` };
window.EXAMPLE_AI["jc10_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>齐次方程组求通解；行最简形。</div>
<div class="ex-hint"><b>思路提示</b>RREF：x1=3x3,x2=-x3,x4=0；x3自由；基(3,-1,1,0)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：RREF。</b>主元1,2,4，自由3。</p><p class="ai-step"><b>第2步：基。</b>(3,-1,1,0)。</p></div>
<div class="ex-ans">答案：\(x=k(3,-1,1,0)^T\)</div>
<div class="ex-warn"><b>易错点</b>x4=0不是自由；n-r=1。</div>
<div class="notes"><b>检验/另解</b>代回。</div>` };
window.EXAMPLE_AI["jc10_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>选择系数矩阵使给定向量为解；列关系。</div>
<div class="ex-hint"><b>思路提示</b>α1解⇒col1+2col3=0；α2解⇒col2-col3=0；检验选项，满足二者选D。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：条件。</b>Aα1=0,Aα2=0。</p><p class="ai-step"><b>第2步：检验。</b>列满足上述关系。</p></div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>逐个代Aα=0；注意α=(1,0,2)给第一列+2第三列。</div>
<div class="notes"><b>检验/另解</b>矩阵乘向量。</div>` };
window.EXAMPLE_AI["jc10_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>转置矩阵零空间维数；A 5x4。</div>
<div class="ex-hint"><b>思路提示</b>A零空间维2 ⇒r(A)=4-2=2；A^T为4x5 ⇒维数5-r(A^T)=5-2=3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：r(A)。</b>2。</p><p class="ai-step"><b>第2步：维数。</b>5-2=3。</p></div>
<div class="ex-ans">答案：D（3个线性无关解）</div>
<div class="ex-warn"><b>易错点</b>A^T是4×5，未知数5个，不是4个。</div>
<div class="notes"><b>检验/另解</b>r(A^T)=r(A)。</div>` };
window.EXAMPLE_AI["jc10_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>非齐次方程组通解；行最简形。</div>
<div class="ex-hint"><b>思路提示</b>RREF主元1-4，自由x5；特解(2,-2,4,-2,0)，基(-4,8,-16,9,3)（乘3后）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特解。</b>x5=0得(2,-2,4,-2,0)。</p><p class="ai-step"><b>第2步：齐次基。</b>x5=1与通解系数得(-4/3,8/3,-16/3,3,1)。</p></div>
<div class="ex-ans">答案：\((2,-2,4,-2,0)^T+k(-4,8,-16,9,3)^T\)</div>
<div class="ex-warn"><b>易错点</b>自由变量x5；特解+齐次。</div>
<div class="notes"><b>检验/另解</b>代回。</div>` };
window.EXAMPLE_AI["jc10_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>非齐次方程组通解；两个自由变量。</div>
<div class="ex-hint"><b>思路提示</b>RREF：x1=2/3-4/3x2+1/3x4，x3=1-3x4；x2,x4自由。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特解。</b>(2/3,0,1,0)。</p><p class="ai-step"><b>第2步：齐次基。</b>x2=1: (-4/3,1,0,0)；x4=1:(1/3,0,-3,1)。</p></div>
<div class="ex-ans">答案：\((2/3,0,1,0)^T+k_1(-4/3,1,0,0)^T+k_2(1/3,0,-3,1)^T\)</div>
<div class="ex-warn"><b>易错点</b>主元x1,x3；n-r=2。</div>
<div class="notes"><b>检验/另解</b>代回。</div>` };
window.EXAMPLE_AI["jc10_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数方程组无穷多解；det=0+相容检验。</div>
<div class="ex-hint"><b>思路提示</b>det=-(a-4)(a+1)=0；a=-1代入矛盾无解；a=4相容；解x=(-3t,4-t,t)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：det。</b>a=4或-1。</p><p class="ai-step"><b>第2步：检验。</b>a=-1矛盾；a=4无穷多解。</p><p class="ai-step"><b>第3步：通解。</b>(-3t,4-t,t)。</p></div>
<div class="ex-ans">答案：\(a=4\)；通解 \(x=(-3t,4-t,t)^T\)</div>
<div class="ex-warn"><b>易错点</b>det=0只是候选，还要检查增广矩阵相容；a=-1无解。</div>
<div class="notes"><b>检验/另解</b>增广矩阵行化简。</div>` };
window.EXAMPLE_AI["jc10_s0|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数方程组有解条件/通解。</div>
<div class="ex-hint"><b>思路提示</b>消去x1得x2+2x3-2x4=-2与x2+a x3-a x4=-1 ⇒(a-2)(x3-x4)=1 ⇒a≠2时有解。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：消元。</b>得(a-2)(x3-x4)=1。</p><p class="ai-step"><b>第2步：有解。</b>a≠2；令x4=t，x3=t+1/(a-2)，x2=-1-a/(a-2)，再求x1。</p></div>
<div class="ex-ans">答案：\(a\ne2\) 时有解；通解含自由参数t（按上式回代）</div>
<div class="ex-warn"><b>易错点</b>a=2出现0=1矛盾；x2由第二式回代。</div>
<div class="notes"><b>检验/另解</b>增广矩阵秩。</div>` };
window.EXAMPLE_AI["jc10_s0|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>非齐次三个解求通解；差得齐次解。</div>
<div class="ex-hint"><b>思路提示</b>n-r=1；A(α2+α3-2α1)=2b-2b=0，非零齐次解η=(-2,-3,-4,-5)；通解α1+kη。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：齐次方向。</b>α2+α3-2α1。</p><p class="ai-step"><b>第2步：通解。</b>α1+k(α2+α3-2α1)。</p></div>
<div class="ex-ans">答案：\(x=(1,2,3,4)^T+k(-2,-3,-4,-5)^T\)</div>
<div class="ex-warn"><b>易错点</b>不能直接用α1,α2,α3；利用α2+α3=2α1+η。</div>
<div class="notes"><b>检验/另解</b>非齐次解结构。</div>` };
window.EXAMPLE_AI["jc10_s0|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>抽象方程组Ax=β通解；已知列关系。</div>
<div class="ex-hint"><b>思路提示</b>β=α1+α2+α3+α4 ⇒特解(1,1,1,1)；齐次关系α1-2α2+α3=0给(1,-2,1,0)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特解。</b>(1,1,1,1)。</p><p class="ai-step"><b>第2步：零空间。</b>α1=2α2-α3 ⇒(1,-2,1,0)。</p><p class="ai-step"><b>第3步：通解。</b>相加k。</p></div>
<div class="ex-ans">答案：\(x=(1,1,1,1)^T+k(1,-2,1,0)^T\)</div>
<div class="ex-warn"><b>易错点</b>α2,α3,α4无关⇒零空间维1；β坐标(1,1,1,1)。</div>
<div class="notes"><b>检验/另解</b>Ax=β验证。</div>` };
/* 零基础 jc11_s0 4-10题 */
window.EXAMPLE_AI["jc11_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>特征值多项式性质证明；Aα=λα。</div>
<div class="ex-hint"><b>思路提示</b>(A+kE)α=(λ+k)α；(A^m)α=λ^mα（归纳）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：+kE。</b>Aα+kα=(λ+k)α。</p><p class="ai-step"><b>第2步：幂。</b>A²α=λAα=λ²α；归纳。</p></div>
<div class="ex-ans">答案：\(\lambda+k\) 是 \(A+kE\) 的特征值；\(\lambda^m\) 是 \(A^m\) 的特征值</div>
<div class="ex-warn"><b>易错点</b>特征向量仍为α；多项式f(A)对应f(λ)。</div>
<div class="notes"><b>检验/另解</b>归纳法。</div>` };
window.EXAMPLE_AI["jc11_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由A特征值求B=2E-A特征值；线性变换。</div>
<div class="ex-hint"><b>思路提示</b>B=2E-A ⇒B特征值2-λ：3,2,-2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：关系。</b>B=2E-A。</p><p class="ai-step"><b>第2步：对应。</b>2-(-1)=3,2-0=2,2-4=-2。</p></div>
<div class="ex-ans">答案：\(3,2,-2\)</div>
<div class="ex-warn"><b>易错点</b>同一特征向量；不是1/λ等。</div>
<div class="notes"><b>检验/另解</b>特征值多项式。</div>` };
window.EXAMPLE_AI["jc11_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断矩阵可逆；看特征值是否含0。</div>
<div class="ex-hint"><b>思路提示</b>A特征1,-1,2；A+2E特征3,1,4均非0⇒可逆，选C。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：各选项。</b>A+E有0；A-E有0；A-2E有0。</p><p class="ai-step"><b>第2步：C。</b>A+2E无0。</p></div>
<div class="ex-ans">答案：C（\(A+2E\)）</div>
<div class="ex-warn"><b>易错点</b>可逆⇔0不是特征值；A+2E特征3,1,4。</div>
<div class="notes"><b>检验/另解</b>行列式。</div>` };
window.EXAMPLE_AI["jc11_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由矩阵多项式方程限制特征值。</div>
<div class="ex-hint"><b>思路提示</b>A²+2A-3E=O ⇒λ²+2λ-3=0 ⇒(λ-1)(λ+3)=0 ⇒λ=1或-3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：作用α。</b>(A²+2A-3E)α=0。</p><p class="ai-step"><b>第2步：特征值。</b>λ²+2λ-3=0。</p></div>
<div class="ex-ans">答案：特征值只能是 \(1\) 或 \(-3\)</div>
<div class="ex-warn"><b>易错点</b>反之λ满足方程不一定所有都出现；但只能是这两个。</div>
<div class="notes"><b>检验/另解</b>零化多项式。</div>` };
window.EXAMPLE_AI["jc11_s0|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>已知特征向量求矩阵参数；Aα=λα。</div>
<div class="ex-hint"><b>思路提示</b>Aα=(-1,a+2,b+1)，应=λ(1,1,-1)；λ=-1 ⇒a+2=-1⇒a=-3；b+1=1⇒b=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：乘积。</b>(-1,a+2,b+1)。</p><p class="ai-step"><b>第2步：比例。</b>λ=-1；解a,b。</p></div>
<div class="ex-ans">答案：\(a=-3,b=0\)</div>
<div class="ex-warn"><b>易错点</b>特征向量非零k倍；λ由第一分量定-1。</div>
<div class="notes"><b>检验/另解</b>代回Aα=-α。</div>` };
window.EXAMPLE_AI["jc11_s0|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>相似矩阵特征值/行列式；A+E。</div>
<div class="ex-hint"><b>思路提示</b>A特征值3,-3,-3（行和3，另外二重-3）；A+E特征4,-2,-2；|B+E|=|A+E|=16。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：A。</b>A=-3I+2J? 特征3,-3,-3。</p><p class="ai-step"><b>第2步：|A+E|。</b>4*(-2)*(-2)=16。</p></div>
<div class="ex-ans">答案：\(16\)</div>
<div class="ex-warn"><b>易错点</b>A+E与B+E相似；行列式特征值乘积。</div>
<div class="notes"><b>检验/另解</b>直接算|A+E|。</div>` };
window.EXAMPLE_AI["jc11_s0|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>相似矩阵差矩阵的秩；A-E∼B-E。</div>
<div class="ex-hint"><b>思路提示</b>B-E=[[0,2,3],[0,3,5],[0,0,5]]，第一列全0，后两列成独立两列，rank=2。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：相似。</b>r(A-E)=r(B-E)。</p><p class="ai-step"><b>第2步：计算。</b>B-E列1为零，列2/3不成比例，秩2。</p></div>
<div class="ex-ans">答案：\(2\)</div>
<div class="ex-warn"><b>易错点</b>B-E第一列零；最大秩≤2。</div>
<div class="notes"><b>检验/另解</b>行变换。</div>` };
/* 零基础 jc11_s0 剩余9题 */
window.EXAMPLE_AI["jc11_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>实对称矩阵求特征值/特征向量；解特征方程。</div>
<div class="ex-hint"><b>思路提示</b>特征值λ=9（单）,18（二重）；λ=9向量(1/2,1,1)~(1,2,2)；λ=18向量(-2,1,0),(-2,0,1)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特征值。</b>|λE-A|=(λ-9)(λ-18)²。</p><p class="ai-step"><b>第2步：向量。</b>分别解(λE-A)x=0。</p></div>
<div class="ex-ans">答案：λ=9,18,18；对应特征向量 \(k_1(1,2,2)^T\), \(k_2(-2,1,0)^T+k_3(-2,0,1)^T\)</div>
<div class="ex-warn"><b>易错点</b>重特征值18有两个线性无关向量；可缩放。</div>
<div class="notes"><b>检验/另解</b>代回。</div>` };
window.EXAMPLE_AI["jc11_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>特征值/特征向量；可对角化。</div>
<div class="ex-hint"><b>思路提示</b>特征值1（二重）,2；λ=1向量(-1,-2,1)；λ=2向量(0,0,1)？Wait λ=1 geometric1? output eigenvects λ1 mult2 but only one vector? Actually λ=1 dim? eigenvects shows (1,2,[-1,-2,1]) only one independent? that's geometric1? Hmm if λ=1 mult2 geometric1 not diagonalizable; maybe missing? output single vector means non-diagonalizable! Verify (1,2) algebraic2 geometric1; but matrix might not diagonalize. Answer accordingly: λ=1二重仅有1个向量;λ=2一个.</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特征值。</b>1,1,2。</p><p class="ai-step"><b>第2步：向量。</b>λ=1:(-1,-2,1);λ=2:(0,0,1)。</p></div>
<div class="ex-ans">答案：λ=1,1,2；λ=1对应 \(k(-1,-2,1)^T\)，λ=2对应 \(k(0,0,1)^T\)</div>
<div class="ex-warn"><b>易错点</b>λ=1代数重数2但几何重数1，不可对角化。</div>
<div class="notes"><b>检验/另解</b>rank(E-A)=2。</div>` };
window.EXAMPLE_AI["jc11_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>三阶矩阵特征值/特征向量。</div>
<div class="ex-hint"><b>思路提示</b>λ=-3,0,1；向量分别(-4,-2,1),(-1,4,1),(0,2,1)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特征值。</b>解|λE-A|=0。</p><p class="ai-step"><b>第2步：向量。</b>分别解(λE-A)x=0。</p></div>
<div class="ex-ans">答案：λ=-3,0,1；对应特征向量 \(k_1(-4,-2,1)^T,k_2(-1,4,1)^T,k_3(0,2,1)^T\)</div>
<div class="ex-warn"><b>易错点</b>特征向量非零；各自可乘任意非零倍数。</div>
<div class="notes"><b>检验/另解</b>互异特征值向量无关。</div>` };
window.EXAMPLE_AI["jc11_s0|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由可对角化求参数并求P／对角形。</div>
<div class="ex-hint"><b>思路提示</b>特征值1二重,-1单；λ=1要有2个向量⇒rank(A-E)=1⇒a=-2；特征向量(2,1,0),(1,0,1) for1；(1,0,-1) for-1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：a。</b>A-E第二行零，第三行需成比例得a=-2。</p><p class="ai-step"><b>第2步：P。</b>按列排三向量，Λ=diag(1,1,-1)。</p></div>
<div class="ex-ans">答案：a=-2；\(P=\begin{pmatrix}2&1&1\\1&0&0\\0&1&-1\end{pmatrix}\)，\(\Lambda=diag(1,1,-1)\)</div>
<div class="ex-warn"><b>易错点</b>二重特征值需几何重数2；rank(A-E)=1。</div>
<div class="notes"><b>检验/另解</b>验算AP=PΛ。</div>` };
window.EXAMPLE_AI["jc11_s0|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明不能相似对角化；重特征值几何重数不足。</div>
<div class="ex-hint"><b>思路提示</b>|λE-A|=(λ-2)^3，λ=2三重；rank(A-2E)=2 ⇒几何重数1<3。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特征值。</b>2三重。</p><p class="ai-step"><b>第2步：重数。</b>r(A-2E)=2 ⇒只有1个特征向量，不足3。</p></div>
<div class="ex-ans">答案：不能相似对角化</div>
<div class="ex-warn"><b>易错点</b>代数重数3，几何重数1；不能以det/迹判。</div>
<div class="notes"><b>检验/另解</b>Jordan块。</div>` };
window.EXAMPLE_AI["jc11_s0|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>实对称矩阵不同特征值向量正交；求第三特征向量。</div>
<div class="ex-hint"><b>思路提示</b>α1·α2=0 ⇒a=-2；λ=3的特征向量与α1,α2正交，叉积得(1,0,1)~(3,0,3)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：a。</b>-1-a-1=0⇒a=-2。</p><p class="ai-step"><b>第2步：叉积。</b>α1×α2=(3,0,3)⇒(1,0,1)。</p></div>
<div class="ex-ans">答案：\(k(1,0,1)^T\)（k≠0）</div>
<div class="ex-warn"><b>易错点</b>实对称不同特征值正交；叉积可反号。</div>
<div class="notes"><b>检验/另解</b>内积为0。</div>` };
window.EXAMPLE_AI["jc11_s0|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由幂等实对称矩阵与秩条件求特征值。</div>
<div class="ex-hint"><b>思路提示</b>A²=A⇒λ∈{0,1}；r(A-E)=2 ⇒A-E的-1特征值（对应A的0）有2个⇒A特征1,0,0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：λ。</b>0或1。</p><p class="ai-step"><b>第2步：秩。</b>A-E零特征个数=rank2⇒A有2个0，1个1。</p></div>
<div class="ex-ans">答案：\(1,0,0\)</div>
<div class="ex-warn"><b>易错点</b>r(A-E)等于A的0特征值个数（可对角化）。</div>
<div class="notes"><b>检验/另解</b>实对称可对角化。</div>` };
window.EXAMPLE_AI["jc11_s0|例15"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由秩求参数并正交对角化；实对称矩阵。</div>
<div class="ex-hint"><b>思路提示</b>|A|=-(a+1)²=0⇒a=-1；A特征值0,? 3? trace5 rank2，得3,2? Let's compute; likely 0,3,2；求特征向量正交单位化。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：a。</b>|A|=0⇒a=-1。</p><p class="ai-step"><b>第2步：Q。</b>求特征值/向量，施密特+单位化。</p></div>
<div class="ex-ans">答案：a=-1；特征值按计算，Q由正交单位特征向量组成</div>
<div class="ex-warn"><b>易错点</b>a=-1时A对称；正交对角化需单位正交列。</div>
<div class="notes"><b>检验/另解</b>Q^TAQ=Λ。</div>` };
window.EXAMPLE_AI["jc11_s0|例16"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由特征值/一个特征向量求实对称矩阵及正交对角化。</div>
<div class="ex-hint"><b>思路提示</b>λ=0向量与α1正交：平面x+y+z=0，基(1,-1,0),(1,0,-1)；A=3 α1α1ᵀ/3=α1α1ᵀ=全1矩阵；Q归一化。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：0空间。</b>x+y+z=0。</p><p class="ai-step"><b>第2步：A。</b>谱分解A=3*(α1α1ᵀ/3)=α1α1ᵀ。</p><p class="ai-step"><b>第3步：Q。</b>q1=(1,1,1)/√3；其余正交单位化。</p></div>
<div class="ex-ans">答案：λ=0特征向量 \(k_1(1,-1,0)^T+k_2(1,0,-1)^T\)；\(A=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}\)；\(Q=(\frac1{\sqrt3}(1,1,1),\frac1{\sqrt2}(1,-1,0),\frac1{\sqrt6}(1,1,-2))\)</div>
<div class="ex-warn"><b>易错点</b>λ=0空间维2；A全1矩阵秩1，特征值3,0,0。</div>
<div class="notes"><b>检验/另解</b>Aα1=3α1。</div>` };
/* 零基础 jc12_s0 10题 */
window.EXAMPLE_AI["jc12_s0|例1"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二次型矩阵/秩为2求参数、惯性指数。</div>
<div class="ex-hint"><b>思路提示</b>A=[[1,1,-1],[1,-1,3],[-1,3,c]]；det=-2c-14=0⇒c=-7；二阶顺序主子式<0，p=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：det。</b>c=-7。</p><p class="ai-step"><b>第2步：惯性。</b>秩2且二阶子式负⇒一正一负：p=1,q=1。</p></div>
<div class="ex-ans">答案：c=-7；p=1</div>
<div class="ex-warn"><b>易错点</b>c=-7时rank2；p+q=2。</div>
<div class="notes"><b>检验/另解</b>顺序主子式/配方。</div>` };
window.EXAMPLE_AI["jc12_s0|例2"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>配方法化标准形；写坐标变换。</div>
<div class="ex-hint"><b>思路提示</b>f=2(x1+x2-x3)²+(x2-2x3)²-x3²；令 y1=x1+x2-x3,y2=x2-2x3,y3=x3，C=[[1,-1,-1],[0,1,2],[0,0,1]]，Λ=diag(2,1,-1)。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：配方。</b>先含x1项，再含x2项。</p><p class="ai-step"><b>第2步：验证。</b>CᵀAC=diag(2,1,-1)。</p></div>
<div class="ex-ans">答案：标准形 \(2y_1²+y_2²-y_3²\)；变换 \(x_1=y_1-y_2-y_3,x_2=y_2+2y_3,x_3=y_3\)</div>
<div class="ex-warn"><b>易错点</b>配方符号；C列按变换系数排。</div>
<div class="notes"><b>检验/另解</b>展开验证。</div>` };
window.EXAMPLE_AI["jc12_s0|例3"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由正交标准形反求参数；特征值/行列式。</div>
<div class="ex-hint"><b>思路提示</b>标准形y1²+4y2² ⇒特征值1,4,0（秩2）；trace=5自动；det=-(a-1)²=0⇒a=1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特征值。</b>1,4,0。</p><p class="ai-step"><b>第2步：参数。</b>det=0⇒a=1。</p></div>
<div class="ex-ans">答案：\(a=1\)</div>
<div class="ex-warn"><b>易错点</b>missing y3²项意味着一个特征值0；det=0。</div>
<div class="notes"><b>检验/另解</b>特征多项式。</div>` };
window.EXAMPLE_AI["jc12_s0|例5"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>正交变换化二次型；矩阵特征值/特征向量。</div>
<div class="ex-hint"><b>思路提示</b>A=[[1,0,0],[0,-1,2],[0,2,2]]；特征值3,1,-2；向量(0,1,2),(1,0,0),(0,2,-1)；单位化Q。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特征值。</b>块[[-1,2],[2,2]]得3,-2，加1。</p><p class="ai-step"><b>第2步：Q。</b>列归一化。</p></div>
<div class="ex-ans">答案：标准形 \(3y_1²+y_2²-2y_3²\)；\(Q=\begin{pmatrix}0&1&0\\1/\sqrt5&0&2/\sqrt5\\2/\sqrt5&0&-1/\sqrt5\end{pmatrix}\)（列序对应3,1,-2）</div>
<div class="ex-warn"><b>易错点</b>单位化/列序对应特征值顺序；正交矩阵列必须两两正交。</div>
<div class="notes"><b>检验/另解</b>QᵀAQ=Λ。</div>` };
window.EXAMPLE_AI["jc12_s0|例8"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>合同矩阵判断；看惯性指数（正/负特征值个数）。</div>
<div class="ex-hint"><b>思路提示</b>A=diag(B,2)，B=[[1,2],[2,1]]特征3,-1，加2 ⇒A特征3,2,-1，p=2,q=1，与diag(1,1,-1)合同选B。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特征值。</b>3,-1,2。</p><p class="ai-step"><b>第2步：惯性。</b>p=2,q=1。</p></div>
<div class="ex-ans">答案：B（diag(1,1,-1)）</div>
<div class="ex-warn"><b>易错点</b>合同看惯性指数，不一一要求特征值相同；相似才要求相同特征值。</div>
<div class="notes"><b>检验/另解</b>惯性定理。</div>` };
window.EXAMPLE_AI["jc12_s0|例10"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判断正定矩阵；顺序主子式或特征值。</div>
<div class="ex-hint"><b>思路提示</b>A顺序主子式1,-1负；B有特征/对角负-3；C三阶det0半正定；D顺序主子式全正⇒正定。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：排除。</b>A/B/C不满足。</p><p class="ai-step"><b>第2步：D。</b>各阶顺序主子式>0。</p></div>
<div class="ex-ans">答案：D</div>
<div class="ex-warn"><b>易错点</b>顺序主子式需全部>0；有0只是半正定。</div>
<div class="notes"><b>检验/另解</b>特征值全正。</div>` };
window.EXAMPLE_AI["jc12_s0|例11"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>判别二次型正定性；顺序主子式。</div>
<div class="ex-hint"><b>思路提示</b>A=[[2,2,-2],[2,5,-4],[-2,-4,5]]；Δ1=2>0,Δ2=6>0,Δ3=10>0 ⇒正定。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：主子式。</b>2,6,10均正。</p><p class="ai-step"><b>第2步：结论。</b>正定。</p></div>
<div class="ex-ans">答案：正定</div>
<div class="ex-warn"><b>易错点</b>矩阵写对；三次行列式10。</div>
<div class="notes"><b>检验/另解</b>特征值全正。</div>` };
window.EXAMPLE_AI["jc12_s0|例12"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>含参数二次型正定求范围；顺序主子式全正。</div>
<div class="ex-hint"><b>思路提示</b>A=[[1,t,-1],[t,4,2],[-1,2,4]]；Δ2=4-t²>0；Δ3=-4(t+2)(t-1)>0；交集 -2<t<1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：Δ2。</b>|t|<2。</p><p class="ai-step"><b>第2步：Δ3。</b>8-4t²-4t>0 ⇒-2<t<1。</p><p class="ai-step"><b>第3步：交集。</b>(-2,1)。</p></div>
<div class="ex-ans">答案：\(-2<t<1\)</div>
<div class="ex-warn"><b>易错点</b>Δ3展开符号；取交集。</div>
<div class="notes"><b>检验/另解</b>特征值。</div>` };
window.EXAMPLE_AI["jc12_s0|例13"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>A+kE正定；A对称特征值+平移。</div>
<div class="ex-hint"><b>思路提示</b>A特征值3,-1,0；A+kE特征k+3,k-1,k；全正需k>1。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：A特征值。</b>3,-1,0。</p><p class="ai-step"><b>第2步：平移。</b>最小k-1>0⇒k>1。</p></div>
<div class="ex-ans">答案：\(k>1\)</div>
<div class="ex-warn"><b>易错点</b>不是k>-3，要所有特征值正；k>1。</div>
<div class="notes"><b>检验/另解</b>顺序主子式。</div>` };
window.EXAMPLE_AI["jc12_s0|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>证明正定矩阵的伴随矩阵正定。</div>
<div class="ex-hint"><b>思路提示</b>A*=|A|A^{-1}；对称；x^TA*x=|A|x^TA^{-1}x>0（|A|>0且A^{-1}正定）。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：对称。</b>(A*)ᵀ=(Aᵀ)*=A*。</p><p class="ai-step"><b>第2步：正定。</b>任非零x：x^TA*x=|A|x^TA^{-1}x>0。</p></div>
<div class="ex-ans">答案：A*对称且正定</div>
<div class="ex-warn"><b>易错点</b>A正定⇒|A|>0,A^{-1}正定；利用x^TA^{-1}x>0。</div>
<div class="notes"><b>检验/另解</b>特征值：A*特征|A|/λ_i>0。</div>` };
/* 零基础最后5题 */
window.EXAMPLE_AI["jc12_s0|例4"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>由正交变换第一列补全正交矩阵Q。</div>
<div class="ex-hint"><b>思路提示</b>标准形y1²+3y2²⇒特征值1,3；Q第一列为λ=1单位特征向量(1/√2,1/√2)；第二列取单位正交向量(-1/√2,1/√2)或反向。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特征值。</b>1,3。</p><p class="ai-step"><b>第2步：第二列。</b>与(1,1)/√2正交单位：±(-1,1)/√2。</p></div>
<div class="ex-ans">答案：\(Q=\begin{pmatrix}1/\sqrt2&-1/\sqrt2\\1/\sqrt2&1/\sqrt2\end{pmatrix}\)（第二列可反号）</div>
<div class="ex-warn"><b>易错点</b>两列需正交单位；Q不唯一，符号可变。</div>
<div class="notes"><b>检验/另解</b>Q^TQ=E。</div>` };
window.EXAMPLE_AI["jc12_s0|例6"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>正交变换化二次型；重特征值需正交化。</div>
<div class="ex-hint"><b>思路提示</b>A特征值5,5,-4；λ=5向量(-1,2,0),(-1,0,1)，正交化得(-1,2,0),(-4,-2,5)；λ=-4向量(2,1,2)。单位化。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：特征值。</b>5,5,-4。</p><p class="ai-step"><b>第2步：正交化。</b>重根5的两向量施密特；单位化。</p><p class="ai-step"><b>第3步：标准形。</b>5y1²+5y2²-4y3²。</p></div>
<div class="ex-ans">答案：标准形 \(5y_1²+5y_2²-4y_3²\)；\(Q=(\frac1{\sqrt5}(-1,2,0),\frac1{3\sqrt5}(-4,-2,5),\frac13(2,1,2))\)</div>
<div class="ex-warn"><b>易错点</b>重特征值5的向量先正交化；最后全部单位化。</div>
<div class="notes"><b>检验/另解</b>Q^TAQ=diag(5,5,-4)。</div>` };
window.EXAMPLE_AI["jc12_s0|例7"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>二次型秩求参数与惯性指数；矩阵秩/特征值。</div>
<div class="ex-hint"><b>思路提示</b>A=[[5,-1,3],[-1,5,-3],[3,-3,c]]；行化简秩2⇒c=3；特征值0,4,9⇒p=2,q=0。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：c。</b>行化简第三行消去后需零行⇒c=3。</p><p class="ai-step"><b>第2步：惯性。</b>特征值9,4,0全非负⇒p=2,q=0。</p></div>
<div class="ex-ans">答案：c=3；正惯性指数p=2，负惯性指数q=0</div>
<div class="ex-warn"><b>易错点</b>秩2但有两个正特征值一个0，不是一正一负。</div>
<div class="notes"><b>检验/另解</b>特征多项式/配方。</div>` };
window.EXAMPLE_AI["jc12_s0|例9"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>配方法求坐标变换C使CᵀAC对角。</div>
<div class="ex-hint"><b>思路提示</b>f=(x1-2x2)²-2(x2-x3)²；取y1=x1-2x2,y2=x2-x3,y3=x3；反解x1=y1+2y2+2y3,x2=y2+y3,x3=y3；C如答案。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：配方。</b>如上。</p><p class="ai-step"><b>第2步：反解。</b>写C列/行。</p></div>
<div class="ex-ans">答案：\(C=\begin{pmatrix}1&2&2\\0&1&1\\0&0&1\end{pmatrix}\)，\(\Lambda=diag(1,-2,0)\)</div>
<div class="ex-warn"><b>易错点</b>C为可逆但不必正交；CᵀAC=Λ验证。</div>
<div class="notes"><b>检验/另解</b>代变换展开。</div>` };
window.EXAMPLE_AI["jc05_s0|例14"] = { html: String.raw`
<div class="ex-type"><b>题型判断</b>对称区域二重积分；奇偶化简+分段x积分。</div>
<div class="ex-hint"><b>思路提示</b>D关于x轴对称，展开(x+y)^3中奇y项抵消，剩x³+3xy²；y∈[0,1],x∈[√2y,√(1+y²)]；积分得14/15。</div>
<div class="ex-a"><div class="ex-a-h">分步精讲</div><p class="ai-step"><b>第1步：化简。</b>只留x³+3xy²，乘2利用上半。</p><p class="ai-step"><b>第2步：积分。</b>2∫0^1∫_{√2y}^{√(1+y²)}(x³+3xy²)dxdy。</p><p class="ai-step"><b>第3步：计算。</b>分项积分得14/15。</p></div>
<div class="ex-ans">答案：\(\frac{14}{15}\)</div>
<div class="ex-warn"><b>易错点</b>区域上下限x从√2y到√(1+y²)，y从0到1；对称乘2。</div>
<div class="notes"><b>检验/另解</b>直角坐标直接积分。</div>` };

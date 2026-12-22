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

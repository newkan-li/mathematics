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

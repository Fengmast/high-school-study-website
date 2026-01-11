// 题目数据 - 高中数学学习助手
// 包含近几年高考常考题型和解题技巧

const categories = [
  {
    id: 'function',
    name: '函数',
    description: '函数的性质、图像、应用等',
    icon: '📈',
    problemCount: 8
  },
  {
    id: 'derivative',
    name: '导数',
    description: '导数的计算与应用',
    icon: '📊',
    problemCount: 6
  },
  {
    id: 'sequence',
    name: '数列',
    description: '等差数列、等比数列、递推数列',
    icon: '🔢',
    problemCount: 7
  },
  {
    id: 'triangle',
    name: '三角函数',
    description: '三角函数的性质与恒等变换',
    icon: '📐',
    problemCount: 6
  },
  {
    id: 'geometry',
    name: '立体几何',
    description: '空间几何体的性质与计算',
    icon: '🔷',
    problemCount: 5
  },
  {
    id: 'probability',
    name: '概率统计',
    description: '概率计算与统计分析',
    icon: '🎲',
    problemCount: 5
  },
  {
    id: 'inequality',
    name: '不等式',
    description: '基本不等式、线性规划等',
    icon: '⚖️',
    problemCount: 4
  },
  {
    id: 'analytic',
    name: '解析几何',
    description: '直线、圆、圆锥曲线',
    icon: '📉',
    problemCount: 6
  }
];

const problems = [
  // ========== 函数类题目 ==========
  {
    id: 'func-001',
    title: '二次函数最值问题',
    category: '函数',
    categoryId: 'function',
    difficulty: 'medium',
    question: '已知函数 f(x) = x^2 - 4x + 3，求函数在区间 [0, 5] 上的最大值和最小值。',
    steps: [
      {
        step: 1,
        title: '分析函数性质',
        content: '首先判断二次函数的开口方向：a = 1 > 0，所以开口向上。',
        explanation: '二次函数 f(x) = ax^2 + bx + c 的开口方向由 a 的符号决定。a > 0 开口向上，a < 0 开口向下。',
        tip: '记住：开口向上有最小值，开口向下有最大值'
      },
      {
        step: 2,
        title: '求对称轴',
        content: '对称轴 x = -b/(2a) = -(-4)/(2×1) = 2',
        explanation: '二次函数的对称轴公式是 x = -b/(2a)，顶点在对称轴上。',
        tip: '对称轴是函数图像的关键点，最值通常出现在对称轴或区间端点'
      },
      {
        step: 3,
        title: '判断对称轴是否在区间内',
        content: '对称轴 x = 2，区间是 [0, 5]，2 ∈ [0, 5]，所以对称轴在区间内。',
        explanation: '如果对称轴在区间内，最值可能在对称轴处取得；如果不在，最值在端点取得。',
        tip: '这是解题的关键判断步骤！'
      },
      {
        step: 4,
        title: '计算关键点的函数值',
        content: 'f(0) = 0^2 - 4×0 + 3 = 3\nf(2) = 2^2 - 4×2 + 3 = -1\nf(5) = 5^2 - 4×5 + 3 = 8',
        explanation: '需要比较区间端点和对称轴处的函数值，找出最大值和最小值。',
        tip: '列表比较更清晰，不容易出错'
      },
      {
        step: 5,
        title: '得出结论',
        content: '最大值：f(5) = 8，最小值：f(2) = -1',
        explanation: '在闭区间上，二次函数的最值一定存在，比较所有关键点的函数值即可。',
        tip: '记得检查答案是否合理，最大值应该大于最小值'
      }
    ],
    keyPoints: [
      '二次函数开口方向由 a 的符号决定',
      '对称轴公式：x = -b/(2a)',
      '闭区间上的最值一定存在',
      '需要比较端点值和对称轴处的值'
    ],
    tags: ['二次函数', '最值', '区间']
  },
  {
    id: 'func-002',
    title: '函数的奇偶性判断',
    category: '函数',
    categoryId: 'function',
    difficulty: 'easy',
    question: '判断函数 f(x) = x^3 + x 的奇偶性。',
    steps: [
      {
        step: 1,
        title: '理解奇偶性定义',
        content: '奇函数：f(-x) = -f(x)；偶函数：f(-x) = f(x)',
        explanation: '判断函数奇偶性的关键是计算 f(-x)，然后与 f(x) 或 -f(x) 比较。',
        tip: '先判断定义域是否关于原点对称，这是前提条件'
      },
      {
        step: 2,
        title: '计算 f(-x)',
        content: 'f(-x) = (-x)^3 + (-x) = -x^3 - x = -(x^3 + x) = -f(x)',
        explanation: '将 -x 代入函数表达式，化简后看是否等于 -f(x) 或 f(x)。',
        tip: '注意负号的运算：(-x)^3 = -x^3'
      },
      {
        step: 3,
        title: '得出结论',
        content: '因为 f(-x) = -f(x)，所以函数 f(x) = x^3 + x 是奇函数。',
        explanation: '满足 f(-x) = -f(x) 的函数是奇函数，图像关于原点对称。',
        tip: '奇函数在原点处如果有定义，则 f(0) = 0'
      }
    ],
    keyPoints: [
      '奇函数：f(-x) = -f(x)',
      '偶函数：f(-x) = f(x)',
      '判断前先检查定义域是否关于原点对称',
      '奇函数图像关于原点对称'
    ],
    tags: ['函数', '奇偶性', '性质']
  },
  {
    id: 'func-003',
    title: '复合函数求值',
    category: '函数',
    categoryId: 'function',
    difficulty: 'medium',
    question: '已知 f(x) = 2x + 1，g(x) = x^2，求 f(g(2)) 和 g(f(2))。',
    steps: [
      {
        step: 1,
        title: '理解复合函数',
        content: 'f(g(x)) 表示先计算 g(x)，再将结果代入 f(x)',
        explanation: '复合函数是从内到外依次计算，注意运算顺序。',
        tip: '记住：f(g(x)) 是先 g 后 f'
      },
      {
        step: 2,
        title: '计算 f(g(2))',
        content: '先算 g(2) = 2^2 = 4\n再算 f(4) = 2×4 + 1 = 9\n所以 f(g(2)) = 9',
        explanation: '先计算内层函数 g(2)，得到 4，再将 4 代入外层函数 f(x)。',
        tip: '一步步计算，不要跳步'
      },
      {
        step: 3,
        title: '计算 g(f(2))',
        content: '先算 f(2) = 2×2 + 1 = 5\n再算 g(5) = 5^2 = 25\n所以 g(f(2)) = 25',
        explanation: '注意 f(g(2)) 和 g(f(2)) 的结果不同，说明复合函数不满足交换律。',
        tip: '复合函数一般不可交换，f(g(x)) ≠ g(f(x))'
      }
    ],
    keyPoints: [
      '复合函数从内到外计算',
      'f(g(x)) 表示先算 g(x)，再算 f',
      '复合函数一般不满足交换律',
      '注意运算顺序'
    ],
    tags: ['函数', '复合函数', '求值']
  },
  {
    id: 'func-004',
    title: '函数的零点问题（高考常考）',
    category: '函数',
    categoryId: 'function',
    difficulty: 'hard',
    question: '已知函数 f(x) = x^3 - 3x + 1，判断函数在区间 (-2, 2) 内零点的个数。',
    steps: [
      {
        step: 1,
        title: '理解零点定理',
        content: '如果函数 f(x) 在 [a, b] 上连续，且 f(a)·f(b) < 0，则 f(x) 在 (a, b) 内至少有一个零点。',
        explanation: '零点定理是判断函数零点存在性的重要工具，需要函数连续且端点函数值异号。',
        tip: '注意：端点函数值必须异号，同号不能确定'
      },
      {
        step: 2,
        title: '计算关键点的函数值',
        content: 'f(-2) = (-2)^3 - 3×(-2) + 1 = -8 + 6 + 1 = -1\nf(0) = 0 - 0 + 1 = 1\nf(1) = 1 - 3 + 1 = -1\nf(2) = 8 - 6 + 1 = 3',
        explanation: '选择一些关键点计算函数值，找出函数值符号变化的区间。',
        tip: '通常选择整数点或特殊点，计算方便'
      },
      {
        step: 3,
        title: '分析函数单调性',
        content: "f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)\n当 x < -1 时，f'(x) > 0，函数递增\n当 -1 < x < 1 时，f'(x) < 0，函数递减\n当 x > 1 时，f'(x) > 0，函数递增",
        explanation: '通过导数判断函数单调性，可以更准确地确定零点个数。',
        tip: '结合单调性和函数值符号变化，可以确定零点个数'
      },
      {
        step: 4,
        title: '确定零点个数',
        content: '在 (-2, -1)：f(-2) < 0，f(-1) > 0，且函数递增，有1个零点\n在 (-1, 1)：f(-1) > 0，f(1) < 0，且函数递减，有1个零点\n在 (1, 2)：f(1) < 0，f(2) > 0，且函数递增，有1个零点\n所以共有3个零点',
        explanation: '在每个单调区间内，如果端点函数值异号，则在该区间内有且仅有一个零点。',
        tip: '这是高考常考的题型，要熟练掌握'
      }
    ],
    keyPoints: [
      '零点定理：连续函数在端点异号则必有零点',
      '结合单调性可以确定零点个数',
      '三次函数最多有3个零点',
      '要分段讨论，不要遗漏'
    ],
    tags: ['函数', '零点', '单调性', '高考常考']
  },
  {
    id: 'func-005',
    title: '分段函数求值',
    category: '函数',
    categoryId: 'function',
    difficulty: 'medium',
    question: '已知函数 f(x) = { x + 1, x < 0; x^2, 0 ≤ x < 2; 2x - 1, x ≥ 2 }，求 f(-1), f(1), f(3)。',
    steps: [
      {
        step: 1,
        title: '理解分段函数',
        content: '分段函数在不同区间有不同的表达式，需要根据自变量的值选择对应的表达式。',
        explanation: '分段函数的关键是判断自变量属于哪个区间，然后使用对应的表达式。',
        tip: '注意区间的端点归属，通常题目会明确说明'
      },
      {
        step: 2,
        title: '计算 f(-1)',
        content: '因为 -1 < 0，所以使用第一个表达式：f(x) = x + 1\nf(-1) = -1 + 1 = 0',
        explanation: '-1 属于 x < 0 的区间，所以使用 f(x) = x + 1。',
        tip: '先判断区间，再选择表达式'
      },
      {
        step: 3,
        title: '计算 f(1)',
        content: '因为 0 ≤ 1 < 2，所以使用第二个表达式：f(x) = x^2\nf(1) = 1^2 = 1',
        explanation: '1 属于 0 ≤ x < 2 的区间，所以使用 f(x) = x^2。',
        tip: '注意等号的位置，0 ≤ x < 2 表示包含0但不包含2'
      },
      {
        step: 4,
        title: '计算 f(3)',
        content: '因为 3 ≥ 2，所以使用第三个表达式：f(x) = 2x - 1\nf(3) = 2×3 - 1 = 5',
        explanation: '3 属于 x ≥ 2 的区间，所以使用 f(x) = 2x - 1。',
        tip: '分段函数是高考必考题型，要熟练掌握'
      }
    ],
    keyPoints: [
      '分段函数需要根据区间选择表达式',
      '注意区间的端点归属',
      '要仔细判断自变量属于哪个区间',
      '分段函数是高考常考题型'
    ],
    tags: ['函数', '分段函数', '求值', '高考常考']
  },
  {
    id: 'func-006',
    title: '指数函数与对数函数',
    category: '函数',
    categoryId: 'function',
    difficulty: 'medium',
    question: '解方程：2^x = 8 和 log_2(x) = 3',
    steps: [
      {
        step: 1,
        title: '解指数方程 2^x = 8',
        content: '将8写成2的幂：8 = 2^3\n所以 2^x = 2^3\n因此 x = 3',
        explanation: '指数方程通常通过化为同底数来求解，利用 a^x = a^y 则 x = y。',
        tip: '记住常用数的幂：2^3=8, 2^4=16, 3^2=9, 5^2=25 等'
      },
      {
        step: 2,
        title: '解对数方程 log_2(x) = 3',
        content: '根据对数定义：log_a(b) = c 等价于 a^c = b\n所以 log_2(x) = 3 等价于 2^3 = x\n因此 x = 8',
        explanation: '对数方程可以通过转化为指数方程来求解，这是对数和指数的互逆关系。',
        tip: '记住：log_a(b) = c ⟺ a^c = b'
      },
      {
        step: 3,
        title: '验证答案',
        content: '验证：2^3 = 8 ✓\n验证：log_2(8) = 3 ✓',
        explanation: '解方程后要验证答案，确保满足原方程。',
        tip: '验证是检查答案正确性的好习惯'
      }
    ],
    keyPoints: [
      '指数方程：化为同底数 a^x = a^y ⟹ x = y',
      '对数方程：log_a(b) = c ⟺ a^c = b',
      '记住常用数的幂和对数值',
      '解后要验证答案'
    ],
    tags: ['函数', '指数函数', '对数函数', '方程']
  },
  {
    id: 'func-007',
    title: '函数的周期性',
    category: '函数',
    categoryId: 'function',
    difficulty: 'medium',
    question: '已知函数 f(x) 满足 f(x + 2) = f(x)，且 f(1) = 3，求 f(5) 和 f(2023)。',
    steps: [
      {
        step: 1,
        title: '理解周期性',
        content: 'f(x + 2) = f(x) 表示函数的周期是 2，即每增加 2，函数值重复。',
        explanation: '如果 f(x + T) = f(x) 对所有 x 成立，则 T 是函数的周期。',
        tip: '周期函数的值会重复出现'
      },
      {
        step: 2,
        title: '求 f(5)',
        content: 'f(5) = f(3 + 2) = f(3) = f(1 + 2) = f(1) = 3',
        explanation: '利用周期性，将 5 逐步减去周期 2，直到得到已知的函数值。',
        tip: 'f(5) = f(3) = f(1) = 3'
      },
      {
        step: 3,
        title: '求 f(2023)',
        content: '2023 = 1 + 2022 = 1 + 2×1011\n所以 f(2023) = f(1 + 2×1011) = f(1) = 3',
        explanation: '对于较大的数，可以写成 1 + 2k 的形式，然后利用周期性。',
        tip: '2023 除以 2 的余数是 1，所以 f(2023) = f(1)'
      },
      {
        step: 4,
        title: '一般方法',
        content: '如果周期是 T，要求 f(a)，可以计算 a 除以 T 的余数 r，则 f(a) = f(r)',
        explanation: '这是处理周期函数的一般方法，特别适用于大数值。',
        tip: '记住：f(a) = f(a mod T)，其中 mod 表示取余'
      }
    ],
    keyPoints: [
      '周期函数：f(x + T) = f(x)',
      '利用周期性可以简化计算',
      'f(a) = f(a mod T)',
      '周期函数是高考常考内容'
    ],
    tags: ['函数', '周期性', '性质']
  },
  {
    id: 'func-008',
    title: '反函数问题',
    category: '函数',
    categoryId: 'function',
    difficulty: 'hard',
    question: '已知函数 f(x) = 2x + 1，求其反函数 f^(-1)(x)，并求 f^(-1)(5)。',
    steps: [
      {
        step: 1,
        title: '理解反函数',
        content: '如果 y = f(x)，则反函数 x = f^(-1)(y)，即反函数是原函数的逆映射。',
        explanation: '反函数将原函数的输出映射回输入，图像关于直线 y = x 对称。',
        tip: '只有一一对应的函数才有反函数'
      },
      {
        step: 2,
        title: '求反函数表达式',
        content: '设 y = f(x) = 2x + 1\n解出 x：y = 2x + 1\n2x = y - 1\nx = (y - 1)/2\n所以 f^(-1)(y) = (y - 1)/2\n通常写成 f^(-1)(x) = (x - 1)/2',
        explanation: '求反函数的一般步骤：1) 设 y = f(x)；2) 解出 x；3) 交换 x 和 y。',
        tip: '记住：先解出 x，再交换变量'
      },
      {
        step: 3,
        title: '求 f^(-1)(5)',
        content: 'f^(-1)(5) = (5 - 1)/2 = 4/2 = 2',
        explanation: '直接将 5 代入反函数表达式计算。',
        tip: '也可以利用 f(2) = 5，所以 f^(-1)(5) = 2'
      },
      {
        step: 4,
        title: '验证',
        content: 'f(2) = 2×2 + 1 = 5\nf^(-1)(5) = 2\n所以 f(f^(-1)(5)) = f(2) = 5 ✓',
        explanation: '验证：f(f^(-1)(x)) = x 和 f^(-1)(f(x)) = x，这是反函数的性质。',
        tip: '反函数满足：f(f^(-1)(x)) = f^(-1)(f(x)) = x'
      }
    ],
    keyPoints: [
      '反函数是原函数的逆映射',
      '求反函数：设 y = f(x)，解出 x，再交换变量',
      'f(f^(-1)(x)) = f^(-1)(f(x)) = x',
      '反函数图像关于 y = x 对称'
    ],
    tags: ['函数', '反函数', '性质']
  },
  
  // ========== 导数类题目 ==========
  {
    id: 'derivative-001',
    title: '利用导数求函数的单调性',
    category: '导数',
    categoryId: 'derivative',
    difficulty: 'hard',
    question: '已知函数 f(x) = x^3 - 3x^2 + 2，求函数的单调区间。',
    steps: [
      {
        step: 1,
        title: '求导函数',
        content: "f'(x) = 3x^2 - 6x = 3x(x - 2)",
        explanation: '对函数求导，得到导函数。导函数的符号决定原函数的单调性。',
        tip: "记住基本求导公式：(x^n)' = nx^(n-1)"
      },
      {
        step: 2,
        title: '求导函数的零点',
        content: "令 f'(x) = 0，得 3x(x - 2) = 0，所以 x = 0 或 x = 2",
        explanation: '导函数的零点（驻点）是函数单调性可能改变的点。',
        tip: '这些点将数轴分成几个区间，分别讨论每个区间的单调性'
      },
      {
        step: 3,
        title: '列表分析各区间导函数符号',
        content: "区间 (-∞, 0): 取 x = -1, f'(-1) = 3×(-1)×(-3) = 9 > 0\n区间 (0, 2): 取 x = 1, f'(1) = 3×1×(-1) = -3 < 0\n区间 (2, +∞): 取 x = 3, f'(3) = 3×3×1 = 9 > 0",
        explanation: "在每个区间内取一个测试点，代入导函数判断符号。f'(x) > 0 函数递增，f'(x) < 0 函数递减。",
        tip: '选择简单的测试点，如 -1, 1, 3 等，计算方便'
      },
      {
        step: 4,
        title: '得出结论',
        content: '函数在 (-∞, 0) 和 (2, +∞) 上单调递增，在 (0, 2) 上单调递减。',
        explanation: '根据导函数的符号，可以确定原函数在各区间的单调性。',
        tip: '写答案时注意区间的开闭性，通常写开区间'
      }
    ],
    keyPoints: [
      '导函数大于0，原函数递增',
      '导函数小于0，原函数递减',
      '导函数的零点是关键点',
      '用测试点法判断导函数符号'
    ],
    tags: ['导数', '单调性', '求导']
  },
  {
    id: 'derivative-002',
    title: '利用导数求函数极值',
    category: '导数',
    categoryId: 'derivative',
    difficulty: 'hard',
    question: '求函数 f(x) = x^3 - 6x^2 + 9x + 1 的极值。',
    steps: [
      {
        step: 1,
        title: '求导函数',
        content: "f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x-1)(x-3)",
        explanation: '对函数求导，得到导函数。极值点出现在导函数的零点处。',
        tip: '因式分解可以快速找到零点'
      },
      {
        step: 2,
        title: '求导函数的零点',
        content: "令 f'(x) = 0，得 3(x-1)(x-3) = 0，所以 x = 1 或 x = 3",
        explanation: '导函数的零点是可能的极值点，需要进一步判断。',
        tip: '这些点称为驻点，但不一定是极值点'
      },
      {
        step: 3,
        title: '判断极值',
        content: "当 x < 1 时，f'(x) > 0，函数递增\n当 1 < x < 3 时，f'(x) < 0，函数递减\n当 x > 3 时，f'(x) > 0，函数递增\n所以 x = 1 是极大值点，x = 3 是极小值点",
        explanation: '通过导函数符号的变化判断：从左到右，由正变负是极大值，由负变正是极小值。',
        tip: '极大值：先增后减；极小值：先减后增'
      },
      {
        step: 4,
        title: '计算极值',
        content: 'f(1) = 1 - 6 + 9 + 1 = 5（极大值）\nf(3) = 27 - 54 + 27 + 1 = 1（极小值）',
        explanation: '将极值点代入原函数，得到极值。',
        tip: '记得代入原函数，不是导函数'
      }
    ],
    keyPoints: [
      '极值点出现在导函数零点处',
      '通过导函数符号变化判断极大值或极小值',
      '极大值：先增后减；极小值：先减后增',
      '极值点要代入原函数计算'
    ],
    tags: ['导数', '极值', '最值']
  },
  {
    id: 'derivative-003',
    title: '导数的实际应用（最优化问题）',
    category: '导数',
    categoryId: 'derivative',
    difficulty: 'hard',
    question: '用边长为 12cm 的正方形铁皮，四角各剪去一个边长为 x cm 的小正方形，然后折成一个无盖的长方体盒子。当 x 为多少时，盒子的容积最大？',
    steps: [
      {
        step: 1,
        title: '建立函数关系',
        content: '盒子的底边长：12 - 2x\n盒子的高：x\n容积 V = (12 - 2x)^2 × x = (144 - 48x + 4x^2) × x = 4x^3 - 48x^2 + 144x',
        explanation: '根据题意建立函数关系，用 x 表示容积 V。',
        tip: '注意：x 的取值范围是 0 < x < 6'
      },
      {
        step: 2,
        title: '求导函数',
        content: "V'(x) = 12x^2 - 96x + 144 = 12(x^2 - 8x + 12) = 12(x - 2)(x - 6)",
        explanation: '对容积函数求导，找到可能的极值点。',
        tip: '因式分解可以快速找到零点'
      },
      {
        step: 3,
        title: '求导函数的零点',
        content: "令 V'(x) = 0，得 x = 2 或 x = 6\n因为 0 < x < 6，所以 x = 6 不在定义域内\n所以 x = 2 是唯一的驻点",
        explanation: '找到导函数的零点，并检查是否在定义域内。',
        tip: '注意定义域的限制'
      },
      {
        step: 4,
        title: '判断极值',
        content: "当 0 < x < 2 时，V'(x) > 0，函数递增\n当 2 < x < 6 时，V'(x) < 0，函数递减\n所以 x = 2 是极大值点",
        explanation: '通过导函数符号变化判断，x = 2 是极大值点，即容积最大。',
        tip: '这是最优化问题的典型解法'
      },
      {
        step: 5,
        title: '计算最大容积',
        content: 'V(2) = 4×2^3 - 48×2^2 + 144×2 = 32 - 192 + 288 = 128 cm³',
        explanation: '将 x = 2 代入容积函数，得到最大容积。',
        tip: '最优化问题是高考必考题型，要熟练掌握'
      }
    ],
    keyPoints: [
      '最优化问题：建立函数关系 → 求导 → 找极值',
      '注意定义域的限制',
      '实际问题要考虑实际意义',
      '这是高考必考题型'
    ],
    tags: ['导数', '最优化', '实际应用', '高考必考']
  },
  {
    id: 'derivative-004',
    title: '导数的几何意义（切线问题）',
    category: '导数',
    categoryId: 'derivative',
    difficulty: 'medium',
    question: '已知函数 f(x) = x^2，求曲线 y = f(x) 在点 (2, 4) 处的切线方程。',
    steps: [
      {
        step: 1,
        title: '理解导数的几何意义',
        content: "函数 f(x) 在点 x0 处的导数 f'(x0) 表示曲线在该点处切线的斜率。",
        explanation: '导数的几何意义是切线的斜率，这是解决切线问题的关键。',
        tip: "记住：k = f'(x0)"
      },
      {
        step: 2,
        title: '求导函数',
        content: "f'(x) = 2x",
        explanation: '先求导函数，然后代入点的横坐标得到斜率。',
        tip: "记住：(x^n)' = nx^(n-1)"
      },
      {
        step: 3,
        title: '求切线斜率',
        content: "k = f'(2) = 2×2 = 4",
        explanation: '将 x = 2 代入导函数，得到切线的斜率。',
        tip: '切线的斜率就是该点处的导数值'
      },
      {
        step: 4,
        title: '写出切线方程',
        content: '点斜式：y - y0 = k(x - x0)\ny - 4 = 4(x - 2)\ny = 4x - 8 + 4\ny = 4x - 4',
        explanation: '利用点斜式方程，代入已知点和斜率，得到切线方程。',
        tip: '点斜式：y - y0 = k(x - x0)'
      }
    ],
    keyPoints: [
      "导数的几何意义：f'(x0) 是切线的斜率",
      '切线方程：y - y0 = k(x - x0)',
      '先求导，再代入点，最后写方程',
      '这是高考常考题型'
    ],
    tags: ['导数', '切线', '几何意义', '高考常考']
  },
  {
    id: 'derivative-005',
    title: '含参数的导数问题',
    category: '导数',
    categoryId: 'derivative',
    difficulty: 'hard',
    question: '已知函数 f(x) = x^3 + ax^2 + bx + 1 在 x = 1 处取得极值，且 f(1) = 0，求 a 和 b 的值。',
    steps: [
      {
        step: 1,
        title: '利用极值条件',
        content: "因为 f(x) 在 x = 1 处取得极值，所以 f'(1) = 0",
        explanation: '函数在极值点处的导数为 0，这是极值的必要条件。',
        tip: "记住：极值点处 f'(x) = 0"
      },
      {
        step: 2,
        title: '求导函数',
        content: "f'(x) = 3x^2 + 2ax + b",
        explanation: '对函数求导，得到含参数的导函数。',
        tip: '注意参数 a 和 b 在导函数中的位置'
      },
      {
        step: 3,
        title: '建立方程组',
        content: "f'(1) = 3 + 2a + b = 0  ...(1)\nf(1) = 1 + a + b + 1 = a + b + 2 = 0  ...(2)",
        explanation: '根据极值条件和函数值条件，建立关于 a 和 b 的方程组。',
        tip: '两个条件，两个未知数，可以求解'
      },
      {
        step: 4,
        title: '解方程组',
        content: '由(2)得：b = -a - 2\n代入(1)：3 + 2a + (-a - 2) = 0\n3 + 2a - a - 2 = 0\na + 1 = 0\na = -1\n所以 b = -(-1) - 2 = 1 - 2 = -1',
        explanation: '解方程组，求出参数 a 和 b 的值。',
        tip: '代入消元法是常用的方法'
      }
    ],
    keyPoints: [
      '极值点处导数为0：f\'(x0) = 0',
      '利用已知条件建立方程组',
      '含参数问题要充分利用条件',
      '这是高考压轴题常见类型'
    ],
    tags: ['导数', '极值', '参数', '高考压轴']
  },
  {
    id: 'derivative-006',
    title: '导数的综合应用',
    category: '导数',
    categoryId: 'derivative',
    difficulty: 'hard',
    question: '已知函数 f(x) = e^x - ax - 1，讨论函数 f(x) 的零点个数。',
    steps: [
      {
        step: 1,
        title: '分析问题',
        content: '需要讨论参数 a 的不同取值对函数零点个数的影响。',
        explanation: '含参数的函数零点问题，通常需要分类讨论参数。',
        tip: '这是高考压轴题的典型题型'
      },
      {
        step: 2,
        title: '求导函数',
        content: "f'(x) = e^x - a",
        explanation: '对函数求导，分析函数的单调性。',
        tip: "记住：(e^x)' = e^x"
      },
      {
        step: 3,
        title: '分类讨论',
        content: '情况1：a ≤ 0 时，f\'(x) = e^x - a > 0，函数单调递增\nf(0) = 1 - 0 - 1 = 0，所以 x = 0 是唯一零点\n\n情况2：a > 0 时，令 f\'(x) = 0，得 x = ln(a)\n当 x < ln(a) 时，f\'(x) < 0，函数递减\n当 x > ln(a) 时，f\'(x) > 0，函数递增\n所以 x = ln(a) 是极小值点',
        explanation: '根据参数 a 的取值，分类讨论函数的单调性和极值。',
        tip: '分类讨论是解决含参数问题的关键'
      },
      {
        step: 4,
        title: '进一步分析 a > 0 的情况',
        content: 'f(ln(a)) = a - a·ln(a) - 1 = a(1 - ln(a)) - 1\n如果 f(ln(a)) > 0，无零点\n如果 f(ln(a)) = 0，一个零点\n如果 f(ln(a)) < 0，两个零点',
        explanation: '通过极小值的符号判断零点个数。',
        tip: '结合单调性和极值判断零点个数'
      }
    ],
    keyPoints: [
      '含参数问题要分类讨论',
      '结合单调性和极值判断零点',
      '这是高考压轴题常见类型',
      '需要综合分析能力'
    ],
    tags: ['导数', '零点', '参数讨论', '高考压轴']
  },
  
  // ========== 数列类题目 ==========
  {
    id: 'sequence-001',
    title: '等差数列求和',
    category: '数列',
    categoryId: 'sequence',
    difficulty: 'easy',
    question: '已知等差数列 {an} 的首项 a1 = 3，公差 d = 2，前 n 项和为 Sn，求 S10。',
    steps: [
      {
        step: 1,
        title: '确定已知条件',
        content: 'a1 = 3, d = 2, n = 10',
        explanation: '明确题目给出的所有已知条件，这是解题的基础。',
        tip: '把已知条件列出来，避免遗漏'
      },
      {
        step: 2,
        title: '选择求和公式',
        content: '使用公式：Sn = n(a1 + an)/2 或 Sn = na1 + n(n-1)d/2',
        explanation: '等差数列有两个求和公式，根据已知条件选择更方便的。',
        tip: '如果知道首项和末项，用第一个公式；如果知道首项和公差，用第二个公式'
      },
      {
        step: 3,
        title: '先求末项（方法一）',
        content: 'an = a1 + (n-1)d = 3 + (10-1)×2 = 3 + 18 = 21',
        explanation: '如果要用第一个公式，需要先求出末项。',
        tip: '记住通项公式：an = a1 + (n-1)d'
      },
      {
        step: 4,
        title: '代入求和公式（方法一）',
        content: 'S10 = 10×(3 + 21)/2 = 10×24/2 = 120',
        explanation: '将已知值代入公式计算。',
        tip: '计算时注意运算顺序，先算括号内'
      },
      {
        step: 5,
        title: '直接使用公式（方法二）',
        content: 'S10 = 10×3 + 10×(10-1)×2/2 = 30 + 90 = 120',
        explanation: '如果直接用第二个公式，不需要求末项，计算更直接。',
        tip: '两种方法结果相同，选择你觉得更简单的'
      }
    ],
    keyPoints: [
      '等差数列通项公式：an = a1 + (n-1)d',
      '求和公式1：Sn = n(a1 + an)/2',
      '求和公式2：Sn = na1 + n(n-1)d/2',
      '根据已知条件选择合适公式'
    ],
    tags: ['等差数列', '求和', '公式']
  },
  {
    id: 'sequence-002',
    title: '等比数列通项公式',
    category: '数列',
    categoryId: 'sequence',
    difficulty: 'medium',
    question: '已知等比数列 {an} 的首项 a1 = 2，公比 q = 3，求 a5 和通项公式。',
    steps: [
      {
        step: 1,
        title: '确定已知条件',
        content: 'a1 = 2, q = 3',
        explanation: '明确题目给出的已知条件。',
        tip: '等比数列需要知道首项和公比'
      },
      {
        step: 2,
        title: '写出通项公式',
        content: 'an = a1 × q^(n-1) = 2 × 3^(n-1)',
        explanation: '等比数列的通项公式是 an = a1 × q^(n-1)。',
        tip: '记住：指数是 n-1，不是 n'
      },
      {
        step: 3,
        title: '计算 a5',
        content: 'a5 = 2 × 3^(5-1) = 2 × 3^4 = 2 × 81 = 162',
        explanation: '将 n = 5 代入通项公式计算。',
        tip: '注意运算顺序，先算指数，再算乘法'
      },
      {
        step: 4,
        title: '写出完整答案',
        content: '通项公式：an = 2 × 3^(n-1)，a5 = 162',
        explanation: '通项公式可以求任意项，a5 是第5项的值。',
        tip: '通项公式是解决数列问题的核心'
      }
    ],
    keyPoints: [
      '等比数列通项公式：an = a1 × q^(n-1)',
      '需要知道首项 a1 和公比 q',
      '指数是 n-1，注意不要写错',
      '公比 q ≠ 0 且 q ≠ 1（特殊情况除外）'
    ],
    tags: ['等比数列', '通项公式', '公比']
  },
  {
    id: 'sequence-003',
    title: '等比数列求和',
    category: '数列',
    categoryId: 'sequence',
    difficulty: 'medium',
    question: '已知等比数列 {an} 的首项 a1 = 1，公比 q = 2，求前 5 项和 S5。',
    steps: [
      {
        step: 1,
        title: '确定已知条件',
        content: 'a1 = 1, q = 2, n = 5',
        explanation: '明确题目给出的所有已知条件。',
        tip: '等比数列求和需要首项、公比和项数'
      },
      {
        step: 2,
        title: '选择求和公式',
        content: '因为 q ≠ 1，使用公式：Sn = a1(1 - q^n)/(1 - q)',
        explanation: '当 q ≠ 1 时，使用这个公式；当 q = 1 时，Sn = na1。',
        tip: '注意区分 q = 1 和 q ≠ 1 的情况'
      },
      {
        step: 3,
        title: '代入公式计算',
        content: 'S5 = 1 × (1 - 2^5)/(1 - 2)\n     = 1 × (1 - 32)/(-1)\n     = 1 × (-31)/(-1)\n     = 31',
        explanation: '将已知值代入公式，注意运算顺序和符号。',
        tip: '计算时注意负号，不要出错'
      },
      {
        step: 4,
        title: '验证（可选）',
        content: 'a1=1, a2=2, a3=4, a4=8, a5=16，和 = 1+2+4+8+16 = 31，正确',
        explanation: '可以逐项相加验证结果，确保计算正确。',
        tip: '对于项数少的题目，可以验证一下'
      }
    ],
    keyPoints: [
      '等比数列求和公式：Sn = a1(1-q^n)/(1-q) (q≠1)',
      '当 q = 1 时，Sn = na1',
      '注意区分 q = 1 和 q ≠ 1',
      '计算时注意符号和运算顺序'
    ],
    tags: ['等比数列', '求和', '公式']
  },
  {
    id: 'sequence-004',
    title: '数列的递推关系（高考常考）',
    category: '数列',
    categoryId: 'sequence',
    difficulty: 'hard',
    question: '已知数列 {an} 满足 a1 = 1，an+1 = 2an + 1，求 an 的通项公式。',
    steps: [
      {
        step: 1,
        title: '理解递推关系',
        content: 'an+1 = 2an + 1 表示后一项是前一项的2倍加1，这是线性递推关系。',
        explanation: '递推关系给出了相邻项之间的关系，需要转化为通项公式。',
        tip: '这是高考常考的题型'
      },
      {
        step: 2,
        title: '构造等比数列',
        content: '设 an+1 + k = 2(an + k)，展开得：\nan+1 = 2an + k\n与 an+1 = 2an + 1 比较，得 k = 1\n所以 an+1 + 1 = 2(an + 1)',
        explanation: '通过待定系数法，构造一个等比数列。',
        tip: '这是解决线性递推关系的常用方法'
      },
      {
        step: 3,
        title: '求新数列的通项',
        content: '令 bn = an + 1，则 bn+1 = 2bn\n所以 {bn} 是首项为 b1 = a1 + 1 = 2，公比为 2 的等比数列\nbn = 2 × 2^(n-1) = 2^n',
        explanation: '新数列是等比数列，可以直接写出通项公式。',
        tip: '记住等比数列通项公式'
      },
      {
        step: 4,
        title: '求原数列的通项',
        content: '因为 bn = an + 1 = 2^n\n所以 an = 2^n - 1',
        explanation: '通过新数列的通项，得到原数列的通项公式。',
        tip: '这是解决递推关系的标准方法'
      }
    ],
    keyPoints: [
      '线性递推：an+1 = pan + q，用待定系数法',
      '构造等比数列是常用方法',
      '这是高考必考题型',
      '需要熟练掌握'
    ],
    tags: ['数列', '递推关系', '通项公式', '高考必考']
  },
  {
    id: 'sequence-005',
    title: '数列的前n项和（错位相减法）',
    category: '数列',
    categoryId: 'sequence',
    difficulty: 'hard',
    question: '已知数列 {an} 的通项公式为 an = n·2^n，求前 n 项和 Sn。',
    steps: [
      {
        step: 1,
        title: '理解问题',
        content: 'Sn = 1×2^1 + 2×2^2 + 3×2^3 + ... + n×2^n',
        explanation: '这是等差数列与等比数列的乘积求和，需要用错位相减法。',
        tip: '错位相减法是解决这类问题的标准方法'
      },
      {
        step: 2,
        title: '写出 Sn 和 2Sn',
        content: 'Sn = 1×2 + 2×2^2 + 3×2^3 + ... + n×2^n\n2Sn = 1×2^2 + 2×2^3 + ... + (n-1)×2^n + n×2^(n+1)',
        explanation: '将 Sn 乘以公比 2，得到 2Sn，注意每一项的指数都增加1。',
        tip: '错位相减：Sn 和 qSn 相减'
      },
      {
        step: 3,
        title: '相减',
        content: 'Sn - 2Sn = 1×2 + (2-1)×2^2 + (3-2)×2^3 + ... + (n-(n-1))×2^n - n×2^(n+1)\n-Sn = 2 + 2^2 + 2^3 + ... + 2^n - n×2^(n+1)',
        explanation: '相减后，中间项都消掉了，只剩下首项、末项和等比数列的和。',
        tip: '注意符号，特别是最后一项'
      },
      {
        step: 4,
        title: '计算等比数列和',
        content: '2 + 2^2 + 2^3 + ... + 2^n = 2(2^n - 1)/(2 - 1) = 2^(n+1) - 2\n所以 -Sn = 2^(n+1) - 2 - n×2^(n+1)\nSn = (n-1)×2^(n+1) + 2',
        explanation: '计算等比数列的和，然后整理得到 Sn 的表达式。',
        tip: '这是高考必考题型，要熟练掌握'
      }
    ],
    keyPoints: [
      '错位相减法：适用于等差数列×等比数列',
      '步骤：写 Sn → 写 qSn → 相减 → 求和',
      '这是高考必考题型',
      '需要大量练习'
    ],
    tags: ['数列', '求和', '错位相减', '高考必考']
  },
  {
    id: 'sequence-006',
    title: '数列的证明（数学归纳法）',
    category: '数列',
    categoryId: 'sequence',
    difficulty: 'hard',
    question: '用数学归纳法证明：1^2 + 2^2 + 3^2 + ... + n^2 = n(n+1)(2n+1)/6',
    steps: [
      {
        step: 1,
        title: '第一步：验证 n = 1',
        content: '当 n = 1 时，左边 = 1^2 = 1\n右边 = 1×2×3/6 = 1\n左边 = 右边，所以 n = 1 时等式成立',
        explanation: '数学归纳法的第一步是验证基础情况，通常验证 n = 1。',
        tip: '这是数学归纳法的起点'
      },
      {
        step: 2,
        title: '第二步：假设 n = k 时成立',
        content: '假设当 n = k 时，等式成立，即：\n1^2 + 2^2 + ... + k^2 = k(k+1)(2k+1)/6',
        explanation: '数学归纳法的第二步是假设 n = k 时结论成立。',
        tip: '这是归纳假设'
      },
      {
        step: 3,
        title: '第三步：证明 n = k+1 时成立',
        content: '当 n = k+1 时，左边 = 1^2 + 2^2 + ... + k^2 + (k+1)^2\n= k(k+1)(2k+1)/6 + (k+1)^2\n= (k+1)[k(2k+1) + 6(k+1)]/6\n= (k+1)(2k^2 + 7k + 6)/6\n= (k+1)(k+2)(2k+3)/6\n= (k+1)[(k+1)+1][2(k+1)+1]/6\n= 右边',
        explanation: '利用归纳假设，证明 n = k+1 时等式也成立。',
        tip: '这是数学归纳法的核心步骤'
      },
      {
        step: 4,
        title: '得出结论',
        content: '由数学归纳法，对任意正整数 n，等式都成立。',
        explanation: '完成了数学归纳法的三个步骤，可以得出结论。',
        tip: '数学归纳法是证明与自然数有关的命题的重要方法'
      }
    ],
    keyPoints: [
      '数学归纳法：验证基础 → 假设成立 → 证明递推',
      '这是证明与自然数有关命题的标准方法',
      '高考常考题型',
      '需要熟练掌握'
    ],
    tags: ['数列', '数学归纳法', '证明', '高考常考']
  },
  {
    id: 'sequence-007',
    title: '数列的综合应用',
    category: '数列',
    categoryId: 'sequence',
    difficulty: 'hard',
    question: '已知数列 {an} 的前 n 项和为 Sn = n^2 + n，求 an 的通项公式。',
    steps: [
      {
        step: 1,
        title: '理解前n项和与通项的关系',
        content: 'an = Sn - Sn-1 (n ≥ 2)\na1 = S1',
        explanation: '前n项和与通项的关系是解决这类问题的关键。',
        tip: '注意：n = 1 时要单独处理'
      },
      {
        step: 2,
        title: '求首项',
        content: 'a1 = S1 = 1^2 + 1 = 2',
        explanation: '首项等于第一项的和。',
        tip: '首项要单独计算'
      },
      {
        step: 3,
        title: '求通项（n ≥ 2）',
        content: '当 n ≥ 2 时，\nan = Sn - Sn-1\n= (n^2 + n) - [(n-1)^2 + (n-1)]\n= n^2 + n - (n^2 - 2n + 1 + n - 1)\n= n^2 + n - n^2 + n\n= 2n',
        explanation: '利用前n项和与通项的关系，计算通项公式。',
        tip: '注意展开和化简'
      },
      {
        step: 4,
        title: '验证并写出答案',
        content: '当 n = 1 时，a1 = 2×1 = 2，与前面计算一致\n所以 an = 2n (n ∈ N*)',
        explanation: '验证 n = 1 时是否满足通项公式，如果满足可以合并写。',
        tip: '如果 n = 1 时也满足，可以统一写成一个公式'
      }
    ],
    keyPoints: [
      'an = Sn - Sn-1 (n ≥ 2)',
      'a1 = S1',
      '注意 n = 1 的特殊情况',
      '这是高考常考题型'
    ],
    tags: ['数列', '前n项和', '通项公式', '高考常考']
  },
  
  // ========== 三角函数类题目 ==========
  {
    id: 'triangle-001',
    title: '三角函数的基本关系',
    category: '三角函数',
    categoryId: 'triangle',
    difficulty: 'easy',
    question: '已知 sin α = 3/5，且 α 是第二象限角，求 cos α 和 tan α。',
    steps: [
      {
        step: 1,
        title: '利用平方关系',
        content: 'sin^2 α + cos^2 α = 1，所以 cos^2 α = 1 - sin^2 α = 1 - (3/5)^2 = 1 - 9/25 = 16/25',
        explanation: '利用同角三角函数的基本关系式 sin^2 α + cos^2 α = 1。',
        tip: '这是三角函数最重要的关系式之一'
      },
      {
        step: 2,
        title: '确定 cos α 的符号',
        content: '因为 α 是第二象限角，所以 cos α < 0',
        explanation: '第二象限：sin > 0, cos < 0, tan < 0。需要根据象限确定符号。',
        tip: '记住：一全正，二正弦，三正切，四余弦'
      },
      {
        step: 3,
        title: '计算 cos α',
        content: 'cos α = -√(16/25) = -4/5',
        explanation: '开平方后根据象限确定符号，第二象限 cos 为负。',
        tip: '开平方要记得考虑正负，根据象限判断'
      },
      {
        step: 4,
        title: '计算 tan α',
        content: 'tan α = sin α / cos α = (3/5) / (-4/5) = 3/5 × (-5/4) = -3/4',
        explanation: '利用商数关系 tan α = sin α / cos α。',
        tip: '除以分数等于乘以它的倒数'
      }
    ],
    keyPoints: [
      'sin^2 α + cos^2 α = 1（平方关系）',
      'tan α = sin α / cos α（商数关系）',
      '根据象限确定三角函数值的符号',
      '第二象限：sin > 0, cos < 0, tan < 0'
    ],
    tags: ['三角函数', '基本关系', '象限']
  },
  {
    id: 'triangle-002',
    title: '三角函数的和差公式',
    category: '三角函数',
    categoryId: 'triangle',
    difficulty: 'hard',
    question: '已知 sin α = 4/5，cos β = 5/13，且 α、β 都是第一象限角，求 sin(α + β)。',
    steps: [
      {
        step: 1,
        title: '写出和角公式',
        content: 'sin(α + β) = sin α cos β + cos α sin β',
        explanation: '这是两角和的正弦公式，需要知道 sin α, cos α, sin β, cos β。',
        tip: '记住公式：sin(α±β) = sin α cos β ± cos α sin β'
      },
      {
        step: 2,
        title: '求 cos α',
        content: 'cos^2 α = 1 - sin^2 α = 1 - (4/5)^2 = 1 - 16/25 = 9/25\n因为 α 在第一象限，cos α = 3/5',
        explanation: '利用平方关系求出 cos α，第一象限 cos > 0。',
        tip: '第一象限所有三角函数值都为正'
      },
      {
        step: 3,
        title: '求 sin β',
        content: 'sin^2 β = 1 - cos^2 β = 1 - (5/13)^2 = 1 - 25/169 = 144/169\n因为 β 在第一象限，sin β = 12/13',
        explanation: '同样利用平方关系求出 sin β。',
        tip: '方法同步骤2'
      },
      {
        step: 4,
        title: '代入公式计算',
        content: 'sin(α + β) = sin α cos β + cos α sin β\n                = (4/5) × (5/13) + (3/5) × (12/13)\n                = 20/65 + 36/65\n                = 56/65',
        explanation: '将所有值代入和角公式，注意通分计算。',
        tip: '计算时要仔细，避免计算错误'
      }
    ],
    keyPoints: [
      'sin(α + β) = sin α cos β + cos α sin β',
      '需要知道四个值：sin α, cos α, sin β, cos β',
      '利用平方关系可以求出未知的三角函数值',
      '注意根据象限确定符号'
    ],
    tags: ['三角函数', '和角公式', '恒等变换']
  },
  {
    id: 'triangle-003',
    title: '三角函数的图像变换（高考常考）',
    category: '三角函数',
    categoryId: 'triangle',
    difficulty: 'hard',
    question: '将函数 y = sin x 的图像经过怎样的变换可以得到 y = 2sin(2x + π/3) 的图像？',
    steps: [
      {
        step: 1,
        title: '理解图像变换',
        content: '三角函数图像变换包括：平移、伸缩、翻折等。',
        explanation: '需要掌握各种变换对函数图像的影响。',
        tip: '这是高考必考内容'
      },
      {
        step: 2,
        title: '第一步：横向伸缩',
        content: 'y = sin x → y = sin(2x)\n将图像横向压缩为原来的 1/2（周期变为 π）',
        explanation: 'y = sin(ωx) 中，ω > 1 时横向压缩，周期变为 2π/ω。',
        tip: '记住：周期 T = 2π/ω'
      },
      {
        step: 3,
        title: '第二步：向左平移',
        content: 'y = sin(2x) → y = sin(2x + π/3) = sin[2(x + π/6)]\n将图像向左平移 π/6 个单位',
        explanation: 'y = sin(2x + π/3) 可以写成 sin[2(x + π/6)]，所以向左平移 π/6。',
        tip: '注意：平移量是 π/6，不是 π/3'
      },
      {
        step: 4,
        title: '第三步：纵向伸缩',
        content: 'y = sin(2x + π/3) → y = 2sin(2x + π/3)\n将图像纵向拉伸为原来的 2 倍（振幅变为 2）',
        explanation: 'y = A sin(ωx + φ) 中，A > 1 时纵向拉伸，振幅变为 A。',
        tip: '记住：振幅 = |A|'
      }
    ],
    keyPoints: [
      '图像变换顺序：先伸缩，后平移',
      'y = sin(ωx + φ) 的周期是 2π/ω',
      'y = A sin(ωx + φ) 的振幅是 |A|',
      '这是高考必考题型'
    ],
    tags: ['三角函数', '图像变换', '高考必考']
  },
  {
    id: 'triangle-004',
    title: '解三角形（正弦定理）',
    category: '三角函数',
    categoryId: 'triangle',
    difficulty: 'medium',
    question: '在△ABC中，已知 a = 3, b = 4, A = 30°，求角 B 和边 c。',
    steps: [
      {
        step: 1,
        title: '写出正弦定理',
        content: 'a/sin A = b/sin B = c/sin C = 2R',
        explanation: '正弦定理是解三角形的重要工具，适用于已知两角一边或两边一对角的情况。',
        tip: '记住正弦定理公式'
      },
      {
        step: 2,
        title: '求角 B',
        content: '由 a/sin A = b/sin B，得：\n3/sin 30° = 4/sin B\n3/(1/2) = 4/sin B\n6 = 4/sin B\nsin B = 4/6 = 2/3\nB = arcsin(2/3) 或 B = π - arcsin(2/3)',
        explanation: '利用正弦定理求出 sin B，注意角 B 可能有两个值。',
        tip: '注意：sin B = 2/3 时，B 可能是锐角或钝角'
      },
      {
        step: 3,
        title: '判断角 B 的值',
        content: '因为 a < b，所以 A < B\nA = 30°，所以 B > 30°\n又因为 sin B = 2/3 < 1，所以 B 可能是锐角或钝角\n需要根据实际情况判断',
        explanation: '利用大边对大角，判断角 B 的取值范围。',
        tip: '在三角形中，大边对大角，小边对小角'
      },
      {
        step: 4,
        title: '求边 c（假设 B 是锐角）',
        content: 'C = 180° - A - B = 180° - 30° - arcsin(2/3)\n由 a/sin A = c/sin C，得：\nc = a·sin C / sin A = 3·sin C / (1/2) = 6 sin C',
        explanation: '利用正弦定理求出边 c。',
        tip: '需要知道角 C 的具体值才能计算'
      }
    ],
    keyPoints: [
      '正弦定理：a/sin A = b/sin B = c/sin C',
      '大边对大角，小边对小角',
      '注意解的可能情况（一解、两解、无解）',
      '这是高考常考题型'
    ],
    tags: ['三角函数', '解三角形', '正弦定理', '高考常考']
  },
  {
    id: 'triangle-005',
    title: '解三角形（余弦定理）',
    category: '三角函数',
    categoryId: 'triangle',
    difficulty: 'medium',
    question: '在△ABC中，已知 a = 3, b = 4, c = 5，求角 C。',
    steps: [
      {
        step: 1,
        title: '写出余弦定理',
        content: 'c^2 = a^2 + b^2 - 2ab cos C',
        explanation: '余弦定理适用于已知三边或两边一夹角的情况。',
        tip: '记住余弦定理公式'
      },
      {
        step: 2,
        title: '代入公式',
        content: '5^2 = 3^2 + 4^2 - 2×3×4×cos C\n25 = 9 + 16 - 24 cos C\n25 = 25 - 24 cos C\n24 cos C = 0\ncos C = 0',
        explanation: '将已知值代入余弦定理，解出 cos C。',
        tip: '注意运算顺序'
      },
      {
        step: 3,
        title: '求角 C',
        content: 'cos C = 0，所以 C = 90° = π/2',
        explanation: '根据余弦值求出角度。',
        tip: '这是一个直角三角形（勾股定理：3^2 + 4^2 = 5^2）'
      },
      {
        step: 4,
        title: '验证',
        content: '3^2 + 4^2 = 9 + 16 = 25 = 5^2，确实是直角三角形',
        explanation: '验证答案是否正确。',
        tip: '勾股定理验证：a^2 + b^2 = c^2'
      }
    ],
    keyPoints: [
      '余弦定理：c^2 = a^2 + b^2 - 2ab cos C',
      '已知三边可以用余弦定理求角',
      '这是高考常考题型',
      '注意计算要仔细'
    ],
    tags: ['三角函数', '解三角形', '余弦定理', '高考常考']
  },
  {
    id: 'triangle-006',
    title: '三角函数的综合应用',
    category: '三角函数',
    categoryId: 'triangle',
    difficulty: 'hard',
    question: '已知函数 f(x) = sin x + cos x，求函数的最大值和最小值，以及取得最值时 x 的值。',
    steps: [
      {
        step: 1,
        title: '化成一个三角函数',
        content: 'f(x) = sin x + cos x\n= √2[(√2/2)sin x + (√2/2)cos x]\n= √2[sin x cos(π/4) + cos x sin(π/4)]\n= √2 sin(x + π/4)',
        explanation: '利用辅助角公式，将两个三角函数的和化成一个三角函数。',
        tip: '辅助角公式：a sin x + b cos x = √(a^2+b^2) sin(x+φ)'
      },
      {
        step: 2,
        title: '求最大值',
        content: 'f(x) = √2 sin(x + π/4)\n当 sin(x + π/4) = 1 时，f(x) 取得最大值\n最大值 = √2\n此时 x + π/4 = π/2 + 2kπ\nx = π/4 + 2kπ (k ∈ Z)',
        explanation: '正弦函数的最大值是 1，所以 f(x) 的最大值是 √2。',
        tip: '记住：sin x 的最大值是 1，最小值是 -1'
      },
      {
        step: 3,
        title: '求最小值',
        content: '当 sin(x + π/4) = -1 时，f(x) 取得最小值\n最小值 = -√2\n此时 x + π/4 = -π/2 + 2kπ\nx = -3π/4 + 2kπ (k ∈ Z)',
        explanation: '正弦函数的最小值是 -1，所以 f(x) 的最小值是 -√2。',
        tip: '注意最小值的取得条件'
      },
      {
        step: 4,
        title: '总结',
        content: '最大值：√2，当 x = π/4 + 2kπ (k ∈ Z) 时取得\n最小值：-√2，当 x = -3π/4 + 2kπ (k ∈ Z) 时取得',
        explanation: '总结答案，注意 k 是整数。',
        tip: '这是高考常考的综合题型'
      }
    ],
    keyPoints: [
      '辅助角公式：a sin x + b cos x = √(a^2+b^2) sin(x+φ)',
      'sin x 的最大值是 1，最小值是 -1',
      '这是高考常考的综合题型',
      '需要熟练掌握'
    ],
    tags: ['三角函数', '最值', '辅助角公式', '高考常考']
  },
  
  // ========== 立体几何类题目 ==========
  {
    id: 'geometry-001',
    title: '三棱锥的体积计算',
    category: '立体几何',
    categoryId: 'geometry',
    difficulty: 'medium',
    question: '已知正三棱锥的底面边长为 4，侧棱长为 5，求该三棱锥的体积。',
    steps: [
      {
        step: 1,
        title: '理解题目',
        content: '正三棱锥：底面是正三角形，侧棱都相等。',
        explanation: '明确几何体的特征，正三棱锥的底面是等边三角形。',
        tip: '正三棱锥的顶点在底面的正上方'
      },
      {
        step: 2,
        title: '求底面积',
        content: '正三角形面积公式：S = (√3/4) × a^2\n底面积 S = (√3/4) × 4^2 = (√3/4) × 16 = 4√3',
        explanation: '正三角形的面积公式需要记住，a 是边长。',
        tip: '正三角形面积：S = (√3/4)a^2'
      },
      {
        step: 3,
        title: '求高',
        content: '设底面中心为 O，顶点为 P\n底面正三角形的高 h底 = (√3/2) × 4 = 2√3\nO 到底面顶点的距离 = (2/3) × h底 = (2/3) × 2√3 = 4√3/3\n在直角三角形中：PO^2 = PA^2 - OA^2 = 5^2 - (4√3/3)^2 = 25 - 16/3 = 59/3\n所以高 h = √(59/3) = √177/3',
        explanation: '利用勾股定理，在侧棱、底面中心到顶点的距离和高构成的直角三角形中求解。',
        tip: '这是解题的关键，需要空间想象能力'
      },
      {
        step: 4,
        title: '计算体积',
        content: 'V = (1/3) × S × h = (1/3) × 4√3 × (√177/3) = (4√531)/9',
        explanation: '三棱锥体积公式：V = (1/3) × 底面积 × 高。',
        tip: '锥体体积都是 (1/3) × 底面积 × 高'
      }
    ],
    keyPoints: [
      '三棱锥体积：V = (1/3) × 底面积 × 高',
      '正三角形面积：S = (√3/4)a^2',
      '需要利用勾股定理求高',
      '注意空间几何的计算'
    ],
    tags: ['立体几何', '三棱锥', '体积']
  },
  {
    id: 'geometry-002',
    title: '球的表面积和体积',
    category: '立体几何',
    categoryId: 'geometry',
    difficulty: 'easy',
    question: '已知球的半径为 3，求球的表面积和体积。',
    steps: [
      {
        step: 1,
        title: '确定已知条件',
        content: '半径 r = 3',
        explanation: '明确题目给出的已知条件。',
        tip: '球的公式只需要半径 r'
      },
      {
        step: 2,
        title: '计算表面积',
        content: '球的表面积公式：S = 4πr^2\nS = 4π × 3^2 = 4π × 9 = 36π',
        explanation: '球的表面积公式需要记住，是 4π 乘以半径的平方。',
        tip: '记住：S = 4πr^2'
      },
      {
        step: 3,
        title: '计算体积',
        content: '球的体积公式：V = (4/3)πr^3\nV = (4/3)π × 3^3 = (4/3)π × 27 = 36π',
        explanation: '球的体积公式是 (4/3)π 乘以半径的三次方。',
        tip: '记住：V = (4/3)πr^3'
      },
      {
        step: 4,
        title: '写出答案',
        content: '表面积 S = 36π，体积 V = 36π',
        explanation: '注意单位，如果题目有要求要加上单位。',
        tip: '球的公式要熟练掌握'
      }
    ],
    keyPoints: [
      '球的表面积：S = 4πr^2',
      '球的体积：V = (4/3)πr^3',
      '两个公式都要记住',
      '注意区分表面积和体积'
    ],
    tags: ['立体几何', '球', '表面积', '体积']
  },
  {
    id: 'geometry-003',
    title: '线面垂直的证明（高考常考）',
    category: '立体几何',
    categoryId: 'geometry',
    difficulty: 'hard',
    question: '在四棱锥 P-ABCD 中，底面 ABCD 是矩形，PA ⊥ 底面 ABCD。证明：CD ⊥ 平面 PAD。',
    steps: [
      {
        step: 1,
        title: '理解题目',
        content: '需要证明直线 CD 垂直于平面 PAD，即证明 CD 垂直于平面 PAD 内的两条相交直线。',
        explanation: '线面垂直的判定定理：如果一条直线垂直于平面内的两条相交直线，则这条直线垂直于该平面。',
        tip: '这是证明线面垂直的标准方法'
      },
      {
        step: 2,
        title: '证明 CD ⊥ AD',
        content: '因为 ABCD 是矩形，所以 CD ⊥ AD（矩形的邻边垂直）',
        explanation: '利用矩形的性质，证明 CD 垂直于 AD。',
        tip: '矩形的四个角都是直角'
      },
      {
        step: 3,
        title: '证明 CD ⊥ PA',
        content: '因为 PA ⊥ 底面 ABCD，所以 PA ⊥ CD（线面垂直的性质：垂直于平面的直线垂直于平面内的任意直线）',
        explanation: '利用线面垂直的性质，证明 PA 垂直于 CD。',
        tip: '线面垂直的性质要熟练掌握'
      },
      {
        step: 4,
        title: '得出结论',
        content: '因为 CD ⊥ AD，CD ⊥ PA，且 AD 和 PA 是平面 PAD 内的两条相交直线，所以 CD ⊥ 平面 PAD。',
        explanation: '根据线面垂直的判定定理，得出结论。',
        tip: '这是高考必考的证明题型'
      }
    ],
    keyPoints: [
      '线面垂直判定：直线垂直于平面内两条相交直线',
      '线面垂直性质：垂直于平面的直线垂直于平面内任意直线',
      '这是高考必考题型',
      '需要熟练掌握证明方法'
    ],
    tags: ['立体几何', '线面垂直', '证明', '高考必考']
  },
  {
    id: 'geometry-004',
    title: '二面角的计算',
    category: '立体几何',
    categoryId: 'geometry',
    difficulty: 'hard',
    question: '在正四棱锥 P-ABCD 中，底面边长为 2，侧棱长为 3，求侧面与底面所成二面角的大小。',
    steps: [
      {
        step: 1,
        title: '理解二面角',
        content: '二面角是两个半平面所成的角，需要找到二面角的平面角。',
        explanation: '二面角的平面角是过棱上一点，在两个半平面内分别作垂直于棱的射线所成的角。',
        tip: '找到平面角是计算二面角的关键'
      },
      {
        step: 2,
        title: '找到二面角的平面角',
        content: '设底面中心为 O，取 BC 的中点 M\n在侧面 PBC 中，PM ⊥ BC\n在底面 ABCD 中，OM ⊥ BC（因为 O 是中心）\n所以 ∠PMO 就是二面角的平面角',
        explanation: '找到两个平面内都垂直于棱的直线，它们所成的角就是二面角的平面角。',
        tip: '这是找平面角的标准方法'
      },
      {
        step: 3,
        title: '计算相关长度',
        content: 'OM = 1（底面边长的一半）\n在△POM 中，PO^2 = PA^2 - OA^2 = 3^2 - (√2)^2 = 9 - 2 = 7\nPO = √7\nPM^2 = PO^2 + OM^2 = 7 + 1 = 8\nPM = 2√2',
        explanation: '利用勾股定理，计算相关线段的长度。',
        tip: '需要空间想象能力和计算能力'
      },
      {
        step: 4,
        title: '计算二面角',
        content: '在△POM 中，cos ∠PMO = OM/PM = 1/(2√2) = √2/4\n所以 ∠PMO = arccos(√2/4)',
        explanation: '利用余弦值求出二面角的大小。',
        tip: '这是高考常考的计算题型'
      }
    ],
    keyPoints: [
      '二面角的平面角是关键',
      '找到两个平面内都垂直于棱的直线',
      '利用三角函数计算角度',
      '这是高考常考题型'
    ],
    tags: ['立体几何', '二面角', '计算', '高考常考']
  },
  {
    id: 'geometry-005',
    title: '空间向量的应用',
    category: '立体几何',
    categoryId: 'geometry',
    difficulty: 'hard',
    question: '在正方体 ABCD-A1B1C1D1 中，E、F 分别是 AB、BC 的中点。用向量法求异面直线 A1E 与 D1F 所成角的余弦值。',
    steps: [
      {
        step: 1,
        title: '建立坐标系',
        content: '以 A 为原点，AB、AD、AA1 分别为 x、y、z 轴正方向建立空间直角坐标系\n设正方体边长为 2，则：\nA(0,0,0), B(2,0,0), C(2,2,0), D(0,2,0)\nA1(0,0,2), D1(0,2,2)',
        explanation: '建立合适的坐标系是向量法解题的关键。',
        tip: '通常选择顶点或中心作为原点'
      },
      {
        step: 2,
        title: '确定点的坐标',
        content: 'E 是 AB 的中点：E(1, 0, 0)\nF 是 BC 的中点：F(2, 1, 0)',
        explanation: '根据中点的坐标公式，确定各点的坐标。',
        tip: '中点坐标：((x1+x2)/2, (y1+y2)/2, (z1+z2)/2)'
      },
      {
        step: 3,
        title: '求方向向量',
        content: 'A1E = E - A1 = (1, 0, 0) - (0, 0, 2) = (1, 0, -2)\nD1F = F - D1 = (2, 1, 0) - (0, 2, 2) = (2, -1, -2)',
        explanation: '计算两条直线的方向向量。',
        tip: '方向向量 = 终点坐标 - 起点坐标'
      },
      {
        step: 4,
        title: '计算夹角',
        content: 'cos θ = |A1E · D1F| / (|A1E| × |D1F|)\nA1E · D1F = 1×2 + 0×(-1) + (-2)×(-2) = 2 + 0 + 4 = 6\n|A1E| = √(1^2 + 0^2 + (-2)^2) = √5\n|D1F| = √(2^2 + (-1)^2 + (-2)^2) = √9 = 3\ncos θ = 6 / (√5 × 3) = 2√5/5',
        explanation: '利用向量夹角公式计算两条异面直线所成角的余弦值。',
        tip: '向量法是解决立体几何问题的有力工具'
      }
    ],
    keyPoints: [
      '建立合适的坐标系',
      '方向向量 = 终点 - 起点',
      '向量夹角公式：cos θ = |a·b| / (|a|×|b|)',
      '这是高考常考题型'
    ],
    tags: ['立体几何', '空间向量', '异面直线', '高考常考']
  },
  
  // ========== 概率统计类题目 ==========
  {
    id: 'probability-001',
    title: '古典概型概率计算',
    category: '概率统计',
    categoryId: 'probability',
    difficulty: 'medium',
    question: '从 1, 2, 3, 4, 5 这 5 个数中随机抽取 2 个数，求抽到的两个数之和为偶数的概率。',
    steps: [
      {
        step: 1,
        title: '确定样本空间',
        content: '从 5 个数中选 2 个，共有 C(5,2) = 10 种可能',
        explanation: '先确定所有可能的结果总数，这是分母。',
        tip: '组合数 C(n,m) = n!/(m!(n-m)!)'
      },
      {
        step: 2,
        title: '分析事件',
        content: '两个数之和为偶数，有两种情况：\n1. 两个都是奇数：C(3,2) = 3 种（1,3,5中选2个）\n2. 两个都是偶数：C(2,2) = 1 种（2,4中选2个）',
        explanation: '分析满足条件的情况：奇数+奇数=偶数，偶数+偶数=偶数。',
        tip: '记住：奇+奇=偶，偶+偶=偶，奇+偶=奇'
      },
      {
        step: 3,
        title: '计算有利事件数',
        content: '有利事件数 = 3 + 1 = 4',
        explanation: '将两种情况的数量相加。',
        tip: '分类计数，然后相加'
      },
      {
        step: 4,
        title: '计算概率',
        content: 'P = 有利事件数 / 总事件数 = 4 / 10 = 2/5',
        explanation: '古典概型的概率 = 有利事件数 / 总事件数。',
        tip: '概率值在 0 到 1 之间'
      }
    ],
    keyPoints: [
      '古典概型：P(A) = 有利事件数 / 总事件数',
      '需要正确计算组合数',
      '分析事件时要考虑所有可能情况',
      '奇+奇=偶，偶+偶=偶'
    ],
    tags: ['概率', '古典概型', '组合']
  },
  {
    id: 'probability-002',
    title: '条件概率',
    category: '概率统计',
    categoryId: 'probability',
    difficulty: 'hard',
    question: '已知 P(A) = 0.6，P(B) = 0.4，P(A∩B) = 0.2，求 P(A|B) 和 P(B|A)。',
    steps: [
      {
        step: 1,
        title: '理解条件概率',
        content: 'P(A|B) 表示在事件 B 发生的条件下，事件 A 发生的概率',
        explanation: '条件概率是在已知某个事件发生的条件下，另一个事件发生的概率。',
        tip: '条件概率的"|"读作"在...条件下"'
      },
      {
        step: 2,
        title: '写出条件概率公式',
        content: 'P(A|B) = P(A∩B) / P(B)\nP(B|A) = P(A∩B) / P(A)',
        explanation: '这是条件概率的定义公式，需要记住。',
        tip: '记住公式：P(A|B) = P(A∩B) / P(B)'
      },
      {
        step: 3,
        title: '计算 P(A|B)',
        content: 'P(A|B) = P(A∩B) / P(B) = 0.2 / 0.4 = 0.5',
        explanation: '将已知值代入公式计算。',
        tip: '注意 P(B) 不能为 0'
      },
      {
        step: 4,
        title: '计算 P(B|A)',
        content: 'P(B|A) = P(A∩B) / P(A) = 0.2 / 0.6 = 1/3',
        explanation: '同样代入公式计算。',
        tip: 'P(A|B) 和 P(B|A) 一般不相同'
      }
    ],
    keyPoints: [
      '条件概率公式：P(A|B) = P(A∩B) / P(B)',
      'P(A|B) 和 P(B|A) 一般不同',
      '需要知道 P(A∩B) 才能计算',
      '注意分母不能为 0'
    ],
    tags: ['概率', '条件概率', '公式']
  },
  {
    id: 'probability-003',
    title: '二项分布（高考常考）',
    category: '概率统计',
    categoryId: 'probability',
    difficulty: 'hard',
    question: '某次考试中，选择题有 4 个选项，每题答对的概率是 1/4。如果随机作答 5 道题，求恰好答对 3 道的概率。',
    steps: [
      {
        step: 1,
        title: '理解二项分布',
        content: '这是 n 次独立重复试验，每次成功的概率为 p，求恰好成功 k 次的概率。',
        explanation: '二项分布适用于独立重复试验，这是高考常考题型。',
        tip: '记住二项分布的概率公式'
      },
      {
        step: 2,
        title: '确定参数',
        content: 'n = 5（试验次数）\np = 1/4（每次成功的概率）\nk = 3（成功次数）',
        explanation: '明确二项分布的参数。',
        tip: '参数要准确'
      },
      {
        step: 3,
        title: '应用二项分布公式',
        content: 'P(X = k) = C(n,k) × p^k × (1-p)^(n-k)\nP(X = 3) = C(5,3) × (1/4)^3 × (3/4)^2\n= 10 × (1/64) × (9/16)\n= 10 × 9 / (64 × 16)\n= 90 / 1024\n= 45 / 512',
        explanation: '将参数代入二项分布的概率公式计算。',
        tip: '这是高考必考题型'
      },
      {
        step: 4,
        title: '验证',
        content: '概率值在 0 到 1 之间，45/512 ≈ 0.088，合理',
        explanation: '验证答案是否合理。',
        tip: '概率值应该在 0 到 1 之间'
      }
    ],
    keyPoints: [
      '二项分布：P(X=k) = C(n,k) × p^k × (1-p)^(n-k)',
      '适用于独立重复试验',
      '这是高考必考题型',
      '需要熟练掌握'
    ],
    tags: ['概率', '二项分布', '高考必考']
  },
  {
    id: 'probability-004',
    title: '正态分布',
    category: '概率统计',
    categoryId: 'probability',
    difficulty: 'hard',
    question: '已知随机变量 X 服从正态分布 N(100, 15^2)，求 P(85 < X < 115)。',
    steps: [
      {
        step: 1,
        title: '理解正态分布',
        content: 'X ~ N(μ, σ^2)，其中 μ = 100（均值），σ = 15（标准差）',
        explanation: '正态分布由均值和标准差确定。',
        tip: '记住正态分布的参数'
      },
      {
        step: 2,
        title: '标准化',
        content: 'P(85 < X < 115) = P((85-100)/15 < (X-100)/15 < (115-100)/15)\n= P(-1 < Z < 1)\n其中 Z = (X-100)/15 服从标准正态分布 N(0,1)',
        explanation: '将一般正态分布转化为标准正态分布，便于查表计算。',
        tip: '标准化公式：Z = (X-μ)/σ'
      },
      {
        step: 3,
        title: '查表计算',
        content: 'P(-1 < Z < 1) = P(Z < 1) - P(Z < -1)\n= P(Z < 1) - [1 - P(Z < 1)]\n= 2P(Z < 1) - 1\n= 2 × 0.8413 - 1\n= 0.6826',
        explanation: '利用标准正态分布表，计算概率值。',
        tip: '记住：P(Z < 1) ≈ 0.8413（常用值）'
      },
      {
        step: 4,
        title: '解释结果',
        content: 'P(85 < X < 115) ≈ 0.6826，即约 68.26%',
        explanation: '这是正态分布的 1σ 原则：在均值±1个标准差范围内的概率约为 68.26%。',
        tip: '这是正态分布的重要性质'
      }
    ],
    keyPoints: [
      '正态分布标准化：Z = (X-μ)/σ',
      '利用标准正态分布表计算',
      '1σ 原则：P(μ-σ < X < μ+σ) ≈ 0.6826',
      '这是高考常考题型'
    ],
    tags: ['概率', '正态分布', '标准化', '高考常考']
  },
  {
    id: 'probability-005',
    title: '统计量的计算',
    category: '概率统计',
    categoryId: 'probability',
    difficulty: 'medium',
    question: '已知一组数据：2, 4, 6, 8, 10，求这组数据的均值、方差和标准差。',
    steps: [
      {
        step: 1,
        title: '计算均值',
        content: 'x̄ = (2 + 4 + 6 + 8 + 10) / 5 = 30 / 5 = 6',
        explanation: '均值是所有数据的平均值。',
        tip: '均值公式：x̄ = (x1 + x2 + ... + xn) / n'
      },
      {
        step: 2,
        title: '计算方差',
        content: 's^2 = [(2-6)^2 + (4-6)^2 + (6-6)^2 + (8-6)^2 + (10-6)^2] / 5\n= [16 + 4 + 0 + 4 + 16] / 5\n= 40 / 5\n= 8',
        explanation: '方差是各数据与均值差的平方的平均值。',
        tip: '方差公式：s^2 = Σ(xi - x̄)^2 / n'
      },
      {
        step: 3,
        title: '计算标准差',
        content: 's = √s^2 = √8 = 2√2',
        explanation: '标准差是方差的算术平方根。',
        tip: '标准差 = √方差'
      },
      {
        step: 4,
        title: '总结',
        content: '均值：6\n方差：8\n标准差：2√2',
        explanation: '总结计算结果。',
        tip: '这些统计量是描述数据特征的重要指标'
      }
    ],
    keyPoints: [
      '均值：x̄ = Σxi / n',
      '方差：s^2 = Σ(xi - x̄)^2 / n',
      '标准差：s = √s^2',
      '这是高考常考题型'
    ],
    tags: ['统计', '均值', '方差', '标准差', '高考常考']
  },

  // ========== 不等式类题目 ==========
  {
    id: 'inequality-001',
    title: '基本不等式求最值',
    category: '不等式',
    categoryId: 'inequality',
    difficulty: 'medium',
    question: '已知 x > 0，求 x + 1/x 的最小值。',
    steps: [
      {
        step: 1,
        title: '回顾基本不等式',
        content: '基本不等式：a + b ≥ 2√(ab)，当且仅当 a = b 时取等号',
        explanation: '基本不等式是求最值的重要工具，需要满足"一正、二定、三相等"。',
        tip: '记住：和定积最大，积定和最小'
      },
      {
        step: 2,
        title: '应用基本不等式',
        content: '因为 x > 0，所以 1/x > 0\nx + 1/x ≥ 2√(x · 1/x) = 2√1 = 2',
        explanation: '将 x 和 1/x 看作基本不等式中的 a 和 b。',
        tip: '注意：必须保证两项都为正'
      },
      {
        step: 3,
        title: '确定等号成立条件',
        content: '当且仅当 x = 1/x，即 x² = 1，x = 1 时取等号',
        explanation: '基本不等式取等号的条件是两项相等。',
        tip: '求最值时一定要验证等号能否取到'
      },
      {
        step: 4,
        title: '得出结论',
        content: '当 x = 1 时，x + 1/x 取得最小值 2',
        explanation: '最小值为 2，在 x = 1 时取得。',
        tip: '这是高考常考的基本不等式应用题'
      }
    ],
    keyPoints: [
      '基本不等式：a + b ≥ 2√(ab)',
      '使用条件：一正、二定、三相等',
      '等号成立条件：a = b',
      '这是高考必考题型'
    ],
    tags: ['不等式', '基本不等式', '最值', '高考常考']
  },
  {
    id: 'inequality-002',
    title: '一元二次不等式',
    category: '不等式',
    categoryId: 'inequality',
    difficulty: 'easy',
    question: '解不等式：x² - 5x + 6 < 0',
    steps: [
      {
        step: 1,
        title: '因式分解',
        content: 'x² - 5x + 6 = (x - 2)(x - 3)',
        explanation: '将二次三项式因式分解，找出零点。',
        tip: '找两个数，和为 -5，积为 6'
      },
      {
        step: 2,
        title: '找零点',
        content: '令 (x - 2)(x - 3) = 0，得 x = 2 或 x = 3',
        explanation: '零点将数轴分成三个区间。',
        tip: '零点是判断不等式解集的关键'
      },
      {
        step: 3,
        title: '判断各区间符号',
        content: '因为二次项系数 a = 1 > 0，抛物线开口向上\n所以在两根之间（2 < x < 3）函数值为负',
        explanation: '开口向上的抛物线，在两根之间函数值为负。',
        tip: '记住：大于零取两边，小于零取中间'
      },
      {
        step: 4,
        title: '写出解集',
        content: '解集为 {x | 2 < x < 3}，即 (2, 3)',
        explanation: '不等式的解是使不等式成立的所有 x 的集合。',
        tip: '注意区间的开闭，< 用开区间，≤ 用闭区间'
      }
    ],
    keyPoints: [
      '一元二次不等式解法：因式分解 → 找零点 → 判断区间',
      '开口向上：大于零取两边，小于零取中间',
      '开口向下：大于零取中间，小于零取两边',
      '这是基础题型，必须熟练掌握'
    ],
    tags: ['不等式', '一元二次不等式', '解集']
  },
  {
    id: 'inequality-003',
    title: '线性规划问题（高考常考）',
    category: '不等式',
    categoryId: 'inequality',
    difficulty: 'hard',
    question: '已知 x, y 满足约束条件：x + y ≤ 4, x - y ≤ 2, x ≥ 0, y ≥ 0，求 z = 2x + y 的最大值。',
    steps: [
      {
        step: 1,
        title: '画出可行域',
        content: '根据约束条件画出可行域：\nx + y ≤ 4：直线 x + y = 4 下方\nx - y ≤ 2：直线 x - y = 2 下方\nx ≥ 0, y ≥ 0：第一象限',
        explanation: '可行域是满足所有约束条件的点的集合。',
        tip: '画图时注意直线的位置和不等号方向'
      },
      {
        step: 2,
        title: '找顶点坐标',
        content: '可行域的顶点：\nO(0, 0)\nA(2, 0)：x - y = 2 与 x 轴交点\nB(3, 1)：x + y = 4 与 x - y = 2 交点\nC(0, 4)：x + y = 4 与 y 轴交点',
        explanation: '线性规划的最优解一定在可行域的顶点处取得。',
        tip: '解方程组求交点坐标'
      },
      {
        step: 3,
        title: '计算各顶点的目标函数值',
        content: 'z(O) = 2×0 + 0 = 0\nz(A) = 2×2 + 0 = 4\nz(B) = 2×3 + 1 = 7\nz(C) = 2×0 + 4 = 4',
        explanation: '将各顶点坐标代入目标函数 z = 2x + y。',
        tip: '逐一计算，不要遗漏'
      },
      {
        step: 4,
        title: '得出结论',
        content: '最大值 z = 7，在点 B(3, 1) 处取得',
        explanation: '比较各顶点的函数值，最大的就是最大值。',
        tip: '线性规划是高考必考题型'
      }
    ],
    keyPoints: [
      '线性规划：画可行域 → 找顶点 → 计算目标函数值',
      '最优解在可行域顶点处取得',
      '注意约束条件的边界',
      '这是高考必考题型'
    ],
    tags: ['不等式', '线性规划', '最值', '高考必考']
  },
  {
    id: 'inequality-004',
    title: '绝对值不等式',
    category: '不等式',
    categoryId: 'inequality',
    difficulty: 'medium',
    question: '解不等式：|2x - 1| < 3',
    steps: [
      {
        step: 1,
        title: '理解绝对值不等式',
        content: '|a| < b (b > 0) 等价于 -b < a < b',
        explanation: '绝对值小于正数，等价于去掉绝对值后在正负之间。',
        tip: '记住：|a| < b ⟺ -b < a < b'
      },
      {
        step: 2,
        title: '去绝对值',
        content: '|2x - 1| < 3 等价于 -3 < 2x - 1 < 3',
        explanation: '应用绝对值不等式的性质。',
        tip: '这是解绝对值不等式的标准方法'
      },
      {
        step: 3,
        title: '解不等式组',
        content: '-3 < 2x - 1 且 2x - 1 < 3\n-3 + 1 < 2x 且 2x < 3 + 1\n-2 < 2x 且 2x < 4\n-1 < x 且 x < 2',
        explanation: '分别解两个不等式，取交集。',
        tip: '不等式两边同时加减或乘除正数，不等号方向不变'
      },
      {
        step: 4,
        title: '写出解集',
        content: '解集为 {x | -1 < x < 2}，即 (-1, 2)',
        explanation: '两个条件同时满足，取交集。',
        tip: '绝对值不等式是高考常考题型'
      }
    ],
    keyPoints: [
      '|a| < b ⟺ -b < a < b (b > 0)',
      '|a| > b ⟺ a < -b 或 a > b (b > 0)',
      '去绝对值后解不等式组',
      '这是高考常考题型'
    ],
    tags: ['不等式', '绝对值', '解集', '高考常考']
  },

  // ========== 解析几何类题目 ==========
  {
    id: 'analytic-001',
    title: '直线的方程',
    category: '解析几何',
    categoryId: 'analytic',
    difficulty: 'easy',
    question: '求过点 A(1, 2) 和 B(3, 6) 的直线方程。',
    steps: [
      {
        step: 1,
        title: '求斜率',
        content: 'k = (y2 - y1)/(x2 - x1) = (6 - 2)/(3 - 1) = 4/2 = 2',
        explanation: '两点确定一条直线，先求斜率。',
        tip: '斜率公式：k = (y2 - y1)/(x2 - x1)'
      },
      {
        step: 2,
        title: '用点斜式写方程',
        content: 'y - y1 = k(x - x1)\ny - 2 = 2(x - 1)\ny - 2 = 2x - 2\ny = 2x',
        explanation: '用点斜式，代入一个点和斜率。',
        tip: '点斜式：y - y1 = k(x - x1)'
      },
      {
        step: 3,
        title: '化为一般式（可选）',
        content: 'y = 2x 即 2x - y = 0',
        explanation: '一般式：Ax + By + C = 0',
        tip: '不同形式的方程可以互相转化'
      },
      {
        step: 4,
        title: '验证',
        content: 'A(1, 2): 2×1 - 2 = 0 ✓\nB(3, 6): 2×3 - 6 = 0 ✓',
        explanation: '将两点代入方程验证。',
        tip: '验证是检查答案的好习惯'
      }
    ],
    keyPoints: [
      '斜率公式：k = (y2 - y1)/(x2 - x1)',
      '点斜式：y - y1 = k(x - x1)',
      '两点式：(y - y1)/(y2 - y1) = (x - x1)/(x2 - x1)',
      '一般式：Ax + By + C = 0'
    ],
    tags: ['解析几何', '直线', '方程']
  },
  {
    id: 'analytic-002',
    title: '圆的方程',
    category: '解析几何',
    categoryId: 'analytic',
    difficulty: 'medium',
    question: '求以 C(2, 3) 为圆心，半径为 5 的圆的方程，并判断点 P(5, 7) 是否在圆上。',
    steps: [
      {
        step: 1,
        title: '写出圆的标准方程',
        content: '圆的标准方程：(x - a)² + (y - b)² = r²\n代入：(x - 2)² + (y - 3)² = 25',
        explanation: '圆心 (a, b) = (2, 3)，半径 r = 5。',
        tip: '标准方程可以直接看出圆心和半径'
      },
      {
        step: 2,
        title: '展开为一般式（可选）',
        content: '(x - 2)² + (y - 3)² = 25\nx² - 4x + 4 + y² - 6y + 9 = 25\nx² + y² - 4x - 6y - 12 = 0',
        explanation: '一般式：x² + y² + Dx + Ey + F = 0',
        tip: '一般式不容易看出圆心和半径'
      },
      {
        step: 3,
        title: '判断点 P 是否在圆上',
        content: '将 P(5, 7) 代入：\n(5 - 2)² + (7 - 3)² = 3² + 4² = 9 + 16 = 25 = r²',
        explanation: '如果点到圆心的距离等于半径，则点在圆上。',
        tip: '= r² 在圆上，< r² 在圆内，> r² 在圆外'
      },
      {
        step: 4,
        title: '得出结论',
        content: '因为 (5 - 2)² + (7 - 3)² = 25 = r²，所以点 P(5, 7) 在圆上。',
        explanation: '点到圆心的距离恰好等于半径。',
        tip: '这是判断点与圆位置关系的方法'
      }
    ],
    keyPoints: [
      '圆的标准方程：(x - a)² + (y - b)² = r²',
      '圆的一般方程：x² + y² + Dx + Ey + F = 0',
      '点与圆的位置关系：比较点到圆心距离与半径',
      '这是基础题型'
    ],
    tags: ['解析几何', '圆', '方程', '位置关系']
  },
  {
    id: 'analytic-003',
    title: '椭圆的标准方程（高考常考）',
    category: '解析几何',
    categoryId: 'analytic',
    difficulty: 'hard',
    question: '已知椭圆的焦点在 x 轴上，长轴长为 10，焦距为 6，求椭圆的标准方程。',
    steps: [
      {
        step: 1,
        title: '确定椭圆类型',
        content: '焦点在 x 轴上，标准方程为 x²/a² + y²/b² = 1 (a > b > 0)',
        explanation: '焦点在哪个轴上，哪个分母就是 a²。',
        tip: '焦点在 x 轴：x²/a² + y²/b²；焦点在 y 轴：x²/b² + y²/a²'
      },
      {
        step: 2,
        title: '求 a 和 c',
        content: '长轴长 2a = 10，所以 a = 5\n焦距 2c = 6，所以 c = 3',
        explanation: '长轴长是 2a，焦距是 2c。',
        tip: '注意区分长轴长和半长轴'
      },
      {
        step: 3,
        title: '求 b',
        content: '由 b² = a² - c² = 25 - 9 = 16，得 b = 4',
        explanation: '椭圆的基本关系：a² = b² + c²，即 b² = a² - c²。',
        tip: '这是椭圆最重要的关系式'
      },
      {
        step: 4,
        title: '写出标准方程',
        content: '椭圆的标准方程为 x²/25 + y²/16 = 1',
        explanation: '将 a² = 25, b² = 16 代入标准方程。',
        tip: '椭圆是高考必考内容'
      }
    ],
    keyPoints: [
      '椭圆标准方程：x²/a² + y²/b² = 1 (a > b > 0)',
      '基本关系：a² = b² + c²',
      '长轴长 2a，短轴长 2b，焦距 2c',
      '这是高考必考题型'
    ],
    tags: ['解析几何', '椭圆', '标准方程', '高考必考']
  },
  {
    id: 'analytic-004',
    title: '双曲线的性质',
    category: '解析几何',
    categoryId: 'analytic',
    difficulty: 'hard',
    question: '已知双曲线 x²/9 - y²/16 = 1，求其焦点坐标、渐近线方程和离心率。',
    steps: [
      {
        step: 1,
        title: '确定 a, b, c',
        content: 'a² = 9，所以 a = 3\nb² = 16，所以 b = 4\nc² = a² + b² = 9 + 16 = 25，所以 c = 5',
        explanation: '双曲线的基本关系：c² = a² + b²。',
        tip: '注意：双曲线是 c² = a² + b²，椭圆是 a² = b² + c²'
      },
      {
        step: 2,
        title: '求焦点坐标',
        content: '焦点在 x 轴上（因为 x² 项为正）\n焦点坐标：F1(-5, 0) 和 F2(5, 0)',
        explanation: '焦点在实轴上，坐标为 (±c, 0)。',
        tip: 'x² 项为正，焦点在 x 轴；y² 项为正，焦点在 y 轴'
      },
      {
        step: 3,
        title: '求渐近线方程',
        content: '渐近线方程：y = ±(b/a)x = ±(4/3)x',
        explanation: '双曲线的渐近线方程是 y = ±(b/a)x。',
        tip: '渐近线是双曲线的重要特征'
      },
      {
        step: 4,
        title: '求离心率',
        content: 'e = c/a = 5/3',
        explanation: '离心率 e = c/a，双曲线的离心率 e > 1。',
        tip: '椭圆 0 < e < 1，双曲线 e > 1，抛物线 e = 1'
      }
    ],
    keyPoints: [
      '双曲线基本关系：c² = a² + b²',
      '渐近线方程：y = ±(b/a)x',
      '离心率：e = c/a > 1',
      '这是高考常考题型'
    ],
    tags: ['解析几何', '双曲线', '性质', '高考常考']
  },
  {
    id: 'analytic-005',
    title: '抛物线的焦点弦（高考常考）',
    category: '解析几何',
    categoryId: 'analytic',
    difficulty: 'hard',
    question: '已知抛物线 y² = 4x，过焦点的直线与抛物线交于 A、B 两点，若 |AB| = 5，求直线 AB 的方程。',
    steps: [
      {
        step: 1,
        title: '确定抛物线参数',
        content: 'y² = 4x，所以 2p = 4，p = 2\n焦点 F(1, 0)，准线 x = -1',
        explanation: '抛物线 y² = 2px 的焦点是 (p/2, 0)。',
        tip: '记住：y² = 2px 的焦点是 (p/2, 0)'
      },
      {
        step: 2,
        title: '使用焦点弦公式',
        content: '焦点弦长公式：|AB| = x1 + x2 + p\n所以 5 = x1 + x2 + 2\nx1 + x2 = 3',
        explanation: '焦点弦长等于两端点横坐标之和加 p。',
        tip: '这是抛物线焦点弦的重要公式'
      },
      {
        step: 3,
        title: '设直线方程并联立',
        content: '设直线 AB: x = my + 1（过焦点）\n代入 y² = 4x：y² = 4(my + 1)\ny² - 4my - 4 = 0\n由韦达定理：y1 + y2 = 4m, y1y2 = -4',
        explanation: '将直线方程代入抛物线方程，得到关于 y 的方程。',
        tip: '过焦点的直线用 x = my + 1 形式更方便'
      },
      {
        step: 4,
        title: '求 m 的值',
        content: 'x1 + x2 = (y1² + y2²)/4 = [(y1+y2)² - 2y1y2]/4\n= (16m² + 8)/4 = 4m² + 2 = 3\nm² = 1/4，m = ±1/2',
        explanation: '利用 x1 + x2 = 3 求出 m。',
        tip: '利用韦达定理和已知条件求参数'
      },
      {
        step: 5,
        title: '写出直线方程',
        content: '当 m = 1/2 时，x = y/2 + 1，即 2x - y - 2 = 0\n当 m = -1/2 时，x = -y/2 + 1，即 2x + y - 2 = 0',
        explanation: '将 m 的值代入直线方程。',
        tip: '注意可能有两个解'
      }
    ],
    keyPoints: [
      '抛物线 y² = 2px 的焦点是 (p/2, 0)',
      '焦点弦长公式：|AB| = x1 + x2 + p',
      '过焦点的直线设为 x = my + p/2',
      '这是高考必考题型'
    ],
    tags: ['解析几何', '抛物线', '焦点弦', '高考必考']
  },
  {
    id: 'analytic-006',
    title: '直线与圆的位置关系',
    category: '解析几何',
    categoryId: 'analytic',
    difficulty: 'medium',
    question: '判断直线 3x + 4y - 10 = 0 与圆 x² + y² = 4 的位置关系。',
    steps: [
      {
        step: 1,
        title: '确定圆心和半径',
        content: '圆 x² + y² = 4 的圆心 O(0, 0)，半径 r = 2',
        explanation: '标准方程 x² + y² = r² 的圆心在原点。',
        tip: '先明确圆的基本信息'
      },
      {
        step: 2,
        title: '求圆心到直线的距离',
        content: 'd = |3×0 + 4×0 - 10|/√(3² + 4²)\n  = |-10|/√25\n  = 10/5 = 2',
        explanation: '点到直线距离公式：d = |Ax0 + By0 + C|/√(A² + B²)',
        tip: '这是解析几何的重要公式'
      },
      {
        step: 3,
        title: '比较 d 和 r',
        content: 'd = 2 = r',
        explanation: '比较圆心到直线的距离与半径的大小。',
        tip: 'd < r 相交，d = r 相切，d > r 相离'
      },
      {
        step: 4,
        title: '得出结论',
        content: '因为 d = r，所以直线与圆相切。',
        explanation: '圆心到直线的距离等于半径，直线与圆相切。',
        tip: '这是判断直线与圆位置关系的标准方法'
      }
    ],
    keyPoints: [
      '点到直线距离：d = |Ax0 + By0 + C|/√(A² + B²)',
      'd < r：相交（两个交点）',
      'd = r：相切（一个交点）',
      'd > r：相离（无交点）'
    ],
    tags: ['解析几何', '直线', '圆', '位置关系']
  }
];

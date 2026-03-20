const WordRoots = [
  // 原有6项（已整合并修订为功率方向）
  {
    id: 1,
    root: "DBC基板 (Direct Bonded Copper)",
    origin: "封装材料",
    meaning: "通过高温扩散工艺将铜箔直接键合在陶瓷基片表面的金属化基板",
    description: "DBC是功率模块的核心载体，利用陶瓷（Al₂O₃/AlN）绝缘性与铜高导热性实现散热与电气隔离。可耐高压（>2kV）、高电流（数百安培），适用于IGBT、SiC模块。",
    examples: [
      { word: "氮化铝(AlN) DBC", meaning: "高导热型基板", breakdown: "陶瓷基片-扩散层-铜箔三层复合材料", explanation: "热导率170–200 W/m·K，用于高铁牵引、风电逆变器。" },
      { word: "氧化铝(Al₂O₃) DBC", meaning: "成本优化基板", breakdown: "Al₂O₃ > 扩散Cu > 铜箔层", explanation: "性价比高，工业变频器主流选择。" },
      { word: "DBC界面剥离", meaning: "典型失效模式", breakdown: "铜-陶瓷界面粘结失效", explanation: "因CTE失配在热循环中产生应力，导致铜层与陶瓷脱粘。" }
    ],
    quiz: { question: "DBC基板中不常用作陶瓷层的是？", options: ["Al₂O₃", "AlN", "Si₃N₄", "FR-4"], correctAnswer: 3 }
  },
  {
    id: 2,
    root: "银烧结工艺 (Silver Sintering)",
    origin: "连接工艺",
    meaning: "使用微米级银粉在200–300°C下热压形成高导热、高熔点冶金连接层",
    description: "替代传统焊料的关键技术，特别适用于SiC/GaN芯片高温运行场景。银层热导率 >200 W/m·K，熔点961°C，可承受结温250°C以上长期工作。",
    examples: [
      { word: "压力银烧结 (5–30 MPa)", meaning: "高可靠性连接方案", breakdown: "微米银粉 + 高温 + 压力 → 烧结层", explanation: "提高致密性，空洞率<3%，寿命提升5倍以上。" },
      { word: "无压银烧结", meaning: "简化工艺路线", breakdown: "银膏自身烧结，无外加压力", explanation: "适用于柔性基板或空间受限模块，但需更高温度（~300°C）。" },
      { word: "纳米银膏", meaning: "低温烧结新趋势", breakdown: "粒径<50nm的银粉粒子", explanation: "粒径<50nm，可在150°C烧结，适配塑封模块或敏感器件。" }
    ],
    quiz: { question: "银烧结层的理论热导率约为？", options: ["50 W/m·K", "100 W/m·K", "200+ W/m·K", "500 W/m·K"], correctAnswer: 2 }
  },
  {
    id: 3,
    root: "粗铝线键合 (Heavy Al Wire Bonding)",
    origin: "内部互连",
    meaning: "采用直径100–500 μm铝线，通过超声+热压实现芯片电极与端子连接",
    description: "主流功率模块互连方式，单根载流能力达数十安培。多线并联（4–8根）可满足数百A电流需求。核心挑战是抗热疲劳与抗电磁力振动。",
    examples: [
      { word: "4×400μm铝线并联", meaning: "300A IGBT典型方案", breakdown: "多根铝线平行键合，提高承载能力", explanation: "用于新能源汽车主逆变器模块。" },
      { word: "铝带键合 (Ribbon)", meaning: "低感抗升级版", breakdown: "扁平铝带替代圆形铝线", explanation: "扁平结构减小寄生电感，提升开关速度。" },
      { word: "焊盘金化处理", meaning: "提高键合强度", breakdown: "表面金属化：Ni/Au镀层", explanation: "芯片表面镀Ni/Au层，防止铝-硅反应（Al-Si eutectic）。" }
    ],
    quiz: { question: "粗铝线键合主要依赖哪种能量实现 metallurgical bonding？", options: ["激光", "电阻热", "超声摩擦", "电子束"], correctAnswer: 2 }
  },
  {
    id: 4,
    root: "功率循环测试 (Power Cycling)",
    origin: "可靠性测试",
    meaning: "周期性通断电流，模拟实际工况下芯片结温ΔTj变化引起的机械应力",
    description: "评估模块寿命的“黄金标准”。根据ΔTj范围分为：秒级（考核键合线）、分钟级（考核焊层/DBC）、小时级（考核底板焊接）。遵循IEC 60747-9或JEDEC JESD22-B111标准。",
    examples: [
      { word: "ΔTj=100℃/2秒循环", meaning: "键合线寿命测试", breakdown: "快速温度变化循环，考核键合线应力", explanation: "关注铝线根部裂纹起始与扩展速率。" },
      { word: "ΔTj=50℃/5分钟循环", meaning: "焊层疲劳测试", breakdown: "中速温度循环，考核焊层热疲劳", explanation: "反映银烧结/焊料层在热应力下的退化行为。" },
      { word: "寿命预测模型", meaning: "Coffin-Manson应用", breakdown: "功率循环次数与温度差指数关系", explanation: "N_f = C·(ΔT_j)^(-m)，用于从测试结果外推实际寿命。" }
    ],
    quiz: { question: "功率循环测试中，决定键合线失效的主要因素是？", options: ["电压尖峰", "电流大小", "ΔTj幅值与频率", "环境湿度"], correctAnswer: 2 }
  },
  {
    id: 5,
    root: "双脉冲测试 (Double Pulse Test)",
    origin: "测试方法",
    meaning: "通过两组可控脉冲测量功率器件动态开关特性参数",
    description: "标准测试电路包含DC母线、电感负载、栅极驱动与采样系统。关键输出：开通损耗 E_on、关断损耗 E_off、反向恢复电荷 Q_rr、dv/dt/ringing 等，是SiC MOSFET性能验证必备手段。",
    examples: [
      { word: "E_on/E_off计算", meaning: "能效核心指标", breakdown: "脉冲期间功率与时间的积分", explanation: "对Vce和Ic乘积积分得能量，单位mJ。" },
      { word: "关断振铃抑制", meaning: "驱动优化目标", breakdown: "调整栅极电阻与反向恢复补偿", explanation: "通过调整RG_on/RG_off电阻与米勒钳位改善波形。" },
      { word: "短路耐受时间(SCWT)", meaning: "安全工作区验证", breakdown: "逐步延长脉冲宽度的短路测试", explanation: "第二脉冲持续时间逐步延长，测得器件短路不损坏的最大时间。" }
    ],
    quiz: { question: "双脉冲测试中，第一个脉冲的作用是？", options: ["预热芯片", "建立电感电流", "测试短路能力", "校准探头"], correctAnswer: 1 }
  },
  {
    id: 6,
    root: "灌胶工艺 (Silicone Gel Potting)",
    origin: "封装形式",
    meaning: "在模块腔体内填充高纯度硅凝胶以实现绝缘、缓冲与防护",
    description: "解决高压爬电距离不足问题，介电强度可达17 kV/mm。硅凝胶具备低模量（0.1–1 MPa）、高伸长率（>100%），可吸收热应力，防止键合线断裂。常配合真空脱泡+分段固化使用。",
    examples: [
      { word: "透明凝胶目检", meaning: "外观质量控制", breakdown: "光学显微检查内部关键部位", explanation: "直接观察内部线弧、芯片偏移等缺陷。" },
      { word: "真空脱泡处理", meaning: "消除气泡风险", breakdown: "负压环境辅助脱气", explanation: "避免局部放电（PD）引发击穿。" },
      { word: "阻燃等级UL94 V-0", meaning: "安全合规要求", breakdown: "材料燃烧等级认证标准", explanation: "电动汽车模块强制认证指标。" }
    ],
    quiz: { question: "灌胶工艺中硅凝胶的核心优势是？", options: ["高硬度", "高导热", "低内应力+弹性缓冲", "低成本"], correctAnswer: 2 }
  },

  // 新增项（7–30）——覆盖材料、设备、测试、标准、供应链等维度

  {
    id: 7,
    root: "AMB基板 (Active Metal Brazing)",
    origin: "封装材料",
    meaning: "通过活性金属（如Ti、Zr）在高温下将铜与Si₃N₄陶瓷直接钎焊结合",
    description: "相比DBC，AMB具有更高热导率（>170 W/m·K）和更优的热循环寿命（>10万次），是高端SiC模块首选。但成本高、工艺窗口窄，需真空炉烧结。",
    examples: [
      { word: "Si₃N₄ AMB", meaning: "超高可靠性基板", breakdown: "Si₃N₄ > Cu钎焊层 > Cu", explanation: "用于航空、航天及车载主驱逆变器。" },
      { word: "Cu-Ti活性层", meaning: "钎焊关键层", breakdown: "铜中含活性金属钛进行真空钎焊", explanation: "厚度1–2μm，决定结合强度与润湿性。" },
      { word: "AMB vs DBC寿命对比", meaning: "实测数据", breakdown: "CTE匹配更优的AMB性能优势", explanation: "在ΔTj=100℃下，AMB模块寿命达DBC的3–5倍。" }
    ],
    quiz: { question: "AMB基板最常搭配的陶瓷是？", options: ["Al₂O₃", "AlN", "BeO", "Si₃N₄"], correctAnswer: 3 }
  },
  {
    id: 8,
    root: "芯片贴装 (Die Attach)",
    origin: "封装工艺",
    meaning: "将裸芯片固定于基板上的工艺步骤",
    description: "包括焊料贴装（SnAgCu）、银烧结、导电胶（Epoxy）三种主流方式。贴装质量直接影响热阻（R_thjc）与可靠性。要求空洞率＜5%（X光检测），剪切强度＞30 MPa。",
    examples: [
      { word: "共晶焊贴装 (AuSn)", meaning: "高可靠性方案", breakdown: "金-锡合金，高温焊料", explanation: "熔点315°C，用于军用/航天高可靠模块。" },
      { word: "低温银烧结贴装", meaning: "SiC兼容工艺", breakdown: "150–200°C温度范围烧结", explanation: "150–200°C完成，避免高温损伤SiC肖特基势垒。" },
      { word: "贴装空洞率管控", meaning: "质量关键参数", breakdown: "X光检测空洞面积占比", explanation: "空洞每增加10%，热阻升高约8%。" }
    ],
    quiz: { question: "芯片贴装中，空洞率超标会导致？", options: ["电容增大", "热阻升高", "阈值电压漂移", "漏电流下降"], correctAnswer: 1 }
  },
  {
    id: 9,
    root: "X光检测 (X-ray Inspection)",
    origin: "检测技术",
    meaning: "利用X射线穿透力成像，非破坏性检测内部结构缺陷",
    description: "用于检测焊球空洞、键合线偏移、芯片倾斜、DBC分层等。2D X-ray分辨率可达1μm，3D CT可重建三维结构。是模块出厂前必检项目。",
    examples: [
      { word: "焊球空洞识别", meaning: "BGA/DBC焊点质检", breakdown: "2D透视图像中的暗区识别", explanation: "圆形暗区代表空洞，面积占比影响可靠性。" },
      { word: "3D CT断层扫描", meaning: "复杂模块内部诊断", breakdown: "多角度三维重建成像", explanation: "可定位多层基板中的微裂纹与虚焊点。" },
      { word: "自动AOI+X-ray联动", meaning: "智能质检系统", breakdown: "光学+X射线双检测融合", explanation: "结合图像识别算法，实现缺陷分类与自动判级。" }
    ],
    quiz: { question: "X光检测无法有效识别的是？", options: ["焊球空洞", "键合线断裂", "表面划伤", "芯片倾斜"], correctAnswer: 2 }
  },
  {
    id: 10,
    root: "超声扫描显微镜 (SAT)",
    origin: "检测技术",
    meaning: "利用高频超声波探测材料内部界面脱层与裂纹",
    description: "对DBC、AMB、灌胶层等界面缺陷高度敏感。通过A/B/C扫描模式获得横截面/平面图像。常用于失效分析与来料检验，分辨率达10μm。",
    examples: [
      { word: "DBC铜-陶瓷界面脱层", meaning: "典型SAT图像特征", breakdown: "超声反射强度异常区域", explanation: "强反射信号带表示界面分离。" },
      { word: "灌胶分层检测", meaning: "密封完整性验证", breakdown: "多层材料间的声阻抗跳变", explanation: "气隙或杂质导致声阻抗突变，形成高对比图像。" },
      { word: "SAT vs X-ray互补性", meaning: "综合检测策略", breakdown: "超声与X射线的检测对象不同", explanation: "X-ray看密度差异，SAT看界面结合状态。" }
    ],
    quiz: { question: "SAT最适合检测哪类缺陷？", options: ["焊点空洞", "金属迁移", "界面脱层", "静电损伤"], correctAnswer: 2 }
  },
  {
    id: 11,
    root: "高温存储测试 (HTOL)",
    origin: "可靠性测试",
    meaning: "在恒定高温下长时间老化，加速化学退化过程",
    description: "典型条件：125°C/1000h 或 150°C/500h。用于评估金属迁移、栅氧退化、界面扩散等长期失效机制。符合JEDEC JESD22-A108标准。",
    examples: [
      { word: "HTOL后参数漂移", meaning: "寿命评价指标", breakdown: "长时间高温条件下的性能衰减", explanation: "如V_th漂移＞5%即判定为失效。" },
      { word: "偏置-HTOL (BH-TH)", meaning: "加电老化", breakdown: "恒定高温+额定电压叠加", explanation: "施加额定电压，更贴近实际工况。" },
      { word: "Arrhenius模型外推", meaning: "加速因子计算", breakdown: "基于活化能的寿命预测数学模型", explanation: "利用不同温度下失效时间拟合活化能Ea。" }
    ],
    quiz: { question: "HTOL测试的标准温度/时间组合是？", options: ["85°C/1000h", "125°C/1000h", "175°C/240h", "25°C/10000h"], correctAnswer: 1 }
  },
  {
    id: 12,
    root: "温湿度偏压测试 (H3TRB)",
    origin: "可靠性测试",
    meaning: "高温高湿+偏置电压下加速腐蚀与漏电失效",
    description: "条件：85°C/85%RH/1000h + 额定电压。主要考核封装密封性、钝化层耐湿性、金属腐蚀。IEC 60068-2-78与JESD22-A101标准。",
    examples: [
      { word: "离子污染诱发漏电", meaning: "H3TRB失效机理", breakdown: "水与离子沿微裂纹迁移", explanation: "Cl⁻、Na⁺等沿钝化层缺陷迁移，形成漏电通道。" },
      { word: "硅凝胶防潮效果验证", meaning: "灌胶模块专项测试", breakdown: "密封隔离能力的加速验证", explanation: "合格模块在H3TRB后漏电流＜1μA。" },
      { word: "加速因子AF", meaning: "寿命预测依据", breakdown: "温度与湿度对加速效果的定量化", explanation: "AF = exp[Ea/k(1/T₁ - 1/T₂)] × (RH₂/RH₁)^n。" }
    ],
    quiz: { question: "H3TRB测试中‘H’代表？", options: ["High Voltage", "High Current", "High Humidity", "Hot Spot"], correctAnswer: 2 }
  },
  {
    id: 13,
    root: "ESD测试 (Electrostatic Discharge)",
    origin: "可靠性测试",
    meaning: "模拟人体/机器静电放电对器件的冲击",
    description: "按IEC 61000-4-2执行：接触放电±8kV（消费级）、±15kV（工业级）。测试引脚间/引脚-地之间的放电耐受能力。功率器件常集成RC箝位或TVS保护结构。",
    examples: [
      { word: "HBM模型 (Human Body Model)", meaning: "经典ESD模型", breakdown: "100pF和1.5kΩ的RC放电电路", explanation: "100pF+1.5kΩ，模拟人手触碰。" },
      { word: "CDM模型 (Charged Device Model)", meaning: "自动化产线风险", breakdown: "器件本体储能的直接放电", explanation: "器件自身带电后对接地体放电，上升时间<1ns。" },
      { word: "ESD保护二极管布局", meaning: "版图设计要点", breakdown: "靠近焊盘的局部防护结构", explanation: "靠近PAD放置，减少走线电感，避免二次击穿。" }
    ],
    quiz: { question: "工业级功率模块通常要求ESD接触放电等级为？", options: ["±4kV", "±6kV", "±8kV", "±15kV"], correctAnswer: 3 }
  },
  {
    id: 14,
    root: "热阻测试 (Thermal Resistance)",
    meaning: "衡量芯片到环境热传导效率的关键参数 R_th(j-c), R_th(j-a)",
    origin: "热管理",
    description: "通过瞬态热测试法（T3ster）或红外热成像获取。R_th(j-c)＜0.1 K/W 为优秀水平。影响因素：贴装质量、基板材料、散热器接触面平整度。",
    examples: [
      { word: "瞬态热响应曲线", meaning: "T3ster原理", breakdown: "功率脉冲后的温度衰减测量", explanation: "关断功率后监测结温衰减，反推热阻网络。" },
      { word: "接触热阻优化", meaning: "散热器安装关键", breakdown: "界面材料的导热性能", explanation: "使用导热硅脂/相变材料降低R_th(c-h)。" },
      { word: "R_th vs 功率密度", meaning: "模块选型依据", breakdown: "热阻与功率结温升的关系", explanation: "100W/cm²需R_th(j-a)＜0.5 K/W。" }
    ],
    quiz: { question: "R_th(j-c) 表示？", options: ["结到壳热阻", "结到环境热阻", "壳到散热器热阻", "芯片内部热阻"], correctAnswer: 0 }
  },
  {
    id: 15,
    root: "散热器/扩散片 (Heat Sink)",
    origin: "散热设计",
    meaning: "通过增大表面积与强制对流，导出模块热量",
    description: "材质包括铝挤型、铜-铝复合、微通道液冷板。关键参数：热阻 R_th(h-s)、重量、风阻、与模块接触平面度（≤30μm）。新能源车普遍采用水冷板集成方案。",
    examples: [
      { word: "微通道液冷板", meaning: "高功率密度散热", breakdown: "微米级通道，流体循环冷却", explanation: "通道宽0.5–2mm，流量1–3 L/min，ΔT＜5K。" },
      { word: "导热界面材料(TIM)", meaning: "接触热阻降低手段", breakdown: "表面凹凸补偿与填充", explanation: "相变材料（PCM）、石墨烯膜、金属焊料片等。" },
      { word: "散热器翘曲控制", meaning: "装配可靠性保障", breakdown: "机械加工与装配精度要求", explanation: "翘曲＞50μm会导致局部接触不良，热阻骤升。" }
    ],
    quiz: { question: "以下哪种散热方式散热能力最强？", options: ["自然对流", "强制风冷", "液冷", "热管"], correctAnswer: 2 }
  },
  {
    id: 16,
    root: "模塑料 (Molding Compound)",
    origin: "封装材料",
    meaning: "用于塑封功率模块外壳的环氧树脂体系",
    description: "需满足UL94 V-0阻燃、CTE匹配（~15 ppm/K）、低吸水率（<0.1%）、耐高温（Tg>150°C）。添加Al₂O₃/SiO₂填料提升导热性与刚性。",
    examples: [
      { word: "高导热模塑料", meaning: "R_th提升方案", breakdown: "陶瓷填料助力热传导", explanation: "填料含量达70wt%，导热系数达1.5 W/m·K。" },
      { word: "低应力模塑料", meaning: "抗开裂设计", breakdown: "弹性改性树脂体系", explanation: "引入弹性体改性，降低模塑收缩应力。" },
      { word: "模塑空洞与分层", meaning: "常见缺陷", breakdown: "注塑工艺控制不当", explanation: "由排气不良或模具温度不均引起。" }
    ],
    quiz: { question: "模塑料中填料主要作用是？", options: ["增色", "降成本", "提高导热与刚性", "改善流动性"], correctAnswer: 2 }
  },
  {
    id: 17,
    root: "引线框架 (Lead Frame)",
    origin: "封装结构",
    meaning: "支撑芯片、提供电气连接与散热路径的金属骨架",
    description: "材料多为铜合金（C194, C7025）或 Alloy 42。经蚀刻/冲压成型，表面镀Ag/Ni/Au防氧化。在TO-247、DFN等分立器件中为核心结构。",
    examples: [
      { word: "散热片一体式引线框架", meaning: "TO-247结构", breakdown: "铜框架扩展设计", explanation: "背部大铜片直接接触散热器，R_th(j-tab) ≈ 0.5 K/W。" },
      { word: "倒装芯片引线框架", meaning: "先进封装趋势", breakdown: "凸点互连的倒装结构", explanation: "芯片背面朝上，通过凸点与框架连接，减小回路电感。" },
      { word: "框架应力仿真", meaning: "可靠性前置分析", breakdown: "有限元仿真预测翘曲", explanation: "使用FEA模拟回流焊后翘曲与热循环变形。" }
    ],
    quiz: { question: "TO-247封装中，芯片通过什么与散热器接触？", options: ["焊料", "塑料", "引线框架散热片", "硅脂"], correctAnswer: 2 }
  },
  {
    id: 18,
    root: "激光打标 (Laser Marking)",
    origin: "标识工艺",
    meaning: "使用光纤/紫外激光在模块表面刻印批次号、型号、极性等信息",
    description: "要求永久性、高对比度、不损伤密封层。CO₂激光用于塑料表面，紫外激光用于陶瓷/金属。符合ISO/TS 16949 traceability要求。",
    examples: [
      { word: "二维码激光标记", meaning: "全生命周期追溯", breakdown: "矩阵码形式存储信息", explanation: "含批次、日期、产线、测试数据编码。" },
      { word: "深雕与浅雕工艺", meaning: "不同材质适应", breakdown: "刻印深度与材料阈值匹配", explanation: "陶瓷用深雕（＞20μm），塑料用浅雕（5–10μm）。" },
      { word: "标记耐久性测试", meaning: "摩擦/溶剂/高温验证", breakdown: "标记清晰度加速退化试验", explanation: "需通过橡皮擦100次+IPA浸泡30min不模糊。" }
    ],
    quiz: { question: "激光打标在陶瓷表面常用哪种激光？", options: ["CO₂", "光纤", "紫外", "YAG"], correctAnswer: 2 }
  },
  {
    id: 19,
    root: "ATE测试系统 (Automatic Test Equipment)",
    origin: "测试设备",
    meaning: "全自动集成电路测试平台，用于功能与参数验证",
    description: "功率器件ATE需支持高电压（>2kV）、大电流（>1000A）、高速开关（ns级）测试。典型厂商：Teradyne, Advantest, Keysight。测试项包括：V_ce(sat), I_c, t_on/off, V_gsth, R_g等。",
    examples: [
      { word: "高功率SMU模块", meaning: "源表单元", breakdown: "源与测量的集成电源管理", explanation: "可输出±1000A/3000V，精度0.1%。" },
      { word: "动态参数测试卡", meaning: "双脉冲集成测试", breakdown: "内置高频脉冲与采集卡", explanation: "内置LC负载与高速采集，支持自动化DPT流程。" },
      { word: "测试程序开发环境", meaning: "C++/Python API", breakdown: "高层编程语言支持test flow", explanation: "工程师编写test flow，控制时序、判据、数据归档。" }
    ],
    quiz: { question: "ATE测试系统中，SMU代表？", options: ["Signal Multiplier Unit", "Source Measure Unit", "Static Memory Unit", "Safety Monitoring Unit"], correctAnswer: 1 }
  },
  {
    id: 20,
    root: "失效分析 (Failure Analysis)",
    origin: "质量工程",
    meaning: "对失效样品进行物理/化学/电学表征，定位根本原因",
    description: "流程：电测→外观检查→X-ray/SAT→开封（Plasma etch）→SEM/EDS→FIB-TEM。常用工具：SAM、EBAC（电子束诱导电流）、OBIRCH（光束诱导电阻变化）。",
    examples: [
      { word: "OBIRCH定位漏电路径", meaning: "高灵敏度失效定位", breakdown: "光激发-电阻变化显微", explanation: "通过激光扫描引起电阻变化，精确定位亚微米级短路点。" },
      { word: "FIB截面制样", meaning: "纳米级结构解析", breakdown: "聚焦离子束的精确切割", explanation: "聚焦离子束切割目标区域，用于TEM观察界面原子结构。" },
      { word: "去封装技术", meaning: "化学/物理开封", breakdown: "蚀刻/等离子体溶解", explanation: "浓磷酸去塑封，CF₄/O₂ plasma去硅胶，避免损伤芯片。" }
    ],
    quiz: { question: "OBIRCH技术主要用于检测？", options: ["空洞", "短路点", "金属迁移", "ESD损伤"], correctAnswer: 1 }
  },
  {
    id: 21,
    root: "供应链管理 (Supply Chain Management)",
    origin: "生产运营",
    meaning: "确保原材料、设备、产能稳定供应的系统化管理",
    description: "关键环节：基板库存防潮（MSL等级管控）、焊料批次追溯、供应商双源策略、VMI（供应商管理库存）。功率模块因周期长、定制化高，供应链韧性尤为重要。",
    examples: [
      { word: "基板烤箱管理", meaning: "防潮核心措施", breakdown: "恒温烘烤复活吸潮基板", explanation: "AlN/Al₂O₃基板回潮后需125°C烘烤>24h。" },
      { word: "物料批号绑定", meaning: "质量追溯基础", breakdown: "物料与成品的对应关系", explanation: "每模块关联芯片、银膏、基板批号，实现FA快速定位。" },
      { word: "国产替代验证", meaning: "风险对冲策略", breakdown: "新供应商的可靠性认证", explanation: "对关键材料（如AMB陶瓷）开展备选供应商认证。" }
    ],
    quiz: { question: "基板在SMT前若吸潮，必须进行？", options: ["冷冻", "烘烤", "清洗", "等离子处理"], correctAnswer: 1 }
  },
  {
    id: 22,
    root: "球化工艺 (Solder Balling)",
    origin: "BGA相关（延伸至功率模块焊球阵列）",
    meaning: "使焊料在回流中形成规则球形，确保良好润湿与连接",
    description: "虽BGA非功率主流，但部分模块（如SiC MPM）采用焊球阵列互联。球化质量影响接触电阻与热循环寿命。关键参数：球径一致性、氧化层厚度、接触角＜30°。",
    examples: [
      { word: "球化过度（Over-reflow）", meaning: "焊球发散/空洞", breakdown: "回流温度/时间过量", explanation: "温度过高或时间过长导致焊球塌陷。" },
      { word: "球化不足（Under-reflow）", meaning: "形状不圆/吻合差", breakdown: "热量输入不足", explanation: "焊点强度低，易在热循环中开裂。" },
      { word: "最优球化曲线", meaning: "IPC-J-STD-001合规", breakdown: "受控升温与冷却速率", explanation: "峰值245±5°C，液相线以上60–90s。" }
    ],
    quiz: { question: "球化不足会导致？", options: ["焊球过大", "焊点强度低", "氧化层变薄", "润湿角增大"], correctAnswer: 1 }
  },
  {
    id: 23,
    root: "寄生电感 (Parasitic Inductance)",
    origin: "电气设计",
    meaning: "功率回路中非理想电感成分，引发电压尖峰与振荡",
    description: "主要来源：键合线（1–10 nH/mm）、DCB走线、母排布局。公式：V_peak = L·di/dt。SiC模块因di/dt > 5000 A/μs，对L敏感，需<10 nH总回路电感。",
    examples: [
      { word: "叠层母排 (Laminated Busbar)", meaning: "低感设计", breakdown: "正负极交错平行排列", explanation: "正负极交错叠压，磁场抵消，L降至2–5 nH。" },
      { word: "芯片倒装+端子共面", meaning: "缩短电流路径", breakdown: "倒装芯片与引脚贴合", explanation: "消除键合线，回路电感可<3 nH。" },
      { word: "dv/dt滤波设计", meaning: "抑制振铃", breakdown: "RC网络的高频衰减", explanation: "RC snubber或无感电阻吸收高频能量。" }
    ],
    quiz: { question: "寄生电感V_peak = L·di/dt中，di/dt单位是？", options: ["A/s", "A/ms", "A/μs", "A/ns"], correctAnswer: 2 }
  },
  {
    id: 24,
    root: "虚焊 (Cold Joint / Non-wet)",
    origin: "工艺缺陷",
    meaning: "焊料未充分润湿焊盘或引脚，形成机械/电气薄弱点",
    description: "外观特征：灰暗、粗糙、边缘不连续。主因：温度不足、焊膏氧化、助焊剂失效、PCB-pad污染。在功率循环中极易开裂，是现场失效主因之一。",
    examples: [
      { word: "虚焊与空洞区别", meaning: "FA关键辨识", breakdown: "界面结合 vs 内部气孔", explanation: "虚焊是界面未结合；空洞是内部气孔，X光可见。" },
      { word: "氮气保护回流", meaning: "预防虚焊措施", breakdown: "防止焊锡表面严重氧化", explanation: "O₂<100ppm，防止焊球表面氧化。" },
      { word: "AOI识别虚焊", meaning: "自动光学检测", breakdown: "灰度和边缘特征识别", explanation: "基于灰度与边缘梯度异常判断。" }
    ],
    quiz: { question: "虚焊最典型的外观特征是？", options: ["光亮镜面", "灰暗无光泽", "凸起球形", "均匀焊角"], correctAnswer: 1 }
  },
  {
    id: 25,
    root: "业界标准 (Industry Standards)",
    origin: "规范体系",
    meaning: "指导设计、制造、测试的全球通用技术规范",
    description: "核心标准：IPC-A-610（焊接验收）、JEDEC JESD22（可靠性）、IEC 60747（半导体分立器件）、AEC-Q101（车规）。合规是产品准入前提。",
    examples: [
      { word: "IPC-A-610 Class 3", meaning: "高可靠性接收标准", breakdown: "电子焊接接收等级标准", explanation: "航天/医疗设备适用，允许零缺陷焊点。" },
      { word: "AEC-Q101认证", meaning: "车规功率器件门槛", breakdown: "汽车分立器件可靠性认证", explanation: "需通过HTOL、TC、H3TRB、ESD等20+项测试。" },
      { word: "ISO/TS 16949", meaning: "汽车行业质量体系", breakdown: "质量管理体系的汽车化", explanation: "要求PPAP、APQP、FMEA全流程管控。" }
    ],
    quiz: { question: "车规功率器件必须通过的认证是？", options: ["ISO 14001", "AEC-Q100", "AEC-Q101", "IEC 61508"], correctAnswer: 2 }
  },
  {
    id: 26,
    root: "打线机 (Wire Bonder)",
    origin: "设备",
    meaning: "实现芯片电极与框架/基板互联的精密设备",
    description: "分热压式（Thermo-compression）、超声波式（Ultrasonic）、球焊式（Ball-Wedge）。功率模块多用粗铝线键合机，线径≥100μm，精度±5μm，速度≥10 wire/s。",
    examples: [
      { word: "热压打线温度", meaning: "工艺参数", breakdown: "工艺温度范围的选择", explanation: "铝线打线：200–300°C；金线：150–200°C。" },
      { word: "超声辅助打线", meaning: "提升结合强度", breakdown: "超声能量辅助热压", explanation: "60–120 kHz超声振动，降低所需温度与压力。" },
      { word: "多线同步打线", meaning: "效率提升技术", breakdown: "多焊头并行作业", explanation: "同一焊头同时打2–4根线，用于大电流模块。" }
    ],
    quiz: { question: "粗铝线打线常规温度范围是？", options: ["50–100°C", "150–200°C", "200–300°C", "350–400°C"], correctAnswer: 2 }
  },
  {
    id: 27,
    root: "CTE匹配 (Coefficient of Thermal Expansion Matching)",
    origin: "材料设计",
    meaning: "各封装层材料热膨胀系数趋近，以减小热应力",
    description: "典型值：Si芯片 2.6 ppm/K，Cu 17 ppm/K，Al₂O₃ 7 ppm/K，AlN 4.5 ppm/K，Si₃N₄ 3.2 ppm/K。AMB因Si₃N₄与Si CTE接近，热循环寿命最优。",
    examples: [
      { word: "Si₃N₄ vs Al₂O₃ CTE", meaning: "基板选型依据", breakdown: "陶瓷热膨胀系数对比", explanation: "Si₃N₄ (3.2) 更接近Si (2.6)，热应力仅为Al₂O₃方案的40%。" },
      { word: "银烧结层CTE调控", meaning: "添加Cu粉改性", breakdown: "组分配方的热胀调整", explanation: "银CTE=18.5 ppm/K，混入Cu粉可降至12–14 ppm/K。" },
      { word: "焊料CTE设计", meaning: "SnAgCu vs AuSn", breakdown: "焊料合金系选择", explanation: "AuSn (12.5) 比SAC305 (22) 更匹配Cu基板。" }
    ],
    quiz: { question: "硅（Si）的热膨胀系数约为？", options: ["1.5 ppm/K", "2.6 ppm/K", "7.0 ppm/K", "17 ppm/K"], correctAnswer: 1 }
  },
  {
    id: 28,
    root: "量产良率管控 (Yield Management)",
    origin: "工艺工程",
    meaning: "通过SPC、CPK、DOE等方法持续提升封装一次合格率",
    description: "功率模块目标良率>95%。关键监控点：贴装空洞率、键合拉力、灌胶气泡、电测参数分布。使用MES系统实时采集数据，触发P-Chart/Individuals Chart预警。",
    examples: [
      { word: "CPK ≥1.33", meaning: "过程能力标准", breakdown: "统计过程能力指标", explanation: "表示良率>99.99%，为车规级要求。" },
      { word: "DOE优化银烧结参数", meaning: "实验设计应用", breakdown: "多因子交互影响分析", explanation: "温度、压力、时间三因子交互影响空洞率。" },
      { word: "实时SPC看板", meaning: "车间可视化管理", breakdown: "统计过程控制+实时监测", explanation: "每2小时更新关键参数趋势，异常自动停线。" }
    ],
    quiz: { question: "CPK=1.33对应的过程合格率约为？", options: ["95%", "99%", "99.99%", "99.999%"], correctAnswer: 2 }
  },
  {
    id: 29,
    root: "车规级认证 (Automotive Qualification)",
    origin: "市场准入",
    meaning: "满足汽车电子严苛环境与寿命要求的系统性验证",
    description: "核心：AEC-Q101（分立器件）、IATF 16949（质量体系）、LV124（大众标准）、GMW3172（通用）。要求：-40~150°C工作、15年寿命、1000次热循环、EMC Class 3等。",
    examples: [
      { word: "15年寿命等效测试", meaning: "加速老化换算", breakdown: "加速测试与实际寿命的映射", explanation: "通过1000h HTOL + 1000次功率循环等效15年实际使用。" },
      { word: "EMC辐射发射", meaning: "CISPR 25 Level 4", breakdown: "电磁发射合规标准", explanation: "模块需在1GHz下＜40dBμV/m。" },
      { word: "机械振动测试", meaning: "随机振动5–500Hz", breakdown: "宽带随机激励加载", explanation: "均方根加速度5g，持续10h，模拟整车振动环境。" }
    ],
    quiz: { question: "AEC-Q101认证针对哪类产品？", options: ["集成电路", "被动元件", "分立半导体", "传感器"], correctAnswer: 2 }
  },
  {
    id: 30,
    root: "碳化硅模块集成封装 (SiC Module Integration)",
    origin: "前沿技术",
    meaning: "将SiC MOSFET、驱动、保护、传感等功能集成于单一模块内",
    description: "趋势：双面散热（DSC）、嵌入式栅极驱动（IGD）、片上电流/温度传感。目标：减小寄生参数、提升功率密度（>20 kW/L）、简化系统设计。挑战：高温驱动IC兼容性、3D集成热管理。",
    examples: [
      { word: "DSC封装（Dual Side Cooling）", meaning: "双向散热架构", breakdown: "芯片双侧接触散热器", explanation: "芯片上下均接散热器，热阻降低40%，适用于800V平台。" },
      { word: "集成驱动芯片（IGD）", meaning: "片上栅极驱动", breakdown: "模块内集成驱动电路", explanation: "SiC专用驱动（如TI UCC5870），支持120V/ns dv/dt。" },
      { word: "嵌入式传感", meaning: "状态监测基础", breakdown: "片上温度与电流传感", explanation: "薄膜Pt电阻测温，霍尔元件测电流，实现预测性维护。" }
    ],
    quiz: { question: "DSC封装的主要优势是？", options: ["降低成本", "减小体积", "降低热阻", "提高电压等级"], correctAnswer: 2 }
  }
];